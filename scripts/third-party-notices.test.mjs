// Tests for scripts/third-party-notices.mjs. Run with `yarn test:scripts` (node --test).

import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { createRequire } from 'node:module';

import {
  chooseLicense,
  describePackages,
  describePackage,
  isWorkspace,
  npmSource,
  packagesOf,
  pkgBundleInputs,
  pkgFiles,
  renderNotices,
} from './third-party-notices.mjs';

const require = createRequire(import.meta.url);

let root;

// What the script does with --files-from.
const collectPackages = (files, options) => {
  const found = packagesOf(files);
  const described = describePackages(found.dirs, options);
  return { ...described, errors: [...found.errors, ...described.errors] };
};

const write = (relative, content) => {
  const file = path.join(root, ...relative.split('/'));
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content));
  return file;
};

const pkg = (dir, manifest, files = {}) => {
  write(`${dir}/package.json`, manifest);
  for (const [name, content] of Object.entries(files)) write(`${dir}/${name}`, content);
  return path.join(root, ...dir.split('/'));
};

beforeEach(() => {
  root = mkdtempSync(path.join(tmpdir(), 'third-party-notices-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('chooseLicense', () => {
  it('accepts an allowed license', () => {
    assert.equal(chooseLicense('MIT'), 'MIT');
  });

  it('rejects a license that is not allowed', () => {
    assert.equal(chooseLicense('GPL-3.0-only'), undefined);
  });

  it('picks the first allowed alternative', () => {
    assert.equal(chooseLicense('(MPL-2.0 OR Apache-2.0)'), 'Apache-2.0');
    assert.equal(chooseLicense('MIT OR Apache-2.0'), 'MIT');
  });

  it('needs every part of a conjunction to be allowed', () => {
    assert.equal(chooseLicense('(MIT AND Zlib)'), 'MIT AND Zlib');
    assert.equal(chooseLicense('MIT AND GPL-3.0-only'), undefined);
  });

  it('does not accept license exceptions unseen', () => {
    assert.equal(chooseLicense('Apache-2.0 WITH LLVM-exception'), undefined);
  });

  it('throws on an expression it cannot parse', () => {
    assert.throws(() => chooseLicense('MIT +'), /can't parse/);
    assert.throws(() => chooseLicense('(MIT'), /can't parse/);
  });
});

describe('npmSource', () => {
  it('links to the registry tarball, including for scoped packages', () => {
    assert.equal(
      npmSource('left-pad', '1.3.0'),
      'https://registry.npmjs.org/left-pad/-/left-pad-1.3.0.tgz'
    );
    assert.equal(
      npmSource('@scope/thing', '2.0.0'),
      'https://registry.npmjs.org/@scope/thing/-/thing-2.0.0.tgz'
    );
  });
});

describe('isWorkspace', () => {
  const packages = path.join(import.meta.dirname, '..', 'packages');

  it('matches the workspaces', () => {
    assert.equal(isWorkspace(path.join(packages, 'cli')), true);
  });

  it('does not match the packages installed in a workspace', () => {
    assert.equal(isWorkspace(path.join(packages, 'cli', 'node_modules', 'a')), false);
    assert.equal(isWorkspace(path.join(packages, 'cli', 'node_modules', '@s', 'a')), false);
  });
});

describe('describePackage', () => {
  it('reads the license and the license and notice files', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.0', license: 'Apache-2.0' },
      {
        LICENSE: 'Apache text',
        NOTICE: 'Notice text',
        'README.md': 'readme',
        'license-update.mjs': 'code',
      }
    );
    const p = describePackage(dir, []);
    assert.deepEqual(p.errors, []);
    assert.equal(p.chosen, 'Apache-2.0');
    assert.deepEqual(p.texts, ['Apache text', 'Notice text']);
  });

  it('fills in the license template when a package ships only a NOTICE file', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.0', license: 'MIT' },
      { NOTICE: 'Notice text' }
    );
    assert.match(describePackage(dir, []).errors[0], /a@1\.0\.0: no license file/);
    const p = describePackage(dir, [{ name: 'a', copyright: 'Copyright (c) 2020 Somebody' }]);
    assert.deepEqual(p.errors, []);
    assert.match(p.texts[0], /^MIT License\n\nCopyright \(c\) 2020 Somebody\n/);
    assert.equal(p.texts[1], 'Notice text');
  });

  it('lists the sources an override adds after the npm tarball', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.0', license: 'MIT' },
      { LICENSE: 'text' }
    );
    const p = describePackage(dir, [
      { name: 'a', version: '1.0.0', sources: ['https://example.com/a'] },
    ]);
    assert.deepEqual(p.errors, []);
    assert.deepEqual(p.sources, [npmSource('a', '1.0.0'), 'https://example.com/a']);
  });

  it('reports an override checked against another version', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.1', license: 'MIT' },
      { LICENSE: 'text' }
    );
    const p = describePackage(dir, [{ name: 'a', version: '1.0.0', sources: [] }]);
    assert.match(p.errors[0], /a@1\.0\.1: the OVERRIDES entry is for 1\.0\.0/);
  });

  it('understands the deprecated licenses array', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.0', licenses: [{ type: 'MIT', url: 'http://example.com' }] },
      { LICENSE: 'text' }
    );
    assert.equal(describePackage(dir, []).chosen, 'MIT');
  });

  it('reports a package without a license file', () => {
    const dir = pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' });
    assert.match(describePackage(dir, []).errors[0], /a@1\.0\.0: no license file/);
  });

  it('fills in the license template from an override', () => {
    const dir = pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' });
    const p = describePackage(dir, [{ name: /^a$/, copyright: 'Copyright (c) 2020 Somebody' }]);
    assert.deepEqual(p.errors, []);
    assert.match(
      p.texts[0],
      /^MIT License\n\nCopyright \(c\) 2020 Somebody\n\nPermission is hereby granted/
    );
  });

  it('puts the copyright line on top of a template with no place for it', () => {
    const dir = pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'Apache-2.0' });
    const p = describePackage(dir, [{ name: 'a', copyright: 'Copyright 2020 Somebody' }]);
    assert.deepEqual(p.errors, []);
    assert.match(p.texts[0], /^Copyright 2020 Somebody\n\n\s*Apache License\n/);
  });

  it('uses a template as it is for a license with no copyright holder', () => {
    const dir = pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'CC0-1.0' });
    const p = describePackage(dir, [{ name: 'a', copyright: null }]);
    assert.deepEqual(p.errors, []);
    assert.match(p.texts[0], /^Creative Commons Legal Code\n\nCC0 1\.0 Universal/);
    const mit = pkg('node_modules/b', { name: 'b', version: '1.0.0', license: 'MIT' });
    assert.match(
      describePackage(mit, [{ name: 'b', copyright: null }]).errors[0],
      /no usable template/
    );
  });

  it('takes the license from an override', () => {
    const dir = pkg('node_modules/a', { name: 'a', version: '1.0.0' }, { license: 'text' });
    assert.match(describePackage(dir, []).errors[0], /no license declared/);
    assert.equal(describePackage(dir, [{ name: 'a', license: 'MIT' }]).chosen, 'MIT');
  });

  it('reports a license that is not allowed', () => {
    const dir = pkg(
      'node_modules/a',
      { name: 'a', version: '1.0.0', license: 'GPL-3.0-only' },
      { LICENSE: 'text' }
    );
    assert.match(describePackage(dir, []).errors[0], /license GPL-3.0-only is not allowed/);
  });
});

