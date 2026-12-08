import sqlite3 from 'better-sqlite3';

import { buildFqid, splitDefinedClass } from './codeObjects';
import type { ReturnEventLike } from './returnEventMap';

// Import function call events. Each event is linked to a code_object via
// (path, lineno) → classMap location, and captures parameters, return value
// and the call's own labels for every call. A call whose function isn't in
// the classMap is linked to a code_object made up from its class and
// method. Its fqid is the one @appland/models gives it (no package, the
// defined class as a single class with dots made slashes, so e.g.
// "OpenSSL::PKey::RSA#sign" or "org/example/Foo#find"), but package,
// classes and leaf_class are split the way the classMap would have them,
// which is what --class and related searches expect: "",
// ["OpenSSL","PKey","RSA"] and "RSA"; or "org/example", ["Foo"] and "Foo"
// for "org.example.Foo".
export function importFunctionCalls(
  db: sqlite3.Database,
  appmapId: number,
  events: readonly Record<string, any>[],
  returnEvents: Map<number, ReturnEventLike>,
  parentEventMap: Map<number, number>,
  codeObjectLookup: Map<string, number>
): void {
  const stmt = db.prepare(
    `INSERT INTO function_calls (appmap_id, event_id, thread_id, parent_event_id,
      code_object_id, defined_class, method_id, path, lineno, is_static,
      elapsed_ms, parameters_json, return_value)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const insertCodeObject = db.prepare(
    `INSERT OR IGNORE INTO code_objects (fqid, package, classes, leaf_class, method, is_static)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  const selectCodeObjectId = db.prepare(`SELECT id FROM code_objects WHERE fqid = ?`);
  const dynamicCodeObjectId = (definedClass: string, method: string, isStatic: boolean) => {
    const fqid = buildFqid([], [definedClass.replace(/\./g, '/')], method, isStatic);
    const { package: pkg, classes } = splitDefinedClass(definedClass);
    const leafClass = classes[classes.length - 1];
    insertCodeObject.run(fqid, pkg, JSON.stringify(classes), leafClass, method, +isStatic);
    return (selectCodeObjectId.get(fqid) as { id: number }).id;
  };
  const insertLabel = db.prepare(
    `INSERT OR IGNORE INTO call_labels (function_call_id, label) VALUES (?, ?)`
  );

  for (const ev of events) {
    if (ev.event !== 'call') continue;
    if (!ev.defined_class || !ev.method_id) continue;
    if ('http_server_request' in ev || 'sql_query' in ev) continue;

    const ret = returnEvents.get(ev.id) ?? {};
    const elapsed = ret.elapsed;

    let coId: number | null = null;
    const evPath = ev.path;
    const evLineno = ev.lineno;
    if (evPath != null) {
      // Lookup key matches the importer's: "<location>|<method_id>". The
      // location is "<path>:<lineno>", or just the path for functions
      // recorded without a line number, such as Ruby's builtin hooks
      // (path "OpenSSL::PKey::PKey#sign", classMap location the same).
      // The method component disambiguates classMap entries that share
      // a location, so two events at the same source location bind to
      // their own code_object rather than colliding.
      const location = evLineno != null ? `${evPath}:${evLineno}` : evPath;
      coId = codeObjectLookup.get(`${location}|${ev.method_id}`) ?? null;
    }
    coId ??= dynamicCodeObjectId(String(ev.defined_class), String(ev.method_id), !!ev.static);

    let paramsJson: string | null = null;
    let returnVal: string | null = null;
    // Parameters are captured for every call, labeled or not — symmetric
    // with return_value below. For void methods params are the *only*
    // runtime signal, and distinguishing sibling calls (e.g. updateStatus
    // invoked with different newStatus args) needs them on plain,
    // unlabeled domain code too. Storage keeps the full JSON; renderers
    // apply a per-field budget when surfacing it compactly.
    const params = ev.parameters;
    if (Array.isArray(params) && params.length > 0) {
      paramsJson = JSON.stringify(
        params.map((p: any) => ({ name: p?.name, class: p?.class, value: p?.value }))
      );
    }
    // Return values are captured for every call, labeled or not: one
    // bounded string per call, and the highest-signal field for
    // root-cause work — distinguishing sibling calls (e.g. two builders
    // stamping different timestamps) needs the return values of plain,
    // unlabeled domain code too.
    const rv = (ret as any).return_value;
    if (rv && typeof rv === 'object') {
      const value = rv.value;
      returnVal = value == null ? null : String(value);
    }

    const info = stmt.run(
      appmapId,
      ev.id,
      ev.thread_id ?? null,
      parentEventMap.get(ev.id) ?? null,
      coId,
      ev.defined_class,
      ev.method_id,
      evPath ?? null,
      evLineno ?? null,
      ev.static ? 1 : 0,
      typeof elapsed === 'number' ? elapsed * 1000 : null,
      paramsJson,
      returnVal
    );

    // Labels of this particular call, e.g. the algorithm a signing call
    // used; its function's labels are in `labels`.
    if (Array.isArray(ev.labels)) {
      for (const label of ev.labels) {
        if (typeof label === 'string') insertLabel.run(info.lastInsertRowid, label);
      }
    }
  }
}
