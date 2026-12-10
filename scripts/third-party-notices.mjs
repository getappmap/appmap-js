#!/usr/bin/env node
// Write the license notices for the third-party code bundled into an artifact
// we publish.
//
// A bundler copies code out of node_modules but leaves the package's LICENSE
// behind, yet nearly every license we depend on requires its notice to go with
// any copy. So for each bundle we ship, this collects the notices of exactly
// the packages inside it (no more: a list built from the dependency tree would
// name packages that aren't shipped and miss bundled devDependencies).
//
// Usage:
//   node scripts/third-party-notices.mjs --title <what> --out <file> \
//     [--files-from <list>] [--pkg <entry point>] [--package <dir>]... [--append <file>]...
//
// The packages to cover come from any combination of:
//   --files-from  a file (or - for stdin) listing bundled source files, one
//                 path per line, such as the keys of an esbuild metafile's
//                 `inputs`. Relative paths resolve against --base, which
//                 defaults to the working directory.
//   --pkg         the entry point of a native binary built with pkg, using the
//                 pkg configuration in the package.json around it. The files
//                 come from pkg's own walker, so they're exactly those pkg
//                 would pack. Node.js and pkg's own code, which pkg also
//                 builds into the binary, are covered too, and so is the code
//                 bundled into what it packs, which the walker can't see into:
//                 the package.json can list the --files-from style lists of
//                 those bundles' inputs, relative to the package, as
//                 thirdPartyNotices.bundleInputs.
//   --package     a package directory to cover as it is.
// Each file belongs to the innermost package around it.
// Code from this repository's own workspaces is not third-party and is left
// out, but notices files that any covered package ships (such as navie's, for
// the parser it vendors) are added at the end, as are any --append files.
//
// Every package gets a link to its source on the npm registry: some licenses
// (EPL-2.0, for elkjs) require recipients of a binary to be told where to get
// the source, and linking all of them is simpler than tracking which do.
//
// The script fails, rather than writing an incomplete file, if a package's
// license is not in ALLOWED_LICENSES or its license text can't be found. Fix
// the latter with an entry in OVERRIDES.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATES = path.join(ROOT, 'scripts', 'license-templates');

// Licenses we accept in shipped code, as SPDX identifiers. They are all
// permissive; some carry duties the notices file discharges (attribution, the
// Apache NOTICE file, EPL-2.0's pointer to the source). Adding one here is a
// decision to make deliberately, not a way to quiet the build.
export const ALLOWED_LICENSES = new Set([
  '0BSD',
  'Apache-2.0',
  'BlueOak-1.0.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'CC-BY-3.0',
  'CC0-1.0',
  'EPL-2.0',
  'ISC',
  'MIT',
  'Python-2.0',
  'Unlicense',
  'Zlib',
]);

