const packageName = process.env.npm_package_name;
const hasNativeBinaries = packageName === '@appland/appmap' || packageName === '@appland/scanner';

let commitMessage = `chore(release): ${packageName} \${nextRelease.version} [skip ci]\n\n\${nextRelease.notes}`;

if (hasNativeBinaries) {
  // Don't include the [skip ci] in the commit message. Otherwise the native binaries build
  // will not execute.
  commitMessage = commitMessage.replace(/\s\[skip ci\]/, '');
}

const plugins = [
  [
    '@semantic-release/commit-analyzer',
    {
      preset: 'angular',
      releaseRules: [
        {
          type: 'feature',
          release: 'minor',
        },
      ],
    },
  ],
  '@semantic-release/release-notes-generator',
  '@semantic-release/changelog',
  [
    '@google/semantic-release-replace-plugin',
    {
      replacements: [
        {
          files: ['package.json'],
          from: /(?<="version":\s*").*(?=")/,
          to: '${nextRelease.version}',
          countMatches: true,
          results: [
            {
              file: 'package.json',
              hasChanged: true,
              numMatches: 1,
              numReplacements: 1,
            },
          ],
        },
      ],
    },
  ],
  [
    '@semantic-release/exec',
    {
      publishCmd: 'yarn build',
    },
  ],
  [
    '@semantic-release/git',
    {
      message: commitMessage,
    },
  ],
];

// Note: GitHub releases for native packages are created by the build-native workflow,
// after all binaries are attached, to avoid a race condition where clients see the
// release without binaries. Semantic-release only creates the git tag.

plugins.push([
  '@semantic-release/exec',
  {
    // Authenticates through npm trusted publishing (OIDC); see the release job in main.yml.
    publishCmd: 'yarn npm publish --provenance',
  },
]);

module.exports = {
  branches: ['main'],
  plugins,
  extends: 'semantic-release-monorepo',
};
