import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

import { runCliFromSource } from '../unit/support/runCliFromSource';

function open(path: string) {
  const result = runCliFromSource(['open', path], { timeout: 15000 });
  if (result.error) throw result.error;
  expect(result.status).toBe(1);
  return stripVTControlCharacters(result.stderr);
}

describe('appmap open', () => {
  let directory: string;
  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), 'appmap-open-'));
  });
  afterEach(async () => {
    await rm(directory, { recursive: true, force: true });
  });

  it('reports a missing AppMap', () => {
    const path = join(directory, 'missing.appmap.json');
    expect(open(path)).toContain(`AppMap file ${path} does not exist.`);
  });

  // Mode bits do not deny read access on Windows or to root.
  const itUnprivileged = process.getuid?.() && process.platform !== 'win32' ? it : it.skip;
  itUnprivileged(
    'reports EACCES and the path for an unreadable AppMap, not a missing file',
    async () => {
      const path = join(directory, 'unreadable.appmap.json');
      await writeFile(path, '{}', { mode: 0o000 });
      const stderr = open(path);
      expect(stderr).toContain('EACCES');
      expect(stderr).toContain(path);
      expect(stderr).not.toContain('does not exist');
    }
  );
});
