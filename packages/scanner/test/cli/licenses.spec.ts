import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { dirname, join } from 'path';

import { INSTALLED_DEPENDENCIES_NOTE, printNotices } from '../../src/cli/licenses';

describe('scanner licenses', () => {
  let dir: string;
  let output: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'licenses-'));
    output = '';
    jest.spyOn(process.stdout, 'write').mockImplementation((chunk) => {
      output += String(chunk);
      return true;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    rmSync(dir, { recursive: true, force: true });
  });

  const write = (relative: string, content: string) => {
    mkdirSync(dirname(join(dir, relative)), { recursive: true });
    writeFileSync(join(dir, relative), content);
  };

  beforeEach(() => {
    write('LICENSE.txt', 'Our license\n');
    write('release/THIRD_PARTY_NOTICES.txt', 'Binary notices\n');
  });

  const rule = `\n${'='.repeat(78)}\n\n`;

  it('prints our license and points at the installed dependencies', () => {
    printNotices(false, dir);
    expect(output).toBe(`Our license\n${rule}${INSTALLED_DEPENDENCIES_NOTE}`);
  });

  it('prints our license and the notices of everything in a native binary', () => {
    printNotices(true, dir);
    expect(output).toBe(`Our license\n${rule}Binary notices\n`);
  });
});
