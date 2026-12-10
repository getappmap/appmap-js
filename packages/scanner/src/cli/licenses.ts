import { readFileSync } from 'fs';
import path from 'path';
import type { Argv } from 'yargs';

// Both src/cli and built/cli are two levels below the package root.
const PACKAGE_ROOT = path.join(__dirname, '..', '..');

// The scanner's own license: MIT, with the Commons Clause.
const OWN_LICENSE = 'LICENSE.txt';

// Written by bin/build-native, and packed into the native binary. They cover
// everything in it: the dependencies and Node.js itself.
const BINARY_NOTICES = path.join('release', 'THIRD_PARTY_NOTICES.txt');

const RULE = `\n${'='.repeat(78)}\n\n`;

// npm installs the dependencies as separate packages, and each of them
// carries its own license. Unlike @appland/appmap, the scanner bundles no
// third-party code, so there are no notices of its own to print.
export const INSTALLED_DEPENDENCIES_NOTE = `\
The third-party software that the AppMap scanner uses is installed alongside
it as separate packages, in node_modules, each with its own license.
`;

// pkg sets process.pkg in the binaries it builds.
const IN_BINARY = 'pkg' in process;

export function printNotices(inBinary = IN_BINARY, root = PACKAGE_ROOT): void {
  process.stdout.write(readFileSync(path.join(root, OWN_LICENSE), 'utf8'));
  process.stdout.write(RULE);
  process.stdout.write(
    inBinary ? readFileSync(path.join(root, BINARY_NOTICES), 'utf8') : INSTALLED_DEPENDENCIES_NOTE
  );
}

export default {
  command: 'licenses',
  describe: 'Show the license of the AppMap scanner and of the third-party software it includes',
  builder: (args: Argv): Argv => args,
  handler(): void {
    // The notices are long, and meant to be piped into a pager or head, which
    // can stop reading early. Don't crash with EPIPE when they do.
    process.stdout.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code !== 'EPIPE') throw err;
    });
    printNotices();
  },
};