describe('collectPackages', () => {
  it('maps each file to the innermost package around it, once', () => {
    pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' }, { LICENSE: 'a' });
    pkg(
      'node_modules/a/node_modules/b',
      { name: 'b', version: '2.0.0', license: 'ISC' },
      { LICENSE: 'b' }
    );
    // A module-type marker is not a package.
    write('node_modules/a/dist/esm/package.json', { type: 'module' });
    const files = [
      write('node_modules/a/index.js', ''),
      write('node_modules/a/dist/esm/index.js', ''),
      write('node_modules/a/node_modules/b/lib/index.js', ''),
    ];
    const { packages, errors } = collectPackages(files, { overrides: [], exclude: () => false });
    assert.deepEqual(errors, []);
    assert.deepEqual(
      packages.map((p) => `${p.name}@${p.version}`),
      ['a@1.0.0', 'b@2.0.0']
    );
  });

  it('lists a package version installed in several places once', () => {
    pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' }, { LICENSE: 'a' });
    pkg(
      'packages/ours/node_modules/a',
      { name: 'a', version: '1.0.0', license: 'MIT' },
      { LICENSE: 'a' }
    );
    const files = [
      write('node_modules/a/index.js', ''),
      write('packages/ours/node_modules/a/index.js', ''),
    ];
    const { packages } = collectPackages(files, { overrides: [], exclude: () => false });
    assert.deepEqual(
      packages.map((p) => `${p.name}@${p.version}`),
      ['a@1.0.0']
    );
  });

  it("doesn't count a package for its package.json alone", () => {
    pkg('node_modules/@types/a', { name: '@types/a', version: '1.0.0' });
    const { packages, errors } = collectPackages(
      [path.join(root, 'node_modules/@types/a/package.json')],
      {
        overrides: [],
        exclude: () => false,
      }
    );
    assert.deepEqual(errors, []);
    assert.deepEqual(packages, []);
  });

  it('leaves out excluded packages', () => {
    const ours = pkg('packages/ours', { name: 'ours', version: '1.0.0' });
    pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' }, { LICENSE: 'a' });
    const files = [write('packages/ours/src/index.js', ''), write('node_modules/a/index.js', '')];
    const { packages } = collectPackages(files, { overrides: [], exclude: (dir) => dir === ours });
    assert.deepEqual(
      packages.map((p) => p.name),
      ['a']
    );
  });

  it('does not look for a package beyond node_modules or a workspace root', () => {
    write('package.json', { name: 'outer', version: '1.0.0' });
    write('repo/package.json', { name: 'root', workspaces: ['packages/*'] });
    const files = [write('node_modules/.bin/tool', ''), write('repo/scripts/build.js', '')];
    const { packages, errors } = collectPackages(files, { overrides: [], exclude: () => false });
    assert.deepEqual(packages, []);
    assert.equal(errors.length, 2);
    assert.match(errors[0], /tool: not inside a package/);
  });

  it('collects the problems of every package', () => {
    pkg('node_modules/a', { name: 'a', version: '1.0.0', license: 'MIT' });
    pkg(
      'node_modules/b',
      { name: 'b', version: '1.0.0', license: 'GPL-3.0-only' },
      { LICENSE: 'b' }
    );
    const files = [write('node_modules/a/index.js', ''), write('node_modules/b/index.js', '')];
    const { errors } = collectPackages(files, { overrides: [], exclude: () => false });
    assert.equal(errors.length, 2);
  });
});