// Corrections for packages whose own metadata isn't enough. Each entry matches
// a package by name (a string or a RegExp) and can set:
//   license    the SPDX expression to use instead of the declared one
//   copyright  the copyright line to fill into the license's template (from
//              scripts/license-templates) when the package ships no license
//              file. Templates with no place for it, like Apache-2.0's, get
//              it on top. null uses the template as it is, for a license that
//              needs no copyright line (CC0-1.0).
//   sources    where to find more of the source, listed after the npm
//              tarball, for code that is generated from sources the tarball
//              doesn't contain
//   version    the version the entry was checked against. Another version
//              fails the build until the entry is checked again.
// Say where the information came from, so it can be checked again.
export const OVERRIDES = [
  {
    // elkjs is compiled from ELK's Java code with GWT, and EPL-2.0 asks that
    // recipients of the compiled form be told where its source is. elkjs 0.9.3
    // is "Based on ELK 0.9.1", plus eclipse/elk#955
    // (https://github.com/kieler/elkjs/releases/tag/0.9.3).
    name: 'elkjs',
    version: '0.9.3',
    sources: [
      'https://github.com/kieler/elkjs/tree/0.9.3',
      'https://github.com/eclipse-elk/elk/tree/v0.9.1',
      'https://github.com/eclipse-elk/elk/pull/955',
    ],
  },
  {
    // Declares no license, but ships the MIT license.
    name: 'khroma',
    license: 'MIT',
  },
  {
    // Ships no license file. The text is the MIT license in the micromark
    // repository (https://github.com/micromark/micromark/blob/3.2.0/license).
    name: /^micromark(-|$)/,
    copyright: 'Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>',
  },
  {
    // Ships no license file. The text is the MIT license in the mermaid
    // repository (https://github.com/mermaid-js/mermaid/blob/v10.9.8/LICENSE).
    name: 'mermaid',
    copyright: 'Copyright (c) 2014 - 2022 Knut Sveidqvist',
  },

  // The rest ship in the native binaries.
  {
    // Ships no license file. The text is the MIT license in the cfworker
    // repository
    // (https://github.com/cfworker/cfworker/blob/%40cfworker%2Fjson-schema%404.1.7/LICENSE.md).
    name: '@cfworker/json-schema',
    copyright: 'Copyright (c) 2020 Jeremy Danyow',
  },
  {
    // Declares "BSD", and ships the BSD-3-Clause license.
    name: 'gitconfiglocal',
    license: 'BSD-3-Clause',
  },
  {
    // Ship no license file. Their READMEs end with the MIT license
    // (https://github.com/TooTallNate/node-agent-base/blob/6.0.2/README.md,
    // https://github.com/TooTallNate/node-https-proxy-agent/blob/5.0.1/README.md).
    name: /^(agent-base|https-proxy-agent)$/,
    copyright: 'Copyright (c) 2013 Nathan Rajlich <nathan@tootallnate.net>',
  },
  {
    // Ships no license file. Its README ends with the MIT license
    // (https://github.com/joyent/node-assert-plus/blob/v1.0.0/README.md).
    name: 'assert-plus',
    copyright: 'Copyright (c) 2012 Mark Cavage',
  },
  {
    // Ships no license file. The text is the MIT license in the repository
    // (https://github.com/mikehall314/es6-promisify/blob/master/LICENSE).
    name: 'es6-promisify',
    copyright: 'Copyright (c) 2014 Mike Hall',
  },
  {
    // Ships no license file. The text is the MIT license in the repository
    // (https://github.com/dqbd/tiktoken/blob/js-tiktoken@1.0.18/LICENSE).
    name: 'js-tiktoken',
    copyright: 'Copyright (c) 2022 OpenAI, Shantanu Jain',
  },
  {
    // Ships no license file. The text is the MIT license in the repository
    // (https://github.com/langchain-ai/langsmith-sdk/blob/v0.1.42/LICENSE).
    name: 'langsmith',
    copyright: 'Copyright (c) 2023 LangChain',
  },
  {
    // Ships no license file. The text is the MIT license in the repository
    // (https://github.com/nodable/val-parsers/blob/main/LICENSE).
    name: '@nodable/entities',
    copyright: 'Copyright (c) 2026 Nodable',
  },
  {
    // Ship no license file. The repository's LICENSE is the Apache License
    // with no copyright line of its own
    // (https://github.com/puppeteer/puppeteer/blob/puppeteer-v19.7.5/LICENSE);
    // this one spans the years in the headers of its sources.
    name: /^puppeteer(-core)?$/,
    copyright: 'Copyright 2017-2023 Google Inc.',
  },
  {
    // Ships no license file. The text is the ISC license in the repository
    // (https://github.com/isaacs/rimraf/blob/v4.4.0/LICENSE).
    name: 'rimraf',
    copyright: 'Copyright (c) 2011-2023 Isaac Z. Schlueter and Contributors',
  },
  {
    // Ships no license file. The text is the MIT license in the repository
    // (https://github.com/nodejs/undici/blob/v5.26.5/LICENSE). Some copies
    // installed here have it, some don't.
    name: 'undici-types',
    copyright: 'Copyright (c) Matteo Collina and Undici contributors',
  },
  {
    // Ships no license file. Its data comes from the SPDX specification,
    // which its README quotes as licensed under CC-BY-3.0 with this notice.
    name: 'spdx-exceptions',
    copyright: 'Copyright © 2010-2015 Linux Foundation and its Contributors',
  },
  {
    // Ships no license file. CC0-1.0 is a public domain dedication, and names
    // no copyright holder.
    name: 'spdx-license-ids',
    copyright: null,
  },
];

// License files go by many names (LICENSE, LICENSE.md, LICENSE-MIT.txt,
// LICENSE.APACHE2, COPYING), so match on the start of the name, but leave out
// code such as cytoscape's license-update.mjs. NOTICE files, which Apache-2.0
// asks to pass on, come along with the license but don't replace it.
const LICENSE_FILE = /^(licen[cs]e|copying)([.-]|$)/i;
const NOTICE_FILE = /^notice([.-]|$)/i;
const CODE_FILE = /\.([cm]?[jt]sx?|json|sh|py)$/i;

