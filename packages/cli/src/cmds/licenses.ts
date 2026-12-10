import { readFileSync } from 'fs';
import path from 'path';
import type yargs from 'yargs';

export const command = 'licenses';
export const describe = 'Show the license of AppMap and of the third-party software it includes';
export const builder = (args: yargs.Argv) => args;

// Both src/cmds and built/cmds are two levels below the package root.
const PACKAGE_ROOT = path.join(__dirname, '..', '..');

// AppMap's own license: MIT, with the Commons Clause.
export const OWN_LICENSE = path.join(PACKAGE_ROOT, 'LICENSE.txt');

// Written by the build of the web views (esbuild.html.ts), which bundle
// third-party code.
export const WEB_VIEW_NOTICES = path.join(PACKAGE_ROOT, 'built', 'html', 'THIRD_PARTY_NOTICES.txt');

// npm installs the runtime dependencies as separate packages, and each of
// them carries its own license, so the only notices to print are those of
// the code bundled into the web views. Say so first, where a reader paging
// through the notices sees it.
export const INSTALLED_DEPENDENCIES_NOTE = `
${'='.repeat(78)}

The third-party software that AppMap uses is installed alongside it as
separate packages, in node_modules, each with its own license. The notices
below cover the third-party code bundled into AppMap's web views.

`;

export function printNotices(ownLicense = OWN_LICENSE, noticesFile = WEB_VIEW_NOTICES): void {
  process.stdout.write(readFileSync(ownLicense, 'utf8'));
  process.stdout.write(INSTALLED_DEPENDENCIES_NOTE);
  process.stdout.write(readFileSync(noticesFile, 'utf8'));
}

export const handler = (): void => {
  // The notices are long, and meant to be piped into a pager or head, which
  // can stop reading early. Don't crash with EPIPE when they do.
  process.stdout.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code !== 'EPIPE') throw err;
  });
  printNotices();
};
