module.exports = {
  extends: ['../../eslintrc.js'],
  ignorePatterns: ['.eslintrc.cjs'],
  // Resolve the parser from this package so it uses the same TypeScript as
  // the @typescript-eslint plugin; the root's TypeScript may be newer.
  parser: '@typescript-eslint/parser',
  parserOptions: {
    tsconfigRootDir: __dirname,
    project: ['./tsconfig.json'],
  },
};
