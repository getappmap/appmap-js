# [@appland/scanner-v1.94.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.93.1...@appland/scanner-v1.94.0) (2026-12-08)


### Features

* **scanner:** Find deprecated crypto algorithms in call event labels ([8719deb](https://github.com/getappmap/appmap-js/commit/8719deb97c6b5a7c9e96f1b34dd18612416defc0))
* **scanner:** Flag deprecated digests in signatures and certificates ([2650e18](https://github.com/getappmap/appmap-js/commit/2650e18526669405594aff6141ef66e014fb837f))

# [@appland/scanner-v1.93.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.93.0...@appland/scanner-v1.93.1) (2026-12-07)


### Bug Fixes

* Link each package's npm page to its source repository ([e7b3553](https://github.com/getappmap/appmap-js/commit/e7b3553ed69a8b5871f0212555df491daf3ecc52))

# [@appland/scanner-v1.93.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.92.1...@appland/scanner-v1.93.0) (2026-12-01)


### Features

* **scanner:** Report stack traces against the TypeScript sources ([b0e8aa9](https://github.com/getappmap/appmap-js/commit/b0e8aa9b7280a1ccd7df2cda58d0fddeee0ceda1))

# [@appland/scanner-v1.92.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.92.0...@appland/scanner-v1.92.1) (2026-11-24)


### Bug Fixes

* **scanner:** scan --watch accepts an --appmap-dir that doesn't exist yet ([9a94110](https://github.com/getappmap/appmap-js/commit/9a94110779863f9dd9b3c43bb9eba1e3f1b4e464))

# [@appland/scanner-v1.92.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.91.3...@appland/scanner-v1.92.0) (2026-10-30)


### Features

* Require Node 22 ([d4d97f8](https://github.com/getappmap/appmap-js/commit/d4d97f85e184ea5c799851718fa973da1d0baa7e))

# [@appland/scanner-v1.91.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.91.2...@appland/scanner-v1.91.3) (2026-09-18)


### Bug Fixes

* skip building fsevents on non-macOS npm/npx installs ([e1e675b](https://github.com/getappmap/appmap-js/commit/e1e675bc6e609936db2eabd0543f84e4637896ee))

# [@appland/scanner-v1.91.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.91.1...@appland/scanner-v1.91.2) (2026-08-10)


### Bug Fixes

* rename scanner telemetry fields for consistent terminology ([05b1f05](https://github.com/getappmap/appmap-js/commit/05b1f052dbb6c597a7993464b3572a38a37121dd))

# [@appland/scanner-v1.91.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.91.0...@appland/scanner-v1.91.1) (2026-07-27)


### Bug Fixes

* **scanner:** exclude source maps from pkg binary ([fe367a2](https://github.com/getappmap/appmap-js/commit/fe367a2a59bc56ac15aab5fa69173483d122ba57))

# [@appland/scanner-v1.91.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.90.1...@appland/scanner-v1.91.0) (2026-07-06)


### Bug Fixes

* **scanner:** dedupe findings report by hash_v2 ([5c129ab](https://github.com/getappmap/appmap-js/commit/5c129abcaa3d707a348d6ec824a49789fcebd839))
* **scanner:** don't let the scan progress timer block process exit ([e6a8a3c](https://github.com/getappmap/appmap-js/commit/e6a8a3ca638da7d1c9506476bb2b4bc1d1d04178))


### Features

* **scanner:** add new/resolved finding deltas to scan:completed ([a9b5e10](https://github.com/getappmap/appmap-js/commit/a9b5e1013af8c685c065f3f78387a56a1d8713d0))

# [@appland/scanner-v1.90.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.90.0...@appland/scanner-v1.90.1) (2026-07-01)


### Bug Fixes

* Restore backward compatibility down to macOS 11.0 ([76dfbf2](https://github.com/getappmap/appmap-js/commit/76dfbf2df1ee0c566b0ef658c4f0ffa263fa2c03))

# [@appland/scanner-v1.90.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.89.1...@appland/scanner-v1.90.0) (2026-06-24)


### Features

* **scanner:** revive enriched scan:completed telemetry (watch mode) ([4dd20b1](https://github.com/getappmap/appmap-js/commit/4dd20b1c124dbb00badc21cd44afcb0d7ae3fd67))

# [@appland/scanner-v1.89.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.89.0...@appland/scanner-v1.89.1) (2026-03-04)


### Bug Fixes

* **native:** build Linux binaries against GLIBC 2.28 for RHEL 8 compatibility ([3da2b87](https://github.com/getappmap/appmap-js/commit/3da2b8766d12f6ccd4bb6631c7f2918e042efd3a))

# [@appland/scanner-v1.89.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.88.3...@appland/scanner-v1.89.0) (2025-10-30)


### Features

* Add new telemetry properties to CLI and scanner ([a66ef1e](https://github.com/getappmap/appmap-js/commit/a66ef1ecdc4ca993d7440795f8ae20e0343cde17))

# [@appland/scanner-v1.88.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.88.2...@appland/scanner-v1.88.3) (2025-10-09)


### Bug Fixes

* Make sure application insights telemetry quits gracefully ([a5ffd12](https://github.com/getappmap/appmap-js/commit/a5ffd12333561be117254587ace8f32553e00983))

# [@appland/scanner-v1.88.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.88.1...@appland/scanner-v1.88.2) (2025-10-07)


### Bug Fixes

* **scanner:** Update to @appland/telemetry ([1672e65](https://github.com/getappmap/appmap-js/commit/1672e651d5119d5779c797f8013b079d9087fc81))

# [@appland/scanner-v1.88.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.88.0...@appland/scanner-v1.88.1) (2025-05-22)


### Bug Fixes

* Update pkg dependency to use patched version ([173c58a](https://github.com/getappmap/appmap-js/commit/173c58a027ef1ab9b3fa81bfc9986af3dfc662a2))

# [@appland/scanner-v1.88.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.87.1...@appland/scanner-v1.88.0) (2024-08-16)


### Features

* Remove unused @appland/client commands ([a54f352](https://github.com/getappmap/appmap-js/commit/a54f3521dd6eea9336dc4265123bd726869491e8))

# [@appland/scanner-v1.87.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.87.0...@appland/scanner-v1.87.1) (2024-07-25)


### Bug Fixes

* conditionally create sql_warnings.txt ([737f59f](https://github.com/getappmap/appmap-js/commit/737f59f323b3c9300bc6985cb179fa7264c8f7fd))

# [@appland/scanner-v1.87.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.86.0...@appland/scanner-v1.87.0) (2024-04-30)


### Features

* Build scanner binary packages with Node 18 ([37c939b](https://github.com/getappmap/appmap-js/commit/37c939b7b3e19a098bfe81d2e5a66bacb413f6e3))

# [@appland/scanner-v1.86.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.85.0...@appland/scanner-v1.86.0) (2023-12-28)


### Features

* Update @appland/client in @appland/appmap ([953872f](https://github.com/getappmap/appmap-js/commit/953872f398b856348a5897929a08f0e695a5ec81))

# [@appland/scanner-v1.85.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.84.1...@appland/scanner-v1.85.0) (2023-12-28)


### Features

* Scanner rule for unfulfilled promises ([df6afe8](https://github.com/getappmap/appmap-js/commit/df6afe8e2cbc1f677ad1313309fb365971806204)), closes [#1477](https://github.com/getappmap/appmap-js/issues/1477)

# [@appland/scanner-v1.84.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.84.0...@appland/scanner-v1.84.1) (2023-11-08)


### Bug Fixes

* Catch and report errors that occur in the matcher function ([b558170](https://github.com/getappmap/appmap-js/commit/b558170aa49c3b874c5b46f504a1db1a0120bacb))

# [@appland/scanner-v1.84.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.83.1...@appland/scanner-v1.84.0) (2023-11-07)


### Features

* Update @appland/openapi to 1.7.0 ([1718173](https://github.com/getappmap/appmap-js/commit/17181733221e46a371266b6b3d9c18966b4db099))

# [@appland/scanner-v1.83.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.83.0...@appland/scanner-v1.83.1) (2023-10-02)


### Bug Fixes

* Export primary types ([5b845d6](https://github.com/getappmap/appmap-js/commit/5b845d60bf3a200e98f29011f8084468bb0e5f43))

# [@appland/scanner-v1.83.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.82.1...@appland/scanner-v1.83.0) (2023-09-01)


### Features

* Clean up telemetry ([c7d0a92](https://github.com/getappmap/appmap-js/commit/c7d0a928661351bc10e51c0531689caa3ff98b1f))

# [@appland/scanner-v1.82.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.82.0...@appland/scanner-v1.82.1) (2023-08-25)


### Bug Fixes

* Ensure that AppMaps are un-marked as being scanned ([e051d8d](https://github.com/getappmap/appmap-js/commit/e051d8db4e7d7b6b8ad8420573f0f02939d9e3bc))

# [@appland/scanner-v1.82.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.81.1...@appland/scanner-v1.82.0) (2023-08-11)


### Bug Fixes

* Fix caching of unparseable SQL ([e81db08](https://github.com/getappmap/appmap-js/commit/e81db08d6f6a7b661f77aa3aead5e800e15a7358))


### Features

* Analyze in worker threads ([612da06](https://github.com/getappmap/appmap-js/commit/612da06532e765469094aaeaaf614a52e75e46d2))

# [@appland/scanner-v1.81.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.81.0...@appland/scanner-v1.81.1) (2023-08-11)


### Bug Fixes

* Specify node version requirements for user-facing packages ([ca55a25](https://github.com/getappmap/appmap-js/commit/ca55a256e5fb79b990eff87a753980de549a4b88))

# [@appland/scanner-v1.81.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.80.2...@appland/scanner-v1.81.0) (2023-08-09)


### Features

* Move scanner logging behind verbose() flag ([2df8863](https://github.com/getappmap/appmap-js/commit/2df88632d4a97d4b65cadf83b9c11ec701d7e6fb))
* Refactor types into index.ts ([322596b](https://github.com/getappmap/appmap-js/commit/322596bbc8492dd032a4c47e62c5d730f4596e56))

# [@appland/scanner-v1.80.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.80.1...@appland/scanner-v1.80.2) (2023-07-20)


### Bug Fixes

* Bump version ([aa73cc2](https://github.com/getappmap/appmap-js/commit/aa73cc25a271d83c3334c501ca2f9c722a130327))

# [@appland/scanner-v1.80.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.80.0...@appland/scanner-v1.80.1) (2023-07-20)


### Bug Fixes

* Prevent `git status` from potentially hanging ([41f4a08](https://github.com/getappmap/appmap-js/commit/41f4a087d382e1f3ef7d942c4dd83df1cd75585f))

# [@appland/scanner-v1.80.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.79.0...@appland/scanner-v1.80.0) (2023-07-19)


### Bug Fixes

* Make sure to not process the same appmap multiple times ([da0a0d8](https://github.com/getappmap/appmap-js/commit/da0a0d8826844b4bd92bb671a3ea1b74a5563cb1))


### Features

* upgrade @appland/models to 2.6.3 ([6e31f9c](https://github.com/getappmap/appmap-js/commit/6e31f9cc179ac0edfcde2861b937cd104ed4c687))

# [@appland/scanner-v1.79.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.78.0...@appland/scanner-v1.79.0) (2023-06-23)


### Features

* Modified dates on Finding ([b67d766](https://github.com/getappmap/appmap-js/commit/b67d766722f7d9101f295c7e5fddad5b83e9e032))

# [@appland/scanner-v1.78.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.77.2...@appland/scanner-v1.78.0) (2023-06-02)


### Features

* user can save filter settings ([763c246](https://github.com/getappmap/appmap-js/commit/763c246297d1a1c6516577d9a6d4f49295c36b70))

# [@appland/scanner-v1.77.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.77.1...@appland/scanner-v1.77.2) (2023-05-24)


### Bug Fixes

* Consistently check queue.idle before queue.drain ([41d6e24](https://github.com/getappmap/appmap-js/commit/41d6e246dbc3665a70c7eed17104872a508d2d2a))

# [@appland/scanner-v1.77.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.77.0...@appland/scanner-v1.77.1) (2023-04-29)


### Bug Fixes

* Update @appland/models in scanner ([00ea775](https://github.com/getappmap/appmap-js/commit/00ea775592ff42290ef35192bf98a10fc1cbd077))

# [@appland/scanner-v1.77.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.8...@appland/scanner-v1.77.0) (2023-04-28)


### Features

* Provide a global handler for SQL parse errors ([9f3a920](https://github.com/getappmap/appmap-js/commit/9f3a920347f7b29f07bfc2cdae33119edd62f5aa))

# [@appland/scanner-v1.76.8](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.7...@appland/scanner-v1.76.8) (2023-03-10)


### Bug Fixes

* Update latest ARM release ([4e29c9a](https://github.com/getappmap/appmap-js/commit/4e29c9a392c7fcdd391efd96509539d0afd00e03))

# [@appland/scanner-v1.76.7](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.6...@appland/scanner-v1.76.7) (2023-03-02)


### Bug Fixes

* Resolve an issue with arm64 binaries ([e79f7ed](https://github.com/getappmap/appmap-js/commit/e79f7ed0975120da99d70df9519480bdb5a1cee1))

# [@appland/scanner-v1.76.6](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.5...@appland/scanner-v1.76.6) (2023-02-25)


### Bug Fixes

* update internal dependencies for sequence diagram release ([4f6ddeb](https://github.com/getappmap/appmap-js/commit/4f6ddebedf3ecdfb18429ddca5a117e91498bc5c))

# [@appland/scanner-v1.76.5](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.4...@appland/scanner-v1.76.5) (2023-02-24)


### Bug Fixes

* Remove http-dependent code from openapi ([2cae20f](https://github.com/getappmap/appmap-js/commit/2cae20f6cc0ca72123c2288178d1f7a234099cc5))
* Update minimatch version to match appmap ([2720750](https://github.com/getappmap/appmap-js/commit/2720750d1e3b95c83c4e86a489636267397a9c11))

# [@appland/scanner-v1.76.4](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.3...@appland/scanner-v1.76.4) (2023-02-24)


### Bug Fixes

* Release notarized Mac OS binaries ([f13e619](https://github.com/getappmap/appmap-js/commit/f13e619648903dbb1989a72c64aab65aa1adf8dc))

# [@appland/scanner-v1.76.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.2...@appland/scanner-v1.76.3) (2023-02-23)


### Bug Fixes

* Include node entitlements during codesign ([f870eed](https://github.com/getappmap/appmap-js/commit/f870eed52907604b93ae5f049283243209ace1ba))

# [@appland/scanner-v1.76.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.1...@appland/scanner-v1.76.2) (2023-02-22)


### Bug Fixes

* Include contributor counts in `scan` ([1c5de40](https://github.com/getappmap/appmap-js/commit/1c5de40410ae2e1794509fb29e9ba128eaac18c0))
* Report git state ([a5d3797](https://github.com/getappmap/appmap-js/commit/a5d3797815b283ed114a57351067ed911ca36fa2))

# [@appland/scanner-v1.76.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.76.0...@appland/scanner-v1.76.1) (2023-02-16)


### Bug Fixes

* Codesign and notarize MacOS binaries ([d7303d7](https://github.com/getappmap/appmap-js/commit/d7303d7169c9dfffe08f6cde7b8d9a5daed2e069))
* Write binary hashes after code signing ([394e545](https://github.com/getappmap/appmap-js/commit/394e545abae6cfc9bfd814a5ec80da220966e2bc))

# [@appland/scanner-v1.76.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.75.1...@appland/scanner-v1.76.0) (2023-02-13)


### Features

* Show a warning when watch scanning fails ([19e782c](https://github.com/getappmap/appmap-js/commit/19e782c4ab4571b428c98c4b2a3957fac5d57c93))

# [@appland/scanner-v1.75.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.75.0...@appland/scanner-v1.75.1) (2023-02-01)


### Bug Fixes

* Upgrade @appland/models to v2.0.0 ([68dea5a](https://github.com/getappmap/appmap-js/commit/68dea5a0a0e313d6067acfda99281a0194b2d353))

# [@appland/scanner-v1.75.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.6...@appland/scanner-v1.75.0) (2023-01-18)


### Features

* Report env var names ([6264cb6](https://github.com/getappmap/appmap-js/commit/6264cb6c73927a90fc350bfb1531d3a8dd97df69))

# [@appland/scanner-v1.74.6](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.5...@appland/scanner-v1.74.6) (2023-01-09)


### Bug Fixes

* Scan-watching directories on other than the current drive ([8cd131a](https://github.com/getappmap/appmap-js/commit/8cd131ae99ba649a710fff1ae41ef16aa3b2d4b0))

# [@appland/scanner-v1.74.5](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.4...@appland/scanner-v1.74.5) (2023-01-09)


### Bug Fixes

* Fix a bug preventing 'Update in GET request' rule from working ([efd7d60](https://github.com/getappmap/appmap-js/commit/efd7d609361e79ef51d14e07c82e99e942e0c998))

# [@appland/scanner-v1.74.4](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.3...@appland/scanner-v1.74.4) (2023-01-04)


### Bug Fixes

* Make sure telemetry event aggregation doesn't prevent exit ([41b19ba](https://github.com/getappmap/appmap-js/commit/41b19ba27e64042b8e1b4757d41ee548c2710c9e))
* Make sure to watch the correct directory in the scanner ([8f6f96a](https://github.com/getappmap/appmap-js/commit/8f6f96a5f79d0feaf0064a7ee363e82c1b7dfe22))

# [@appland/scanner-v1.74.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.2...@appland/scanner-v1.74.3) (2022-12-21)


### Bug Fixes

* Examine errors based on error code instead of error message ([f2c15e8](https://github.com/getappmap/appmap-js/commit/f2c15e8e0b2dfce270fc3d92c2bd64fa775947d7))

# [@appland/scanner-v1.74.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.1...@appland/scanner-v1.74.2) (2022-12-16)


### Bug Fixes

* Don't let scanner crash on EACCES error ([e542d9b](https://github.com/getappmap/appmap-js/commit/e542d9b3270011ab1788ef95d8c8bc059c2d9d3b))

# [@appland/scanner-v1.74.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.74.0...@appland/scanner-v1.74.1) (2022-12-16)


### Bug Fixes

* Disable file watching on "ENOSPC: System limit for number of file watchers reached" ([e51b423](https://github.com/getappmap/appmap-js/commit/e51b4236384ae0ea2cde0bd79b739f7821ca30c1))
* Enable scan:completed telemetry ([6e20d73](https://github.com/getappmap/appmap-js/commit/6e20d7305fd86bd077c88f674615edb31854a11a))
* Send telemetry for scan:watcher_error:enospc and index:watcher_error:enospc ([989db4a](https://github.com/getappmap/appmap-js/commit/989db4a40db8338613afe182be25b0315df94316))

# [@appland/scanner-v1.74.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.73.1...@appland/scanner-v1.74.0) (2022-12-07)


### Features

* update @appland/client ([3305854](https://github.com/getappmap/appmap-js/commit/3305854c70b92ff62df523cce37394535d099948))

# [@appland/scanner-v1.73.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.73.0...@appland/scanner-v1.73.1) (2022-11-29)


### Bug Fixes

* Continue watching correctly after skipping files ([b5d7c2d](https://github.com/getappmap/appmap-js/commit/b5d7c2df6da78ae20b6547e0ddd23f41f20cb428))

# [@appland/scanner-v1.73.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.72.0...@appland/scanner-v1.73.0) (2022-11-28)


### Bug Fixes

* Address PR comments ([788dab4](https://github.com/getappmap/appmap-js/commit/788dab46cea2933dc0c5965f6307f5c0ef4d2873))
* sendTelemetry uses ScanResults.aggregate ([14e5bbb](https://github.com/getappmap/appmap-js/commit/14e5bbb074e4153878875a9376cbf10330baa1b4))


### Features

* Send scan:started at beginning of analysis and send data in ([76d2141](https://github.com/getappmap/appmap-js/commit/76d2141fdadabeb21f15af86f879e76ff0389237))

# [@appland/scanner-v1.72.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.7...@appland/scanner-v1.72.0) (2022-11-01)


### Features

* Generate sequence diagram ([870be30](https://github.com/getappmap/appmap-js/commit/870be30dbdc074672cc43495eebd396fd97c0184))

# [@appland/scanner-v1.71.7](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.6...@appland/scanner-v1.71.7) (2022-10-21)


### Bug Fixes

* scanner works on windows ([a2bf89f](https://github.com/getappmap/appmap-js/commit/a2bf89f7921d65bf16aee2a341c4902e4d84b6d8))

# [@appland/scanner-v1.71.6](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.5...@appland/scanner-v1.71.6) (2022-10-17)


### Bug Fixes

* fix scanner tests in windows ([e565f30](https://github.com/getappmap/appmap-js/commit/e565f30b7c4f7b43e7eb5652fc9afc58b511da2d))

# [@appland/scanner-v1.71.5](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.4...@appland/scanner-v1.71.5) (2022-10-17)


### Bug Fixes

* Fix unresolved type in Rule.Options ([f4ed63c](https://github.com/getappmap/appmap-js/commit/f4ed63ca27e7c79b8e9bdb9faf63c9b3cd10145f))

# [@appland/scanner-v1.71.4](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.3...@appland/scanner-v1.71.4) (2022-10-13)


### Bug Fixes

* Export and package types for @appland/scanner ([f0b1583](https://github.com/getappmap/appmap-js/commit/f0b15838d463806322836259ed6866353e9454d8))

# [@appland/scanner-v1.71.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.2...@appland/scanner-v1.71.3) (2022-10-11)


### Bug Fixes

* Handle appmap paths in an OS-agnostic manner in scan --watch ([cc473a8](https://github.com/getappmap/appmap-js/commit/cc473a89c60130b4b518a56b7e50f8617d88dd59))
* scan --watch works even if the appmap dir doesn't initially exist ([938bb76](https://github.com/getappmap/appmap-js/commit/938bb76d8fd827874731f4cd3258c4b9e0988a35))

# [@appland/scanner-v1.71.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.1...@appland/scanner-v1.71.2) (2022-10-04)


### Bug Fixes

* Use default configuration timestamp in scan --watch if none provided ([3d246f2](https://github.com/getappmap/appmap-js/commit/3d246f2b350af2dd14a097519ea9af6fe410e543))

# [@appland/scanner-v1.71.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.71.0...@appland/scanner-v1.71.1) (2022-10-04)


### Bug Fixes

* Limit scanning in watcher to two concurrent jobs ([3c3585b](https://github.com/getappmap/appmap-js/commit/3c3585bcca5072e1c48bb4eeafbd36ce9201b44a))


### Performance Improvements

* In scan --watch, only rescan if neccessary ([d4f0e5a](https://github.com/getappmap/appmap-js/commit/d4f0e5ae4972b30f260f7caa9e2458c4e99a73e6))

# [@appland/scanner-v1.71.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.5...@appland/scanner-v1.71.0) (2022-09-28)


### Bug Fixes

* Change to scanner config is eventual ([c4e17a3](https://github.com/getappmap/appmap-js/commit/c4e17a30fbc5eaf17f5ab3f861cfc7eb158f0628))


### Features

* AppMap creation can redirect ([e43f1f2](https://github.com/getappmap/appmap-js/commit/e43f1f219309c2b5a55529254cdeaba3aff68637))

# [@appland/scanner-v1.70.5](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.4...@appland/scanner-v1.70.5) (2022-09-27)


### Bug Fixes

* Ignore node_modules and .git when watching files ([a53e2a8](https://github.com/getappmap/appmap-js/commit/a53e2a8c0de25e0e7ae7c0515763a9f46d3bc307))
* More reliable AppMap change detection when scanning ([94a454b](https://github.com/getappmap/appmap-js/commit/94a454b14c3bea4c1c5e0cd81d75e7d919bc8e85))

# [@appland/scanner-v1.70.4](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.3...@appland/scanner-v1.70.4) (2022-09-27)


### Bug Fixes

* Add excludeTables option for too-many-joins ([ad8b97d](https://github.com/getappmap/appmap-js/commit/ad8b97d4ca47ea7a6a0c9fc31560a42351ba0b94))
* Add missing JWT algorithm docs ([328f0a7](https://github.com/getappmap/appmap-js/commit/328f0a7e14e419a843c8deb4efd7b2cc56ddad8b))

# [@appland/scanner-v1.70.3](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.2...@appland/scanner-v1.70.3) (2022-09-21)


### Bug Fixes

* Scan existing files in scan --watch ([3a3138d](https://github.com/getappmap/appmap-js/commit/3a3138d2018e0ff96eed68e1125eb99fc2cb98f1)), closes [#727](https://github.com/getappmap/appmap-js/issues/727)

# [@appland/scanner-v1.70.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.1...@appland/scanner-v1.70.2) (2022-09-19)


### Bug Fixes

* Add ora to packages/scanner dependencies ([ae3ad20](https://github.com/getappmap/appmap-js/commit/ae3ad201d53be1b76107673c75f55d6ad25efa5e))

# [@appland/scanner-v1.70.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.70.0...@appland/scanner-v1.70.1) (2022-09-05)

### Bug Fixes

- Skip bad files when running scanner on a directory
  ([d6d1e4e](https://github.com/getappmap/appmap-js/commit/d6d1e4e4eeac40424802169414b170961dfccc25))

# [@appland/scanner-v1.70.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.69.1...@appland/scanner-v1.70.0) (2022-08-31)

### Bug Fixes

- Don't attempt to destructure an undefined value
  ([b46e358](https://github.com/getappmap/appmap-js/commit/b46e358cf0fd0cc56a7f465268f87f219ab13c55))

### Features

- Add scan for presence of JWT signature verification
  ([a2b382b](https://github.com/getappmap/appmap-js/commit/a2b382bd571cfbc0fcdfa389ad382536f85eb671))
- Add scanner for usage of JWT with the `none` algorithm
  ([025ac89](https://github.com/getappmap/appmap-js/commit/025ac89f0538d5b4bfed7f36e3d09788f2a38076))

# [@appland/scanner-v1.69.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.69.0...@appland/scanner-v1.69.1) (2022-08-29)

### Bug Fixes

- Add missing dependencies
  ([97a5d02](https://github.com/getappmap/appmap-js/commit/97a5d02ff161b52200430d2123d8d9ab62037220))
- Don't attempt to resolve a remote app ID if running in watch mode
  ([8f21ff1](https://github.com/getappmap/appmap-js/commit/8f21ff1a3bc86292f70a2cd1446f682e525869aa))

# [@appland/scanner-v1.69.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.68.0...@appland/scanner-v1.69.0) (2022-08-23)

### Features

- Track specific untrusted data in unsafe deserialization rule
  ([d14fd4f](https://github.com/getappmap/appmap-js/commit/d14fd4f65fcbabfebdaf0d10dcae71dc563bc1fa))

# [@appland/scanner-v1.68.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.67.0...@appland/scanner-v1.68.0) (2022-08-19)

### Bug Fixes

- Allow rule doc to be missing
  ([85a22fc](https://github.com/getappmap/appmap-js/commit/85a22fcaf777ab3794300d3ad52057be6ace4a87))

### Features

- Enhanced breakpoints
  ([b338bc9](https://github.com/getappmap/appmap-js/commit/b338bc9c1beebf3fbc78fb57bb72e4738c0ed5e6))
- Interactive rule evaluator
  ([d0a0846](https://github.com/getappmap/appmap-js/commit/d0a08466ed0e92484a4c195c74cbb737a2cb40d6))

# [@appland/scanner-v1.67.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.66.0...@appland/scanner-v1.67.0) (2022-08-10)

### Bug Fixes

- Fix Options loading from dir-based rules
  ([f58ce49](https://github.com/getappmap/appmap-js/commit/f58ce49f22ba4d649e8886d76373cf23d6614b37))

### Features

- Ignore schema info tables in too-many-joins
  ([0cb387d](https://github.com/getappmap/appmap-js/commit/0cb387d74aa7e6edda5e24a88d07fa65b3900966))

# [@appland/scanner-v1.66.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.65.0...@appland/scanner-v1.66.0) (2022-08-08)

### Bug Fixes

- Fix rule doc
  ([b99b6ae](https://github.com/getappmap/appmap-js/commit/b99b6aec90186bef312d04fb4f4c95f9b1ee62d5))

### Features

- Add deprecated-crypto-algorithm to default rule set
  ([3034489](https://github.com/getappmap/appmap-js/commit/303448974a73637493a72bea7ab8cfb28ccc8b10))
- Detect deprecated crypto algorithm
  ([a17a537](https://github.com/getappmap/appmap-js/commit/a17a537334771a9f2cd64fa73c2396e517ff82ea))

# [@appland/scanner-v1.65.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.64.0...@appland/scanner-v1.65.0) (2022-08-08)

### Bug Fixes

- Remove an inadvenant console log
  ([5c11fc7](https://github.com/getappmap/appmap-js/commit/5c11fc77650e105f169ca0bcc4045312578e8881))

### Features

- Add unauthenticated-encryption to default rule set
  ([2e3cf92](https://github.com/getappmap/appmap-js/commit/2e3cf9298b3cfe99b489ab8b2894e913a305fdd0))
- Check for unauthenticated encryption
  ([d393951](https://github.com/getappmap/appmap-js/commit/d393951c73c4492f1e95b52a2580fde10b256ee4))

# [@appland/scanner-v1.64.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.63.0...@appland/scanner-v1.64.0) (2022-08-04)

### Features

- Command scope falls back on root events
  ([3823a1f](https://github.com/getappmap/appmap-js/commit/3823a1f686212db49b87f2995baa2103a4e007d1))

# [@appland/scanner-v1.63.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.62.2...@appland/scanner-v1.63.0) (2022-07-28)

### Features

- Include a partial stack in the finding hash
  ([7e82f8a](https://github.com/getappmap/appmap-js/commit/7e82f8a0b13a1d0927aad73be4ee126d2d4695dc))
- Populate hash_v2 on each finding
  ([04470b7](https://github.com/getappmap/appmap-js/commit/04470b7f11e764d79a22eb297d0e6882f6f89a3f))
- Summarize local report using hash_v2
  ([ffbde39](https://github.com/getappmap/appmap-js/commit/ffbde393c17f1f1572eb7653bad796d90662b943))

# [@appland/scanner-v1.62.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.62.1...@appland/scanner-v1.62.2) (2022-07-25)

### Bug Fixes

- Return proper result for job-not-cancelled
  ([f7ee5da](https://github.com/getappmap/appmap-js/commit/f7ee5da073849881c3c553f08fc2dd82bb8c7965))

# [@appland/scanner-v1.62.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.62.0...@appland/scanner-v1.62.1) (2022-07-13)

### Bug Fixes

- More reliable detection of appmap changes by scanner watch
  ([b0cc14d](https://github.com/getappmap/appmap-js/commit/b0cc14d61b7e27248975c35022a8cd4da070337b))

# [@appland/scanner-v1.62.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.61.0...@appland/scanner-v1.62.0) (2022-07-12)

### Features

- Support working directory -d arg
  ([2bd280f](https://github.com/getappmap/appmap-js/commit/2bd280fa2e6bb2d13c6bc1c578b1b78c3a62492a))
- upload command uses appmap_dir from config
  ([801b75b](https://github.com/getappmap/appmap-js/commit/801b75bf008b6188d4aacd143a1992149aafebd3))

# [@appland/scanner-v1.61.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.60.0...@appland/scanner-v1.61.0) (2022-07-11)

### Features

- Add participating events to each finding
  ([f3e8033](https://github.com/getappmap/appmap-js/commit/f3e80332833ec3305ef530d89b12763781a8c85b))

# [@appland/scanner-v1.60.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.59.2...@appland/scanner-v1.60.0) (2022-06-30)

### Features

- pass down impactDomain from Rule to Finding
  ([8755041](https://github.com/getappmap/appmap-js/commit/875504183a8517fec316b5f188d269de053ceef8))

# [@appland/scanner-v1.59.2](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.59.1...@appland/scanner-v1.59.2) (2022-06-29)

### Bug Fixes

- Use absolute paths when creating watchers
  ([afc81e0](https://github.com/getappmap/appmap-js/commit/afc81e03f1e5004288acda75c89bb61a1857c462))

# [@appland/scanner-v1.59.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.59.0...@appland/scanner-v1.59.1) (2022-06-15)

### Bug Fixes

- Upgrade @appland/models to v1.16.1
  ([7eead86](https://github.com/getappmap/appmap-js/commit/7eead8607f30299150dd08032142a3aba5770f89))

# [@appland/scanner-v1.59.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.58.0...@appland/scanner-v1.59.0) (2022-06-08)

### Features

- Always rewrite an AppMap before upload
  ([61617a9](https://github.com/getappmap/appmap-js/commit/61617a985fc3a4f6ce6dc805f7cc86e3c576264e))

# [@appland/scanner-v1.58.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.57.0...@appland/scanner-v1.58.0) (2022-06-07)

### Features

- Watch the scan config file
  ([1fde76e](https://github.com/getappmap/appmap-js/commit/1fde76ec626eecb5a9ba300bcc3c636ac6e056f6))

# [@appland/scanner-v1.57.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.56.1...@appland/scanner-v1.57.0) (2022-05-23)

### Features

- Collect scanning telemetry
  ([adc71b7](https://github.com/getappmap/appmap-js/commit/adc71b7d43ae302ac3b85b8577a01bdcfa0176ea))
- Send telemetry on scanning errors
  ([0828a8a](https://github.com/getappmap/appmap-js/commit/0828a8a5a61247ab923e2fe9b302970accd3b10d))

# [@appland/scanner-v1.56.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.56.0...@appland/scanner-v1.56.1) (2022-05-16)

### Bug Fixes

- Have scanner prune AppMaps before uploading
  ([1de9f55](https://github.com/getappmap/appmap-js/commit/1de9f55fa25668a8bfe95def458bf8d5aa7dbae3))

# [@appland/scanner-v1.56.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.55.0...@appland/scanner-v1.56.0) (2022-05-11)

### Features

- Add --watch flag to scan command
  ([51cb6fc](https://github.com/getappmap/appmap-js/commit/51cb6fc168e1b416587077e26c09d4e54dc9565b))

# [@appland/scanner-v1.55.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.54.1...@appland/scanner-v1.55.0) (2022-05-10)

### Features

- Change default file names
  ([e173fbb](https://github.com/getappmap/appmap-js/commit/e173fbbe464c8076133f91e04ecdb531dd80c13f))
- Read appmap_dir from appmap.yml
  ([b0b6b0d](https://github.com/getappmap/appmap-js/commit/b0b6b0db45eec8c0b8fa96d0f3005677a43f813b))
- Support repeated appmap-file option
  ([62edf68](https://github.com/getappmap/appmap-js/commit/62edf68a00d2e169cfbfed5e63246b5fbec947d7))

# [@appland/scanner-v1.54.1](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.54.0...@appland/scanner-v1.54.1) (2022-05-03)

### Bug Fixes

- Metadata rule title
  ([8d87864](https://github.com/getappmap/appmap-js/commit/8d878645001457d02487fd564498e8b858362f72))
- Progress bar exit
  ([f311bb2](https://github.com/getappmap/appmap-js/commit/f311bb2af258e6a140c9a09c64ae71ebc43c52f7))

# [@appland/scanner-v1.54.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.53.0...@appland/scanner-v1.54.0) (2022-05-03)

### Features

- N+1 queries must have the same common ancestor
  ([7edb88b](https://github.com/getappmap/appmap-js/commit/7edb88b3dc3938e9edc718b8279e980abbc06423))

# [@appland/scanner-v1.53.0](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.52.5...@appland/scanner-v1.53.0) (2022-05-02)

### Features

- Show 0-100% progress bar
  ([570cc3b](https://github.com/getappmap/appmap-js/commit/570cc3bfa255f6f448100b3c38e667fe6187b242))

# [@appland/scanner-v1.52.5](https://github.com/getappmap/appmap-js/compare/@appland/scanner-v1.52.4...@appland/scanner-v1.52.5) (2022-05-02)

### Bug Fixes

- Fix front matter for self-contained rules
  ([e02b454](https://github.com/getappmap/appmap-js/commit/e02b45443f1eeb2dff564d588559c258ce457446))

## [1.52.4](https://github.com/getappmap/scanner/compare/v1.52.3...v1.52.4) (2022-04-28)

### Bug Fixes

- Don't traverse null property
  ([19cf111](https://github.com/getappmap/scanner/commit/19cf1117d5ba3a7cc4e56f214a38244814886bac))

## [1.52.3](https://github.com/getappmap/scanner/compare/v1.52.2...v1.52.3) (2022-04-28)

### Bug Fixes

- Don't enable query-from-view by default
  ([3c87485](https://github.com/getappmap/scanner/commit/3c87485333f18638c18b5a61542691b71d86bda8))

## [1.52.2](https://github.com/getappmap/scanner/compare/v1.52.1...v1.52.2) (2022-04-27)

### Bug Fixes

- Disable circular-dependency in default config
  ([0fb1864](https://github.com/getappmap/scanner/commit/0fb18644dc6a211f509138689a758d634f02a4bf))

## [1.52.1](https://github.com/getappmap/scanner/compare/v1.52.0...v1.52.1) (2022-04-27)

### Bug Fixes

- Don't traverse a null property value
  ([eab7ca4](https://github.com/getappmap/scanner/commit/eab7ca4fd18c5473656d4cf473638ec125612832))

# [1.52.0](https://github.com/getappmap/scanner/compare/v1.51.1...v1.52.0) (2022-04-07)

### Features

- Rule can be specified in a directory
  ([e929407](https://github.com/getappmap/scanner/commit/e929407c738aa0f29e55a22de6a06496c87b02ca))

## [1.51.1](https://github.com/getappmap/scanner/compare/v1.51.0...v1.51.1) (2022-04-01)

### Bug Fixes

- Upgrade `@appland/models` to v1.14.5
  ([68f2382](https://github.com/getappmap/scanner/commit/68f2382812ef19f5c273a895f51c7e42f58cb7b5))

# [1.51.0](https://github.com/getappmap/scanner/compare/v1.50.0...v1.51.0) (2022-03-25)

### Bug Fixes

- Validate appId before running command
  ([45af060](https://github.com/getappmap/scanner/commit/45af060df4d1f34990162f0089d85ec80569fc9d))

### Features

- 'a' is an alias for 'app'
  ([4b2d9c7](https://github.com/getappmap/scanner/commit/4b2d9c74b40d41b71c1702fee8f08d7a7d1d1ed2))

# [1.50.0](https://github.com/getappmap/scanner/compare/v1.49.1...v1.50.0) (2022-03-25)

### Bug Fixes

- resolve AppMap path via appMapDir
  ([ef398a4](https://github.com/getappmap/scanner/commit/ef398a43d3cc37e6b26a265151b3a518f82d49d2))

### Features

- Add branch, commit, environment CLI options
  ([bffa805](https://github.com/getappmap/scanner/commit/bffa805e18936d2b78a8bda546b5bf8bef46ac5b))
- Resolve git branch and commit from the environment if available
  ([105f055](https://github.com/getappmap/scanner/commit/105f0559357b7efc25ca0f0ca21832165ad2a0a4))

## [1.49.1](https://github.com/getappmap/scanner/compare/v1.49.0...v1.49.1) (2022-03-23)

### Bug Fixes

- Print count of total and unique findings
  ([8252b19](https://github.com/getappmap/scanner/commit/8252b19d7df08d4ae1843390d3e9d20e0cadad8a))
- Provide more complete finding messages
  ([484d7d2](https://github.com/getappmap/scanner/commit/484d7d291368cec957e1c5322017c25c78b101db))

# [1.49.0](https://github.com/getappmap/scanner/compare/v1.48.0...v1.49.0) (2022-03-23)

### Bug Fixes

- Extract multiple secrets from a return value
  ([3607a93](https://github.com/getappmap/scanner/commit/3607a93a33e94172456699c08ab0056f7205cf6c))
- Recognize Symbol :failure as return value
  ([12849f9](https://github.com/getappmap/scanner/commit/12849f9d98d59813b30ed15b04e3eaa567410384))
- Switch from command scope to root scope
  ([8372ef5](https://github.com/getappmap/scanner/commit/8372ef522750f01d0c776bf1e7e7629a91134551))

### Features

- Command scope falls back on root scope
  ([3940eff](https://github.com/getappmap/scanner/commit/3940eff634ac326053dee3c776f20c6c0208ce4c))
- Rename job and command labels
  ([112050e](https://github.com/getappmap/scanner/commit/112050ed26066244101ea4fe48a5652d21273b28))

# [1.48.0](https://github.com/getappmap/scanner/compare/v1.47.0...v1.48.0) (2022-03-21)

### Features

- Add additional relatedEvents
  ([91ad9c1](https://github.com/getappmap/scanner/commit/91ad9c1b497f7ea2fb53b3797d005fdbab1165c7))
- relatedEvents contains the match event
  ([a0885de](https://github.com/getappmap/scanner/commit/a0885defdf690098e58593735d8a90d058018255))

# [1.47.0](https://github.com/getappmap/scanner/compare/v1.46.3...v1.47.0) (2022-03-17)

### Bug Fixes

- Don't fail doc parsing on new docs
  ([58761f6](https://github.com/getappmap/scanner/commit/58761f6112af8dcd8735b90cd1ba30ea4c08770d))

### Features

- Enable deserializationOfUntrustedData by default
  ([b99b729](https://github.com/getappmap/scanner/commit/b99b7292e602f20a072543439dea02560b21d250))
- Enable execOfUntrustedCommand by default
  ([998c2fe](https://github.com/getappmap/scanner/commit/998c2feb6c75925f5fb9b2035d285ec54b08d9be))
- Rename 'sanitize' to 'deserialize.sanitize'
  ([0403ebb](https://github.com/getappmap/scanner/commit/0403ebb3ff49da22137dbcaf729c67b2231750ea))
- Rename label 'public' to 'access.public'
  ([098ae70](https://github.com/getappmap/scanner/commit/098ae70825388a9195e38a29b355ba59cf457d6b))
- Rule for exec-of-untrusted-command
  ([bea4fb3](https://github.com/getappmap/scanner/commit/bea4fb319972ded78f7d2858c4344ac3a3c05a03))

## [1.46.3](https://github.com/getappmap/scanner/compare/v1.46.2...v1.46.3) (2022-03-17)

### Bug Fixes

- Better error message when server not configured
  ([e9c7c35](https://github.com/getappmap/scanner/commit/e9c7c35ad809efc1abdc883aa7b8345bf1752aab))
- Correctly enumerate transaction events
  ([ecc9bfc](https://github.com/getappmap/scanner/commit/ecc9bfcab8e5b0c35a21db98d5bbfd4d6aca2c5f))

## [1.46.2](https://github.com/getappmap/scanner/compare/v1.46.1...v1.46.2) (2022-03-11)

### Bug Fixes

- Don't error out on extra BEGIN when detecting transactions
  ([b3938f4](https://github.com/getappmap/scanner/commit/b3938f4397c7c2b9727e707a7df370881ae2cc65))

## [1.46.1](https://github.com/getappmap/scanner/compare/v1.46.0...v1.46.1) (2022-02-17)

### Bug Fixes

- Update SQL parser
  ([10be27e](https://github.com/getappmap/scanner/commit/10be27e8b365eb9080dfc8ff6edb2ee0d3fadd15))

# [1.46.0](https://github.com/getappmap/scanner/compare/v1.45.0...v1.46.0) (2022-02-15)

### Features

- Retry AppMap upload on failure
  ([136b59a](https://github.com/getappmap/scanner/commit/136b59a5d2f75e1ebfb533f19341680aa3050239))

# [1.45.0](https://github.com/getappmap/scanner/compare/v1.44.3...v1.45.0) (2022-02-14)

### Bug Fixes

- Pick up SQL parser fixes
  ([01904db](https://github.com/getappmap/scanner/commit/01904db4c12ea5f85028c34b066b9cc9bc2ec546))
- Specify Content-Length in bytes rather than chars
  ([b24c6a4](https://github.com/getappmap/scanner/commit/b24c6a4f32b0bb7360777ab72aa090c4b91fa810))

### Features

- Pare down the default scan config
  ([7f48e77](https://github.com/getappmap/scanner/commit/7f48e774b5a48af8657b736dfb619145f9785426))

## [1.44.3](https://github.com/getappmap/scanner/compare/v1.44.2...v1.44.3) (2022-02-11)

### Bug Fixes

- Provide the `metadata` param during AppMap creation
  ([fc1b39b](https://github.com/getappmap/scanner/commit/fc1b39bb5fc3323ae582fb499c4b9425898a5afe))

## [1.44.2](https://github.com/getappmap/scanner/compare/v1.44.1...v1.44.2) (2022-02-10)

### Bug Fixes

- Add missing dependency 'glob'
  ([92fe31c](https://github.com/getappmap/scanner/commit/92fe31c8d1367d31a9f21eb6e6225e2fe378432b))

## [1.44.1](https://github.com/getappmap/scanner/compare/v1.44.0...v1.44.1) (2022-02-09)

### Bug Fixes

- Fix 'merge --fail'
  ([3d371d9](https://github.com/getappmap/scanner/commit/3d371d9cb4512162d8ce6806ee22943ab0143877))

# [1.44.0](https://github.com/getappmap/scanner/compare/v1.43.0...v1.44.0) (2022-02-09)

### Features

- Upgrade SQL parser
  ([6b585e6](https://github.com/getappmap/scanner/commit/6b585e6ea16048f0e57643d6f20528f5da0aadda))

# [1.43.0](https://github.com/getappmap/scanner/compare/v1.42.0...v1.43.0) (2022-02-08)

### Features

- Add CLI 'merge' command
  ([5144b3d](https://github.com/getappmap/scanner/commit/5144b3d883946697442ce5393512367e53db752c))
- Implement 'merge' command options --fail and --update-commit-status
  ([49706c2](https://github.com/getappmap/scanner/commit/49706c2ffc7ec7450c5138da8abf3d5f16a49166))

# [1.42.0](https://github.com/getappmap/scanner/compare/v1.41.1...v1.42.0) (2022-02-04)

### Bug Fixes

- Integrate the SQL cache and collect performance data
  ([b0d393b](https://github.com/getappmap/scanner/commit/b0d393b4ab12ce3baeeaebadad1c0184aacc2927))
- Missing import
  ([042a79c](https://github.com/getappmap/scanner/commit/042a79cca1552adea0cc7f6339c4eb1abe2e00da))

### Features

- Accelerate scanning by indexing the AppMap
  ([5414da1](https://github.com/getappmap/scanner/commit/5414da1f628fbd44912c7c89b7f174d438162027))
- Cache normalized SQL and query AST
  ([ba3377f](https://github.com/getappmap/scanner/commit/ba3377f002c69379447ab89b83933e6ace7190a5))
- LRU cache for queries
  ([14883dd](https://github.com/getappmap/scanner/commit/14883ddd5af636db0320934692b4bf92f223069f))
- Update @appland/models and implement sqlWarning
  ([460e2a3](https://github.com/getappmap/scanner/commit/460e2a380b98f2c144cf835445c2da4cae7efa32))
- Update SQL parser
  ([691c051](https://github.com/getappmap/scanner/commit/691c051602b2f328a1c6d9eeeac704e3aead684d))

### Reverts

- Remove cache of events by type and label
  ([28374c2](https://github.com/getappmap/scanner/commit/28374c297d516a0f0a89fce50adedd6ff7044f4f))

## [1.41.1](https://github.com/getappmap/scanner/compare/v1.41.0...v1.41.1) (2022-02-04)

### Bug Fixes

- use relative path for doc files
  ([2e0b5d6](https://github.com/getappmap/scanner/commit/2e0b5d6febd7ccbe20b4ed489fbc964c68054df1))

# [1.41.0](https://github.com/getappmap/scanner/compare/v1.40.3...v1.41.0) (2022-02-04)

### Features

- add description and doc url to rule definitions
  ([0c237e4](https://github.com/getappmap/scanner/commit/0c237e4d3a4b6a3d6d2c12000d09ffb86fcd390d))

## [1.40.3](https://github.com/getappmap/scanner/compare/v1.40.2...v1.40.3) (2022-02-04)

### Bug Fixes

- Prevent accumulation of AppMap data while scanning
  ([cd8ff93](https://github.com/getappmap/scanner/commit/cd8ff93846f436e7d73a125304bbb5e7c568cd8d))

## [1.40.2](https://github.com/getappmap/scanner/compare/v1.40.1...v1.40.2) (2022-02-03)

### Bug Fixes

- Upload no longer appends AppMap directory to files
  ([6e28b1c](https://github.com/getappmap/scanner/commit/6e28b1cd01e0d70b175d568702caacb267d435d2))

## [1.40.1](https://github.com/getappmap/scanner/compare/v1.40.0...v1.40.1) (2022-02-02)

### Bug Fixes

- Resolve a case of unhandled promises during upload
  ([1bf5f90](https://github.com/getappmap/scanner/commit/1bf5f908236fc0ee9f9410fc889f0afad05b5c48))

# [1.40.0](https://github.com/getappmap/scanner/compare/v1.39.1...v1.40.0) (2022-02-02)

### Bug Fixes

- Improve Mapset and Findings upload
  ([055758b](https://github.com/getappmap/scanner/commit/055758ba3a23a90a62f125ca8eec8cb796471d7b))
- Remove redundant rule in default.yml sample config
  ([72ad9f8](https://github.com/getappmap/scanner/commit/72ad9f8f4def9a7ca2f4534545cc72413a86034e))
- Remove unused import
  ([bfc3fe6](https://github.com/getappmap/scanner/commit/bfc3fe67823984c20a8055c6843df73996f83856))
- Use FormData to efficiently upload AppMaps
  ([b8b43ee](https://github.com/getappmap/scanner/commit/b8b43ee0626207d5302312749cfd7fa5a288c966))

### Features

- Upload AppMaps, then create a Mapset, then Findings
  ([3403834](https://github.com/getappmap/scanner/commit/3403834dd50c446e7fa59a67038e48016d0e9f1c))

## [1.39.1](https://github.com/getappmap/scanner/compare/v1.39.0...v1.39.1) (2022-02-01)

### Bug Fixes

- Finding hash now includes rule id
  ([10db345](https://github.com/getappmap/scanner/commit/10db345ef472a45ad2d892a4b1df6bc7f70681cf))

# [1.39.0](https://github.com/getappmap/scanner/compare/v1.38.0...v1.39.0) (2022-01-28)

### Bug Fixes

- http-500 looks for 500 status specifically
  ([02a406f](https://github.com/getappmap/scanner/commit/02a406f50da3fbb33b2f758150a056011610a4cf))

### Features

- Print stack trace in CLI finding output
  ([edfb41a](https://github.com/getappmap/scanner/commit/edfb41af083902b71676a2899bcac6aa04b0a820))

# [1.38.0](https://github.com/getappmap/scanner/compare/v1.37.1...v1.38.0) (2022-01-26)

### Features

- Deduplicate findings in the report
  ([49b2db9](https://github.com/getappmap/scanner/commit/49b2db920ed702e54915574a322f286825f0d8e2))

## [1.37.1](https://github.com/getappmap/scanner/compare/v1.37.0...v1.37.1) (2022-01-25)

### Bug Fixes

- Fix Java example link
  ([831afd7](https://github.com/getappmap/scanner/commit/831afd75921cacdd15aa4b6f30cbe821aecbc8cf))

# [1.37.0](https://github.com/getappmap/scanner/compare/v1.36.1...v1.37.0) (2022-01-25)

### Features

- Update rule deserializationOfUntrustedData and add a test
  ([25fa0b5](https://github.com/getappmap/scanner/commit/25fa0b5cb746857c7234eba18160530b795a9acb))

## [1.36.1](https://github.com/getappmap/scanner/compare/v1.36.0...v1.36.1) (2022-01-24)

### Bug Fixes

- Only process a couple appmaps at a time
  ([0ec9a37](https://github.com/getappmap/scanner/commit/0ec9a377991213d7dd1fe5f152d037ee52ccd86f))

# [1.36.0](https://github.com/getappmap/scanner/compare/v1.35.1...v1.36.0) (2022-01-21)

### Bug Fixes

- authz-before-authn finding event is the event that provides authorization
  ([30c4b50](https://github.com/getappmap/scanner/commit/30c4b503e7005a9d5efe21e72d1a99e596551e79))

### Features

- Add more rules to default config
  ([06a2bf5](https://github.com/getappmap/scanner/commit/06a2bf5735db83df91771caa5855c57971b43eff))
- Add rule deserialization-of-untrusted-data
  ([cb80d48](https://github.com/getappmap/scanner/commit/cb80d48553895b450274629a2e2a085a7b648a98))
- Add rule logout-without-session-reset
  ([d7ae001](https://github.com/getappmap/scanner/commit/d7ae001e490540e94d422db93102f5fba1dfb234))

## [1.35.1](https://github.com/getappmap/scanner/compare/v1.35.0...v1.35.1) (2022-01-19)

### Bug Fixes

- Upload the entire findings JSON
  ([f502d0e](https://github.com/getappmap/scanner/commit/f502d0e646980b580a81c3f87e800e2b6459732a))

# [1.35.0](https://github.com/getappmap/scanner/compare/v1.34.1...v1.35.0) (2022-01-18)

### Features

- Update CWE references
  ([b036dcd](https://github.com/getappmap/scanner/commit/b036dcde862b61ad5aa09a2fe4747c6971a3853c))

## [1.34.1](https://github.com/getappmap/scanner/compare/v1.34.0...v1.34.1) (2022-01-14)

### Bug Fixes

- Upgrade @appland/client to v1.1.3
  ([223441a](https://github.com/getappmap/scanner/commit/223441ab9c768482cdc3a1320c3913990401b0ff))

# [1.34.0](https://github.com/getappmap/scanner/compare/v1.33.2...v1.34.0) (2022-01-14)

### Bug Fixes

- Replace id with rule in rule doc front matter (reqd by Jekyll)
  ([ac5391d](https://github.com/getappmap/scanner/commit/ac5391d00672747ac956610275659cc1a110c742))

### Features

- Add references to rule definitions
  ([d9d29d7](https://github.com/getappmap/scanner/commit/d9d29d7b9a949deae1c746ad9d8bb3c4229e41ee))
- Add scope to rule doc front matter
  ([660582d](https://github.com/getappmap/scanner/commit/660582d9e22781a20c77abf9082f50c528f2341c))
- Add scope to rule doc front matter
  ([9fa209b](https://github.com/getappmap/scanner/commit/9fa209bba9c3336a8b73ea09075b424c19dd4299))
- Generate front matter from Rule info
  ([e1f64fd](https://github.com/getappmap/scanner/commit/e1f64fda238a0b78ec8f4b9301bd1546296ccd7b))
- Include labels in rule doc front matter
  ([e4d26ec](https://github.com/getappmap/scanner/commit/e4d26ec3c4ac0d2b51f4f7fe90f900cce120db96))
- Publish to NPM
  ([8dc5c85](https://github.com/getappmap/scanner/commit/8dc5c85f48d291048e24aa95212a575e89ad4175))

## [1.33.2](https://github.com/getappmap/scanner/compare/v1.33.1...v1.33.2) (2022-01-12)

### Bug Fixes

- Flag insecure comparison correctly in more cases
  ([abaf078](https://github.com/getappmap/scanner/commit/abaf078a37ccc8dfe9b85074e26924b130a422c7))

## [1.33.1](https://github.com/getappmap/scanner/compare/v1.33.0...v1.33.1) (2022-01-10)

### Bug Fixes

- Mark package as public
  ([aa18d96](https://github.com/getappmap/scanner/commit/aa18d96110057c8bb1711e7142ef1f0a7df509be))

# [1.33.0](https://github.com/getappmap/scanner/compare/v1.32.0...v1.33.0) (2022-01-10)

### Features

- Publish to NPM
  ([b39f16d](https://github.com/getappmap/scanner/commit/b39f16d5ab867528d8bcf3cfda67f71e59064a7d))

# [1.32.0](https://github.com/getappmap/scanner/compare/v1.31.2...v1.32.0) (2022-01-07)

### Bug Fixes

- Fix default config path
  ([bb28a87](https://github.com/getappmap/scanner/commit/bb28a87ff25f99d86a44e17b0d7b3cd50a68b32c))
- Tweak the findings output
  ([b16f552](https://github.com/getappmap/scanner/commit/b16f5520703a99eff6b51bcf6ce5c3406c13cfb2))
- Update @appland/models for DFS dependency traversal fix
  ([bacc707](https://github.com/getappmap/scanner/commit/bacc70748c4df5352bb181f764929c99ffe026a2))

### Features

- Print the path to the scanner config file
  ([531f531](https://github.com/getappmap/scanner/commit/531f53125b3faf0a619c409ee2dd8fd30d308aba))

## [1.31.2](https://github.com/getappmap/scanner/compare/v1.31.1...v1.31.2) (2022-01-06)

### Bug Fixes

- Upload all findings from ci
  ([ba0190d](https://github.com/getappmap/scanner/commit/ba0190ded67d74cf8697a5736e9a277fce18ab10))

## [1.31.1](https://github.com/getappmap/scanner/compare/v1.31.0...v1.31.1) (2022-01-06)

### Bug Fixes

- ci command always merges server finding status
  ([091b932](https://github.com/getappmap/scanner/commit/091b932d12ae91e71afb494124a0c027baae580e))

# [1.31.0](https://github.com/getappmap/scanner/compare/v1.30.0...v1.31.0) (2022-01-05)

### Bug Fixes

- Remove postPullRequestComment because it doesn't work
  ([54f4797](https://github.com/getappmap/scanner/commit/54f4797977c8979d26b95be4890f7793af8434a7))
- Remove unused imports
  ([f4e1eeb](https://github.com/getappmap/scanner/commit/f4e1eebc2e1d7cc2b1735623251d3319a496ccef))
- Update @appland/client
  ([f48dbd0](https://github.com/getappmap/scanner/commit/f48dbd0bf3d0ba385ac5f8058ee64a2cca2dd12c))

### Features

- Add @appland/models and @appland/client as dependencies
  ([23559b8](https://github.com/getappmap/scanner/commit/23559b89dfa5bff507e6b96eaee47b82af10bccd))
- Add CI command to scan, upload, and update commit status
  ([9c3908f](https://github.com/getappmap/scanner/commit/9c3908fbce819d6feffd0b6e264b6b53b23ee3ed))
- Fetch finding status from the server and incorporate into the client output
  ([981729f](https://github.com/getappmap/scanner/commit/981729fccd4455b54fd32eb2c3932e813e18d2b6))
- Refactor CLI into subcommands
  ([d27e05f](https://github.com/getappmap/scanner/commit/d27e05f976d0e2a0e8b3f8824e46caee17fc4c83))
- Remove @appland/models types, use types defined in the package dependency
  ([f872b5c](https://github.com/getappmap/scanner/commit/f872b5c614519f54adfc029206e324642fce122d))
- Tune the console report of findings
  ([34aaf65](https://github.com/getappmap/scanner/commit/34aaf6599e21f4523439a735254948d431bd5dea))
- Upload findings to AppMap server
  ([9cf0148](https://github.com/getappmap/scanner/commit/9cf0148e407ef2a990a490dbdd2fbad71055044a))

# [1.30.0](https://github.com/getappmap/scanner/compare/v1.29.1...v1.30.0) (2021-12-14)

### Features

- Add additional summary data to the findings report
  ([5e38336](https://github.com/getappmap/scanner/commit/5e38336b273fb408457b864f9a6f0b759f6775a5))
- Findings report includes the user-provided configuration
  ([ac4fda7](https://github.com/getappmap/scanner/commit/ac4fda77edcc31731a31392bca7655f7383c0213))

## [1.29.1](https://github.com/getappmap/scanner/compare/v1.29.0...v1.29.1) (2021-12-10)

### Bug Fixes

- Workaround for event.message being null
  ([b9408c9](https://github.com/getappmap/scanner/commit/b9408c9d9b3089c2fb919620461f86d8bad2ad4e))

# [1.29.0](https://github.com/getappmap/scanner/compare/v1.28.0...v1.29.0) (2021-12-09)

### Bug Fixes

- Let the console handle the line breaks, because they are happening in the wrong place anyway
  ([51cabe7](https://github.com/getappmap/scanner/commit/51cabe77a13596b1898a32aa6b06bd61129d9365))

### Features

- Continue adding rules
  ([2d90d2d](https://github.com/getappmap/scanner/commit/2d90d2d6c3b1b77e322346a6a283b1a36367532a))
- Port tests to new architecture
  ([07b074a](https://github.com/getappmap/scanner/commit/07b074a91e47ab8f6ba0971c1bdac9eda5bc756f))
- Separate the rule name from check id
  ([633ab1f](https://github.com/getappmap/scanner/commit/633ab1f8f7ef9fad31b009baedd776b86536e093))
- Update @appland/models for upgraded SQL parsing
  ([717b707](https://github.com/getappmap/scanner/commit/717b70706e1bea81efdae4cee718d1c5340ef8d6))

# [1.28.0](https://github.com/getappmap/scanner/compare/v1.27.0...v1.28.0) (2021-12-06)

### Bug Fixes

- Perform unix- and mac-friendly JSON schema fixup
  ([eedcdae](https://github.com/getappmap/scanner/commit/eedcdaed9f28d47e9e028ff3b203386c4a408ddd))
- Remove incorrect MatchPatternConfig from schema
  ([2986007](https://github.com/getappmap/scanner/commit/298600772247672b784d1b83aeb8bbe26da4996f))

### Features

- Implement case-insensitive pattern test
  ([ee0e825](https://github.com/getappmap/scanner/commit/ee0e82502347dd6ffe506ccded466cb26a3615cd))
- Unify filter patterns
  ([ece354d](https://github.com/getappmap/scanner/commit/ece354d6b023eb1bdd53a7a4d2b26482ce6874b7))

# [1.27.0](https://github.com/getappmap/scanner/compare/v1.26.0...v1.27.0) (2021-12-04)

### Features

- implement count joins logic in the scanner
  ([9461db7](https://github.com/getappmap/scanner/commit/9461db7dc7b12ee13aae5c63095c7b2ac65a4b17))

# [1.26.0](https://github.com/getappmap/scanner/compare/v1.25.2...v1.26.0) (2021-12-03)

### Bug Fixes

- unbatchedMaterializedQuery handles null ast
  ([9433d10](https://github.com/getappmap/scanner/commit/9433d100f111b8ebf5f4537d720b4e247ade98f7))

### Features

- Add graph data structures and algorithms ported to TS
  ([3e56554](https://github.com/getappmap/scanner/commit/3e56554e69f742e4e79e79fd89017ac5955162df))
- circularDependency scanner
  ([e24a5cc](https://github.com/getappmap/scanner/commit/e24a5ccd63cf72da8f4d95b064ac2ab228da39e0))
- Detect all cycles in the graph
  ([e55b7d4](https://github.com/getappmap/scanner/commit/e55b7d4384d4c2242e7cded8b1a73cf6630fac11))
- Display a group message and occurrance count
  ([e64dbf1](https://github.com/getappmap/scanner/commit/e64dbf1f0d77f5b5ba1a6e3f39b3a38cfec73c44))
- Find specific event sequences that lead to a cycle
  ([b790053](https://github.com/getappmap/scanner/commit/b7900533f080b86f677c30ee35923623618ec371))

## [1.25.2](https://github.com/getappmap/scanner/compare/v1.25.1...v1.25.2) (2021-12-01)

### Bug Fixes

- Pack JSON files into native binaries
  ([b39849a](https://github.com/getappmap/scanner/commit/b39849a29c4f658208e771e46992bca59344e20b))

## [1.25.1](https://github.com/getappmap/scanner/compare/v1.25.0...v1.25.1) (2021-12-01)

### Bug Fixes

- Deploy native binaries
  ([cda6369](https://github.com/getappmap/scanner/commit/cda6369de1fdf59abaa78dceee33e9b1e3d09c82))

# [1.25.0](https://github.com/getappmap/scanner/compare/v1.24.1...v1.25.0) (2021-12-01)

### Bug Fixes

- Correct schema of scanner 'exclude'
  ([42f00be](https://github.com/getappmap/scanner/commit/42f00beb083d13a08e4f8ead34936cf3e6bca6ad))
- Don't flag authz-before-authn if permission is denied
  ([03cf321](https://github.com/getappmap/scanner/commit/03cf321236d1d2a2cb240c1e9deed064c1a57f4e))
- Simplify assertion exclude filter check
  ([14d4676](https://github.com/getappmap/scanner/commit/14d46763c96cb89bb039bc416b103acc7df21ebd))

### Features

- SQL strings can be filtered
  ([be3ac6f](https://github.com/getappmap/scanner/commit/be3ac6f679835757c0edb0e9d6ae7e1b65412121))

## [1.24.1](https://github.com/getappmap/scanner/compare/v1.24.0...v1.24.1) (2021-11-29)

### Bug Fixes

- Export labels in assertion spec
  ([aaf9fbb](https://github.com/getappmap/scanner/commit/aaf9fbb83785ef85161a05e77b6429144bf62ca0))

# [1.24.0](https://github.com/getappmap/scanner/compare/v1.23.0...v1.24.0) (2021-11-29)

### Features

- Scanner for job not cancelled
  ([2ec0488](https://github.com/getappmap/scanner/commit/2ec0488f619de85c4dfaefa3a45addcdffae9816))

# [1.23.0](https://github.com/getappmap/scanner/compare/v1.22.2...v1.23.0) (2021-11-22)

### Bug Fixes

- Ensure existance of constants for all labels
  ([451eddb](https://github.com/getappmap/scanner/commit/451eddb50d486724edb8f3f8117ba21993e63385))
- Update rails sample app config
  ([551a67d](https://github.com/getappmap/scanner/commit/551a67dd92ce2a2d02de1aed08f17431cdc2d2a5))

### Features

- Reconcile and standardize scanner options
  ([e5dcedb](https://github.com/getappmap/scanner/commit/e5dcedbefb4b504ff0752db6d9d51e6e11944bbd))
- Support regexp or function as filter expression
  ([88a5fab](https://github.com/getappmap/scanner/commit/88a5fabaf7e6b995f8d730f3221ee7597686cfdb))
- Validate configuration schema before scanning
  ([53d4e9d](https://github.com/getappmap/scanner/commit/53d4e9d1395e8020e358000c4e3a8f8f53eb7890))
- Validate scanner properties against Options defined by JSON schema
  ([cbd9167](https://github.com/getappmap/scanner/commit/cbd9167a49b3725bab4cfef333750b4c5e806788))

## [1.22.2](https://github.com/getappmap/scanner/compare/v1.22.1...v1.22.2) (2021-11-17)

### Bug Fixes

- Expose finding hash
  ([6ef2565](https://github.com/getappmap/scanner/commit/6ef256571894c9b5eae4c11ad499c2a148308d85))

## [1.22.1](https://github.com/getappmap/scanner/compare/v1.22.0...v1.22.1) (2021-11-16)

### Bug Fixes

- disable yarn cache
  ([baae1a3](https://github.com/getappmap/scanner/commit/baae1a37064df1a276941715816940aedc49ad74))

# [1.22.0](https://github.com/getappmap/scanner/compare/v1.21.0...v1.22.0) (2021-11-16)

### Bug Fixes

- Copy sampleConfig files to built directory
  ([f89d7aa](https://github.com/getappmap/scanner/commit/f89d7aac435407b81c07b6cc4c6f107a9950c3d4))
- Ensure existance of built directory when copying sample config
  ([0e047ed](https://github.com/getappmap/scanner/commit/0e047edaa3564d771d417ab69e3483d99eafa85c))
- Fail the scan when no appmap dir or file is specified
  ([501deae](https://github.com/getappmap/scanner/commit/501deae182fb4aa51d07480ec0de230f78cbf994))

### Features

- Update default config with no-label scanners
  ([c1c7a6f](https://github.com/getappmap/scanner/commit/c1c7a6fd98b4ce48aebcf144dbb18a963fab18df))

# [1.21.0](https://github.com/getappmap/scanner/compare/v1.20.1...v1.21.0) (2021-11-16)

### Features

- Find unbatched materialized query
  ([2e3535b](https://github.com/getappmap/scanner/commit/2e3535b7443c18b279ef6f5e5901926f064cefff))
- Specify types for scanner options and export as JSON schema
  ([ed197ca](https://github.com/getappmap/scanner/commit/ed197cab2db49d7c7adbe8caea537984f9a98676))

## [1.20.1](https://github.com/getappmap/scanner/compare/v1.20.0...v1.20.1) (2021-11-12)

### Bug Fixes

- Remove broken scope 'appmap'
  ([fad8ffa](https://github.com/getappmap/scanner/commit/fad8ffaa4959db973bacdf7589a208a78c479c40))
- Update and correct use of scopes and enumerateScope by scanners
  ([9395113](https://github.com/getappmap/scanner/commit/939511379654f59b89d2976970e3da457062baa9))
- Update Rails Sample App use of scanners
  ([1e64211](https://github.com/getappmap/scanner/commit/1e64211854a8b93e4a56272801d4b913b6905c0a))

# [1.20.0](https://github.com/getappmap/scanner/compare/v1.19.0...v1.20.0) (2021-11-09)

### Features

- Scan for authorization before authentication
  ([3d3b1eb](https://github.com/getappmap/scanner/commit/3d3b1eb21870728e02cd4fb064325f7d2e274f89))

# [1.19.0](https://github.com/getappmap/scanner/compare/v1.18.0...v1.19.0) (2021-11-09)

### Bug Fixes

- Upgrade semantic-release
  ([45dad94](https://github.com/getappmap/scanner/commit/45dad947ba13be458cda12ea920dc22ff9d02d94))

### Features

- Scan for too many joins
  ([1de7bfc](https://github.com/getappmap/scanner/commit/1de7bfcf40b39dd521bc7676ed0842a50a0ef742))

# [1.18.0](https://github.com/getappmap/scanner/compare/v1.17.0...v1.18.0) (2021-11-04)

### Bug Fixes

- Disable IDE links when exporting findings to a file
  ([9bbea63](https://github.com/getappmap/scanner/commit/9bbea638402fc9ed7bce7dd3ef9ebe4ef7a8fea0))

### Features

- Add AssertionSpec type for scanner definitions
  ([74de27a](https://github.com/getappmap/scanner/commit/74de27a071eeb689950e5e5d1da8c19804d3d537))
- Add CI integration docs
  ([1dc0ad4](https://github.com/getappmap/scanner/commit/1dc0ad462f6602f704e737fb737960cff8f65081))
- Add OpenAPI generation for http_client_request
  ([1fc93e1](https://github.com/getappmap/scanner/commit/1fc93e181ac6ac1d335a49fda72582f81f13802e))
- Add scanner for slow method calls
  ([e5366fa](https://github.com/getappmap/scanner/commit/e5366fa31a4fe506e1ad27c9b0a16f7310f8610b))
- Analyze and print OpenAPI breaking changes
  ([858f833](https://github.com/getappmap/scanner/commit/858f83383f136bd329e7e83dd2f488f1c6f2d33e))
- OpenAPI schema are cached by host
  ([4b2ac60](https://github.com/getappmap/scanner/commit/4b2ac60d74e326325759ddf0f83b8ab9d3d91ecb))
- Report distinct finding messages in the final summary
  ([3f946ba](https://github.com/getappmap/scanner/commit/3f946bab9cc2bf7e8ba83e219687002a6241822f))

# [1.17.0](https://github.com/getappmap/scanner/compare/v1.16.0...v1.17.0) (2021-10-21)

### Bug Fixes

- Fix env var name for commit status
  ([444491c](https://github.com/getappmap/scanner/commit/444491c453113c1eb5b80f4a168e236d86c63f54))
- Increase the threshold for "too-many-updates"
  ([0b69a6e](https://github.com/getappmap/scanner/commit/0b69a6eef97d49e036f6d484a2b7ecc9fe1a4314))
- Remove unused import
  ([44bb518](https://github.com/getappmap/scanner/commit/44bb5181e023e033c22b41e35c365a9e25680d07))
- Report the total match number for n+1 and too-many-updates
  ([ae4c015](https://github.com/getappmap/scanner/commit/ae4c01539ff174401643ca8145df15be348576eb))

### Features

- Assertion can choose whether to check all events in the scope, or just the root
  ([5993f2c](https://github.com/getappmap/scanner/commit/5993f2c388f155194faa5573c90d2c2ad58d3419))
- Check rpc-without-circuit-breaker
  ([8eed0b0](https://github.com/getappmap/scanner/commit/8eed0b0b9f01336f6c52ce9e4f3bc196ddaf0de1))
- Optional pull request comments
  ([dd953d2](https://github.com/getappmap/scanner/commit/dd953d2c0636a66e550fdbd67ad7dbf5d4e6e83c))
- Report related events in a Finding
  ([9c75bdd](https://github.com/getappmap/scanner/commit/9c75bdd7d2a98db246d914f7d8320a55483d1766))

# [1.17.0](https://github.com/getappmap/scanner/compare/v1.16.0...v1.17.0) (2021-10-21)

### Bug Fixes

- Fix env var name for commit status
  ([444491c](https://github.com/getappmap/scanner/commit/444491c453113c1eb5b80f4a168e236d86c63f54))
- Increase the threshold for "too-many-updates"
  ([0b69a6e](https://github.com/getappmap/scanner/commit/0b69a6eef97d49e036f6d484a2b7ecc9fe1a4314))
- Remove unused import
  ([44bb518](https://github.com/getappmap/scanner/commit/44bb5181e023e033c22b41e35c365a9e25680d07))
- Report the total match number for n+1 and too-many-updates
  ([ae4c015](https://github.com/getappmap/scanner/commit/ae4c01539ff174401643ca8145df15be348576eb))

### Features

- Assertion can choose whether to check all events in the scope, or just the root
  ([5993f2c](https://github.com/getappmap/scanner/commit/5993f2c388f155194faa5573c90d2c2ad58d3419))
- Check rpc-without-circuit-breaker
  ([8eed0b0](https://github.com/getappmap/scanner/commit/8eed0b0b9f01336f6c52ce9e4f3bc196ddaf0de1))
- Optional pull request comments
  ([dd953d2](https://github.com/getappmap/scanner/commit/dd953d2c0636a66e550fdbd67ad7dbf5d4e6e83c))
- Report related events in a Finding
  ([9c75bdd](https://github.com/getappmap/scanner/commit/9c75bdd7d2a98db246d914f7d8320a55483d1766))

# [1.16.0](https://github.com/getappmap/scanner/compare/v1.15.0...v1.16.0) (2021-10-19)

### Bug Fixes

- Fix titled summary
  ([29dfe5e](https://github.com/getappmap/scanner/commit/29dfe5e9350f9c4108135d4e9aad92f3be376ee3))

### Features

- Add doc/architecture.md
  ([06ca4c5](https://github.com/getappmap/scanner/commit/06ca4c5bad5380d477cf862ac007d6e3cb88b4eb))
- Assertion is instantiated once for each scope occurrance, simplifying bookkeeping
  ([b007bc9](https://github.com/getappmap/scanner/commit/b007bc9094c63296dcf295dcee51eca39a64f475))
- Describe scopes in architecture doc
  ([27b1ebb](https://github.com/getappmap/scanner/commit/27b1ebb7244f64dbd062029683621b25adba4f4e))
- Implement scopes
  ([07cc23e](https://github.com/getappmap/scanner/commit/07cc23ed871a2ffce6e2dee477a4b259d650cc79))
- Update architecture doc with Scope concept
  ([043e4d9](https://github.com/getappmap/scanner/commit/043e4d9babb5f6cc290bfba95336d68fcad1d0de))

# [1.15.0](https://github.com/getappmap/scanner/compare/v1.14.0...v1.15.0) (2021-10-15)

### Features

- Illegal package dependency
  ([1b31cea](https://github.com/getappmap/scanner/commit/1b31cea8ccad8f52470eb880fcfd0d245578ba2f))

# [1.14.0](https://github.com/getappmap/scanner/compare/v1.13.0...v1.14.0) (2021-10-15)

### Bug Fixes

- Fix error/warning of n+1 query check
  ([6065085](https://github.com/getappmap/scanner/commit/606508585c32b1b5705cd62bbf90239295e006a4))

### Features

- Better findings report generation
  ([0065442](https://github.com/getappmap/scanner/commit/00654427f6850317e948d01d5cde6ae6a2b20c3b))
- Scan for http 500 error
  ([dd2dfb6](https://github.com/getappmap/scanner/commit/dd2dfb66983935e4649adfa9c009cf3b5dffe2bf))

# [1.13.0](https://github.com/getappmap/scanner/compare/v1.12.4...v1.13.0) (2021-10-15)

### Bug Fixes

- Fix short name for validateBeforeSave
  ([0cc4bcc](https://github.com/getappmap/scanner/commit/0cc4bccb2fa0fd1ff46fbbc036ebb1c3a934282b))
- Fixes to scanners
  ([b1a264a](https://github.com/getappmap/scanner/commit/b1a264a5c9dede1fc38ddfc12281365a09bfe75f))

### Features

- Add JSON reporting
  ([fe70006](https://github.com/getappmap/scanner/commit/fe700063d9b9f3c4c493178edc9a404e4dd81234))
- Find insecure comparison of secrets
  ([fd3f80e](https://github.com/getappmap/scanner/commit/fd3f80ebd520c8cc257dd321e84d23fbd74f7385))

## [1.12.4](https://github.com/getappmap/scanner/compare/v1.12.3...v1.12.4) (2021-10-06)

### Bug Fixes

- await github responses
  ([ee4fd29](https://github.com/getappmap/scanner/commit/ee4fd29dc3786b1447de5c732d45a8723ebf2081))

## [1.12.3](https://github.com/getappmap/scanner/compare/v1.12.2...v1.12.3) (2021-10-06)

### Bug Fixes

- stringify response object
  ([69225a9](https://github.com/getappmap/scanner/commit/69225a9dfa1791becfde17a1d882b04f0fd5232f))

## [1.12.2](https://github.com/getappmap/scanner/compare/v1.12.1...v1.12.2) (2021-10-06)

### Bug Fixes

- use callback to print github responses
  ([7645931](https://github.com/getappmap/scanner/commit/76459314940310c1bc5a79449abbe215d8739bff))

## [1.12.1](https://github.com/getappmap/scanner/compare/v1.12.0...v1.12.1) (2021-10-06)

### Bug Fixes

- print github commit status responses
  ([c798deb](https://github.com/getappmap/scanner/commit/c798deb3706ada35e7306a482d56e1dbd77e83a9))

# [1.12.0](https://github.com/getappmap/scanner/compare/v1.11.2...v1.12.0) (2021-10-05)

### Features

- Configure scanner properties from YAML
  ([690ed5f](https://github.com/getappmap/scanner/commit/690ed5f4b6dfadde23de11446c1e93abe95ff89e))
- Enumerate labels which are used in the scanner
  ([827d56f](https://github.com/getappmap/scanner/commit/827d56fa80ac9c21ac5ce2e09d0552df5b64045d))

## [1.11.2](https://github.com/getappmap/scanner/compare/v1.11.1...v1.11.2) (2021-10-05)

### Bug Fixes

- include secretsRegexes.json into built directory
  ([b733283](https://github.com/getappmap/scanner/commit/b7332835566f2b7bf03f3b14601cb14b641105dc))

## [1.11.1](https://github.com/getappmap/scanner/compare/v1.11.0...v1.11.1) (2021-10-05)

### Bug Fixes

- properly read owner/repo/sha
  ([ca02937](https://github.com/getappmap/scanner/commit/ca0293774a552ede96a4804faba2782e815299e7))

# [1.11.0](https://github.com/getappmap/scanner/compare/v1.10.0...v1.11.0) (2021-10-01)

### Bug Fixes

- Don't write results into appmap index dir (which may not exist)
  ([ff402cb](https://github.com/getappmap/scanner/commit/ff402cbbe31636bad48247b1d18549998288075e))
- Fix declaration of Event#returnValue
  ([97b4b36](https://github.com/getappmap/scanner/commit/97b4b364587f7f0685719ae1171af0c30ffe265a))
- Implement proper usage of HTTP status and mime_type
  ([bb56aef](https://github.com/getappmap/scanner/commit/bb56aef2c7b62520779b40e3dc0fd213ae731c74))
- Leave absolute paths alone when generating links
  ([ab9f358](https://github.com/getappmap/scanner/commit/ab9f358151af69529406cee070501d812446b27b))

### Features

- Add a generic secret regexp
  ([7fa5e22](https://github.com/getappmap/scanner/commit/7fa5e229f145eda8e14f291ad95442216ba8f726))
- Deeper verbose logging
  ([970171c](https://github.com/getappmap/scanner/commit/970171c6903e3b6d0fb14324a98135aa7d4717ec))
- Enable multiple matches, custom messages, and problem level
  ([206c9b5](https://github.com/getappmap/scanner/commit/206c9b58e457673cb2403666d9c41c834c40c2fe))
- Enable validation of a single AppMap file
  ([a75e336](https://github.com/getappmap/scanner/commit/a75e3367c28c8c01bc518b745b9984666e54acea))
- Find actual allocated secrets in logs
  ([29471a5](https://github.com/getappmap/scanner/commit/29471a5585f4114744381ec73e91320fe01d79b4))
- Refactor command printed output and exit status codes
  ([c6a134a](https://github.com/getappmap/scanner/commit/c6a134ac33cf95c00a80994421f26ecef6806755))

# [1.10.0](https://github.com/getappmap/scanner/compare/v1.9.0...v1.10.0) (2021-10-01)

### Features

- Scanner are classes with named fields
  ([2bce496](https://github.com/getappmap/scanner/commit/2bce4969c715e913430023e182e0369544bc85ca))

# [1.9.0](https://github.com/getappmap/scanner/compare/v1.8.0...v1.9.0) (2021-10-01)

### Features

- post commit status to GitHub
  ([5298ff2](https://github.com/getappmap/scanner/commit/5298ff24e7c1e5feec13a39365584ef181fa64e2))

# [1.8.0](https://github.com/getappmap/scanner/compare/v1.7.0...v1.8.0) (2021-09-30)

### Bug Fixes

- Match slow query if any include pattern matches
  ([1478b9a](https://github.com/getappmap/scanner/commit/1478b9a2d47867ef32621025cc492f0c5420e432))

### Features

- Scan for SQL update in GET/HEAD request
  ([e00a85e](https://github.com/getappmap/scanner/commit/e00a85e664f21ddfb6f1409633c556f324f4ee86))

# [1.7.0](https://github.com/getappmap/scanner/compare/v1.6.2...v1.7.0) (2021-09-29)

### Features

- Update GitHub token format
  ([e765624](https://github.com/getappmap/scanner/commit/e76562405c8a28c050297f3bb6c5b16f69704f84))

## [1.6.2](https://github.com/getappmap/scanner/compare/v1.6.1...v1.6.2) (2021-09-23)

### Bug Fixes

- replace ms with s
  ([83f0cf2](https://github.com/getappmap/scanner/commit/83f0cf20f615110c5c5ad6c265df98db0e250364))

## [1.6.1](https://github.com/getappmap/scanner/compare/v1.6.0...v1.6.1) (2021-09-23)

### Bug Fixes

- Update [@appmap](https://github.com/appmap) deps
  ([f2b1cda](https://github.com/getappmap/scanner/commit/f2b1cdac1b7c1a7bc40f6ad0a3752e7227d5225e))

# [1.6.0](https://github.com/getappmap/scanner/compare/v1.5.6...v1.6.0) (2021-09-22)

### Bug Fixes

- Change default assertions config to be .js
  ([58a9c4d](https://github.com/getappmap/scanner/commit/58a9c4d6421582a3119b1c36b9a61f5ab3978642))

### Features

- Pass state to VS Code links
  ([94efff9](https://github.com/getappmap/scanner/commit/94efff906a5e97aaeda896641381fec46c930d55))

## [1.5.6](https://github.com/getappmap/scanner/compare/v1.5.5...v1.5.6) (2021-09-21)

### Bug Fixes

- Fix path appmaps for IDE links
  ([3344d40](https://github.com/getappmap/scanner/commit/3344d405000d345563a79555d14b9c28ef1b01e0))

## [1.5.5](https://github.com/getappmap/scanner/compare/v1.5.4...v1.5.5) (2021-09-21)

### Bug Fixes

- Fix path to appmap's cli
  ([1f38306](https://github.com/getappmap/scanner/commit/1f383064541684f858d32d80557222a0c7a92c59))

## [1.5.4](https://github.com/getappmap/scanner/compare/v1.5.3...v1.5.4) (2021-09-21)

### Bug Fixes

- Revert bin path
  ([4d72f53](https://github.com/getappmap/scanner/commit/4d72f53d325896332a30f56ad2d324e6298b28ec))

## [1.5.3](https://github.com/getappmap/scanner/compare/v1.5.2...v1.5.3) (2021-09-21)

### Bug Fixes

- Fix hashbang
  ([325e4d6](https://github.com/getappmap/scanner/commit/325e4d6420c89de537bc11cedae3ef8a33d9ce45))

## [1.5.2](https://github.com/getappmap/scanner/compare/v1.5.1...v1.5.2) (2021-09-21)

### Bug Fixes

- Add executable with hashbang
  ([ab42f06](https://github.com/getappmap/scanner/commit/ab42f06605b2b0c740abbbf75cff714a4785eaa4))

## [1.5.1](https://github.com/getappmap/scanner/compare/v1.5.0...v1.5.1) (2021-09-21)

### Bug Fixes

- Fix bin path
  ([13bdc01](https://github.com/getappmap/scanner/commit/13bdc017e187a78e215da79f69e406972d78e44e))

# [1.5.0](https://github.com/getappmap/scanner/compare/v1.4.0...v1.5.0) (2021-09-20)

### Features

- Add summary by scanners
  ([a3e9465](https://github.com/getappmap/scanner/commit/a3e9465d095e41d82da855d1df35389beb4cea5e))

# [1.4.0](https://github.com/getappmap/scanner/compare/v1.3.0...v1.4.0) (2021-09-08)

### Features

- Rename 'failures' to 'matches'
  ([a1675a6](https://github.com/getappmap/scanner/commit/a1675a65ebf9b6a198113255624247a707aa3d7b))
- Write scanner results into AppMap index
  ([ed029bf](https://github.com/getappmap/scanner/commit/ed029bfb40826e4542f55c8a42daa1dbf2b11f56))

# [1.3.0](https://github.com/getappmap/scanner/compare/v1.2.0...v1.3.0) (2021-09-08)

### Bug Fixes

- Clarify the role of assertion config id
  ([d72493a](https://github.com/getappmap/scanner/commit/d72493accc711be1edf48a245df8ed71db3b25fb))

### Features

- Enable configuration of builtin scanners via YAML
  ([3f3cd16](https://github.com/getappmap/scanner/commit/3f3cd16d25d6dd4b2849eb4f26ab83ba6a00d2cd))
- Rename some scanners to better indicate the problem
  ([6338ab2](https://github.com/getappmap/scanner/commit/6338ab2ada1ae767b97dac4a031fa18b2c5fdb2d))
- typedef EventFilter
  ([3876792](https://github.com/getappmap/scanner/commit/3876792d09ea683c01efafcec34a367f74912fd9))

# [1.2.0](https://github.com/getappmap/scanner/compare/v1.1.0...v1.2.0) (2021-09-08)

### Bug Fixes

- Detect query from view as mvc.template label
  ([24e164f](https://github.com/getappmap/scanner/commit/24e164f776299bd0b4c90f5d12f14ea7019ba3e0))
- Don't report repated matches of N+1 query
  ([9105ac8](https://github.com/getappmap/scanner/commit/9105ac86a740637f02fcc5274af1cb7713408d44))
- Remove import of string from yargs
  ([4124d95](https://github.com/getappmap/scanner/commit/4124d95f675074fceb45988fe2bba0c67e9ba0e3))

### Features

- Add new scanners
  ([99430f2](https://github.com/getappmap/scanner/commit/99430f245db57cf5aa876dbfc8fb0d0c0e491326))
- Copy query normalization code from @appland/models
  ([5d49afb](https://github.com/getappmap/scanner/commit/5d49afbe60a8b0f02e7f996eb72ca6fac8d1c2e1))
- Ensure that certain events are leaf nodes
  ([4e9d15b](https://github.com/getappmap/scanner/commit/4e9d15b2f79ca097d6d8f42bc61e5d927632b664))
- Ensure that validate is called before save
  ([eb20b44](https://github.com/getappmap/scanner/commit/eb20b443dcb9c0cf154261c32f680a9e22e31454))
- N+1 query scanner
  ([b767024](https://github.com/getappmap/scanner/commit/b767024eda016519066daa24f0d609873c4aefe2))

# [1.1.0](https://github.com/getappmap/scanner/compare/v1.0.1...v1.1.0) (2021-09-07)

### Features

- Read configuration from yaml
  ([bc166f4](https://github.com/getappmap/scanner/commit/bc166f4dbed7dc4a7cbf7fd58c7d172c6bcac53f))

## [1.0.1](https://github.com/getappmap/scanner/compare/v1.0.0...v1.0.1) (2021-09-07)

### Bug Fixes

- Rename package to `scanners`
  ([1bd10cd](https://github.com/getappmap/scanner/commit/1bd10cd3bdf1310930a23ebdfec453aa9e700829))

# 1.0.0 (2021-09-07)

### Features

- Initial release
  ([cbea9f3](https://github.com/getappmap/scanner/commit/cbea9f38f5d7f612716a21a3fd7db342f889e88a))
