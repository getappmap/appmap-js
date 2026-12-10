import { readFileSync } from 'fs';
import path from 'path';
import type yargs from 'yargs';

export const command = 'licenses';
export const describe = 'Show the license of AppMap and of the third-party software it includes';
export const builder = (args: yargs.Argv) => args;

// Both src/cmds and built/cmds are two levels below the package root.
const PACKAGE_ROOT = path.join(__dirname, '..', '..');

// AppMap's own license: MIT, with the Commons Clause.
const OWN_LICENSE = 'LICENSE.txt';

// Written by the build of the web views (esbuild.html.ts), which bundle
// third-party code.
const WEB_VIEW_NOTICES = path.join('built', 'html', 'THIRD_PARTY_NOTICES.txt');

// Written by bin/build-native, and packed into the native binary. They cover
// everything in it: the dependencies, the web views, and Node.js itself.
const BINARY_NOTICES = path.join('release', 'THIRD_PARTY_NOTICES.txt');

const RULE = `\n${'='.repeat(78)}\n\n`;

// npm installs the runtime dependencies as separate packages, and each of
// them carries its own license, so the only notices to print are those of
// the code bundled into the web views. Say so first, where a reader paging
// through the notices sees it.
export const INSTALLED_DEPENDENCIES_NOTE = `\
The third-party software that AppMap uses is installed alongside it as
separate packages, in node_modules, each with its own license. The notices
below cover the third-party code bundled into AppMap's web views.

`;

// pkg sets process.pkg in the binaries it builds.
const IN_BINARY = 'pkg' in process;

export function printNotices(inBinary = IN_BINARY, root = PACKAGE_ROOT): void {
  process.stdout.write(readFileSync(path.join(root, OWN_LICENSE), 'utf8'));
  process.stdout.write(RULE);
  if (!inBinary) process.stdout.write(INSTALLED_DEPENDENCIES_NOTE);
  const notices = inBinary ? BINARY_NOTICES : WEB_VIEW_NOTICES;
  process.stdout.write(readFileSync(path.join(root, notices), 'utf8'));
}

export const handler = (): void => {
  // The notices are long, and meant to be piped into a pager or head, which
  // can stop reading early. Don't crash with EPIPE when they do.
  process.stdout.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code !== 'EPIPE') throw err;
  });
  printNotices();
};