const packageDirCache = new Map();

// The contents of `file`, or undefined if there is no such file.
function readIfExists(file) {
  try {
    return readFileSync(file, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return undefined;
    throw e;
  }
}

// The innermost directory around `file` with a package.json naming a package.
// package.json files without a name and version, like the {"type": "module"}
// markers inside some dist trees, don't count. The search stops at the edge of
// a package tree: a node_modules directory, or a workspace root such as this
// repository's, which is where a file outside every package ends up.
export function findPackageDir(file) {
  let dir = path.dirname(file);
  const visited = [];
  let found;
  for (;;) {
    if (packageDirCache.has(dir)) {
      found = packageDirCache.get(dir);
      break;
    }
    visited.push(dir);
    const manifest = readIfExists(path.join(dir, 'package.json'));
    if (manifest) {
      const { name, version, workspaces } = JSON.parse(manifest);
      if (name && version) {
        found = dir;
        break;
      }
      if (workspaces) break;
    }
    const parent = path.dirname(dir);
    if (parent === dir || path.basename(dir) === 'node_modules') break;
    dir = parent;
  }
  for (const d of visited) packageDirCache.set(d, found);
  return found;
}

// Parse an SPDX license expression and pick an allowed reading of it: for
// `A OR B` the first alternative we allow, for `A AND B` both. Returns the
// chosen expression, or undefined if there is no allowed reading.
export function chooseLicense(expression) {
  const tokens = expression.replace(/[()]/g, ' $& ').trim().split(/\s+/);
  let i = 0;
  const fail = () => {
    throw new Error(`can't parse license expression "${expression}"`);
  };
  const atom = () => {
    const token = tokens[i++];
    if (token === '(') {
      const inner = or();
      if (tokens[i++] !== ')') fail();
      return inner;
    }
    if (!token || [')', 'AND', 'OR', 'WITH'].includes(token)) fail();
    // License exceptions only ever grant extra permissions, but none of our
    // dependencies use one, so don't accept them unseen.
    if (tokens[i] === 'WITH') {
      if (!tokens[i + 1]) fail();
      i += 2;
      return undefined;
    }
    return ALLOWED_LICENSES.has(token) ? token : undefined;
  };
  const and = () => {
    const parts = [atom()];
    while (tokens[i] === 'AND') {
      i++;
      parts.push(atom());
    }
    if (parts.some((p) => p === undefined)) return undefined;
    return parts.length === 1 ? parts[0] : `(${parts.join(' AND ')})`;
  };
  const or = () => {
    const alternatives = [and()];
    while (tokens[i] === 'OR') {
      i++;
      alternatives.push(and());
    }
    return alternatives.find((a) => a !== undefined);
  };
  const chosen = or();
  if (i !== tokens.length) fail();
  return chosen?.replace(/^\((.*)\)$/, '$1');
}

// The declared license of a package as an SPDX expression. Some old packages
// use the deprecated `licenses` array, which means any of them.
function declaredLicense(manifest) {
  if (typeof manifest.license === 'string') return manifest.license;
  if (typeof manifest.license?.type === 'string') return manifest.license.type;
  if (Array.isArray(manifest.licenses))
    return manifest.licenses.map((l) => (typeof l === 'string' ? l : l.type)).join(' OR ');
}

export function npmSource(name, version) {
  return `https://registry.npmjs.org/${name}/-/${name.split('/').pop()}-${version}.tgz`;
}

function fillTemplate(license, copyright) {
  const template = readIfExists(path.join(TEMPLATES, `${license}.txt`));
  const placeholder = /^.*<copyright holders>.*$/m;
  if (!template || (copyright === null && placeholder.test(template))) return undefined;
  if (copyright === null) return template;
  if (placeholder.test(template)) return template.replace(placeholder, copyright);
  return `${copyright}\n\n${template}`;
}

// Gather what the notices need to say about the package in `dir`. Problems are
// reported in `errors` rather than thrown, so one run lists all of them.
export function describePackage(dir, overrides = OVERRIDES) {
  const manifest = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const { name, version } = manifest;
  const override = overrides.find((o) =>
    o.name instanceof RegExp ? o.name.test(name) : o.name === name
  );
  const id = `${name}@${version}`;
  const errors = [];
  if (override?.version && override.version !== version)
    errors.push(`${id}: the OVERRIDES entry is for ${override.version}; check it again`);

  const license = override?.license ?? declaredLicense(manifest);
  let chosen;
  if (!license) errors.push(`${id}: no license declared`);
  else {
    try {
      chosen = chooseLicense(license);
      if (!chosen) errors.push(`${id}: license ${license} is not allowed`);
    } catch (e) {
      errors.push(`${id}: ${e.message}`);
    }
  }

  const files = readdirSync(dir)
    .filter((f) => !CODE_FILE.test(f) && statSync(path.join(dir, f)).isFile())
    .sort();
  const read = (f) => readFileSync(path.join(dir, f), 'utf8');
  const texts = files.filter((f) => LICENSE_FILE.test(f)).map(read);
  if (texts.length === 0 && override && 'copyright' in override && chosen) {
    const text = fillTemplate(chosen, override.copyright);
    if (text) texts.push(text);
    else errors.push(`${id}: no usable template in scripts/license-templates for ${chosen}`);
  }
  if (texts.length === 0 && errors.length === 0)
    errors.push(`${id}: no license file; add an entry to OVERRIDES`);
  texts.push(...files.filter((f) => NOTICE_FILE.test(f)).map(read));

  const sources = [npmSource(name, version), ...(override?.sources ?? [])];
  return { name, version, license, chosen, texts, sources, errors };
}

// The workspaces themselves (packages/*), not the third-party packages
// installed in their own node_modules.
export const isWorkspace = (dir) => path.dirname(dir) === path.join(ROOT, 'packages');

const readManifest = (dir) => JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));