describe('pkgBundleInputs', () => {
  it('reads the lists of bundled files that package.json names', () => {
    pkg('app', {
      name: 'app',
      version: '1.0.0',
      thirdPartyNotices: { bundleInputs: ['built/inputs.txt'] },
    });
    write('app/built/inputs.txt', '../node_modules/a/index.js\nsrc/view.js\n');
    assert.deepEqual(pkgBundleInputs(path.join(root, 'app/built/cli.js')), {
      files: [path.join(root, 'node_modules/a/index.js'), path.join(root, 'app/src/view.js')],
      errors: [],
    });
  });

  it('reports a missing list', () => {
    pkg('app', {
      name: 'app',
      version: '1.0.0',
      thirdPartyNotices: { bundleInputs: ['built/inputs.txt'] },
    });
    const { errors } = pkgBundleInputs(path.join(root, 'app/built/cli.js'));
    assert.match(errors[0], /built\/inputs\.txt is missing/);
  });

  it('finds nothing when package.json names no lists', () => {
    pkg('app', { name: 'app', version: '1.0.0' });
    assert.deepEqual(pkgBundleInputs(path.join(root, 'app/built/cli.js')), {
      files: [],
      errors: [],
    });
  });
});

describe('pkgFiles', () => {
  // Runs pkg's real walker, so this checks what the notices rely on it for.
  it('lists the files pkg would pack', async () => {
    pkg(
      'app',
      {
        name: 'app',
        version: '1.0.0',
        dependencies: { used: '*', declared: '*' },
      },
      { 'index.js': "require('used');" }
    );
    pkg(
      'app/node_modules/used',
      {
        name: 'used',
        version: '1.0.0',
        peerDependencies: { 'loaded-peer': '*', 'unused-peer': '*' },
      },
      {
        'index.js': "try { require('loaded-peer'); } catch {}",
      }
    );
    pkg('app/node_modules/declared', { name: 'declared', version: '1.0.0' }, { 'index.js': '' });
    pkg(
      'app/node_modules/loaded-peer',
      { name: 'loaded-peer', version: '1.0.0' },
      { 'index.js': '' }
    );
    pkg(
      'app/node_modules/unused-peer',
      { name: 'unused-peer', version: '1.0.0' },
      { 'index.js': '' }
    );
    mkdirSync(path.join(root, 'app/node_modules/@yao-pkg'));
    symlinkSync(
      path.dirname(require.resolve('@yao-pkg/pkg/package.json')),
      path.join(root, 'app/node_modules/@yao-pkg/pkg')
    );

    const files = await pkgFiles(path.join(root, 'app/index.js'));
    const { dirs } = packagesOf(files);
    assert.deepEqual(dirs.map((d) => path.relative(root, d)).sort(), [
      'app',
      'app/node_modules/declared',
      'app/node_modules/loaded-peer',
      'app/node_modules/used',
    ]);
  });
});

