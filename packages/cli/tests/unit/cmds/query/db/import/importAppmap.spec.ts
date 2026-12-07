import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join, resolve } from 'path';

import { buildAppMap } from '@appland/models';

import {
  deleteAppmap,
  importAppmap,
} from '../../../../../../src/cmds/query/db/import/importAppmap';
import { findCalls } from '../../../../../../src/cmds/query/queries/find';
import { freshDb } from './helpers';

function writeAppmap(dir: string, name: string, body: object): string {
  const p = join(dir, name);
  writeFileSync(p, JSON.stringify(body));
  return p;
}

describe('importAppmap', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = mkdtempSync(join(tmpdir(), 'import-appmap-'));
  });

  afterEach(() => {
    rmSync(tmp, { recursive: true, force: true });
  });

  it('imports an end-to-end recording into all tables', () => {
    const db = freshDb();
    try {
      const path = writeAppmap(tmp, 'rec.appmap.json', {
        metadata: {
          name: 'orders_create_42',
          language: { name: 'ruby' },
          frameworks: [{ name: 'rails' }],
          recorder: { type: 'rspec' },
          git: { branch: 'feature/foo', commit: 'abc' },
          timestamp: 1700000000,
        },
        classMap: [
          {
            type: 'package',
            name: 'app',
            children: [
              {
                type: 'class',
                name: 'OrdersController',
                children: [
                  {
                    type: 'function',
                    name: 'create',
                    location: 'app/controllers/orders_controller.rb:42',
                  },
                ],
              },
            ],
          },
        ],
        events: [
          {
            id: 1,
            event: 'call',
            thread_id: 1,
            http_server_request: { request_method: 'POST', path_info: '/orders' },
          },
          {
            id: 2,
            event: 'call',
            thread_id: 1,
            defined_class: 'OrdersController',
            method_id: 'create',
            path: 'app/controllers/orders_controller.rb',
            lineno: 42,
          },
          {
            id: 3,
            event: 'call',
            thread_id: 1,
            sql_query: { sql: 'INSERT INTO orders (...)' },
          },
          { id: 4, event: 'return', parent_id: 3, elapsed: 0.014 },
          {
            id: 5,
            event: 'return',
            parent_id: 2,
            exceptions: [{ class: 'IntegrityError', message: 'duplicate key' }],
          },
          {
            id: 6,
            event: 'return',
            parent_id: 1,
            http_server_response: { status_code: 500 },
            elapsed: 0.52,
          },
        ],
      });

      const result = importAppmap(db, path);
      expect(result.eventCount).toBe(6);
      expect(result.sqlCount).toBe(1);
      expect(result.httpCount).toBe(1);

      const am = db.prepare('SELECT * FROM appmaps').get() as any;
      expect(am.source_path).toBe(resolve(path));
      expect(am.git_branch).toBe('feature/foo');
      expect(am.elapsed_ms).toBeCloseTo(520);

      expect((db.prepare('SELECT COUNT(*) AS n FROM http_requests').get() as any).n).toBe(1);
      expect((db.prepare('SELECT COUNT(*) AS n FROM sql_queries').get() as any).n).toBe(1);
      expect((db.prepare('SELECT COUNT(*) AS n FROM function_calls').get() as any).n).toBe(1);
      expect((db.prepare('SELECT COUNT(*) AS n FROM exceptions').get() as any).n).toBe(1);
      expect((db.prepare('SELECT COUNT(*) AS n FROM code_objects').get() as any).n).toBe(1);
    } finally {
      db.close();
    }
  });

  it('applies eventUpdates before importing', () => {
    const db = freshDb();
    try {
      // The return was written before the request finished; its status,
      // elapsed time and exception arrive through eventUpdates.
      const path = writeAppmap(tmp, 'rec.appmap.json', {
        metadata: { timestamp: 1700000000 },
        events: [
          {
            id: 1,
            event: 'call',
            thread_id: 1,
            http_server_request: { request_method: 'GET', path_info: '/slow' },
          },
          { id: 2, event: 'return', thread_id: 1, parent_id: 1 },
        ],
        eventUpdates: {
          '2': {
            id: 2,
            event: 'return',
            thread_id: 1,
            parent_id: 1,
            elapsed: 4.2,
            http_server_response: { status_code: 500 },
            exceptions: [{ class: 'Error', message: 'boom' }],
          },
        },
      });
      importAppmap(db, path);

      const am = db.prepare('SELECT * FROM appmaps').get() as any;
      expect(am.elapsed_ms).toBeCloseTo(4200);
      const req = db.prepare('SELECT * FROM http_requests').get() as any;
      expect(req.status_code).toBe(500);
      expect(req.elapsed_ms).toBeCloseTo(4200);
      const exc = db.prepare('SELECT * FROM exceptions').get() as any;
      expect(exc).toMatchObject({ event_id: 1, exception_class: 'Error', message: 'boom' });
    } finally {
      db.close();
    }
  });

  it('links calls to code objects with the fqids @appland/models gives them', () => {
    // Guards against the importer's fqid convention drifting from the one
    // models uses, both for classMap functions and for functions missing
    // from the classMap (for which both make up a code object).
    const db = freshDb();
    try {
      const body = {
        metadata: {},
        classMap: [
          {
            type: 'package',
            name: 'app/models',
            children: [
              {
                type: 'class',
                name: 'User',
                children: [
                  { type: 'function', name: 'save', location: 'app/models/user.rb:10' },
                  {
                    type: 'class',
                    name: 'Finder',
                    children: [
                      {
                        type: 'function',
                        name: 'find',
                        static: true,
                        location: 'app/models/user.rb:20',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            type: 'package',
            name: 'openssl',
            children: [
              {
                type: 'class',
                name: 'OpenSSL',
                children: [
                  {
                    type: 'class',
                    name: 'PKey',
                    children: [
                      {
                        type: 'class',
                        name: 'PKey',
                        children: [
                          { type: 'function', name: 'sign', location: 'OpenSSL::PKey::PKey#sign' },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
        events: [
          ['User', 'save', 'app/models/user.rb', 10, false],
          ['User::Finder', 'find', 'app/models/user.rb', 20, true],
          ['OpenSSL::PKey::PKey', 'sign', 'OpenSSL::PKey::PKey#sign', undefined, false],
          ['Foo::Baz', 'create', 'lib/foo/baz.rb', 3, true],
          ['Foo', 'bar', undefined, undefined, false],
          ['org.example.Repo', 'find', undefined, undefined, false],
          ['org.example.Outer$Inner', 'go', 'src/Outer.java', 3, false],
        ].flatMap(([definedClass, methodId, path, lineno, isStatic], i) => [
          {
            id: i * 2 + 1,
            event: 'call',
            thread_id: 1,
            defined_class: definedClass,
            method_id: methodId,
            path,
            lineno,
            static: isStatic,
          },
          { id: i * 2 + 2, event: 'return', thread_id: 1, parent_id: i * 2 + 1 },
        ]),
      };
      importAppmap(db, writeAppmap(tmp, 'rec.appmap.json', body));

      const imported = db
        .prepare(
          `SELECT co.fqid FROM function_calls fc
           JOIN code_objects co ON co.id = fc.code_object_id
           ORDER BY fc.event_id`
        )
        .all()
        .map((row) => (row as { fqid: string }).fqid);
      const fromModels = buildAppMap(body)
        .build()
        .events.filter((e) => e.isCall())
        .map((e) => e.codeObject.fqid.replace(/^function:/, ''));

      expect(imported).toEqual(fromModels);
      expect(imported).toEqual([
        'app/models/User#save',
        'app/models/User::Finder.find',
        'openssl/OpenSSL::PKey::PKey#sign',
        'Foo::Baz.create',
        'Foo#bar',
        'org/example/Repo#find',
        'org/example/Outer$Inner#go',
      ]);
    } finally {
      db.close();
    }
  });

  it('finds calls missing from the classMap by --class', () => {
    // Includes the dot-form name of a Java class, which also finds calls
    // to functions in the classMap (see scope.spec).
    const db = freshDb();
    try {
      const body = {
        metadata: {},
        events: [
          ['Foo::Baz', 'create', true],
          ['org.example.Repo', 'find', false],
        ].flatMap(([definedClass, methodId, isStatic], i) => [
          {
            id: i * 2 + 1,
            event: 'call',
            thread_id: 1,
            defined_class: definedClass,
            method_id: methodId,
            static: isStatic,
          },
          { id: i * 2 + 2, event: 'return', thread_id: 1, parent_id: i * 2 + 1 },
        ]),
      };
      importAppmap(db, writeAppmap(tmp, 'rec.appmap.json', body));

      const found = (className: string) => findCalls(db, { className }).rows.map((row) => row.fqid);
      expect(found('Foo::Baz')).toEqual(['Foo::Baz.create']);
      expect(found('Foo::Baz#create')).toEqual(['Foo::Baz.create']);
      expect(found('Baz')).toEqual(['Foo::Baz.create']);
      expect(found('Repo')).toEqual(['org/example/Repo#find']);
      expect(found('org.example.Repo')).toEqual(['org/example/Repo#find']);
      expect(found('org.example.Repo#find')).toEqual(['org/example/Repo#find']);
      expect(found('org/example/Repo#find')).toEqual(['org/example/Repo#find']);
      expect(found('org.other.Repo')).toEqual([]);
    } finally {
      db.close();
    }
  });

  it('is idempotent on re-import — rows are replaced, not duplicated', () => {
    const db = freshDb();
    try {
      const path = writeAppmap(tmp, 'rec.appmap.json', {
        metadata: { timestamp: 1700000000 },
        events: [
          {
            id: 1,
            event: 'call',
            http_server_request: { request_method: 'GET', path_info: '/x' },
          },
          { id: 2, event: 'return', parent_id: 1, http_server_response: { status_code: 200 } },
        ],
      });
      importAppmap(db, path);
      importAppmap(db, path);
      expect((db.prepare('SELECT COUNT(*) AS n FROM appmaps').get() as any).n).toBe(1);
      expect((db.prepare('SELECT COUNT(*) AS n FROM http_requests').get() as any).n).toBe(1);
    } finally {
      db.close();
    }
  });

  it('rolls back on a parse error, leaving no partial rows', () => {
    const db = freshDb();
    try {
      const path = join(tmp, 'broken.appmap.json');
      writeFileSync(path, '{not valid json');
      expect(() => importAppmap(db, path)).toThrow();
      expect((db.prepare('SELECT COUNT(*) AS n FROM appmaps').get() as any).n).toBe(0);
    } finally {
      db.close();
    }
  });
});

describe('deleteAppmap', () => {
  let tmp: string;

  beforeEach(() => {
    tmp = mkdtempSync(join(tmpdir(), 'delete-appmap-'));
  });

  afterEach(() => {
    rmSync(tmp, { recursive: true, force: true });
  });

  it('removes the recording and cascades to child rows', () => {
    const db = freshDb();
    try {
      const path = writeAppmap(tmp, 'rec.appmap.json', {
        metadata: { timestamp: 1700000000 },
        events: [
          {
            id: 1,
            event: 'call',
            http_server_request: { request_method: 'GET', path_info: '/x' },
          },
          { id: 2, event: 'return', parent_id: 1, http_server_response: { status_code: 200 } },
        ],
      });
      importAppmap(db, path);
      expect(deleteAppmap(db, path)).toBe(true);
      expect((db.prepare('SELECT COUNT(*) AS n FROM appmaps').get() as any).n).toBe(0);
      expect((db.prepare('SELECT COUNT(*) AS n FROM http_requests').get() as any).n).toBe(0);
    } finally {
      db.close();
    }
  });

  it('returns false when no matching row exists', () => {
    const db = freshDb();
    try {
      expect(deleteAppmap(db, '/tmp/nonexistent.appmap.json')).toBe(false);
    } finally {
      db.close();
    }
  });
});