// One directory for each package version. The same version can be installed
// in several places, such as the root node_modules and a workspace's own.
function distinctVersions(dirs) {
  const byId = new Map();
  for (const dir of [...dirs].sort()) {
    const { name, version } = readManifest(dir);
    const id = `${name}@${version}`;
    if (!byId.has(id)) byId.set(id, dir);
  }
  return [...byId.values()];
}

// The files pkg would pack into a binary built from `entryPoint`, using the
// pkg configuration in the package.json around it.
//
// The notices are an asset of the binary they describe, so they must exist
// before pkg runs. Rather than guess at what it will pack (a walk of the
// dependency tree finds peer dependencies that are installed but never
// loaded, and pkg reaches others only through require calls), run the walker
// pkg itself uses to pick the files, without the rest of the build. That is
// pkg's internals, not its API: the lockfile pins pkg, and an upgrade that
// moves them fails here loudly.
export async function pkgFiles(entryPoint) {
  entryPoint = path.resolve(entryPoint);
  const dir = findPackageDir(entryPoint);
  const configPath = path.join(dir, 'package.json');
  const require = createRequire(configPath);
  const lib = path.join(path.dirname(require.resolve('@yao-pkg/pkg/package.json')), 'lib-es5');
  const { default: walker } = require(path.join(lib, 'walker.js'));
  const { STORE_BLOB, STORE_CONTENT } = require(path.join(lib, 'common.js'));
  const { default: options } = require(path.join(lib, 'options.js'));

  const config = readManifest(dir);
  // The walker reads the pkg configuration, such as its ignore patterns, from
  // here, as pkg sets it.
  options.set(config.pkg);
  const marker = { config, base: dir, configPath, toplevel: true };
  // As bin/build-native's --public and --public-packages '*'. They decide
  // whether pkg keeps sources, not which files it takes.
  const params = { publicToplevel: true, publicPackages: '*' };
  const { records } = await walker(marker, entryPoint, undefined, params);
  // Directories have records too, but no content.
  const files = Object.values(records)
    .filter((r) => STORE_BLOB in r || STORE_CONTENT in r)
    .map((r) => r.file);
  if (!files.includes(entryPoint))
    throw new Error(`pkg's walker didn't pack the entry point ${entryPoint}; has pkg changed?`);
  return files;
}

// The source files bundled into the files pkg packs from the package around
// `entryPoint`, from the lists its package.json names in
// thirdPartyNotices.bundleInputs (for cli, written by esbuild.html.ts).
export function pkgBundleInputs(entryPoint) {
  const dir = findPackageDir(path.resolve(entryPoint));
  const lists = readManifest(dir).thirdPartyNotices?.bundleInputs ?? [];
  const files = [];
  const errors = [];
  for (const list of lists) {
    const file = path.join(dir, list);
    // Missing, it would leave the bundled code out of the notices unnoticed.
    if (existsSync(file)) files.push(...readFileList(file, dir));
    else errors.push(`${file} is missing; build the package first`);
  }
  return { files, errors };
}

