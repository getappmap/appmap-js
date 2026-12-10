/* Regenerate vendor/mermaid-parser.cjs from the mermaid-parser-bundle package.
 *
 * mermaid-parser-bundle is ESM-only and @yao-pkg/pkg cannot snapshot an ESM
 * package out of node_modules, so navie ships a pre-bundled CJS copy. Run this
 * after bumping the mermaid-parser-bundle devDependency, then commit the
 * regenerated vendor/mermaid-parser.cjs and THIRD_PARTY_NOTICES.txt.
 *
 * THIRD_PARTY_NOTICES.txt carries mermaid-parser-bundle's license and the
 * notices of the third-party code it bundles in turn. They travel with the
 * vendored copy, on npm and in the native binaries. Releases after 0.2.0
 * should ship those notices as dist/THIRD_PARTY_NOTICES.txt
 * (https://github.com/contember/mermaid-parser-bundle/pull/2), and then
 * this script rewrites the file. Until then it was generated from a checkout
 * of the release with that pull request's scripts/gen-notices.mts.
 *
 *   yarn workspace @appland/navie vendor:mermaid
 */
import { build } from 'esbuild';
import { access, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const outfile = join(packageRoot, 'vendor', 'mermaid-parser.cjs');

// mermaid-parser-bundle does not export ./package.json, so report the declared
// range from our own manifest rather than the resolved version.
const manifest = JSON.parse(await readFile(join(packageRoot, 'package.json'), 'utf8'));
const range = manifest.devDependencies['mermaid-parser-bundle'];

await mkdir(dirname(outfile), { recursive: true });

await build({
  stdin: {
    contents: "export { parse, MermaidParseError } from 'mermaid-parser-bundle';\n",
    resolveDir: packageRoot,
    loader: 'js',
  },
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'cjs',
  minify: true,
  outfile,
  logLevel: 'warning',
});

const { size } = await stat(outfile);
console.log(
  `wrote vendor/mermaid-parser.cjs (${(size / 1024 / 1024).toFixed(1)} MB) ` +
    `from mermaid-parser-bundle@${range}`
);

// The package's main export is dist/index.mjs.
const bundleRoot = dirname(dirname(fileURLToPath(import.meta.resolve('mermaid-parser-bundle'))));
const { version } = JSON.parse(await readFile(join(bundleRoot, 'package.json'), 'utf8'));
const shippedNotices = join(bundleRoot, 'dist', 'THIRD_PARTY_NOTICES.txt');
if (await access(shippedNotices).then(() => true, () => false)) {
  const tarball = `https://registry.npmjs.org/mermaid-parser-bundle/-/mermaid-parser-bundle-${version}.tgz`;
  const notices = `\
vendor/mermaid-parser.cjs is built from mermaid-parser-bundle ${version}
(${tarball}),
by scripts/bundle-mermaid-parser.mjs. mermaid-parser-bundle is licensed as
follows:

${await readFile(join(bundleRoot, 'LICENSE'), 'utf8')}
==============================================================================

mermaid-parser-bundle bundles third-party code in turn, with these notices:

${await readFile(shippedNotices, 'utf8')}`;
  await writeFile(join(packageRoot, 'THIRD_PARTY_NOTICES.txt'), notices);
  console.log(`wrote THIRD_PARTY_NOTICES.txt from mermaid-parser-bundle@${version}`);
} else {
  console.warn(
    `mermaid-parser-bundle@${version} ships no dist/THIRD_PARTY_NOTICES.txt; ` +
      'check that THIRD_PARTY_NOTICES.txt still matches it (see the comment at the top)'
  );
}
