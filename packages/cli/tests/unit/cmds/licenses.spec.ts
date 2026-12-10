import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import { INSTALLED_DEPENDENCIES_NOTE, printNotices } from '../../../src/cmds/licenses';

describe('appmap licenses', () => {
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

  it('prints our license, points at the installed dependencies, then prints the notices of the bundled code', () => {
    const license = join(dir, 'LICENSE.txt');
    writeFileSync(license, 'Our license\n');
    const notices = join(dir, 'THIRD_PARTY_NOTICES.txt');
    writeFileSync(notices, 'THIRD-PARTY SOFTWARE NOTICES\n');
    printNotices(license, notices);
    expect(output).toBe(
      `Our license\n${INSTALLED_DEPENDENCIES_NOTE}THIRD-PARTY SOFTWARE NOTICES\n`
    );
  });
});