// What pkg adds to a binary besides the files it packs: Node.js, as built by
// pkg-fetch with its patches, and pkg's own code that starts the application.
// Returns the pkg and pkg-fetch packages, and Node's license (which also
// covers V8, OpenSSL, ICU and the other libraries Node bundles), fetched for
// the exact version pkg-fetch provides for the package's pkg.targets.
export async function pkgRuntime(entryPoint) {
  const configPath = path.join(findPackageDir(path.resolve(entryPoint)), 'package.json');
  const pkgDir = path.dirname(createRequire(configPath).resolve('@yao-pkg/pkg/package.json'));
  const fetchDir = path.dirname(
    createRequire(path.join(pkgDir, 'package.json')).resolve('@yao-pkg/pkg-fetch/package.json')
  );
  const pkgFetch = createRequire(path.join(fetchDir, 'package.json'))(fetchDir);

  const { targets } = JSON.parse(readFileSync(configPath, 'utf8')).pkg;
  const ranges = [...new Set(targets.map((t) => t.split('-')[0]))];
  if (ranges.length !== 1)
    throw new Error(`pkg.targets mix Node versions (${ranges.join(', ')}); expected one`);
  const version = pkgFetch.getNodeVersion(ranges[0]);

  // Cached, so that a build doesn't need the network for it twice (pkg
  // caches the Node.js binary itself the same way).
  const cached = path.join(
    ROOT,
    'node_modules',
    '.cache',
    'third-party-notices',
    `node-${version}-LICENSE`
  );
  let license = readIfExists(cached);
  if (!license) {
    const url = `https://raw.githubusercontent.com/nodejs/node/${version}/LICENSE`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`can't fetch ${url}: ${response.status}`);
    license = await response.text();
    mkdirSync(path.dirname(cached), { recursive: true });
    writeFileSync(cached, license);
  }

  const fetchVersion = readManifest(fetchDir).version;
  const patches = JSON.parse(readFileSync(path.join(fetchDir, 'patches', 'patches.json'), 'utf8'))[
    version
  ];
  const changes = (patches ?? []).map(
    (patch) => `https://github.com/yao-pkg/pkg-fetch/blob/v${fetchVersion}/patches/${patch}`
  );
  const heading = [
    `Node.js ${version.slice(1)}, the runtime built into this executable, as built by`,
    `@yao-pkg/pkg-fetch ${fetchVersion}.`,
    `  Source: https://nodejs.org/dist/${version}/node-${version}.tar.gz`,
    ...changes.map((c) => `  Changes: ${c}`),
    '',
    'Its license, which includes those of the libraries Node.js bundles:',
  ].join('\n');
  return { dirs: [pkgDir, fetchDir], appendix: { heading, text: license, preformatted: true } };
}

// The packages that the given bundled files come from. A package.json on its
// own doesn't count: pkg packs the manifest of every dependency it resolves,
// including type declarations it then finds no code in.
export function packagesOf(files) {
  const dirs = new Set();
  const errors = [];
  for (const file of files) {
    if (path.basename(file) === 'package.json') continue;
    const dir = findPackageDir(file);
    if (dir) dirs.add(dir);
    else errors.push(`${file}: not inside a package`);
  }
  return { dirs: [...dirs], errors };
}

// Notices files that a package ships for the code it bundles, like the
// THIRD_PARTY_NOTICES.txt of a pre-built bundle or typescript's
// ThirdPartyNoticeText.txt.
const NOTICES_FILE = /^third.?party.?notice/i;

export function shippedNotices(dir) {
  const { name, version } = readManifest(dir);
  return readdirSync(dir)
    .filter((f) => NOTICES_FILE.test(f) && statSync(path.join(dir, f)).isFile())
    .sort()
    .map((f) => ({
      heading: `The following notices come with ${name} ${version} (${f}):`,
      text: readFileSync(path.join(dir, f), 'utf8'),
    }));
}

// Describe the third-party packages in `dirs`, and gather the notices files
// that all of them, ours included, ship.
export function describePackages(dirs, { overrides = OVERRIDES, exclude = isWorkspace } = {}) {
  const unique = distinctVersions(dirs);
  const packages = unique
    .filter((dir) => !exclude(dir))
    .map((dir) => describePackage(dir, overrides));
  packages.sort((a, b) =>
    a.name === b.name ? a.version.localeCompare(b.version) : a.name < b.name ? -1 : 1
  );
  return {
    packages,
    appendices: unique.sort().flatMap(shippedNotices),
    errors: packages.flatMap((p) => p.errors),
  };
}