describe('describePackages', () => {
  it('collects the notices files that packages ship, ours included', () => {
    const ours = pkg(
      'packages/ours',
      { name: 'ours', version: '1.0.0' },
      {
        'THIRD_PARTY_NOTICES.txt': 'vendored notices',
      }
    );
    const theirs = pkg(
      'node_modules/a',
      { name: 'a', version: '2.0.0', license: 'MIT' },
      { LICENSE: 'a', 'ThirdPartyNoticeText.txt': 'their notices' }
    );
    const { packages, appendices } = describePackages([ours, theirs], {
      overrides: [],
      exclude: (dir) => dir === ours,
    });
    assert.deepEqual(
      packages.map((p) => p.name),
      ['a']
    );
    assert.deepEqual(appendices, [
      {
        heading: 'The following notices come with a 2.0.0 (ThirdPartyNoticeText.txt):',
        text: 'their notices',
      },
      {
        heading: 'The following notices come with ours 1.0.0 (THIRD_PARTY_NOTICES.txt):',
        text: 'vendored notices',
      },
    ]);
  });
});

describe('renderNotices', () => {
  const entry = (name, license, texts, chosen = license) => ({
    name,
    version: '1.0.0',
    license,
    chosen,
    texts,
    sources: [npmSource(name, '1.0.0')],
  });

  it('lists each package with its license and source', () => {
    const text = renderNotices('the things', [
      entry('dompurify', '(MPL-2.0 OR Apache-2.0)', ['x'], 'Apache-2.0'),
      entry('pako', '(MIT AND Zlib)', ['y'], 'MIT AND Zlib'),
    ]);
    assert.match(text, /^The third-party software included in the things is listed below/m);
    assert.match(text, /^ {2}License: \(MIT AND Zlib\)$/m);
    assert.match(
      text,
      /^dompurify 1\.0\.0\n {2}License: \(MPL-2\.0 OR Apache-2\.0\), used under Apache-2\.0\n {2}Source: https:\/\/registry\.npmjs\.org\/dompurify\/-\/dompurify-1\.0\.0\.tgz$/m
    );
  });

  it('prints each distinct license text once, under the packages it applies to', () => {
    const text = renderNotices('the things', [
      entry('a', 'MIT', ['MIT text\r\nCopyright A']),
      entry('b', 'MIT', ['MIT  text\nCopyright A\n']),
      entry('c', 'ISC', ['ISC text']),
    ]);
    assert.equal(text.split('MIT text').length, 2);
    assert.match(text, /applies to:\n {2}a@1\.0\.0\n {2}b@1\.0\.0\n\nMIT text\nCopyright A\n/);
    assert.match(text, /applies to:\n {2}c@1\.0\.0\n\nISC text\n/);
  });

  it('ends with the appendices, as they are', () => {
    const text = renderNotices(
      'the things',
      [entry('a', 'MIT', ['MIT text'])],
      [{ heading: 'The following notices come with b:', text: 'B notices\r\n' }, { text: 'More\n' }]
    );
    assert.match(text, /Notices that came with some of it follow at the end\./);
    assert.match(
      text,
      /\nMIT text\n\n=+\n\nThe following notices come with b:\n\nB notices\n\n=+\n\nMore\n$/
    );
  });

  it('wraps the introduction', () => {
    const text = renderNotices(
      'A rather long title that pushes the introduction past the margin',
      []
    );
    assert.ok(text.split('\n').every((line) => line.length <= 78));
  });
});