const WIDTH = 78;
const RULE = '='.repeat(WIDTH);
const normalize = (text) => text.replace(/\s+/g, ' ').trim();

function wrap(text) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && line.length + 1 + word.length > WIDTH) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  return [...lines, line];
}

// Render the notices: a list of the packages with their licenses and sources,
// then each distinct license text once, under the packages it applies to. Most
// packages share the handful of standard texts, so this keeps the file short.
// Appendices, notices that came as a whole with something we ship, follow at
// the end as they are.
export function renderNotices(title, packages, appendices = []) {
  const intro =
    `The third-party software included in ${title} is listed below, followed by ` +
    'its licenses. The source of each package, as it was included, is available ' +
    'at the address given for it.' +
    (appendices.length ? ' Notices that came with some of it follow at the end.' : '');
  const lines = ['THIRD-PARTY SOFTWARE NOTICES', '', ...wrap(intro), ''];
  for (const p of packages) {
    // Only a choice between alternatives is worth spelling out.
    const license = / OR /.test(p.license) ? `${p.license}, used under ${p.chosen}` : p.license;
    lines.push(`${p.name} ${p.version}`, `  License: ${license}`);
    for (const source of p.sources) lines.push(`  Source: ${source}`);
  }

  const groups = new Map();
  for (const p of packages) {
    for (const text of p.texts) {
      const key = normalize(text);
      if (!groups.has(key)) groups.set(key, { text, ids: [] });
      groups.get(key).ids.push(`${p.name}@${p.version}`);
    }
  }
  for (const { text, ids } of groups.values()) {
    lines.push(
      '',
      RULE,
      '',
      'The following license applies to:',
      ...ids.map((id) => `  ${id}`),
      ''
    );
    lines.push(text.replace(/\r\n?/g, '\n').trimEnd());
  }
  for (const { heading, text, preformatted } of appendices) {
    lines.push('', RULE, '');
    if (heading) lines.push(...(preformatted ? heading.split('\n') : wrap(heading)), '');
    lines.push(text.replace(/\r\n?/g, '\n').trimEnd());
  }
  return lines.join('\n') + '\n';
}

// A list of files, one per line, relative to `base`. `list` is a path or a
// file descriptor.
function readFileList(list, base) {
  return readFileSync(list, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((f) => path.resolve(base, f));
}

async function main() {
  const { values } = parseArgs({
    options: {
      title: { type: 'string' },
      out: { type: 'string' },
      'files-from': { type: 'string' },
      base: { type: 'string', default: process.cwd() },
      pkg: { type: 'string' },
      package: { type: 'string', multiple: true, default: [] },
      append: { type: 'string', multiple: true, default: [] },
    },
  });
  const sources = values['files-from'] || values.pkg || values.package.length > 0;
  if (!values.title || !values.out || !sources) {
    console.error(
      'usage: third-party-notices.mjs --title <what> --out <file> ' +
        '[--files-from <list|->] [--pkg <entry point>] [--package <dir>]... [--append <file>]...'
    );
    process.exit(2);
  }

  const dirs = values.package.map((dir) => path.resolve(dir));
  const errors = [];
  if (values['files-from']) {
    const list = values['files-from'] === '-' ? 0 : values['files-from'];
    const found = packagesOf(readFileList(list, values.base));
    dirs.push(...found.dirs);
    errors.push(...found.errors);
  }
  const runtime = [];
  if (values.pkg) {
    const bundled = pkgBundleInputs(values.pkg);
    const found = packagesOf([...(await pkgFiles(values.pkg)), ...bundled.files]);
    const { dirs: pkgDirs, appendix } = await pkgRuntime(values.pkg);
    dirs.push(...found.dirs, ...pkgDirs);
    errors.push(...bundled.errors, ...found.errors);
    runtime.push(appendix);
  }
  const { packages, appendices, errors: packageErrors } = describePackages(dirs);
  errors.push(...packageErrors);
  if (errors.length) {
    console.error(`Can't write the license notices for ${values.title}:`);
    for (const e of errors) console.error(`  ${e}`);
    process.exit(1);
  }
  for (const file of values.append) appendices.push({ text: readFileSync(file, 'utf8') });
  writeFileSync(values.out, renderNotices(values.title, packages, [...runtime, ...appendices]));
  console.log(`Wrote the license notices for ${packages.length} packages to ${values.out}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
