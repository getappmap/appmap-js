# [@appland/appmap-v3.209.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.209.1...@appland/appmap-v3.209.2) (2026-12-10)


### Bug Fixes

* **cli:** Navie works with OpenAI when APPMAP_NAVIE_MODEL is set ([729734e](https://github.com/getappmap/appmap-js/commit/729734e793ad73cc06a67d855948f343be1c7f14))
* **navie:** Remove the Anthropic backend, which no longer works ([84580c6](https://github.com/getappmap/appmap-js/commit/84580c64c9fb88716f4e8945fe908b4e3844ec82))
* **navie:** Remove the Vertex AI backend, which no longer works ([793d4dd](https://github.com/getappmap/appmap-js/commit/793d4dd24f59491110a1728312f19c88a431f498))

# [@appland/appmap-v3.209.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.209.0...@appland/appmap-v3.209.1) (2026-12-07)


### Bug Fixes

* Link each package's npm page to its source repository ([e7b3553](https://github.com/getappmap/appmap-js/commit/e7b3553ed69a8b5871f0212555df491daf3ecc52))

# [@appland/appmap-v3.209.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.208.0...@appland/appmap-v3.209.0) (2026-12-06)


### Features

* **cli:** Report an --expand value that matches no package ([a060cb8](https://github.com/getappmap/appmap-js/commit/a060cb8c46b107f3ee998cb3f0515eb18a96d36e))

# [@appland/appmap-v3.208.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.207.1...@appland/appmap-v3.208.0) (2026-12-01)


### Bug Fixes

* **cli:** distinguish unreadable and missing AppMaps on open ([7e7c665](https://github.com/getappmap/appmap-js/commit/7e7c665f86217131a62dab977c29aba337601874))
* **cli:** Don't run a command after rejecting its arguments ([a5b24e9](https://github.com/getappmap/appmap-js/commit/a5b24e9a440878e0be052677139c958209ede7ba))
* **cli:** Keep drawing sequence diagrams after one file fails ([726b17b](https://github.com/getappmap/appmap-js/commit/726b17b9b1521e01f2e8a5b2437373acf1661617))
* **cli:** Keep viewer-only packages out of the native binary ([df71135](https://github.com/getappmap/appmap-js/commit/df71135695473c3df8d247c540ed675b156a320c))
* **cli:** serve only the opened file and the viewer's own assets ([8c0af2b](https://github.com/getappmap/appmap-js/commit/8c0af2bfdb3081753923114566ea8c59d9c46b4c))
* **cli:** Trim eventUpdates as well as events ([a4d62d4](https://github.com/getappmap/appmap-js/commit/a4d62d4195e2ac94a4aa55be06608cd59e29fcf4))
* **models:** Handle calls returning out of order ([4d0f0c8](https://github.com/getappmap/appmap-js/commit/4d0f0c8745248d9b59d2e396e763866a49aaecc0)), closes [#2430](https://github.com/getappmap/appmap-js/issues/2430) [#2399](https://github.com/getappmap/appmap-js/issues/2399)
* **query:** Apply eventUpdates when importing an AppMap ([f80db3b](https://github.com/getappmap/appmap-js/commit/f80db3b6bcac054ea5804ef3cf303e664c89f2de))


### Features

* **cli:** Name the sequence-diagram output file with --output ([d03119e](https://github.com/getappmap/appmap-js/commit/d03119ec0998312774fb7da01327ddccdb249f23))
* **cli:** Name the sequence-diagram-diff output file with --output ([6df2013](https://github.com/getappmap/appmap-js/commit/6df201378180040c53074575056c03c54a211ac4))
* **cli:** Report stack traces against the TypeScript sources ([4494d93](https://github.com/getappmap/appmap-js/commit/4494d935dc4fd5575995dcb47ef4453b279630f1))

# [@appland/appmap-v3.207.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.207.0...@appland/appmap-v3.207.1) (2026-11-30)


### Bug Fixes

* **cli:** Direct links into `appmap query ui` pages load again ([60682eb](https://github.com/getappmap/appmap-js/commit/60682ebf7e51633cbfdadae4d1877a114d1edfc3))

# [@appland/appmap-v3.207.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.206.0...@appland/appmap-v3.207.0) (2026-11-24)


### Bug Fixes

* **cli:** Archive accepts an absolute --output-file ([34c95f6](https://github.com/getappmap/appmap-js/commit/34c95f6cf3093892c67c95702df515713875b0bc)), closes [#2437](https://github.com/getappmap/appmap-js/issues/2437)
* **cli:** Compare no longer crashes on recordings without a recorder type ([10d82ef](https://github.com/getappmap/appmap-js/commit/10d82ef0b8e1ecc9f9971acd9d494e8eb9bed3e9)), closes [#2438](https://github.com/getappmap/appmap-js/issues/2438)
* **cli:** Pass revisions and source roots to git diff without a shell ([6b6db33](https://github.com/getappmap/appmap-js/commit/6b6db3319678868b815817a5bcf9dbbb6fe09b42))
* **cli:** Restore archives whose paths contain spaces ([c8e1db1](https://github.com/getappmap/appmap-js/commit/c8e1db1fe57ac21e0d44b345ce971d7cd71d660a))


### Features

* **cli:** Archive any directory of AppMaps with --appmap-dir ([4f9d1ca](https://github.com/getappmap/appmap-js/commit/4f9d1cace451bf55bb3a1d4e65a9d73875dea229)), closes [#2437](https://github.com/getappmap/appmap-js/issues/2437)
* **cli:** Archive without changing the AppMap directory, with --no-in-place ([2f252c2](https://github.com/getappmap/appmap-js/commit/2f252c2172fa37633cf7a2dd60927a0e6f6bf884)), closes [#2437](https://github.com/getappmap/appmap-js/issues/2437)
* **cli:** Compare and archive accept --expand, to split package lanes ([a680420](https://github.com/getappmap/appmap-js/commit/a680420d6ca8891fe4aa80001cc4ee8a6127064f)), closes [#2439](https://github.com/getappmap/appmap-js/issues/2439)
* **cli:** Compare two archive files directly ([b82de1b](https://github.com/getappmap/appmap-js/commit/b82de1b3cb68ffae5bf763c0278269a058381d1b)), closes [#2436](https://github.com/getappmap/appmap-js/issues/2436)

# [@appland/appmap-v3.206.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.205.0...@appland/appmap-v3.206.0) (2026-11-06)


### Bug Fixes

* **query:** Let the MCP server exit on its own when stdin closes ([1976918](https://github.com/getappmap/appmap-js/commit/1976918dd07da0856543431d8a5512bebd53d88e))
* **query:** Report MCP tool failures as isError results ([fb6bee6](https://github.com/getappmap/appmap-js/commit/fb6bee6923bfdcd2b24bba43f7a282d4cb24aa81))


### Features

* **query:** Start the MCP server before the index exists ([7dbf231](https://github.com/getappmap/appmap-js/commit/7dbf231ec984165773a1a29a910eaa84be80e41e))

# [@appland/appmap-v3.205.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.204.1...@appland/appmap-v3.205.0) (2026-10-30)


### Features

* Require Node 22 ([d4d97f8](https://github.com/getappmap/appmap-js/commit/d4d97f85e184ea5c799851718fa973da1d0baa7e))

# [@appland/appmap-v3.204.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.204.0...@appland/appmap-v3.204.1) (2026-10-13)


### Bug Fixes

* **cli:** Make appmap open show the AppMap viewer again ([bfa9fb4](https://github.com/getappmap/appmap-js/commit/bfa9fb482b9fccb33bc2d152323047c0b1453083))
* **cli:** mask header values recorded as arrays ([1e0ae62](https://github.com/getappmap/appmap-js/commit/1e0ae626f1042c469860fcc51149255012f494ae)), closes [#2404](https://github.com/getappmap/appmap-js/issues/2404)
* **cli:** serve JS, CSS, JSON and source maps with their media types ([3d88bab](https://github.com/getappmap/appmap-js/commit/3d88babddd840db565d84349a53faef710ad312b)), closes [#2406](https://github.com/getappmap/appmap-js/issues/2406)

# [@appland/appmap-v3.204.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.203.1...@appland/appmap-v3.204.0) (2026-09-19)


### Features

* **cli:** require the sequence diagram diff that reports moved blocks ([f46c121](https://github.com/getappmap/appmap-js/commit/f46c121e734b2238ff6bf6085e2154a3febf2228)), closes [#2402](https://github.com/getappmap/appmap-js/issues/2402)

# [@appland/appmap-v3.203.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.203.0...@appland/appmap-v3.203.1) (2026-09-18)


### Bug Fixes

* skip building fsevents on non-macOS npm/npx installs ([e1e675b](https://github.com/getappmap/appmap-js/commit/e1e675bc6e609936db2eabd0543f84e4637896ee))

# [@appland/appmap-v3.203.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.202.0...@appland/appmap-v3.203.0) (2026-09-16)


### Features

* **query:** add sql_normalized to query tree SQL nodes ([92ec566](https://github.com/getappmap/appmap-js/commit/92ec5665eec2438bff059beae6db9c9ba9937587))

# [@appland/appmap-v3.202.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.201.4...@appland/appmap-v3.202.0) (2026-09-16)


### Features

* **cli:** honor APPMAP_CUSTOMER_ID as entitlement in checkLicense ([8601365](https://github.com/getappmap/appmap-js/commit/8601365cf71745a5bd37f9a0d9dd91cbc75ef5b2))

# [@appland/appmap-v3.201.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.201.3...@appland/appmap-v3.201.4) (2026-09-11)


### Performance Improvements

* **cli:** Load subcommands and their heavy dependencies on dispatch ([c53c0fe](https://github.com/getappmap/appmap-js/commit/c53c0fe2c14e713c2c0a019c4a34796f9f37c4e8))

# [@appland/appmap-v3.201.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.201.2...@appland/appmap-v3.201.3) (2026-07-27)


### Bug Fixes

* **cli:** exclude source maps from pkg binary ([b84a452](https://github.com/getappmap/appmap-js/commit/b84a452c66877d5faa19df78cb62af7656f129de))

# [@appland/appmap-v3.201.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.201.1...@appland/appmap-v3.201.2) (2026-07-21)


### Bug Fixes

* **build-native:** switch pkg compression from Zstd to Brotli ([2e2b9b1](https://github.com/getappmap/appmap-js/commit/2e2b9b1466a6285cf656d05bd766e4de85ed46f0))

# [@appland/appmap-v3.201.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.201.0...@appland/appmap-v3.201.1) (2026-07-14)


### Bug Fixes

* **cli:** sanitize SQL in the class map, not just events ([9119b3d](https://github.com/getappmap/appmap-js/commit/9119b3df1c370004ed65a0c0f72149d972a8a66d))

# [@appland/appmap-v3.201.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.200.0...@appland/appmap-v3.201.0) (2026-07-11)


### Bug Fixes

* **cli:** sanitize eventUpdates too ([0cc5b94](https://github.com/getappmap/appmap-js/commit/0cc5b94f2c0828a93b1a5b85e2c8da5ec6e77dc6))
* **cli:** sanitize exits non-zero when any file in the batch is skipped ([77ce035](https://github.com/getappmap/appmap-js/commit/77ce035efdb748f08ca8a0186cf93bc2b27e6cfc))
* **cli:** the masking walk sanitizes metadata itself ([e280c56](https://github.com/getappmap/appmap-js/commit/e280c5601aad1a7968e75942325105f5905edffe))


### Features

* **cli:** add 'appmap sanitize' — equality-preserving value tokenization ([4b2cd63](https://github.com/getappmap/appmap-js/commit/4b2cd63d26dc2d171dbcdb4115bd5c2729b60dc6))
* **cli:** normalize AppMaps as the first step of sanitize ([5a414d9](https://github.com/getappmap/appmap-js/commit/5a414d98d7c8a1f3c3b17a2cbd482408c4e75a0b))
* **cli:** normalize HTTP routes in sanitize instead of tokenizing ([f76cd70](https://github.com/getappmap/appmap-js/commit/f76cd7085caa2449628d2dc142ae46a0a46f9f7f))
* **cli:** provenance markers for sanitize and trim ([1157abc](https://github.com/getappmap/appmap-js/commit/1157abc9687261227b3046ac3b5a2ba50f3396ec))

# [@appland/appmap-v3.200.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.199.2...@appland/appmap-v3.200.0) (2026-07-03)


### Bug Fixes

* **cli:** make `appmap trim` crash-safe and --max-length a real cap ([d37c53e](https://github.com/getappmap/appmap-js/commit/d37c53e85bb6e1bce113bfc2a9c6f9f486ae4b61))


### Features

* **cli:** add `appmap trim` command and shared value-truncation lib ([87824eb](https://github.com/getappmap/appmap-js/commit/87824eb418feb72d5a4387bb39cf39c22e80c124))

# [@appland/appmap-v3.199.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.199.1...@appland/appmap-v3.199.2) (2026-07-01)


### Bug Fixes

* Restore backward compatibility down to macOS 11.0 ([76dfbf2](https://github.com/getappmap/appmap-js/commit/76dfbf2df1ee0c566b0ef658c4f0ffa263fa2c03))

# [@appland/appmap-v3.199.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.199.0...@appland/appmap-v3.199.1) (2026-06-14)


### Bug Fixes

* **cli:** package built/html in binary instead of stale per-file asset paths ([d4aa5df](https://github.com/getappmap/appmap-js/commit/d4aa5df43e197455e9753d8b7584d2736c048a71))

# [@appland/appmap-v3.199.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.198.0...@appland/appmap-v3.199.0) (2026-06-10)


### Features

* **query:** query commands and mcp server ([c9c7d47](https://github.com/getappmap/appmap-js/commit/c9c7d47fbcfbb9ed1012d088970aa3af6ffa793b))

# [@appland/appmap-v3.198.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.197.1...@appland/appmap-v3.198.0) (2026-04-26)


### Features

* **components:** support remote RPC server connections via full URL configuration ([4b8fbd2](https://github.com/getappmap/appmap-js/commit/4b8fbd2a3fc90db730ad7374abb3d104f138ddab))

# [@appland/appmap-v3.197.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.197.0...@appland/appmap-v3.197.1) (2026-03-04)


### Bug Fixes

* **native:** build Linux binaries against GLIBC 2.28 for RHEL 8 compatibility ([3da2b87](https://github.com/getappmap/appmap-js/commit/3da2b8766d12f6ccd4bb6631c7f2918e042efd3a))

# [@appland/appmap-v3.197.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.196.2...@appland/appmap-v3.197.0) (2026-02-25)


### Features

* **navie:** differentiate telemetry events by command mode ([a72e140](https://github.com/getappmap/appmap-js/commit/a72e140827b549d9749745c9435804977e0b247b))

# [@appland/appmap-v3.196.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.196.1...@appland/appmap-v3.196.2) (2026-01-05)


### Bug Fixes

* Handle pruning of AppMap files > 500 MiB ([7f772a0](https://github.com/getappmap/appmap-js/commit/7f772a0ee5d5fec0311906232f90ad3f5fb59fd6))

# [@appland/appmap-v3.196.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.196.0...@appland/appmap-v3.196.1) (2025-11-25)


### Bug Fixes

* **cli:** move pkg dependency to devDependencies ([50e1737](https://github.com/getappmap/appmap-js/commit/50e1737bcfd823de6f6559832b85149166669db9))

# [@appland/appmap-v3.196.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.195.0...@appland/appmap-v3.196.0) (2025-10-30)


### Features

* Add new telemetry properties to CLI and scanner ([a66ef1e](https://github.com/getappmap/appmap-js/commit/a66ef1ecdc4ca993d7440795f8ae20e0343cde17))

# [@appland/appmap-v3.195.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.194.1...@appland/appmap-v3.195.0) (2025-10-17)


### Features

* **navie:** Display environment-configured models in selector ([122bb11](https://github.com/getappmap/appmap-js/commit/122bb116be5aa94a3827d28480abe2b69bb9b7fd))

# [@appland/appmap-v3.194.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.194.0...@appland/appmap-v3.194.1) (2025-10-14)


### Bug Fixes

* Don't crash on licence check errors ([9f69776](https://github.com/getappmap/appmap-js/commit/9f697765496c890c8f3cd1f50e58d30ca4adb642))

# [@appland/appmap-v3.194.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.193.1...@appland/appmap-v3.194.0) (2025-10-09)


### Features

* Deduplicate location patterns in buildContextRequest and gatherer commands ([dc338bb](https://github.com/getappmap/appmap-js/commit/dc338bb6762a4a05ea3aaee187efa1354432f964))

# [@appland/appmap-v3.193.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.193.0...@appland/appmap-v3.193.1) (2025-10-09)


### Bug Fixes

* Make sure application insights telemetry quits gracefully ([a5ffd12](https://github.com/getappmap/appmap-js/commit/a5ffd12333561be117254587ace8f32553e00983))

# [@appland/appmap-v3.193.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.192.0...@appland/appmap-v3.193.0) (2025-10-07)


### Bug Fixes

* **cli:** Allow the event loop to drain when exiting ([2428411](https://github.com/getappmap/appmap-js/commit/2428411bf267adff9a6909c8ddfea8ca328da03a))
* **cli:** Remove unnecessary warning log in setConfigurationV2 handler ([97b503b](https://github.com/getappmap/appmap-js/commit/97b503b146ca3be6ba826d61c6b9e75f914ef087))


### Features

* **cli:** Add hidden command for testing telemetry events ([1f8d165](https://github.com/getappmap/appmap-js/commit/1f8d165dcacfa52530b998e4cf151dcab024efb4))
* **cli:** Use a configurable telemetry endpoint ([3de5d9f](https://github.com/getappmap/appmap-js/commit/3de5d9f1a322e6414d80d41f124f2e1d8995cc06))

# [@appland/appmap-v3.192.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.191.2...@appland/appmap-v3.192.0) (2025-07-18)


### Features

* Update @appland/navie to v1.48.0 ([0af6bcf](https://github.com/getappmap/appmap-js/commit/0af6bcf12fc2c73ef4664f2af44a3c85aee64c57))

# [@appland/appmap-v3.191.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.191.1...@appland/appmap-v3.191.2) (2025-07-07)


### Bug Fixes

* Improve worst case performance of file indexing ([3a8baa1](https://github.com/getappmap/appmap-js/commit/3a8baa18f7fdb7b4ecf8df91ce2f4ff27ea13d18))

# [@appland/appmap-v3.191.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.191.0...@appland/appmap-v3.191.1) (2025-06-04)


### Bug Fixes

* Package MacOS binaries with native modules of the correct ([ce65cf1](https://github.com/getappmap/appmap-js/commit/ce65cf18594b275148696b8ec93dc514b9f4e368))

# [@appland/appmap-v3.191.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.190.0...@appland/appmap-v3.191.0) (2025-06-03)


### Features

* Add telemetry for Navie and RPC errors ([b98a9f4](https://github.com/getappmap/appmap-js/commit/b98a9f416d34f07b91376ca5b87d1f6c5e220aac))
* Improve ModelRegistry selection robustness ([735e88d](https://github.com/getappmap/appmap-js/commit/735e88d3c1857d1d85c9bd1d150a6658b3d2ae5e))

# [@appland/appmap-v3.190.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.189.4...@appland/appmap-v3.190.0) (2025-05-28)


### Features

* Add RPC endpoints for test invocation ([9aea807](https://github.com/getappmap/appmap-js/commit/9aea807260acbe54048aa9f1bb471882ef8da0a1))
* Implement core test invocation logic in CLI ([4e9ea04](https://github.com/getappmap/appmap-js/commit/4e9ea0492ec540d2fd0b4aa6716c61fb94a84273))
* Integrate test invocation into Navie RPC context ([6bfd96d](https://github.com/getappmap/appmap-js/commit/6bfd96d8f5504d3897ca892cb7be20196af83b1c))

# [@appland/appmap-v3.189.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.189.3...@appland/appmap-v3.189.4) (2025-05-23)


### Bug Fixes

* Limit number of subdirectory entries when listing files ([35db9ca](https://github.com/getappmap/appmap-js/commit/35db9ca00ff125e86648533227933cb6419e18f8))

# [@appland/appmap-v3.189.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.189.2...@appland/appmap-v3.189.3) (2025-05-22)


### Bug Fixes

* Update pkg dependency to use patched version ([173c58a](https://github.com/getappmap/appmap-js/commit/173c58a027ef1ab9b3fa81bfc9986af3dfc662a2))

# [@appland/appmap-v3.189.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.189.1...@appland/appmap-v3.189.2) (2025-05-22)


### Bug Fixes

* Address a race condition in binary bootstrapping ([1d3de7e](https://github.com/getappmap/appmap-js/commit/1d3de7e2339e1e8e98f1f36dbb0cd83b70afe3cf))

# [@appland/appmap-v3.189.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.189.0...@appland/appmap-v3.189.1) (2025-05-16)


### Bug Fixes

* Update parseLocation to handle negative line numbers correctly ([871139a](https://github.com/getappmap/appmap-js/commit/871139a659115725ffb06276f8f2941456b9ed25)), closes [#2304](https://github.com/getappmap/appmap-js/issues/2304)

# [@appland/appmap-v3.189.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.7...@appland/appmap-v3.189.0) (2025-05-10)


### Features

* Ignore some files in the diff and remove diff size limit ([1faa73a](https://github.com/getappmap/appmap-js/commit/1faa73a23a159fad659b2fcf52731563335c5a73))

# [@appland/appmap-v3.188.7](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.6...@appland/appmap-v3.188.7) (2025-05-01)


### Bug Fixes

* Migrate from node-sqlite3-wasm to better-sqlite3 ([47b7698](https://github.com/getappmap/appmap-js/commit/47b769860ce7a55dc3806981da2a78a408bc0648))

# [@appland/appmap-v3.188.6](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.5...@appland/appmap-v3.188.6) (2025-04-28)


### Bug Fixes

* Attempt to migrate if fetching user_version fails ([1a40590](https://github.com/getappmap/appmap-js/commit/1a4059053e8b9dfb3a50dc2827fa0a314829da30))
* Update the chat history database name ([eddcc24](https://github.com/getappmap/appmap-js/commit/eddcc2480b77f571735bfe5529e6ec34489cd462))

# [@appland/appmap-v3.188.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.4...@appland/appmap-v3.188.5) (2025-04-22)


### Bug Fixes

* Thread index database migrations are now atomic ([#2280](https://github.com/getappmap/appmap-js/issues/2280)) ([0e114d9](https://github.com/getappmap/appmap-js/commit/0e114d9b6469405cbd97e1c809122990cdc63c3e))

# [@appland/appmap-v3.188.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.3...@appland/appmap-v3.188.4) (2025-04-16)


### Bug Fixes

* Index AppMaps in parallel ([9d42d51](https://github.com/getappmap/appmap-js/commit/9d42d51707b55a2f66956a86fc427f10d78e4a7d))

# [@appland/appmap-v3.188.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.2...@appland/appmap-v3.188.3) (2025-04-15)


### Bug Fixes

* Add strict types for event errors ([8d9578d](https://github.com/getappmap/appmap-js/commit/8d9578d15c944576eb178ab430da167ddabbcb55))
* Enable WAL mode for thread index db ([ffc573d](https://github.com/getappmap/appmap-js/commit/ffc573d76290755b0d9d544d008a95fceeda517e))
* Only (re-)index threads upon sending a user message ([5b915a8](https://github.com/getappmap/appmap-js/commit/5b915a88314f9edb1e1dce971e6caf598b5de9cb))
* Upgrade requests over IPv4 are now properly forwarded ([9cd9095](https://github.com/getappmap/appmap-js/commit/9cd9095bfb6c8683fbe3889e39d796f8f5634ecf))

# [@appland/appmap-v3.188.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.1...@appland/appmap-v3.188.2) (2025-04-10)


### Bug Fixes

* Normalize Windows paths on ingress ([80740ae](https://github.com/getappmap/appmap-js/commit/80740aeeb2c75f787814c7c5e00414a2224346bb))

# [@appland/appmap-v3.188.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.188.0...@appland/appmap-v3.188.1) (2025-04-10)


### Bug Fixes

* Only ack a message after chat history is read ([5ec6084](https://github.com/getappmap/appmap-js/commit/5ec6084f2c57e4f65b2a0efd0835b0dc5a731678))
* Registering a thread flushes it to disk ([4e2c7ca](https://github.com/getappmap/appmap-js/commit/4e2c7ca4ca507a5022d0f05c44960b5d2788bca1))
* Use file system paths over URIs when pinning items ([7e23bcf](https://github.com/getappmap/appmap-js/commit/7e23bcf4dce5003cf4c8784b1c3dd8b759dd6c83))

# [@appland/appmap-v3.188.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.187.0...@appland/appmap-v3.188.0) (2025-04-09)


### Bug Fixes

* Address cases where /diff was ignored ([0d205a2](https://github.com/getappmap/appmap-js/commit/0d205a2ae485db3d233d85e665934960661accd7))
* Post-round-trip code selections now use the proper type ([5ec5034](https://github.com/getappmap/appmap-js/commit/5ec5034af4fd087301639a718f434b75fc542d24))


### Features

* Add backwards compatibility for unsupported thread log front ends ([85084c0](https://github.com/getappmap/appmap-js/commit/85084c0e3f35f23a0700d4e9721c7386f7d3b206))
* Add URI ([32039e8](https://github.com/getappmap/appmap-js/commit/32039e84e2668d9efd7520f9f7183b2809044d6e))
* Implement v1.navie.thread RPC methods ([e575874](https://github.com/getappmap/appmap-js/commit/e57587494bbeb391fc7eb86a088e8f5ea690ef95))
* Implement v1.navie.thread.stopCompletion method ([41b6c81](https://github.com/getappmap/appmap-js/commit/41b6c810d3eda4d134a68681d6550833919fd83e))

# [@appland/appmap-v3.187.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.186.3...@appland/appmap-v3.187.0) (2025-03-27)


### Features

* Implement v1.navie.models RPC methods ([ab5a263](https://github.com/getappmap/appmap-js/commit/ab5a263816a5f37c9fb61e63ce74c1ac6ea799c0))

# [@appland/appmap-v3.186.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.186.2...@appland/appmap-v3.186.3) (2025-03-14)


### Bug Fixes

* Update @appland/navie to v1.43.3 ([4f742e9](https://github.com/getappmap/appmap-js/commit/4f742e949c29dac79f261c9e4324e6714cb0ddf7))

# [@appland/appmap-v3.186.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.186.1...@appland/appmap-v3.186.2) (2025-03-14)


### Bug Fixes

* Make sure there's only a single PerformanceObserver ([0c84e42](https://github.com/getappmap/appmap-js/commit/0c84e42c98c09baad85e67d7920ae686e3812973))

# [@appland/appmap-v3.186.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.186.0...@appland/appmap-v3.186.1) (2025-03-11)


### Bug Fixes

* Add PerformanceObserver import ([#2258](https://github.com/getappmap/appmap-js/issues/2258)) ([595b542](https://github.com/getappmap/appmap-js/commit/595b542c33529b7fb5e8ed07126f44bc5a545137))

# [@appland/appmap-v3.186.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.185.3...@appland/appmap-v3.186.0) (2025-02-27)


### Bug Fixes

* Fix file index scoring priorities ([9c798bc](https://github.com/getappmap/appmap-js/commit/9c798bca5c943e9e344b838314f9e0739082c4d9))
* Migrate from better-sqlite3 to node-sqlite3-wasm for improved compatibility ([86e0fe5](https://github.com/getappmap/appmap-js/commit/86e0fe5386286816473c0b16a91f7fa80f8706af))


### Features

* Cache the file index ([fa465d2](https://github.com/getappmap/appmap-js/commit/fa465d244688da939c86444ba4652feff207f378))
* Show performance measurements in navie CLI command ([7ede2e7](https://github.com/getappmap/appmap-js/commit/7ede2e7c0e9d07382b4dd61b06ac10f1f573bd2c))

# [@appland/appmap-v3.185.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.185.2...@appland/appmap-v3.185.3) (2025-02-19)


### Bug Fixes

* Improve logging around edge cases ([e5b9e30](https://github.com/getappmap/appmap-js/commit/e5b9e30697b6b68ce295b7014c9f01d279caa4ab))
* Normalize paths on ingress ([e8b906b](https://github.com/getappmap/appmap-js/commit/e8b906b748efe176394367ea4b1f8bed07a1dd06))

# [@appland/appmap-v3.185.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.185.1...@appland/appmap-v3.185.2) (2025-02-12)


### Bug Fixes

* Update @appland/navie to v1.42.1 ([cb9ac3f](https://github.com/getappmap/appmap-js/commit/cb9ac3f00296ea1e0a5484d1086e3b1e4bfd64a4))

# [@appland/appmap-v3.185.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.185.0...@appland/appmap-v3.185.1) (2025-02-09)


### Bug Fixes

* Normalize Windows path locations ([d385771](https://github.com/getappmap/appmap-js/commit/d385771d3c80cfc95ea5b38b8bfd52ba1842e551))

# [@appland/appmap-v3.185.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.184.0...@appland/appmap-v3.185.0) (2025-02-05)


### Features

* Add basic memory persistence to Windows ([e5402af](https://github.com/getappmap/appmap-js/commit/e5402af09e693de5e482df2b22133aba95b15b13))
* Support for file exclusion patterns in Navie ([2d1dcdf](https://github.com/getappmap/appmap-js/commit/2d1dcdf8caea5338be33da71ecb73900f0aa6882))

# [@appland/appmap-v3.184.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.183.0...@appland/appmap-v3.184.0) (2025-01-29)


### Features

* Add a nop replacement for remote Navie ([42b446e](https://github.com/getappmap/appmap-js/commit/42b446e4267c51d53bf17b004db5fbeb448d48e0))

# [@appland/appmap-v3.183.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.182.0...@appland/appmap-v3.183.0) (2025-01-24)


### Features

* Add diff context to any question ([a0afcd9](https://github.com/getappmap/appmap-js/commit/a0afcd94b4de8a9ffe7ceb4fe95018894f517f80))
* Skip large diffs when generating context for the LLM ([4258181](https://github.com/getappmap/appmap-js/commit/425818119404f9ae471dee5c39c8258e718f7bd6)), closes [#2173](https://github.com/getappmap/appmap-js/issues/2173)

# [@appland/appmap-v3.182.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.181.2...@appland/appmap-v3.182.0) (2025-01-23)


### Bug Fixes

* Convert raw keywords to query terms when searching for help ([1a9b88b](https://github.com/getappmap/appmap-js/commit/1a9b88b362ce40118a0611a873a36b0eb6a69cf4))
* Tokenization no longer hangs the process ([a7df088](https://github.com/getappmap/appmap-js/commit/a7df088461add710b0f5e91aaec0ce92b2e1baed))


### Features

* navie --ui ([8a48e81](https://github.com/getappmap/appmap-js/commit/8a48e8154ac2d6b4976b1ef00d046d68d6709cb9))

# [@appland/appmap-v3.181.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.181.1...@appland/appmap-v3.181.2) (2025-01-13)


### Bug Fixes

* --no-sandbox to generate PNG from sequence diagram ([d7a4c99](https://github.com/getappmap/appmap-js/commit/d7a4c99a846d43bc30b9a132bf733291e0672e85))

# [@appland/appmap-v3.181.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.181.0...@appland/appmap-v3.181.1) (2025-01-13)


### Bug Fixes

* Return whole lines when looking up source code ([1061f19](https://github.com/getappmap/appmap-js/commit/1061f19a53adfe8fd98e554cea7e020ad9f9eb16))

# [@appland/appmap-v3.181.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.180.4...@appland/appmap-v3.181.0) (2025-01-07)


### Features

* Display conversation quota and status ([3149116](https://github.com/getappmap/appmap-js/commit/3149116296140b6fb4d236079eecb0ed7b3f47e9))

# [@appland/appmap-v3.180.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.180.3...@appland/appmap-v3.180.4) (2025-01-06)


### Bug Fixes

* Include working changes during [@review](https://github.com/review) ([d2b8535](https://github.com/getappmap/appmap-js/commit/d2b85351d6f510409bd36025983a5cdd378845ef))

# [@appland/appmap-v3.180.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.180.2...@appland/appmap-v3.180.3) (2025-01-02)


### Bug Fixes

* Update @appland/navie to v1.39.3 ([ccbda7c](https://github.com/getappmap/appmap-js/commit/ccbda7c212c9963614260c0e297339b73a04a425))

# [@appland/appmap-v3.180.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.180.1...@appland/appmap-v3.180.2) (2024-12-30)


### Bug Fixes

* Default the custom welcome message to ON ([10e227c](https://github.com/getappmap/appmap-js/commit/10e227c337c0c6708276c46e26c6bf489effea3a))

# [@appland/appmap-v3.180.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.180.0...@appland/appmap-v3.180.1) (2024-12-20)


### Bug Fixes

* Working changes now include untracked files ([98299ca](https://github.com/getappmap/appmap-js/commit/98299cacc178798e1cf624b1aa21b805ba7aec23))

# [@appland/appmap-v3.180.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.179.0...@appland/appmap-v3.180.0) (2024-12-18)


### Bug Fixes

* Add end line in snippet locations ([1d52bff](https://github.com/getappmap/appmap-js/commit/1d52bff1f8379b62d919941c0738649ef1ed8066))
* Allow pinning files outside source directories ([2c41140](https://github.com/getappmap/appmap-js/commit/2c4114047c4c61595f3bfe5d7f3ec1697e6be3ea))
* Always make location relative in context items ([959d57f](https://github.com/getappmap/appmap-js/commit/959d57f780bc7d125fb315e87294e36849ae7295))
* Collect only a snippet if the requested file would be too large ([ce0a324](https://github.com/getappmap/appmap-js/commit/ce0a3249df46b4d03d32b493b28dc34eedac8287))
* Don't allow location lookup to go outside of source directories ([b911dab](https://github.com/getappmap/appmap-js/commit/b911dabda7c0494daedc7152215fd67b2d2683af))
* Get rid of ./ when listing project root directories ([526b9c4](https://github.com/getappmap/appmap-js/commit/526b9c4d89e0b658210237cac301b61f43e17302))
* Handle location requests with 0 as the starting line ([8efb2aa](https://github.com/getappmap/appmap-js/commit/8efb2aa10fc12e800ff6380af262c2686c49c16f))
* Skip binary files when collecting context ([2f06be2](https://github.com/getappmap/appmap-js/commit/2f06be21def666fc07800ee5f9be15e2516a19eb))


### Features

* Allow looking up directory listings when collecting context ([b1f8441](https://github.com/getappmap/appmap-js/commit/b1f8441b07ae3619b2279bc4fe3c90e7afe4ee8d))

# [@appland/appmap-v3.179.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.178.0...@appland/appmap-v3.179.0) (2024-12-18)


### Features

* Add rpc command system.listMethods ([6edf167](https://github.com/getappmap/appmap-js/commit/6edf1671dc69288fe18173769299e64a212c0950))
* Define v2.navie.metadata and v2.navie.welcome ([1f9346d](https://github.com/getappmap/appmap-js/commit/1f9346d08f211ce4c1cb53c3ab3ee190ee45b707))
* The welcome message considers any code selections ([b859cf5](https://github.com/getappmap/appmap-js/commit/b859cf54e0d6e2f25b3c52476b7a1583d313f857))

# [@appland/appmap-v3.178.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.177.1...@appland/appmap-v3.178.0) (2024-12-11)


### Features

* Add loading indicator and static header to welcome message component ([4bd6fda](https://github.com/getappmap/appmap-js/commit/4bd6fdad8a9377b723ff463caa26a6d7a6e58da9))

# [@appland/appmap-v3.177.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.177.0...@appland/appmap-v3.177.1) (2024-12-10)


### Bug Fixes

* Update gitignore ([2d349b0](https://github.com/getappmap/appmap-js/commit/2d349b0f9945c41cec8e1d997231da1a1e185c10))

# [@appland/appmap-v3.177.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.176.0...@appland/appmap-v3.177.0) (2024-12-10)


### Bug Fixes

* `[@review](https://github.com/review)` base branch is now main, master or develop ([77a8d86](https://github.com/getappmap/appmap-js/commit/77a8d863d8ca232aa6fd7f9924b4c4e3ba526e04))


### Features

* Add welcome message completions ([5e627d2](https://github.com/getappmap/appmap-js/commit/5e627d20ed0bc19a92938203641848f338ac1e37))
* Dynamic welcome message is not always enabled ([24034cf](https://github.com/getappmap/appmap-js/commit/24034cfc35ecd2894ac1cba66332179501e5ce31))

# [@appland/appmap-v3.176.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.175.0...@appland/appmap-v3.176.0) (2024-12-02)


### Features

* Update @appland/search ([46ef62f](https://github.com/getappmap/appmap-js/commit/46ef62f91991f347124e9c9956a80ca011f5d5ff))

# [@appland/appmap-v3.175.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.174.3...@appland/appmap-v3.175.0) (2024-12-01)


### Bug Fixes

* Import and use CodeObjectType ([c0b0e6a](https://github.com/getappmap/appmap-js/commit/c0b0e6adc514847f59885b7d7a7da4132e9c1574))


### Features

* Associate boost factor data with a session id ([7031193](https://github.com/getappmap/appmap-js/commit/70311932553adb0aca4ae7f6f11af23790921bdf))
* Define and export SnippetId type ([8e3be79](https://github.com/getappmap/appmap-js/commit/8e3be7949c62a11ed1d57b1c88df2868aa3f10cd))
* Search for AppMap data using @appland/search ([ac00047](https://github.com/getappmap/appmap-js/commit/ac0004717147a095f1fa609c2aa341dec6e6c7bc))

# [@appland/appmap-v3.174.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.174.2...@appland/appmap-v3.174.3) (2024-11-26)


### Bug Fixes

* Update `@appland/navie` to v1.36.2 ([5e008f3](https://github.com/getappmap/appmap-js/commit/5e008f319e2de123fddbcdb01fa6d15cb2509728))

# [@appland/appmap-v3.174.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.174.1...@appland/appmap-v3.174.2) (2024-11-19)


### Bug Fixes

* Add `[@search](https://github.com/search)` and `[@review](https://github.com/review)` to command completions ([c0c40f4](https://github.com/getappmap/appmap-js/commit/c0c40f466791f95f3428dad87faac9f952d7e8d2))

# [@appland/appmap-v3.174.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.174.0...@appland/appmap-v3.174.1) (2024-11-11)


### Bug Fixes

* Update @appland/navie to v1.36.0 ([8b6920c](https://github.com/getappmap/appmap-js/commit/8b6920ce027de4a8a80ef8e7ab8a440eb84d62c7))

# [@appland/appmap-v3.174.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.173.1...@appland/appmap-v3.174.0) (2024-11-11)


### Features

* Integrate `[@review](https://github.com/review)` command ([b21f36e](https://github.com/getappmap/appmap-js/commit/b21f36ed02929a479ea9512a4a81d8b7777f1b01))

# [@appland/appmap-v3.173.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.173.0...@appland/appmap-v3.173.1) (2024-11-06)


### Bug Fixes

* Bump @appland/search version ([5a7da7b](https://github.com/getappmap/appmap-js/commit/5a7da7b6b0a15598182b3a509186a7fb35695aa6))

# [@appland/appmap-v3.173.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.172.1...@appland/appmap-v3.173.0) (2024-11-06)


### Features

* Refactor fulltext search to use @appland/search ([fa52118](https://github.com/getappmap/appmap-js/commit/fa5211812c173657b5c70ce3f4e60e4c996d7495))

# [@appland/appmap-v3.172.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.172.0...@appland/appmap-v3.172.1) (2024-10-31)


### Bug Fixes

* Adjust whitespace of the first line of patch separately ([038093b](https://github.com/getappmap/appmap-js/commit/038093b4b67d9fbcbb77f02986d318054f23a081)), closes [#2095](https://github.com/getappmap/appmap-js/issues/2095)

# [@appland/appmap-v3.172.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.171.2...@appland/appmap-v3.172.0) (2024-10-22)


### Features

* Support Gemini via Vertex AI ([fc4dabf](https://github.com/getappmap/appmap-js/commit/fc4dabf1f5de1a9ff3695f3397729a19fb299c95))

# [@appland/appmap-v3.171.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.171.1...@appland/appmap-v3.171.2) (2024-10-21)


### Bug Fixes

* ensure pinned file content is fresh ([dcdf7c1](https://github.com/getappmap/appmap-js/commit/dcdf7c109a139401441e7b705729299de9ee196e))

# [@appland/appmap-v3.171.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.171.0...@appland/appmap-v3.171.1) (2024-10-18)


### Bug Fixes

* Listen on localhost for IPv4 and IPv6 ([53f0420](https://github.com/getappmap/appmap-js/commit/53f0420ad6fa2884ab3c18f706c1516cff15c318))

# [@appland/appmap-v3.171.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.170.0...@appland/appmap-v3.171.0) (2024-10-15)


### Features

* Report AppMap usage stats ([3a59ecd](https://github.com/getappmap/appmap-js/commit/3a59ecd1c80f48626bf5eec4103bb4b4edf55d9d))

# [@appland/appmap-v3.170.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.169.2...@appland/appmap-v3.170.0) (2024-10-14)


### Features

* Ignore more directories of vendored code ([24a791e](https://github.com/getappmap/appmap-js/commit/24a791e32f4a589d93327595bd4af2c459c03fa3))

# [@appland/appmap-v3.169.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.169.1...@appland/appmap-v3.169.2) (2024-10-14)


### Bug Fixes

* Bind the RPC server to localhost ([06b3791](https://github.com/getappmap/appmap-js/commit/06b3791d6f3a896c917e1d2827da53c2af22d5a0))

# [@appland/appmap-v3.169.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.169.0...@appland/appmap-v3.169.1) (2024-10-09)


### Bug Fixes

* don't index js source maps or yarn.lock ([c70587d](https://github.com/getappmap/appmap-js/commit/c70587d34af75fb6e7fbb6bc7ef208e2f7b480ba))
* remove string interpolation ([087d63c](https://github.com/getappmap/appmap-js/commit/087d63cd97aedbd9d6ff9413ee104348d35f5894))

# [@appland/appmap-v3.169.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.168.1...@appland/appmap-v3.169.0) (2024-10-08)


### Features

* Update @appland/navie to v1.33.0 ([5c14b1c](https://github.com/getappmap/appmap-js/commit/5c14b1c78923105bf81d4da592e5f3b4b849495f))

# [@appland/appmap-v3.168.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.168.0...@appland/appmap-v3.168.1) (2024-10-07)


### Bug Fixes

* mjs file is not binary data ([5c26aed](https://github.com/getappmap/appmap-js/commit/5c26aedea2e587571fee4732cea00f72abad052e))

# [@appland/appmap-v3.168.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.167.0...@appland/appmap-v3.168.0) (2024-10-06)


### Features

* Ignore large data files ([4b10599](https://github.com/getappmap/appmap-js/commit/4b105995985e1c00a470141135acf457f02d4ee5))

# [@appland/appmap-v3.167.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.166.0...@appland/appmap-v3.167.0) (2024-10-02)


### Features

* Export Subscription types ([f2bc44b](https://github.com/getappmap/appmap-js/commit/f2bc44bec3b5f32e8075ec1d94e64d5b9ae39f83))

# [@appland/appmap-v3.166.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.165.0...@appland/appmap-v3.166.0) (2024-10-02)


### Features

* Report subscription status on thread creation ([4343ed1](https://github.com/getappmap/appmap-js/commit/4343ed143d4bb0ef09ec4556f1d4ab103664e567))

# [@appland/appmap-v3.165.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.164.0...@appland/appmap-v3.165.0) (2024-10-02)


### Features

* Ignore .appmap and .navie directories when selecting context ([c81ea51](https://github.com/getappmap/appmap-js/commit/c81ea51308069cdf40a35fc435c2cad8a039e9d2))

# [@appland/appmap-v3.164.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.6...@appland/appmap-v3.164.0) (2024-09-19)


### Bug Fixes

* Drop SIGINT handler in trajectory ([ef0cb3b](https://github.com/getappmap/appmap-js/commit/ef0cb3b39e4de703f9901d200596975581ce9ab2))
* Fix context collection of absolute paths ([9cd56dd](https://github.com/getappmap/appmap-js/commit/9cd56dd3cf762f0fe6fdcb999aa7d91e55dd3b1f))
* Remove file size limitation on indexing ([5c28821](https://github.com/getappmap/appmap-js/commit/5c2882170cb3f3d735cf8f6909d28cd3c80b3ca9))


### Features

* Accept more path variations ([4b752c0](https://github.com/getappmap/appmap-js/commit/4b752c0f89a11b32941ad92b93c701bf1cfc78a8))
* Add --trajectory-file option ([6e0ae7c](https://github.com/getappmap/appmap-js/commit/6e0ae7c632fde8c812937a124a8131e62f3639cd))

# [@appland/appmap-v3.163.6](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.5...@appland/appmap-v3.163.6) (2024-09-17)


### Bug Fixes

* Update @appland/navie to v1.28.0 ([d32668c](https://github.com/getappmap/appmap-js/commit/d32668c2d53b45de4d954060285147bc73f54950))

# [@appland/appmap-v3.163.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.4...@appland/appmap-v3.163.5) (2024-09-17)


### Bug Fixes

* Update @appland/navie to v1.27.2 ([8e2b816](https://github.com/getappmap/appmap-js/commit/8e2b816ed1b111552721c09f1e058d1b4ec9cd8f))

# [@appland/appmap-v3.163.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.3...@appland/appmap-v3.163.4) (2024-09-08)


### Bug Fixes

* Prevent a case where tokens would appear out of order ([d22b027](https://github.com/getappmap/appmap-js/commit/d22b0275e3967381c9a063448f3d4fbfa8fcc267))

# [@appland/appmap-v3.163.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.2...@appland/appmap-v3.163.3) (2024-09-05)


### Bug Fixes

* Disable History on Windows ([3095090](https://github.com/getappmap/appmap-js/commit/30950907f5560071a7fce2fd0a0873043d284964))

# [@appland/appmap-v3.163.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.1...@appland/appmap-v3.163.2) (2024-09-04)


### Bug Fixes

* Create history dir if it does not exist ([75fc426](https://github.com/getappmap/appmap-js/commit/75fc426dd1d22202d799bb74267c4c8e366d62d1)), closes [#1973](https://github.com/getappmap/appmap-js/issues/1973)

# [@appland/appmap-v3.163.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.163.0...@appland/appmap-v3.163.1) (2024-09-03)


### Bug Fixes

* Update @appland/navie to v1.27.0 ([dfd256e](https://github.com/getappmap/appmap-js/commit/dfd256ec8f282be3846fbe9c4b51f699cfdf1ef7))

# [@appland/appmap-v3.163.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.162.0...@appland/appmap-v3.163.0) (2024-09-03)


### Features

* Allow passing a <change>-set to apply CLI command ([9055d9a](https://github.com/getappmap/appmap-js/commit/9055d9a5a868032a93d7c948260ad091de5caf13))
* Support providing change directly to the RPC update method ([31fe29b](https://github.com/getappmap/appmap-js/commit/31fe29b027f45e5eab04c20792be71047e75b9ad))

# [@appland/appmap-v3.162.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.161.1...@appland/appmap-v3.162.0) (2024-09-02)


### Bug Fixes

* Include filename in SourceIndex ([f0dbc6d](https://github.com/getappmap/appmap-js/commit/f0dbc6d8e2e61d62cd873b43ae9c3407455487b6))


### Features

* Define new History format and message organization ([7dee821](https://github.com/getappmap/appmap-js/commit/7dee821c349918817a834c747e47475a8a75080b))
* navie --thread-id option ([bf35daa](https://github.com/getappmap/appmap-js/commit/bf35daaa24f3e0a9d8156c75b8cea4f04bd1df24))

# [@appland/appmap-v3.161.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.161.0...@appland/appmap-v3.161.1) (2024-08-30)


### Bug Fixes

* Update @appland/rpc, @appland/navie ([3a9648c](https://github.com/getappmap/appmap-js/commit/3a9648ca4b5cb5b8b6c966072f6837f240a1d0d7))

# [@appland/appmap-v3.161.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.160.0...@appland/appmap-v3.161.0) (2024-08-30)


### Features

* Add an implementation of `v1.navie.suggest` ([919f57b](https://github.com/getappmap/appmap-js/commit/919f57b3b87ce0923915b0de89e66054fdfdc7ec))

# [@appland/appmap-v3.160.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.159.0...@appland/appmap-v3.160.0) (2024-08-23)


### Features

* Support for Anthropic AI API ([5ba1694](https://github.com/getappmap/appmap-js/commit/5ba16947674f23cc72785ba0fd8dd51a6e4af815))

# [@appland/appmap-v3.159.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.158.1...@appland/appmap-v3.159.0) (2024-08-16)


### Features

* Remove unused @appland/client commands ([a54f352](https://github.com/getappmap/appmap-js/commit/a54f3521dd6eea9336dc4265123bd726869491e8))

# [@appland/appmap-v3.158.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.158.0...@appland/appmap-v3.158.1) (2024-08-15)


### Bug Fixes

* Update @appland/rpc to v1.24.0 ([b3f4b72](https://github.com/getappmap/appmap-js/commit/b3f4b72c8c9166c197c963ba428f4dd88ae0bf92))

# [@appland/appmap-v3.158.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.157.1...@appland/appmap-v3.158.0) (2024-08-15)


### Features

* Add `v1.navie.metadata` implementation ([27d3eb0](https://github.com/getappmap/appmap-js/commit/27d3eb04de9b87f65f92bfd62847381f4d127614))

# [@appland/appmap-v3.157.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.157.0...@appland/appmap-v3.157.1) (2024-08-09)


### Bug Fixes

* parse git status output correctly ([ebe468f](https://github.com/getappmap/appmap-js/commit/ebe468f88bc868a062b5819dc07a4e6a183303b2))

# [@appland/appmap-v3.157.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.156.0...@appland/appmap-v3.157.0) (2024-08-08)


### Bug Fixes

* Add missing verbose option ([cb92f5b](https://github.com/getappmap/appmap-js/commit/cb92f5b1ba4496ad38ef447c13f83ac45101c5ea))
* Ignore more binary-ish files ([e6dc60d](https://github.com/getappmap/appmap-js/commit/e6dc60dfa0a7cbfeccea65831b984f39fedfd086))


### Features

* apply command arguments are file names ([cf0e129](https://github.com/getappmap/appmap-js/commit/cf0e129d6ed13797708bb844fd7d8217676c3510))
* cli 'apply' command ([aeb3c02](https://github.com/getappmap/appmap-js/commit/aeb3c0251568a153c0c7825b956cec7fee8b4237))
* Emit pairs of camelized and delimeted words into the index ([2b300be](https://github.com/getappmap/appmap-js/commit/2b300be929ec539222caa5f52c1334194d316b29))
* Handle search term normalization on the backend ([93add59](https://github.com/getappmap/appmap-js/commit/93add598a9930af268a33ed19b9f68b2a93cc290))
* Prompt updates to make file detection more reliable ([1eabdcb](https://github.com/getappmap/appmap-js/commit/1eabdcb58fdc7783b7a77f2d52eae1c9dd0f5c16))
* rpc-client command input can be a file ([ddc41d6](https://github.com/getappmap/appmap-js/commit/ddc41d6d0b9d458af48d6c8bbb6c365d0ef596a1))

# [@appland/appmap-v3.156.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.155.1...@appland/appmap-v3.156.0) (2024-07-30)


### Features

* Obtain contents of named file locations ([e3d593d](https://github.com/getappmap/appmap-js/commit/e3d593d0c36402cbad65674fe6d99ba075296320))
* Utility to handle Location context requests ([6537ab3](https://github.com/getappmap/appmap-js/commit/6537ab3a6f6cf35438e71cfde2e349a2381f5249))

# [@appland/appmap-v3.155.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.155.0...@appland/appmap-v3.155.1) (2024-07-25)


### Bug Fixes

* conditionally create sql_warnings.txt ([737f59f](https://github.com/getappmap/appmap-js/commit/737f59f323b3c9300bc6985cb179fa7264c8f7fd))

# [@appland/appmap-v3.155.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.154.0...@appland/appmap-v3.155.0) (2024-07-24)


### Features

* Add RPC file.update ([d197a87](https://github.com/getappmap/appmap-js/commit/d197a877a9d10d4be4e235eab359d441d4bf702b))
* Add rpc-client command ([1d96d67](https://github.com/getappmap/appmap-js/commit/1d96d676ca99a7472e2d2b47745591f49e11b41b))

# [@appland/appmap-v3.154.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.153.0...@appland/appmap-v3.154.0) (2024-07-19)


### Bug Fixes

* More robust location parsing ([7ae1dd2](https://github.com/getappmap/appmap-js/commit/7ae1dd2e18c21451c0c0da954c93a3e73286b5eb))


### Features

* Recognize .php files in source lookup ([076273f](https://github.com/getappmap/appmap-js/commit/076273f8a24aabb998032df9f9c7d8372e21cfc2))

# [@appland/appmap-v3.153.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.152.0...@appland/appmap-v3.153.0) (2024-07-17)


### Features

* Update @appland/navie to v1.19.0 ([e3a2b87](https://github.com/getappmap/appmap-js/commit/e3a2b87713e5b815c9309a17ab44189e550dc792))

# [@appland/appmap-v3.152.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.151.0...@appland/appmap-v3.152.0) (2024-07-17)


### Features

* [@diagram](https://github.com/diagram) mode ([a569f7e](https://github.com/getappmap/appmap-js/commit/a569f7eb43da3d4cc17dd9717164be23fa3354c2))

# [@appland/appmap-v3.151.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.150.1...@appland/appmap-v3.151.0) (2024-07-10)


### Features

* Update @appland/navie to v1.17.0 ([7c248b4](https://github.com/getappmap/appmap-js/commit/7c248b4f4ba8b62d7fb59488b0f12bf2d7308ae3))

# [@appland/appmap-v3.150.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.150.0...@appland/appmap-v3.150.1) (2024-06-27)


### Bug Fixes

* Bump navie version to merge system messages for AnyScale support ([b5606e8](https://github.com/getappmap/appmap-js/commit/b5606e8fbe3d20ef87b445eb49d4d9948c9f3068))

# [@appland/appmap-v3.150.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.149.1...@appland/appmap-v3.150.0) (2024-06-26)


### Features

* Filter by file path and context item type ([282ed20](https://github.com/getappmap/appmap-js/commit/282ed2087358900fc41b2ac61d379c03464fa728))

# [@appland/appmap-v3.149.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.149.0...@appland/appmap-v3.149.1) (2024-06-25)


### Bug Fixes

* Skip searching for context on empty input ([75a234e](https://github.com/getappmap/appmap-js/commit/75a234e438f2c5a37ac9c962f1f5bb28bb13cc42))

# [@appland/appmap-v3.149.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.148.0...@appland/appmap-v3.149.0) (2024-06-18)


### Features

* --prompt and /noterms options ([9802fdc](https://github.com/getappmap/appmap-js/commit/9802fdc9baded47ccc565ed6f4fb79850f1d3ad6))
* Exclude context by file pattern ([0ad604a](https://github.com/getappmap/appmap-js/commit/0ad604a99ac745326facefaf0ad4c2990a9ae813))

# [@appland/appmap-v3.148.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.147.1...@appland/appmap-v3.148.0) (2024-06-11)


### Bug Fixes

* Direct output from the apply step to apply.md ([57df591](https://github.com/getappmap/appmap-js/commit/57df591191fa0b4d7186a25552bacad0eb9725e7))
* Increase the context size for lint fixes ([a75e8a3](https://github.com/getappmap/appmap-js/commit/a75e8a3c6bfde63946704eb44fbf4f0f3bb591e9))
* Push the file input after command line arguments in navie command ([a0116c3](https://github.com/getappmap/appmap-js/commit/a0116c305bfe131b3ee83af962234f53b471c42f))
* Report errors instead of silently swallowing them ([aac761b](https://github.com/getappmap/appmap-js/commit/aac761befbd0a1409311623b6889cadd065001cf))
* Skip loading of base file content for non-existent files ([4ab50ca](https://github.com/getappmap/appmap-js/commit/4ab50cacc0f8f760add7f6561770b2b68ba4bf72))
* solve.py workflow and variable names ([43bab34](https://github.com/getappmap/appmap-js/commit/43bab34b6fd6c608bafbd343b557b9b4e13a9f3a))
* Update lookupSourceCode ([d6ca646](https://github.com/getappmap/appmap-js/commit/d6ca6468ecebb5de2e111165053e3035d3980438))


### Features

* --code-selection/-c option to navie cmd ([600865f](https://github.com/getappmap/appmap-js/commit/600865f666154eef0175fc5d1be4c5e883689b8a))
* [@apply](https://github.com/apply) and [@test](https://github.com/test) commands ([c4fcaea](https://github.com/getappmap/appmap-js/commit/c4fcaeacea6c9b1748ad20050af607024722d20c))
* Add bin/solve script ([ef9d52c](https://github.com/getappmap/appmap-js/commit/ef9d52c31fc1ce0279c24c7cfa5db28676d4b02a))
* Add lint functionality to bin/solve ([78cb9da](https://github.com/getappmap/appmap-js/commit/78cb9da09b1c2645164c1aed8aba714af30740b2))
* Auto-fix lint errors ([5a1ce18](https://github.com/getappmap/appmap-js/commit/5a1ce18bb2cedc50ce8f2f1ec783390bf1fb3ba3))
* Discourage complex changes ([af3cd02](https://github.com/getappmap/appmap-js/commit/af3cd02b09ac02815cdacea8fc8e1324e84c5c55))
* Fix lint errors ([b607946](https://github.com/getappmap/appmap-js/commit/b607946409cde4fd203ba27e0d9c9448d66a9757))
* Handle missing and unformatted files ([e1dc846](https://github.com/getappmap/appmap-js/commit/e1dc84646f6b4399d529888b62d68e6ed90e14dd))
* Make the LLM make assertions about the output ([1495aff](https://github.com/getappmap/appmap-js/commit/1495aff32e72208736339790b64935f7060d1dd3))
* Python version of solve ([c515ea5](https://github.com/getappmap/appmap-js/commit/c515ea5a9f9a1becc6c38f870e0becbf15f97ee0))
* Use more straight file manipulation to apply changes ([2b0d624](https://github.com/getappmap/appmap-js/commit/2b0d62458f3f67f76e0d1e1f9862a279d670416a))
* Use XML format for file change proposals ([ccbce23](https://github.com/getappmap/appmap-js/commit/ccbce231b7ac2802d860259214862a884e91d819))

# [@appland/appmap-v3.147.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.147.0...@appland/appmap-v3.147.1) (2024-05-22)


### Bug Fixes

* codeSelection is cached per-thread ([38dcb76](https://github.com/getappmap/appmap-js/commit/38dcb76b0a5e781c2227767146c93070666ab64b))

# [@appland/appmap-v3.147.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.146.0...@appland/appmap-v3.147.0) (2024-05-22)


### Features

* Move help-related content to the Help agent exclusively ([2274b8c](https://github.com/getappmap/appmap-js/commit/2274b8c14a348e0271e1159d9baa7e1c909d7c0b))

# [@appland/appmap-v3.146.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.145.0...@appland/appmap-v3.146.0) (2024-05-21)


### Features

* Report conversation and message metadata ([ad7acd4](https://github.com/getappmap/appmap-js/commit/ad7acd463b117da8da2d71438d8f81589ec13d38))

# [@appland/appmap-v3.145.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.144.0...@appland/appmap-v3.145.0) (2024-05-20)


### Bug Fixes

* Detect code editor in the 'navie' command ([61a94ee](https://github.com/getappmap/appmap-js/commit/61a94ee3784486d483714564d140e805d29e21bc))
* Fix typos ([03990fd](https://github.com/getappmap/appmap-js/commit/03990fd11d5041784e739900f3bc8447711939af))


### Features

* Add a URL to the beginning of each doc search result ([fde8d16](https://github.com/getappmap/appmap-js/commit/fde8d168af60e3dee6b08368eabc3f15ec398d18))
* Introduce Navie commands, including [@classify](https://github.com/classify) ([e76a3fc](https://github.com/getappmap/appmap-js/commit/e76a3fcaa825a1fe0bd8e0db5042e2ee38989a84))

# [@appland/appmap-v3.144.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.143.0...@appland/appmap-v3.144.0) (2024-05-19)


### Features

* Sync only high level docs ([5186e4e](https://github.com/getappmap/appmap-js/commit/5186e4e0c896324b808e5341878b02da6df41e3a))

# [@appland/appmap-v3.143.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.142.1...@appland/appmap-v3.143.0) (2024-05-17)


### Features

* Emit agent and classification events ([a73bcaa](https://github.com/getappmap/appmap-js/commit/a73bcaa276835b8def2d56c270aab358ca35443f))

# [@appland/appmap-v3.142.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.142.0...@appland/appmap-v3.142.1) (2024-05-17)


### Bug Fixes

* install subcommand checks that target exists ([99799f3](https://github.com/getappmap/appmap-js/commit/99799f31e48b5d9c87aae112ffed538578f81021))

# [@appland/appmap-v3.142.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.141.0...@appland/appmap-v3.142.0) (2024-05-15)


### Features

* Add 'navie' CLI command for one-shot Navie interactions ([f3f31e8](https://github.com/getappmap/appmap-js/commit/f3f31e832f86d1e3b33dc4f3ce76cbdf7ea50b4a))

# [@appland/appmap-v3.141.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.140.1...@appland/appmap-v3.141.0) (2024-05-10)


### Bug Fixes

* Don't yield absolute paths from listProjectFiles ([7f76bf9](https://github.com/getappmap/appmap-js/commit/7f76bf982db474c8672976df659c381c3b633dc2))
* Handle multiple -d options to rpc command ([81c88c2](https://github.com/getappmap/appmap-js/commit/81c88c27050330870dd09bb7a2959cc47a498ed6))
* Prevent SIGPIPE in large projects ([a13b628](https://github.com/getappmap/appmap-js/commit/a13b628e4b4669999d61212c474f08c268e4d2c9))
* Query keywords now additionally split on underscore ([b7fceb3](https://github.com/getappmap/appmap-js/commit/b7fceb327029b7c9232f044c34ecac9486d00009))


### Features

* Include static symbol names in file terms ([320bba5](https://github.com/getappmap/appmap-js/commit/320bba5e0221ebf703a029671c60b262249563ef))
* Index directory files in batches ([dd662fd](https://github.com/getappmap/appmap-js/commit/dd662fd6f098499c346696747640862420427073))

# [@appland/appmap-v3.140.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.140.0...@appland/appmap-v3.140.1) (2024-05-03)


### Bug Fixes

* Improve context gathering performance ([0e9e8c7](https://github.com/getappmap/appmap-js/commit/0e9e8c7d5cc217e0f6922cc17dd2d9ac917f7d47))
* Skip files over 50 kB when indexing ([813aa3d](https://github.com/getappmap/appmap-js/commit/813aa3d5ad16443e864b8ff2b69cfc2c823dfc9f))

# [@appland/appmap-v3.140.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.139.1...@appland/appmap-v3.140.0) (2024-04-30)


### Features

* Update Navie token limit to 12,000 ([7d6e0db](https://github.com/getappmap/appmap-js/commit/7d6e0db32927cd2963317db5ce9a00f4182b7d30))

# [@appland/appmap-v3.139.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.139.0...@appland/appmap-v3.139.1) (2024-04-29)


### Bug Fixes

* Update dependencies ([1760d12](https://github.com/getappmap/appmap-js/commit/1760d1278ac8327d049da2549a013a86e5c1ad58))

# [@appland/appmap-v3.139.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.138.0...@appland/appmap-v3.139.0) (2024-04-29)


### Features

* Clarify context item fields ([78351af](https://github.com/getappmap/appmap-js/commit/78351af83dbd8897479e28ffc7cb49ad410664d7))
* Detect code editor from env vars ([c6fce87](https://github.com/getappmap/appmap-js/commit/c6fce87f476fdb52121ee2bb4bd1d7b8f0454250))
* Include code editor in ProjectInfo struct. ([4701810](https://github.com/getappmap/appmap-js/commit/4701810948f12b9981a2fc7dce718cc1bf5fd6b0))

# [@appland/appmap-v3.138.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.137.2...@appland/appmap-v3.138.0) (2024-04-26)


### Features

* Add Navie configuration to `v2.configuration.get` implementation ([0b19c77](https://github.com/getappmap/appmap-js/commit/0b19c77475a9e628f52c0b5a7a437616ce0f994d))

# [@appland/appmap-v3.137.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.137.1...@appland/appmap-v3.137.2) (2024-04-26)


### Bug Fixes

* Tolerate absence of source_location in compare-report ([a99f7aa](https://github.com/getappmap/appmap-js/commit/a99f7aaf96b97abd4ac2a4c8e72a456e24af2883))
* Tone down architecture pressure ([edff9ec](https://github.com/getappmap/appmap-js/commit/edff9ec5198c98e0ce14aa5c90515533187b05ed))

# [@appland/appmap-v3.137.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.137.0...@appland/appmap-v3.137.1) (2024-04-24)


### Bug Fixes

* Unexpected return calls no longer raise an exception ([bccece5](https://github.com/getappmap/appmap-js/commit/bccece5a373e315d36ed2328dfbb1d22e20c7787))

# [@appland/appmap-v3.137.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.136.0...@appland/appmap-v3.137.0) (2024-04-22)


### Bug Fixes

* Add more binary and binary-ish file types ([3440e1d](https://github.com/getappmap/appmap-js/commit/3440e1dff889be66f38796ed6ec090211a4416c1))
* Remove appmap-agent-js docs from Navie ([2c434a3](https://github.com/getappmap/appmap-js/commit/2c434a3592280337807977c19eee6f5a89f3d096))


### Features

* Consider labels when providing the context ([9268446](https://github.com/getappmap/appmap-js/commit/92684465bef2c2de2714d771294a1c8496a4254e))
* Define ContextV2 types for Navie ([c03de02](https://github.com/getappmap/appmap-js/commit/c03de0260a65bece067ac90a1cba7345a86a406c))
* Merge full-text search results with AppMap results ([2b53751](https://github.com/getappmap/appmap-js/commit/2b5375139a76dcf5f256a5360bb2d808d99b326a))
* Run applyContext within collectContext ([d1b67aa](https://github.com/getappmap/appmap-js/commit/d1b67aabff8417c46f332bfe56e9fb3925f935e4))

# [@appland/appmap-v3.136.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.135.1...@appland/appmap-v3.136.0) (2024-04-16)


### Features

* Emit navie-local telemetry events ([66e4757](https://github.com/getappmap/appmap-js/commit/66e4757530448c054c000479511cea346517c43d)), closes [#1712](https://github.com/getappmap/appmap-js/issues/1712)

# [@appland/appmap-v3.135.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.135.0...@appland/appmap-v3.135.1) (2024-03-27)


### Bug Fixes

* Use local Navie when Azure OpenAI is configured ([bfb94b2](https://github.com/getappmap/appmap-js/commit/bfb94b2ca89a2dc3cdfc76876c8b27211f42254d))

# [@appland/appmap-v3.135.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.134.0...@appland/appmap-v3.135.0) (2024-03-26)


### Features

* Update @appland/navie ([084b446](https://github.com/getappmap/appmap-js/commit/084b446cf7f1b8ed596d7d0eee2d9b86d13451a4))

# [@appland/appmap-v3.134.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.133.0...@appland/appmap-v3.134.0) (2024-03-26)


### Bug Fixes

* Default the stats name to the directory ([b1351b1](https://github.com/getappmap/appmap-js/commit/b1351b139a2e06e154e134933fc3ff47c0c98729))


### Features

* Implement [@help](https://github.com/help) mode ([58f36f3](https://github.com/getappmap/appmap-js/commit/58f36f392b875bbd6a8301f68ecb18c505d2bb97))
* Refactor navie into agent modes ([2b1a7f6](https://github.com/getappmap/appmap-js/commit/2b1a7f65e828332eb1e38cac12f85c8aff833880))

# [@appland/appmap-v3.133.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.132.0...@appland/appmap-v3.133.0) (2024-03-26)


### Features

* Update for docs bundled within the compiled package ([6cce57b](https://github.com/getappmap/appmap-js/commit/6cce57b60116c7d5779c3fd2bbf93ba687fe49d1))

# [@appland/appmap-v3.132.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.131.0...@appland/appmap-v3.132.0) (2024-03-25)


### Bug Fixes

* Store AI responses as 'assistant' messages ([111af69](https://github.com/getappmap/appmap-js/commit/111af690a955c02fe157420a4d6ff323d8a3b987))


### Features

* Configure extended AI options ([6a25bf0](https://github.com/getappmap/appmap-js/commit/6a25bf09eb0c48ab6e3b82533a513b00af29cc93))
* Drop 'navie' command ([e43d6a3](https://github.com/getappmap/appmap-js/commit/e43d6a356a3f1e223f3605ddf66d82faf9ee9362))

# [@appland/appmap-v3.131.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.130.2...@appland/appmap-v3.131.0) (2024-03-21)


### Features

* `index` is forwards compatible with the latest frontend ([879eef5](https://github.com/getappmap/appmap-js/commit/879eef59b3875b492395ce65e733b69054b5748f))

# [@appland/appmap-v3.130.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.130.1...@appland/appmap-v3.130.2) (2024-03-21)


### Bug Fixes

* Fix examined file list when looking up source files ([8a62cd2](https://github.com/getappmap/appmap-js/commit/8a62cd2582168a9f012389f64515fc88b8bfab14))
* Trap errors that may occur building a sequence diagram ([b596719](https://github.com/getappmap/appmap-js/commit/b596719f0f4ce01c13da15efeb3207d4ab1dba8d))

# [@appland/appmap-v3.130.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.130.0...@appland/appmap-v3.130.1) (2024-03-18)


### Bug Fixes

* Update navie, rpc ([5c08dcf](https://github.com/getappmap/appmap-js/commit/5c08dcf6cb8abf156b485a1bcc8c0c7120e57895))

# [@appland/appmap-v3.130.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.129.1...@appland/appmap-v3.130.0) (2024-03-18)


### Bug Fixes

* Fall back to default appmap_dir if unspecified ([17b204a](https://github.com/getappmap/appmap-js/commit/17b204a3b45870fa55e5f1572c91a6321eed93d2))
* Log the full stack if a context function fails ([120a0e1](https://github.com/getappmap/appmap-js/commit/120a0e1394404c9a1fc21d0f228d673bdf45f5c4))


### Features

* RPC service requires configuration with directory list ([8fb1fe5](https://github.com/getappmap/appmap-js/commit/8fb1fe5e658226fc826c6ce78614c8a2fa8b0f87))
* Support multi-project workspaces via an array of project info ([ac2fbee](https://github.com/getappmap/appmap-js/commit/ac2fbee45ea98722c1f197fbc522040f483aff3c))
* Version `appmap.stats`, `configuration.[sg]et` ([4e80af8](https://github.com/getappmap/appmap-js/commit/4e80af8cf744f49b26afa972ad4b81bc5a5b9c84))

# [@appland/appmap-v3.129.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.129.0...@appland/appmap-v3.129.1) (2024-03-07)


### Bug Fixes

* Add missing dynamic import ([84e422b](https://github.com/getappmap/appmap-js/commit/84e422b32d87987777de59ef0e0580997e898b12))

# [@appland/appmap-v3.129.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.128.0...@appland/appmap-v3.129.0) (2024-03-06)


### Bug Fixes

* Add missing 'langchain' dependency to the CLI ([2e2bf95](https://github.com/getappmap/appmap-js/commit/2e2bf952caaccc3f29b2480ea1f8a21c2e9b8eb2))


### Features

* Add navie CLI command and RPC updates ([2341a1f](https://github.com/getappmap/appmap-js/commit/2341a1faad7829c6dd21251a45abcd9e69d553fb))
* Handle missing or errored context function ([df0d9e4](https://github.com/getappmap/appmap-js/commit/df0d9e41b50b1854638bbac126c805534dfd1be3))
* Navie CLI command performs 'explain' by default ([c3c0343](https://github.com/getappmap/appmap-js/commit/c3c0343a2a6915d03768312c3569760e7eb2f6dd))

# [@appland/appmap-v3.128.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.127.0...@appland/appmap-v3.128.0) (2024-03-04)


### Bug Fixes

* Properly apply maxResults limit ([30fbadc](https://github.com/getappmap/appmap-js/commit/30fbadcfb35f91f7fc773fe2eb19ce0c7141ae6d))


### Features

* Handle project info request ([4ede025](https://github.com/getappmap/appmap-js/commit/4ede02587f23b396d2085e17220005802ac3870a))
* Handle unrecognized context functions ([e8dbcf6](https://github.com/getappmap/appmap-js/commit/e8dbcf6951f7596780804a07c376b7411fd86ff4))

# [@appland/appmap-v3.127.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.126.2...@appland/appmap-v3.127.0) (2024-02-29)


### Features

* Ask about a specific AppMap ([e8555b8](https://github.com/getappmap/appmap-js/commit/e8555b81ba3fb030c0d7cb70aa4822905fe28b38))

# [@appland/appmap-v3.126.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.126.1...@appland/appmap-v3.126.2) (2024-02-27)


### Bug Fixes

* Consider `complete` before `ack` an error ([752bde3](https://github.com/getappmap/appmap-js/commit/752bde362c77755f44d2df16328c5034ef72c3c3))

# [@appland/appmap-v3.126.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.126.0...@appland/appmap-v3.126.1) (2024-02-13)


### Bug Fixes

* Prevent read from undefined if no matches are found ([c50d80d](https://github.com/getappmap/appmap-js/commit/c50d80db54256f05bc9ffb5d3490ed3fb43839ca))

# [@appland/appmap-v3.126.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.125.0...@appland/appmap-v3.126.0) (2024-02-08)


### Features

* Downscore out-of-date AppMaps ([684d6e8](https://github.com/getappmap/appmap-js/commit/684d6e8f42619cc19db152edd12cce4a933530b2))

# [@appland/appmap-v3.125.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.124.0...@appland/appmap-v3.125.0) (2024-02-06)


### Features

* Filter out non-existant AppMaps ([bd68de2](https://github.com/getappmap/appmap-js/commit/bd68de2caf3340368b98e873cfeccbee87952aa1))
* Report statistics about the search results ([48bb77f](https://github.com/getappmap/appmap-js/commit/48bb77f361f4c0373aaa08ab94634b2f9d4e6cf0))

# [@appland/appmap-v3.124.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.123.0...@appland/appmap-v3.124.0) (2024-02-02)


### Features

* Improve file watcher stat delay ([b857c7e](https://github.com/getappmap/appmap-js/commit/b857c7e213bf6e66ae76700cc35d6d59e8eb8782))

# [@appland/appmap-v3.123.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.122.0...@appland/appmap-v3.123.0) (2024-02-01)


### Features

* Update client, rpc dependencies ([0ebee13](https://github.com/getappmap/appmap-js/commit/0ebee13727f8539ab13d0225ab8690609c3319e5))

# [@appland/appmap-v3.122.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.121.0...@appland/appmap-v3.122.0) (2024-02-01)


### Bug Fixes

* Make log message more accurate ([fd48a68](https://github.com/getappmap/appmap-js/commit/fd48a68a9c3d49390e89f0ddf90c0df7acbd0cd1))


### Features

* Live hookup for codeSelection ([3b55eef](https://github.com/getappmap/appmap-js/commit/3b55eef032071f84dc0ad5efe1187f961e77e91a))

# [@appland/appmap-v3.121.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.120.0...@appland/appmap-v3.121.0) (2024-01-30)


### Features

* Direct users to appmap-node in the installer ([eb9dd61](https://github.com/getappmap/appmap-js/commit/eb9dd616ee8ea67baba41584bf665814da0239fa)), closes [#1566](https://github.com/getappmap/appmap-js/issues/1566)

# [@appland/appmap-v3.120.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.119.0...@appland/appmap-v3.120.0) (2024-01-30)


### Features

* Update IDE guide to use appmap-node ([8fabd9d](https://github.com/getappmap/appmap-js/commit/8fabd9d45b114d5649f47a0b5c9730b9bd2aa842)), closes [#1533](https://github.com/getappmap/appmap-js/issues/1533)

# [@appland/appmap-v3.119.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.118.0...@appland/appmap-v3.119.0) (2024-01-19)


### Features

* RPC command appmap.stats ([67e5550](https://github.com/getappmap/appmap-js/commit/67e55508538a3710b89d785ddcd373044bea725e))

# [@appland/appmap-v3.118.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.117.1...@appland/appmap-v3.118.0) (2024-01-16)


### Features

* Declare scanner dependency in CLI ([0448d23](https://github.com/getappmap/appmap-js/commit/0448d23c6ffca3a9f0505ac6712c020d184f47b1))

# [@appland/appmap-v3.117.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.117.0...@appland/appmap-v3.117.1) (2024-01-10)


### Bug Fixes

* Ignore lineNo <= 0 ([b048cd3](https://github.com/getappmap/appmap-js/commit/b048cd3f172be5ace10ea6eaa4f72b774e5beaf3))
* Search/explain over unfiltered AppMaps ([98df0cd](https://github.com/getappmap/appmap-js/commit/98df0cd5f1a314f36f2e128e16a6d42f6c0b369b))

# [@appland/appmap-v3.117.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.116.2...@appland/appmap-v3.117.0) (2024-01-05)


### Features

* Update appland dependency versions ([a5b990a](https://github.com/getappmap/appmap-js/commit/a5b990a9df30a33d702561d6aa07a47ec6ea79cb))

# [@appland/appmap-v3.116.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.116.1...@appland/appmap-v3.116.2) (2024-01-04)


### Bug Fixes

* Ignore messages outside the current thread ([5607918](https://github.com/getappmap/appmap-js/commit/56079183c5f875211c4495fe117849dd7fcf55dd))

# [@appland/appmap-v3.116.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.116.0...@appland/appmap-v3.116.1) (2024-01-03)


### Bug Fixes

* Make API key optional for index watch mode ([5eab95d](https://github.com/getappmap/appmap-js/commit/5eab95da3daae8351b9663188116ed4cde8f484b))

# [@appland/appmap-v3.116.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.115.0...@appland/appmap-v3.116.0) (2023-12-28)


### Features

* Update @appland/client in @appland/appmap ([953872f](https://github.com/getappmap/appmap-js/commit/953872f398b856348a5897929a08f0e695a5ec81))

# [@appland/appmap-v3.115.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.114.0...@appland/appmap-v3.115.0) (2023-12-28)


### Features

* Log errors in the RPC server ([8fb7b9c](https://github.com/getappmap/appmap-js/commit/8fb7b9c4958ed4d6b2df23dd01cfdf353d5ff68f))

# [@appland/appmap-v3.114.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.113.0...@appland/appmap-v3.114.0) (2023-12-21)


### Features

* Provide RPC methods for 'explain' ([6e0b1ff](https://github.com/getappmap/appmap-js/commit/6e0b1ff6fab447f0c3b34eceeddf513dba428087))

# [@appland/appmap-v3.113.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.112.0...@appland/appmap-v3.113.0) (2023-12-08)


### Features

* Add check option to check if the file exists ([#1484](https://github.com/getappmap/appmap-js/issues/1484)) ([40be3a8](https://github.com/getappmap/appmap-js/commit/40be3a8cb3c5bd4ff806adbe03e3b7174c05c8f9))

# [@appland/appmap-v3.112.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.111.1...@appland/appmap-v3.112.0) (2023-11-26)


### Bug Fixes

* Refactor index command ([f9aff32](https://github.com/getappmap/appmap-js/commit/f9aff320b300b939014fff9601ceb1b86f036925))


### Features

* 'search' command ([961c4c0](https://github.com/getappmap/appmap-js/commit/961c4c0f23267833398f384ad751317e14b499f0))
* Add JSON-RPC interface ([c41c417](https://github.com/getappmap/appmap-js/commit/c41c417e97693014a9c37bcf0c50f4ae1bb5df37))
* Fetch AppMap metadata via RPC ([f81944b](https://github.com/getappmap/appmap-js/commit/f81944b47b82cb7d2271a91d3bf274df16c3f596))
* Include parameter names in the index ([3bab0f2](https://github.com/getappmap/appmap-js/commit/3bab0f25a0ac61eda6824fb14625191ce69519ce))
* JSON-RPC server ([309ca96](https://github.com/getappmap/appmap-js/commit/309ca96c3efaf94b32b7ec1e89c3c8db91106e89))
* RPC accepts port = 0 ([60ce4d7](https://github.com/getappmap/appmap-js/commit/60ce4d781153938ff5a2ce02d84daac9821dfe4a))
* RPC function to build a sequence diagram ([45f0abc](https://github.com/getappmap/appmap-js/commit/45f0abcbc45ff6aa160a2f3b7c150f947d6d86cf))
* Support sequence diagram format via RPC ([101ca7e](https://github.com/getappmap/appmap-js/commit/101ca7e4bf5ed0cd417b313ae37f8fec686ccec0))

# [@appland/appmap-v3.111.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.111.0...@appland/appmap-v3.111.1) (2023-11-15)


### Bug Fixes

* Gracefully handle filesystem symlink loops ([980e7ba](https://github.com/getappmap/appmap-js/commit/980e7baee56258aa023fa5ea11f3c3f96f035b3c))

# [@appland/appmap-v3.111.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.110.0...@appland/appmap-v3.111.0) (2023-11-10)


### Features

* Update sequence diagram import from @appland/components ([c0f6e0b](https://github.com/getappmap/appmap-js/commit/c0f6e0bd31d323c23f86ef3cf5e426f9da30744b))

# [@appland/appmap-v3.110.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.109.0...@appland/appmap-v3.110.0) (2023-11-08)


### Features

* Provide compare report warnings ([370bc2b](https://github.com/getappmap/appmap-js/commit/370bc2bf331512ead0dfbd82b633f8926a57fc45))

# [@appland/appmap-v3.109.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.108.0...@appland/appmap-v3.109.0) (2023-11-07)


### Features

* Update @appland/openapi to 1.7.0 ([1718173](https://github.com/getappmap/appmap-js/commit/17181733221e46a371266b6b3d9c18966b4db099))

# [@appland/appmap-v3.108.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.107.0...@appland/appmap-v3.108.0) (2023-11-06)


### Features

* Report OpenAPI warnings ([2fb737d](https://github.com/getappmap/appmap-js/commit/2fb737d4a447a2b166bde20751042b030d5e80a7))
* Report OpenAPI warnings ([1698bb0](https://github.com/getappmap/appmap-js/commit/1698bb01957a5bf9718a5f92cd58bd7d71ea8f90))

# [@appland/appmap-v3.107.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.106.0...@appland/appmap-v3.107.0) (2023-11-04)


### Bug Fixes

* emitUsage reports metadata as an object ([d07e795](https://github.com/getappmap/appmap-js/commit/d07e795ccb084024d4abe1e724c3147c46f2b7e1))


### Features

* Apply wording update suggestions from code review ([5be8529](https://github.com/getappmap/appmap-js/commit/5be852954cb5b1e9a6cb16e2728aa3f27aa32bb5))
* Include AppMap config in run-stats report ([4ffe1a4](https://github.com/getappmap/appmap-js/commit/4ffe1a47cf2ffbe9b36caac3e9eae1cb8ac3a60b))
* Report large appmaps and frequent functions ([ccf7b6c](https://github.com/getappmap/appmap-js/commit/ccf7b6c40e9ffad9ceeaa57393d9e0c3890136c7))
* Report large appmaps and frequent functions ([b576e64](https://github.com/getappmap/appmap-js/commit/b576e649d7c48a78ab086d1201817ca84fb6937f))
* Report large appmaps and frequent functions ([5b31a58](https://github.com/getappmap/appmap-js/commit/5b31a583872f1cb884e7b6243d498d692a8d59d0))
* Show a rule summary rather than finding summary ([ccf88bb](https://github.com/getappmap/appmap-js/commit/ccf88bbad9b3b23baeddda9b79078fde5268247d))

# [@appland/appmap-v3.106.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.105.0...@appland/appmap-v3.106.0) (2023-10-31)


### Bug Fixes

* Argument declarations ([62f4ad8](https://github.com/getappmap/appmap-js/commit/62f4ad8aae4f43212604663cf10d9fa911b7c213))
* Tolerate missing index files ([342b6aa](https://github.com/getappmap/appmap-js/commit/342b6aae15010e21c378c4e1ae3135770f6ae483))


### Features

* Rename report 'AppMap runtime code review' ([fb5fa2d](https://github.com/getappmap/appmap-js/commit/fb5fa2d4135aeb62a52ba312213361cf7f22ba4a))
* Report findings in inventory ([4a2c468](https://github.com/getappmap/appmap-js/commit/4a2c468200e755980c340f39ef429619ddd36940))

# [@appland/appmap-v3.105.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.104.0...@appland/appmap-v3.105.0) (2023-10-20)


### Features

* Finding is selected in appmaps from PR report ([#1438](https://github.com/getappmap/appmap-js/issues/1438)) ([26d355a](https://github.com/getappmap/appmap-js/commit/26d355a9575ae0e021c0263cef26133c1ca0c832))

# [@appland/appmap-v3.104.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.103.0...@appland/appmap-v3.104.0) (2023-10-20)


### Bug Fixes

* Suppress findings when there are test failures ([715d60d](https://github.com/getappmap/appmap-js/commit/715d60dba81d9a9e208ee3957adc9e8c6535094d))


### Features

* Apply section_link to sql heading ([ec56df8](https://github.com/getappmap/appmap-js/commit/ec56df8335d3fabf4b9a66d28a5caf01ed30223b))
* Format SQL details ([48503ac](https://github.com/getappmap/appmap-js/commit/48503ac9234001946e24e7be1ee93fbeeea444de))
* List new apppmaps in paragraph style ([047c749](https://github.com/getappmap/appmap-js/commit/047c74944b63e18f3ea5e52887fc0b0872427b33))
* Report SQL changes (experimental section) ([bc86bf4](https://github.com/getappmap/appmap-js/commit/bc86bf4652b42b2fcdf43228cf97915c500fbb08))
* Resolve SQL change source location ([271db9d](https://github.com/getappmap/appmap-js/commit/271db9dcde8a34c82ae86d0cc4362bf14b165ab0))
* Update SQL report formatting ([9422bea](https://github.com/getappmap/appmap-js/commit/9422beaef38a194701e44e07775c7f1032e2738d))

# [@appland/appmap-v3.103.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.102.1...@appland/appmap-v3.103.0) (2023-10-19)


### Bug Fixes

* Suppress findings when there are test failures ([451c273](https://github.com/getappmap/appmap-js/commit/451c2736790300938237102a6fdeb594654d34c0))


### Features

* Explain the abbreviated report for test failures ([645b4d7](https://github.com/getappmap/appmap-js/commit/645b4d7afa1df506b676d4d3d1bb241468edc97f))
* Suppress report links when there are no details ([5467b0b](https://github.com/getappmap/appmap-js/commit/5467b0bb238980294efbb902d8721b52a956edcf))

# [@appland/appmap-v3.102.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.102.0...@appland/appmap-v3.102.1) (2023-10-18)


### Bug Fixes

* Drop Handebars-provided arg from helper function ([284b489](https://github.com/getappmap/appmap-js/commit/284b48963f14419bfe053ce4742400e506ec5ca4))

# [@appland/appmap-v3.102.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.101.0...@appland/appmap-v3.102.0) (2023-10-17)


### Features

* Delete un-maintained report ([caa2afd](https://github.com/getappmap/appmap-js/commit/caa2afdb83cd6e25cc28b15bb83f4f492654d93f))
* Include Finding examples in inventory output ([a84b0d9](https://github.com/getappmap/appmap-js/commit/a84b0d9f50014ce70b50f3656e39fa09c878607f))
* Iterate to minimal welcome / configuration report ([fd700f4](https://github.com/getappmap/appmap-js/commit/fd700f4c5f5ff2f4e2cc7532f7ebae682976ee10))
* Revise the welcome report ([6c682f1](https://github.com/getappmap/appmap-js/commit/6c682f1ecb0b29d2dee555f2e8fdbc2fd1c22d21))
* Show a sample of Findings in the Welcome message ([496e792](https://github.com/getappmap/appmap-js/commit/496e7922490ef4cf6d42a2bd2436c34e4b36a1b1))

# [@appland/appmap-v3.101.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.100.1...@appland/appmap-v3.101.0) (2023-10-13)


### Features

* Organize findings by category ([c05c1a1](https://github.com/getappmap/appmap-js/commit/c05c1a16c89a1a7490805657fd57107af1af478c))
* Report recorder name and type of removed AppMaps ([c8b25ea](https://github.com/getappmap/appmap-js/commit/c8b25eaf743a1d1358f44bd609cf8b9831f81f08))
* Reword 'so many' -> 'many' ([31e47c6](https://github.com/getappmap/appmap-js/commit/31e47c68e1b0d7f18b0f74f5fde50cc20e2a3c28))
* Use :zero: instead of :white_check_mark: ([89fa284](https://github.com/getappmap/appmap-js/commit/89fa2845b0aeb33c6cf1fc8427ed4169839469cb))

# [@appland/appmap-v3.100.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.100.0...@appland/appmap-v3.100.1) (2023-10-12)


### Bug Fixes

* Bump version of CLI to pick up Maven/Gradle plugin installer changes ([7c93e9f](https://github.com/getappmap/appmap-js/commit/7c93e9f75c8f30adf745e7d9cd6de1b47ac9adbe))

# [@appland/appmap-v3.100.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.99.3...@appland/appmap-v3.100.0) (2023-10-06)


### Features

* Inventory command, v2 ([27141a0](https://github.com/getappmap/appmap-js/commit/27141a0e86f24a19f60450e781a8ab13d49f6ff9))
* Inventory report ([5aa3ab0](https://github.com/getappmap/appmap-js/commit/5aa3ab0613d8909de5c624b3319bf3c2604ceb1c))
* Provide 'default' and 'welcome' inventory reports ([d007bd2](https://github.com/getappmap/appmap-js/commit/d007bd24f80a50ba7c51c5b0695e4b6115fff97c))

# [@appland/appmap-v3.99.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.99.2...@appland/appmap-v3.99.3) (2023-10-05)


### Bug Fixes

* Commands involving HTTP serving work again ([cb363be](https://github.com/getappmap/appmap-js/commit/cb363be6e9e92954ab41efa5c56a1b9885a47455))

# [@appland/appmap-v3.99.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.99.1...@appland/appmap-v3.99.2) (2023-10-05)


### Bug Fixes

* set appmap_dir for maven, gradle project ([14fcc71](https://github.com/getappmap/appmap-js/commit/14fcc716d11483c032dd46d03521ee78c35a89f7))

# [@appland/appmap-v3.99.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.99.0...@appland/appmap-v3.99.1) (2023-10-04)


### Bug Fixes

* Don't report undefined when the index is already up-to-date ([6b8d38e](https://github.com/getappmap/appmap-js/commit/6b8d38ed6cb16dabb57a703ca188d1f670c785b2))

# [@appland/appmap-v3.99.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.98.0...@appland/appmap-v3.99.0) (2023-09-29)


### Features

* Report removed AppMaps ([e199371](https://github.com/getappmap/appmap-js/commit/e1993717d6f3a99ea1320b2aed80a73ccc9fa4a4))

# [@appland/appmap-v3.98.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.97.1...@appland/appmap-v3.98.0) (2023-09-26)


### Features

* Cache source diff ([199cd17](https://github.com/getappmap/appmap-js/commit/199cd1793e871ae3ab20ec5ce7e401b95b279f1b))
* Lookup diff entry for each source file ([5e7afdb](https://github.com/getappmap/appmap-js/commit/5e7afdbfbfab15d41cb5184da647cf4ac2bc0191))
* Run each unique diff command once ([200e7d7](https://github.com/getappmap/appmap-js/commit/200e7d7090266e205a8efc0a0e256992c198c5e8))

# [@appland/appmap-v3.97.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.97.0...@appland/appmap-v3.97.1) (2023-09-25)


### Bug Fixes

* Package all resources in the native binary ([20269c4](https://github.com/getappmap/appmap-js/commit/20269c401138bf043869821010739ce1fa29bb89))

# [@appland/appmap-v3.97.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.96.3...@appland/appmap-v3.97.0) (2023-09-25)


### Features

* Add changed-appmaps experimental section ([b107953](https://github.com/getappmap/appmap-js/commit/b107953d524d17811162a396e79703257fb8cf87))
* Add findings report section ([52bd6bd](https://github.com/getappmap/appmap-js/commit/52bd6bddbdb7402e7cf12cd99da2f18c4fbe0b5d))
* Add HTML anchors for all report sections ([36e392c](https://github.com/getappmap/appmap-js/commit/36e392c6aeead586542663401d51daf09fb2338f))
* Improve markdown report output ([64f131a](https://github.com/getappmap/appmap-js/commit/64f131ac2a5585656180993086e6cf919ab42834))
* Link to sequence diagram diff ([12fed52](https://github.com/getappmap/appmap-js/commit/12fed5297991e8927cb22f95559c52edb3b9e559))
* List new AppMaps ([2f2fcc1](https://github.com/getappmap/appmap-js/commit/2f2fcc16abbdc68aa864fd318eaf4ce26d0976c0))
* Preprocess to prune long report sections ([0c3822e](https://github.com/getappmap/appmap-js/commit/0c3822ee22c647d9ab0bfe9b3fbca7ada5c5fafc))
* Refactor change report into components ([476cae8](https://github.com/getappmap/appmap-js/commit/476cae8667e1a516e6bcf3ceef0e8befe60cdf86))

# [@appland/appmap-v3.96.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.96.2...@appland/appmap-v3.96.3) (2023-09-18)


### Bug Fixes

* update components to major version 3 ([8983a1f](https://github.com/getappmap/appmap-js/commit/8983a1f0a7acbeaada0a4c4e8cd5eea19b7c9667))

# [@appland/appmap-v3.96.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.96.1...@appland/appmap-v3.96.2) (2023-09-14)


### Bug Fixes

* Handle malformed appmaps in analysis step ([f72d119](https://github.com/getappmap/appmap-js/commit/f72d1191d8dda0a57902a2ef9bba0852af34a23e))

# [@appland/appmap-v3.96.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.96.0...@appland/appmap-v3.96.1) (2023-09-12)


### Bug Fixes

* simplify appmap file resolution logic, add tests for appmap file resolution ([d9ee43b](https://github.com/getappmap/appmap-js/commit/d9ee43bf90a4893baf4f803d1a147cc5788e6b14))

# [@appland/appmap-v3.96.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.95.0...@appland/appmap-v3.96.0) (2023-09-12)


### Features

* Enable and disable report sections ([6422b51](https://github.com/getappmap/appmap-js/commit/6422b5116e846d2df43d57b9e996abf1f73a9af9))

# [@appland/appmap-v3.95.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.94.0...@appland/appmap-v3.95.0) (2023-09-11)


### Features

* Index emits run stats under `.appmap/run-stats` ([0b359b1](https://github.com/getappmap/appmap-js/commit/0b359b130225246da3fce9f9e4d8ba992e95b050))
* Index worker emits metadata upon completion ([e4fd699](https://github.com/getappmap/appmap-js/commit/e4fd699dc7cca5dab9d92b6575d5b9646191534b))

# [@appland/appmap-v3.94.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.93.1...@appland/appmap-v3.94.0) (2023-09-11)


### Features

* Indexer now removes index directories when appmaps are removed ([382be23](https://github.com/getappmap/appmap-js/commit/382be231885a98a378efec6f930e7ffd88ec7249))
* Print machine-readable events when indexing verbosely ([9f1490a](https://github.com/getappmap/appmap-js/commit/9f1490a140107b45b444bab6f81a9d471ea83a37)), closes [#1307](https://github.com/getappmap/appmap-js/issues/1307)

# [@appland/appmap-v3.93.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.93.0...@appland/appmap-v3.93.1) (2023-09-09)


### Bug Fixes

* Ignore invalid OpenAPI paths ([d313625](https://github.com/getappmap/appmap-js/commit/d313625c071131732a7eaf845700126915d50ab5))

# [@appland/appmap-v3.93.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.92.1...@appland/appmap-v3.93.0) (2023-09-07)


### Features

* **ChangeReporter.ts:** add import statements for DiffOutcome and DiffResult ([1e9ce9d](https://github.com/getappmap/appmap-js/commit/1e9ce9defab93fc4e86a66d8ea52322d9514d543))

# [@appland/appmap-v3.92.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.92.0...@appland/appmap-v3.92.1) (2023-09-07)


### Bug Fixes

* Stage requests into files ([e42e7c2](https://github.com/getappmap/appmap-js/commit/e42e7c2753c23c44e6fe813caca460548a3983e7))

# [@appland/appmap-v3.92.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.91.1...@appland/appmap-v3.92.0) (2023-09-07)


### Features

* Sequence diagram validation ([e88ab44](https://github.com/getappmap/appmap-js/commit/e88ab44791a994f4102903e8141e538db481d23a))

# [@appland/appmap-v3.91.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.91.0...@appland/appmap-v3.91.1) (2023-09-06)


### Bug Fixes

* Resolve some cases where locating AppMap files fails ([0f8fc8d](https://github.com/getappmap/appmap-js/commit/0f8fc8def801f73be46f3b87275cd799ca546cfd))

# [@appland/appmap-v3.91.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.90.0...@appland/appmap-v3.91.0) (2023-09-05)


### Features

* Hide SQL SHOW from compare ([5d0a563](https://github.com/getappmap/appmap-js/commit/5d0a563ddfee0106e03d58034aafdf9646b4ac22))

# [@appland/appmap-v3.90.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.89.1...@appland/appmap-v3.90.0) (2023-09-01)


### Features

* Clean up telemetry ([c7d0a92](https://github.com/getappmap/appmap-js/commit/c7d0a928661351bc10e51c0531689caa3ff98b1f))

# [@appland/appmap-v3.89.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.89.0...@appland/appmap-v3.89.1) (2023-08-30)


### Bug Fixes

* Upgrade @appland/client to v1.8.0 ([e230480](https://github.com/getappmap/appmap-js/commit/e2304802b8f191df4fed8676ad147d8ef2156218))

# [@appland/appmap-v3.89.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.88.0...@appland/appmap-v3.89.0) (2023-08-29)


### Bug Fixes

* Allow telemetry to be sent on exit ([372b2d1](https://github.com/getappmap/appmap-js/commit/372b2d14124674bc849bba9889c295ceb6836d33))


### Features

* Add event usage updates to `appmap index` ([dd5dfdb](https://github.com/getappmap/appmap-js/commit/dd5dfdb10c906546bf750a382a1387ccaf14df14))
* Add usage API ([5c5f111](https://github.com/getappmap/appmap-js/commit/5c5f1114fff36a01e67f629ed0dbb1617b4b5140))

# [@appland/appmap-v3.88.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.87.1...@appland/appmap-v3.88.0) (2023-08-24)


### Features

* sequence-diagram --expand option ([3add469](https://github.com/getappmap/appmap-js/commit/3add4691d46a2c994f924618bb3223d457cbe2c1))

# [@appland/appmap-v3.87.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.87.0...@appland/appmap-v3.87.1) (2023-08-22)


### Bug Fixes

* Deduplicate findings in `change-report.json` ([#1327](https://github.com/getappmap/appmap-js/issues/1327)) ([e22f644](https://github.com/getappmap/appmap-js/commit/e22f644a151da3eca3e11fa85bbbfef0be5b0754))

# [@appland/appmap-v3.87.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.86.1...@appland/appmap-v3.87.0) (2023-08-21)


### Features

* Adjust and test analysis with failed tests ([f1bd786](https://github.com/getappmap/appmap-js/commit/f1bd78696f55997c94932a9795da334420e55c1f))
* Index appmaps in worker threads ([6451d37](https://github.com/getappmap/appmap-js/commit/6451d3730e764bd574076a0f2539660f0930a249))
* Limit analysis when there are test failures ([c53982a](https://github.com/getappmap/appmap-js/commit/c53982a6b6c3dce7d2068a9108a401b5854f1363))
* Limit metadata in report ([7e4d76d](https://github.com/getappmap/appmap-js/commit/7e4d76d47be0969a22f643f05a031641f8f08bad))
* Skip apiDiff if there are test failures ([a623c2f](https://github.com/getappmap/appmap-js/commit/a623c2ff75ff1005748179f6c788e49067c64985))

# [@appland/appmap-v3.86.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.86.0...@appland/appmap-v3.86.1) (2023-08-18)


### Bug Fixes

* `appmap compare` retains new AppMaps ([1983144](https://github.com/getappmap/appmap-js/commit/19831441f05adf310d0acaf583939a568c649135))

# [@appland/appmap-v3.86.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.85.0...@appland/appmap-v3.86.0) (2023-08-18)


### Bug Fixes

* Build diagram from filtered AppMap ([d6f2edc](https://github.com/getappmap/appmap-js/commit/d6f2edcf0d76a146a53a3d90693d436b5c645e74))
* Processing of sequenceDiagramDiffSnippetCount ([d20965d](https://github.com/getappmap/appmap-js/commit/d20965d0692510a8f96c8fe8ae8c83261616758b))
* Wait for index file update ([4b7f558](https://github.com/getappmap/appmap-js/commit/4b7f5582451097e43c52d544b6280dc902acef43))


### Features

* compare command ([584d648](https://github.com/getappmap/appmap-js/commit/584d648718800478a9337962cdc33b62b33d03dc))
* compare-report command ([267d63a](https://github.com/getappmap/appmap-js/commit/267d63a33c88b4cde213623b3941443117ee80de))

# [@appland/appmap-v3.85.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.84.2...@appland/appmap-v3.85.0) (2023-08-11)


### Bug Fixes

* Fix enumeration of oversized appmaps ([22c7346](https://github.com/getappmap/appmap-js/commit/22c7346726ff02d8fdb304a0cb704512b19510db))


### Features

* Analyze in worker threads ([612da06](https://github.com/getappmap/appmap-js/commit/612da06532e765469094aaeaaf614a52e75e46d2))
* Build sequence diagrams in web worker ([8df2d92](https://github.com/getappmap/appmap-js/commit/8df2d925dcee56f62a752f19b4980e39654d18a4))
* Report start and end time generating sequence diagrams ([f28a509](https://github.com/getappmap/appmap-js/commit/f28a509b3b50777048f59a330ddc80ec85cb9b1e))
* Scan in worker threads ([168f27e](https://github.com/getappmap/appmap-js/commit/168f27e181cb1c4061c50432b40fa1c5f0d54241))
* Update packaged binaries to Node 18 ([85d84fd](https://github.com/getappmap/appmap-js/commit/85d84fd989b44d2677b8133cefd5ddc6f1912c7a))

# [@appland/appmap-v3.84.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.84.1...@appland/appmap-v3.84.2) (2023-08-11)


### Bug Fixes

* Specify node version requirements for user-facing packages ([ca55a25](https://github.com/getappmap/appmap-js/commit/ca55a256e5fb79b990eff87a753980de549a4b88))

# [@appland/appmap-v3.84.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.84.0...@appland/appmap-v3.84.1) (2023-08-10)


### Bug Fixes

* Pin @appland/sequence-diagram to ^1.7.0 ([4d29524](https://github.com/getappmap/appmap-js/commit/4d29524ccfecc78239665453966e10d89b3a5c10))

# [@appland/appmap-v3.84.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.83.0...@appland/appmap-v3.84.0) (2023-08-07)


### Bug Fixes

* remove fetch implementation for Octokit ([f9dda6e](https://github.com/getappmap/appmap-js/commit/f9dda6e439c55e55dd88fcbd9b499153d662e96e))


### Features

* Configure compare filters ([89b74b8](https://github.com/getappmap/appmap-js/commit/89b74b8c55a81f7e3d21778ba866be3f17236d86))
* Enable filter configuration via --filter options ([4c37936](https://github.com/getappmap/appmap-js/commit/4c37936598334c827a4be90cfbc45d62894e6c56))
* restore command ([b64a876](https://github.com/getappmap/appmap-js/commit/b64a87690a76ae81910b1f3ed717cd9cf6412cc8))

# [@appland/appmap-v3.83.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.82.1...@appland/appmap-v3.83.0) (2023-08-01)


### Features

* archive command ([9064e7c](https://github.com/getappmap/appmap-js/commit/9064e7c654c9a1c63c525a9a408c2b02f110e8e4))
* include exceptions in the index ([252cc12](https://github.com/getappmap/appmap-js/commit/252cc12c97c50d436c8c09366f1b796f89457198))

# [@appland/appmap-v3.82.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.82.0...@appland/appmap-v3.82.1) (2023-07-20)


### Bug Fixes

* Bump version ([aa73cc2](https://github.com/getappmap/appmap-js/commit/aa73cc25a271d83c3334c501ca2f9c722a130327))
* Prevent `git status` from potentially hanging ([41f4a08](https://github.com/getappmap/appmap-js/commit/41f4a087d382e1f3ef7d942c4dd83df1cd75585f))

# [@appland/appmap-v3.82.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.81.0...@appland/appmap-v3.82.0) (2023-07-19)


### Bug Fixes

* Fall back to browser when opening AppMap on Darwin in VSCode ([23147af](https://github.com/getappmap/appmap-js/commit/23147af419aaadd4f3123a065d9085757ee8db71)), closes [#1250](https://github.com/getappmap/appmap-js/issues/1250)


### Features

* upgrade @appland/models to 2.6.3 ([6e31f9c](https://github.com/getappmap/appmap-js/commit/6e31f9cc179ac0edfcde2861b937cd104ed4c687))

# [@appland/appmap-v3.81.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.80.2...@appland/appmap-v3.81.0) (2023-07-13)


### Bug Fixes

* consistent fqids for queries and (external) routes ([5f3e40e](https://github.com/getappmap/appmap-js/commit/5f3e40ead971f7a161890e7fd4c1c6da1fc192d9))


### Features

* Add exceptions to the index ([a0508e9](https://github.com/getappmap/appmap-js/commit/a0508e94dad63dff5732cfdc20f33b8502a62ca0))

# [@appland/appmap-v3.80.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.80.1...@appland/appmap-v3.80.2) (2023-06-14)


### Bug Fixes

* Make sure AppMap JS agent is up to date before running it ([720bdbb](https://github.com/getappmap/appmap-js/commit/720bdbba665a91feda89d32a8f57a2fbab75dcda))

# [@appland/appmap-v3.80.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.80.0...@appland/appmap-v3.80.1) (2023-06-06)


### Bug Fixes

* update diagrams to 1.7.0 ([c4baced](https://github.com/getappmap/appmap-js/commit/c4baced2fbceeeda58fe01777604ce8a70c3a09d))

# [@appland/appmap-v3.80.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.79.0...@appland/appmap-v3.80.0) (2023-06-02)


### Features

* user can save filter settings ([763c246](https://github.com/getappmap/appmap-js/commit/763c246297d1a1c6516577d9a6d4f49295c36b70))

# [@appland/appmap-v3.79.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.78.1...@appland/appmap-v3.79.0) (2023-05-31)


### Features

* hide flame graph tab behind a flag ([fc9fea2](https://github.com/getappmap/appmap-js/commit/fc9fea2066571890192c2199dee11d84e9847479))

# [@appland/appmap-v3.78.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.78.0...@appland/appmap-v3.78.1) (2023-05-29)


### Bug Fixes

* Make sure non-interactive mode doesn't ask questions ([e9263c7](https://github.com/getappmap/appmap-js/commit/e9263c7c7eaaf5c9b5f6a85b243c12b2f5b921b0)), closes [#1146](https://github.com/getappmap/appmap-js/issues/1146)

# [@appland/appmap-v3.78.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.77.1...@appland/appmap-v3.78.0) (2023-05-24)


### Bug Fixes

* Change queue worker count from 5 to 2 ([f638298](https://github.com/getappmap/appmap-js/commit/f63829877e59d6f9d34be7f4dee767c960a9621c))
* Consistently check queue.idle before queue.drain ([41d6e24](https://github.com/getappmap/appmap-js/commit/41d6e246dbc3665a70c7eed17104872a508d2d2a))


### Features

* Add optimized function processNamedFiles ([ac6d421](https://github.com/getappmap/appmap-js/commit/ac6d421fcd1ca73619c01cb723e03c8c12c070c8))
* Optimize depends checking ([a86652d](https://github.com/getappmap/appmap-js/commit/a86652d28ddf5b74b914b3729752d21b41345a75))

# [@appland/appmap-v3.77.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.77.0...@appland/appmap-v3.77.1) (2023-04-28)


### Bug Fixes

* Update @appland/models ([3ed26ed](https://github.com/getappmap/appmap-js/commit/3ed26ed354ac6d75b48f92ceb6944c0623186246))

# [@appland/appmap-v3.77.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.76.0...@appland/appmap-v3.77.0) (2023-04-28)


### Features

* Provide a global handler for SQL parse errors ([9f3a920](https://github.com/getappmap/appmap-js/commit/9f3a920347f7b29f07bfc2cdae33119edd62f5aa))
* Provide filter serialization in @appland/models ([35ed9c0](https://github.com/getappmap/appmap-js/commit/35ed9c0c5bf17e4239d6098ece5ea9b907472c3f))
* Remove obsolete fingerprints from AppMap index ([4c53b92](https://github.com/getappmap/appmap-js/commit/4c53b927f8f702ac23ceb88c6bc4d663b6603e14))
* Use appmap filter serialization in prune command ([04e8857](https://github.com/getappmap/appmap-js/commit/04e8857455cdb985b742ff16a3d40eb3bad7e3fd))

# [@appland/appmap-v3.76.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.75.1...@appland/appmap-v3.76.0) (2023-04-25)


### Features

* Apply filter string to sequence diagram ([551c781](https://github.com/getappmap/appmap-js/commit/551c781889f3fccdd89c54100cd80b22459ca872))
* Change the format of the web viewer HTML files ([7d9b05c](https://github.com/getappmap/appmap-js/commit/7d9b05c29c800c79aed16c01884e132705492743))

# [@appland/appmap-v3.75.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.75.0...@appland/appmap-v3.75.1) (2023-04-18)


### Bug Fixes

* handle arbitrary ordering of appmap fields ([7b11342](https://github.com/getappmap/appmap-js/commit/7b1134286d922e5bc072d082ca91282136963ecd))

# [@appland/appmap-v3.75.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.74.0...@appland/appmap-v3.75.0) (2023-03-31)


### Features

* update @appland/models to 2.4.2 ([4691796](https://github.com/getappmap/appmap-js/commit/469179691b5611fdb821f685e740b77c1747588f))

# [@appland/appmap-v3.74.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.73.0...@appland/appmap-v3.74.0) (2023-03-31)


### Bug Fixes

* handle base64url-filter pruning of previously pruned map ([e0ea606](https://github.com/getappmap/appmap-js/commit/e0ea60670ea2e5b6ab2d34fde03d4d3697ab45bf))


### Features

* add hidden option to indicate automatic pruning ([0240cc8](https://github.com/getappmap/appmap-js/commit/0240cc86f35b64f2bd9eaf69da14a57344d5f4c6))
* add prune option to display all appmap data ([a02eb7d](https://github.com/getappmap/appmap-js/commit/a02eb7d3ea6c32b1db869c0799839618ec3bde3b))

# [@appland/appmap-v3.73.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.72.0...@appland/appmap-v3.73.0) (2023-03-22)


### Features

* more robust appmap locating ([c52a390](https://github.com/getappmap/appmap-js/commit/c52a3902edfa214ed4637d0ed8de6932248fceb4))

# [@appland/appmap-v3.72.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.71.0...@appland/appmap-v3.72.0) (2023-03-22)


### Features

* Non-interactive AppMap installer ([8631211](https://github.com/getappmap/appmap-js/commit/8631211b3cca5b59262f3b1d2ee90792942cf04a))

# [@appland/appmap-v3.71.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.70.0...@appland/appmap-v3.71.0) (2023-03-21)


### Features

* add --directory option to prune command ([1ec6551](https://github.com/getappmap/appmap-js/commit/1ec655147378e0cce49e3cb1446438eb95f2c787))
* add ability to prune functions by fqid ([d358dac](https://github.com/getappmap/appmap-js/commit/d358dacd4852530da6e01278e3591808dae352bd))
* better output for prune command ([47ed85f](https://github.com/getappmap/appmap-js/commit/47ed85f53154bb1edbb7883e768700cde69e42b7))
* update prune cli command ([e6472ab](https://github.com/getappmap/appmap-js/commit/e6472ab8877fcded10c1a22927c43837f5793753))
* use base64url-encoded filter state for pruning ([2a1c3d9](https://github.com/getappmap/appmap-js/commit/2a1c3d9ffa8e0b95186f886418e49493a022fa19))

# [@appland/appmap-v3.70.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.69.0...@appland/appmap-v3.70.0) (2023-03-20)


### Features

* add --appmap-dir option ([778b31f](https://github.com/getappmap/appmap-js/commit/778b31f4b03488f17cdefb972d684462357728ba))
* stats for a single appmap ([34a4b67](https://github.com/getappmap/appmap-js/commit/34a4b672452755c356877e4ecae8f04d0f9e1994))

# [@appland/appmap-v3.69.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.68.1...@appland/appmap-v3.69.0) (2023-03-20)


### Features

* Specify puppeteer as an optional dependency ([ad49f57](https://github.com/getappmap/appmap-js/commit/ad49f57ca442eef9cbb379a1ac049746f4201ff8))


### Reverts

* Revert "Revert "Merge pull request #1076 from getappmap/feat/sequence-diagram-png-format"" ([5164b7e](https://github.com/getappmap/appmap-js/commit/5164b7e92966e402ca441d1580a0dd44a953bed3)), closes [#1076](https://github.com/getappmap/appmap-js/issues/1076)

# [@appland/appmap-v3.68.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.68.0...@appland/appmap-v3.68.1) (2023-03-16)


### Bug Fixes

* Revert the addition of puppeteer ([b91f57d](https://github.com/getappmap/appmap-js/commit/b91f57d3710e819c708624ea373064c75870314f))

# [@appland/appmap-v3.68.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.67.2...@appland/appmap-v3.68.0) (2023-03-16)


### Features

* Generate png of sequence diagram ([c7fc54b](https://github.com/getappmap/appmap-js/commit/c7fc54bd56b14db6e76749e9c46f810ada8001b9))

# [@appland/appmap-v3.67.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.67.1...@appland/appmap-v3.67.2) (2023-03-15)


### Bug Fixes

* Add metadata.test_status and .location ([69d1a39](https://github.com/getappmap/appmap-js/commit/69d1a394186a261e0fbd64ce107a31366efab132))

# [@appland/appmap-v3.67.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.67.0...@appland/appmap-v3.67.1) (2023-03-02)


### Bug Fixes

* Resolve an issue with arm64 binaries ([e79f7ed](https://github.com/getappmap/appmap-js/commit/e79f7ed0975120da99d70df9519480bdb5a1cee1))

# [@appland/appmap-v3.67.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.66.1...@appland/appmap-v3.67.0) (2023-03-01)


### Features

* Send git repository URL in appmap:openapi telemetry ([61de641](https://github.com/getappmap/appmap-js/commit/61de641ae05bdfb60558cfd91b69a5a15a6f0c98))

# [@appland/appmap-v3.66.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.66.0...@appland/appmap-v3.66.1) (2023-02-25)


### Bug Fixes

* update internal dependencies for sequence diagram release ([4f6ddeb](https://github.com/getappmap/appmap-js/commit/4f6ddebedf3ecdfb18429ddca5a117e91498bc5c))

# [@appland/appmap-v3.66.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.6...@appland/appmap-v3.66.0) (2023-02-24)


### Features

* Create multiple sequence diagrams with one invocation ([8e829a6](https://github.com/getappmap/appmap-js/commit/8e829a6280e78d6002327de16a11b5979d9595f1))
* Optionally skip loop rollup ([fa04ca9](https://github.com/getappmap/appmap-js/commit/fa04ca99e1950ed0a79cfe0e63cc0074ad1b3138))
* Seq diagram diff include and exclude ([fc12f5c](https://github.com/getappmap/appmap-js/commit/fc12f5c9db117030f1c7ee34a1c46d45708a5165))

# [@appland/appmap-v3.65.6](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.5...@appland/appmap-v3.65.6) (2023-02-24)


### Bug Fixes

* Release notarized Mac OS binaries ([f13e619](https://github.com/getappmap/appmap-js/commit/f13e619648903dbb1989a72c64aab65aa1adf8dc))

# [@appland/appmap-v3.65.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.4...@appland/appmap-v3.65.5) (2023-02-23)


### Bug Fixes

* Include node entitlements during codesign ([f870eed](https://github.com/getappmap/appmap-js/commit/f870eed52907604b93ae5f049283243209ace1ba))

# [@appland/appmap-v3.65.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.3...@appland/appmap-v3.65.4) (2023-02-22)


### Bug Fixes

* Include contributor counts in `appmap index` ([9d341f4](https://github.com/getappmap/appmap-js/commit/9d341f4607b9f0e3bf84cc9233614b6f82f983f0))
* Include git contributor count in OpenAPI event ([4c9ee2c](https://github.com/getappmap/appmap-js/commit/4c9ee2c419d95ef0d09f5a12c90712bab890a8b7))
* Report git state ([a5d3797](https://github.com/getappmap/appmap-js/commit/a5d3797815b283ed114a57351067ed911ca36fa2))
* Wait for configuration to be loaded on upload ([37d2242](https://github.com/getappmap/appmap-js/commit/37d2242c1e2b3c6f3ee7522eca72cf4b895846d9))

# [@appland/appmap-v3.65.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.2...@appland/appmap-v3.65.3) (2023-02-16)


### Bug Fixes

* Codesign and notarize MacOS binaries ([d7303d7](https://github.com/getappmap/appmap-js/commit/d7303d7169c9dfffe08f6cde7b8d9a5daed2e069))
* Don't error out with yarn 1 projects without workspaces ([e62b1f2](https://github.com/getappmap/appmap-js/commit/e62b1f24986caa13cff22dca59020e252fa2dcba)), closes [#1020](https://github.com/getappmap/appmap-js/issues/1020)
* Write binary hashes after code signing ([394e545](https://github.com/getappmap/appmap-js/commit/394e545abae6cfc9bfd814a5ec80da220966e2bc))

# [@appland/appmap-v3.65.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.1...@appland/appmap-v3.65.2) (2023-02-13)


### Bug Fixes

* Update @appland/models and @appland/openapi ([03b001b](https://github.com/getappmap/appmap-js/commit/03b001b34ec3e5f415107c14e9a582a8f3b83374))

# [@appland/appmap-v3.65.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.65.0...@appland/appmap-v3.65.1) (2023-02-07)


### Bug Fixes

* add @appland/client dependency ([9bd2b6f](https://github.com/getappmap/appmap-js/commit/9bd2b6f5bec5a99a1f3e1416a6a1c28e7644d805))
* Detect yarn packages as sub-projects ([17871e3](https://github.com/getappmap/appmap-js/commit/17871e3f3e9f693391b179d209383d77fdc0ba21))
* Improve detection for yarn 1. ([013004a](https://github.com/getappmap/appmap-js/commit/013004a03b59c876bc8b51f01828183e0338425e))

# [@appland/appmap-v3.65.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.64.3...@appland/appmap-v3.65.0) (2023-02-06)


### Features

* Standardize command options ([e8dd5fa](https://github.com/getappmap/appmap-js/commit/e8dd5fa523e32799f4e3566168c53317ffedc9f8))
* Upload command ([7f83aa5](https://github.com/getappmap/appmap-js/commit/7f83aa52890c86c604acb1233ca1b8b21dd74b69))
* Verify that the app exists before upload ([1ddf241](https://github.com/getappmap/appmap-js/commit/1ddf2414020446d692a44751154b60631b2f9356))

# [@appland/appmap-v3.64.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.64.2...@appland/appmap-v3.64.3) (2023-02-03)


### Bug Fixes

* throttle the globber's stat() calls ([1caf55a](https://github.com/getappmap/appmap-js/commit/1caf55a4d87adc3227df6a8cf416803aa88a1ce2))

# [@appland/appmap-v3.64.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.64.1...@appland/appmap-v3.64.2) (2023-02-01)


### Bug Fixes

* Upgrade @appland/models to v2.0.0 ([68dea5a](https://github.com/getappmap/appmap-js/commit/68dea5a0a0e313d6067acfda99281a0194b2d353))

# [@appland/appmap-v3.64.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.64.0...@appland/appmap-v3.64.1) (2023-01-26)


### Bug Fixes

* Bump @appland/models to v1.23.2 ([0d269d7](https://github.com/getappmap/appmap-js/commit/0d269d750b23e95eb5f4349f10e5de248578156b))

# [@appland/appmap-v3.64.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.63.1...@appland/appmap-v3.64.0) (2023-01-25)


### Features

* Update index version to 1.1.4 ([0fad538](https://github.com/getappmap/appmap-js/commit/0fad5381bb1411288005496c1b624588d0b51109))

# [@appland/appmap-v3.63.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.63.0...@appland/appmap-v3.63.1) (2023-01-24)


### Bug Fixes

* Fix accidental call to verbose(b) ([83ab8bd](https://github.com/getappmap/appmap-js/commit/83ab8bdab586a2b0d89732f4fdd704956eb2655c))
* Fix basePath to not return '' when there's ( and ) ([807a238](https://github.com/getappmap/appmap-js/commit/807a238ebfc6860221cef6c51e26997a02211aa2))

# [@appland/appmap-v3.63.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.62.0...@appland/appmap-v3.63.0) (2023-01-21)


### Features

* Filter openapi processing by AppMap size ([5b3e4b8](https://github.com/getappmap/appmap-js/commit/5b3e4b8250daceda80f3180f788ed747c488e71c))

# [@appland/appmap-v3.62.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.61.0...@appland/appmap-v3.62.0) (2023-01-20)


### Features

* update message in openapi doc ([f093af7](https://github.com/getappmap/appmap-js/commit/f093af75cdf0e69488b410032ecf6023de9ac219))

# [@appland/appmap-v3.61.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.60.1...@appland/appmap-v3.61.0) (2023-01-18)


### Features

* Report env var names ([6264cb6](https://github.com/getappmap/appmap-js/commit/6264cb6c73927a90fc350bfb1531d3a8dd97df69))
* Send telemetry for appmap:openapi ([a684a13](https://github.com/getappmap/appmap-js/commit/a684a13fda739e118b6f578ca169109a6d74e9e7))

# [@appland/appmap-v3.60.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.60.0...@appland/appmap-v3.60.1) (2023-01-11)


### Bug Fixes

* Allow non-standard requirements.txt names ([46b3d43](https://github.com/getappmap/appmap-js/commit/46b3d4365b060cf275c2a2892787ad413455d952))

# [@appland/appmap-v3.60.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.59.1...@appland/appmap-v3.60.0) (2023-01-06)


### Features

* remove fonky default test command ([2488967](https://github.com/getappmap/appmap-js/commit/24889677595fd9ec0f3aa4b06e93173d32c4e0f2))

# [@appland/appmap-v3.59.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.59.0...@appland/appmap-v3.59.1) (2023-01-04)


### Bug Fixes

* prompt user for requirements file ([6b2406c](https://github.com/getappmap/appmap-js/commit/6b2406c6df0e35b62aca256e909339e13c7f999d))

# [@appland/appmap-v3.59.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.58.0...@appland/appmap-v3.59.0) (2022-12-21)


### Features

* add jest option to test commands ([b0cb6be](https://github.com/getappmap/appmap-js/commit/b0cb6be9c658b3a3c9154eb9ecf33a3c747bf8b7))

# [@appland/appmap-v3.58.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.57.0...@appland/appmap-v3.58.0) (2022-12-21)


### Features

* git repo in appmap:index telemetry ([346d1a5](https://github.com/getappmap/appmap-js/commit/346d1a57c9e52fb8fec65450585e874969a1bbb3))

# [@appland/appmap-v3.57.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.56.0...@appland/appmap-v3.57.0) (2022-12-21)


### Bug Fixes

* Don't let indexer crash on ELOOP error ([252eccc](https://github.com/getappmap/appmap-js/commit/252eccca2f53d6caf8b61fa18eeeb35ff744c19c))


### Features

* Implement getToplevelSymbolicLink as an optimization ([3579d71](https://github.com/getappmap/appmap-js/commit/3579d71c153fe6b32a391c9984dadc757ef44278))

# [@appland/appmap-v3.56.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.55.1...@appland/appmap-v3.56.0) (2022-12-21)


### Bug Fixes

* Disable file watching on EMFILE ([6eff67c](https://github.com/getappmap/appmap-js/commit/6eff67c485f4d38c0cab703313ce5338d949c635))
* Don't crash on 'EMFILE: too many open files' ([8153499](https://github.com/getappmap/appmap-js/commit/81534996b400196899deaa402ac0bba68b86b9a2))
* Examine errors based on error code instead of error message ([f2c15e8](https://github.com/getappmap/appmap-js/commit/f2c15e8e0b2dfce270fc3d92c2bd64fa775947d7))


### Features

* Send index:watcher_error:emfile telemetry event ([f0a3f5d](https://github.com/getappmap/appmap-js/commit/f0a3f5d67a1bb3032a497575539310eb29b5a81e))

# [@appland/appmap-v3.55.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.55.0...@appland/appmap-v3.55.1) (2022-12-16)


### Bug Fixes

* Unpin internal package versions, use major version ([9e099b8](https://github.com/getappmap/appmap-js/commit/9e099b864879838aeae20cf6a803f83fc89a0edb))

# [@appland/appmap-v3.55.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.54.1...@appland/appmap-v3.55.0) (2022-12-16)


### Bug Fixes

* Don't crash on an 'UNKNOWN: unknown error, lstat' error ([15dfedf](https://github.com/getappmap/appmap-js/commit/15dfedf4fca08c7def63cf168a82ba37739cce40))
* When UNKNOWN errors are encountered, track the filenames and skip them when watching ([96104ae](https://github.com/getappmap/appmap-js/commit/96104ae42d99e6ff7c7ea46d1539070cfc489218))


### Features

* Add index:watcher_error:unknown telemetry event ([c9eaf83](https://github.com/getappmap/appmap-js/commit/c9eaf83c5d6132ad82fb5bf0b516bae6a410b915))

# [@appland/appmap-v3.54.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.54.0...@appland/appmap-v3.54.1) (2022-12-16)


### Bug Fixes

* Send telemetry for scan:watcher_error:enospc and index:watcher_error:enospc ([989db4a](https://github.com/getappmap/appmap-js/commit/989db4a40db8338613afe182be25b0315df94316))

# [@appland/appmap-v3.54.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.53.1...@appland/appmap-v3.54.0) (2022-12-13)


### Features

* Diff 'change' option ([ee70ee8](https://github.com/getappmap/appmap-js/commit/ee70ee8fa282685cc5cf8892e81618df7b7f2204))

# [@appland/appmap-v3.53.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.53.0...@appland/appmap-v3.53.1) (2022-12-13)


### Bug Fixes

* Disable file watching when an "ENOSPC: System limit for number of ([87b0a34](https://github.com/getappmap/appmap-js/commit/87b0a34241811c4fcac47a478fda8d8eef0534ac))

# [@appland/appmap-v3.53.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.52.2...@appland/appmap-v3.53.0) (2022-12-12)


### Bug Fixes

* Show a message if automatically opening the browser fails ([1401680](https://github.com/getappmap/appmap-js/commit/1401680f4e0c036d88302843afbe45ad85c3ad47))


### Features

* appmap_dir and language in appmap.yml ([00aa7be](https://github.com/getappmap/appmap-js/commit/00aa7be4aa76f7e2e30c330114513300b4ee6d1f))

# [@appland/appmap-v3.52.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.52.1...@appland/appmap-v3.52.2) (2022-12-07)


### Bug Fixes

* Prevent EPERM/EACCES errors while watching AppMaps if a directory ([b2bfa85](https://github.com/getappmap/appmap-js/commit/b2bfa850c74e264b692013019933f8a57c549cb1))

# [@appland/appmap-v3.52.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.52.0...@appland/appmap-v3.52.1) (2022-11-30)


### Bug Fixes

* Prevent atomic writes from failing due to race conditions with ([2113652](https://github.com/getappmap/appmap-js/commit/21136526f26f9dab53dff87779dc06ab3c955fe2))

# [@appland/appmap-v3.52.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.51.1...@appland/appmap-v3.52.0) (2022-11-28)


### Bug Fixes

* Address PR comments ([788dab4](https://github.com/getappmap/appmap-js/commit/788dab46cea2933dc0c5965f6307f5c0ef4d2873))


### Features

* Increase aggregate telemetry timeout to 60s ([0f5e590](https://github.com/getappmap/appmap-js/commit/0f5e5909710d33562740d0d6fb77b286dcf54a59))

# [@appland/appmap-v3.51.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.51.0...@appland/appmap-v3.51.1) (2022-11-24)


### Bug Fixes

* improve name and email validation ([541c661](https://github.com/getappmap/appmap-js/commit/541c6615761faf5c7218d8730c22a85fbdb9370e))

# [@appland/appmap-v3.51.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.5...@appland/appmap-v3.51.0) (2022-11-23)


### Features

* Accept and handle -d, --directory arg ([88121b3](https://github.com/getappmap/appmap-js/commit/88121b3446740687f1ad32da7fb22d701fb84f95))
* Emit OpenAPI schema for nested properties ([0a753a4](https://github.com/getappmap/appmap-js/commit/0a753a48e63b10cdfaa9197ca97dadfecbefe934))
* OpenAPI schema overrides ([2ed6fcd](https://github.com/getappmap/appmap-js/commit/2ed6fcda038c608270a61690905e67b05409abc1))
* Sort schema properties in output ([29fc29c](https://github.com/getappmap/appmap-js/commit/29fc29c76a13fce035dadd3321ef62c899b1de3f))

# [@appland/appmap-v3.50.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.4...@appland/appmap-v3.50.5) (2022-11-21)


### Bug Fixes

* Change commit message used when configuring AppMap for a project. ([f1276bd](https://github.com/getappmap/appmap-js/commit/f1276bdd414275dcd225850f706355472dd849af))

# [@appland/appmap-v3.50.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.3...@appland/appmap-v3.50.4) (2022-11-21)


### Bug Fixes

* replace python with python3, use -m ([9f09a94](https://github.com/getappmap/appmap-js/commit/9f09a9498da655d3ec64791efe906c44f607eef8))

# [@appland/appmap-v3.50.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.2...@appland/appmap-v3.50.3) (2022-11-18)


### Bug Fixes

* Show better error message if there's no elapsed_instrumentation data in the appmaps. ([90e112f](https://github.com/getappmap/appmap-js/commit/90e112f5acd3cb65dd9449a81b105fbe57ffde7b))

# [@appland/appmap-v3.50.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.1...@appland/appmap-v3.50.2) (2022-11-17)


### Bug Fixes

* OpenAPI accepts either relative or absolute `--appmap-dir` paths ([9b1d8da](https://github.com/getappmap/appmap-js/commit/9b1d8daba53b941e8b9f4fcc2a8d7d2971126116))

# [@appland/appmap-v3.50.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.50.0...@appland/appmap-v3.50.1) (2022-11-15)


### Bug Fixes

* Ignore requests without path info ([939106f](https://github.com/getappmap/appmap-js/commit/939106f34180b9312cbe289a4244fea8d525bac1))

# [@appland/appmap-v3.50.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.49.2...@appland/appmap-v3.50.0) (2022-11-14)


### Bug Fixes

* Diff strictly through 'git status -s'; don't look at status flags ([3260c1e](https://github.com/getappmap/appmap-js/commit/3260c1e0d1148133ab3aeaa54237f9e0b43de107))


### Features

* Encourage users to commit their AppMap config. ([cf841e2](https://github.com/getappmap/appmap-js/commit/cf841e224c8bb0e360b1cf58b6fff43e9be47a86))
* Show error if git add or git commit fail. ([2d73442](https://github.com/getappmap/appmap-js/commit/2d73442de1a80ee4a4c92521164cc658eb8620ab))

# [@appland/appmap-v3.49.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.49.1...@appland/appmap-v3.49.2) (2022-11-07)


### Bug Fixes

* don't accept test commands that consist of only whitespace ([1723670](https://github.com/getappmap/appmap-js/commit/17236707c388a3412b154e67703bed0e2f9e39f0))

# [@appland/appmap-v3.49.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.49.0...@appland/appmap-v3.49.1) (2022-11-06)


### Bug Fixes

* Export sequence diagram types ([5537840](https://github.com/getappmap/appmap-js/commit/55378405acf05f6e4f2091e764754e1a8b9cfbaa))

# [@appland/appmap-v3.49.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.48.0...@appland/appmap-v3.49.0) (2022-11-03)


### Bug Fixes

* Don't fail the validation if the agent only sends warnings ([327ebeb](https://github.com/getappmap/appmap-js/commit/327ebeb8342d7a20510b7570e6dbad312f41803a))


### Features

* Show validation warnings from language agents ([e78169e](https://github.com/getappmap/appmap-js/commit/e78169e6e8c948b2f47bd50667e3273cfb9bbce3))

# [@appland/appmap-v3.48.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.47.0...@appland/appmap-v3.48.0) (2022-11-02)


### Bug Fixes

* add static identifier property to installer classes ([af34ea3](https://github.com/getappmap/appmap-js/commit/af34ea383e09c44b83ac3c32776e537fab7e738f))
* prompt user for name to open a ticket ([35e1a7d](https://github.com/getappmap/appmap-js/commit/35e1a7d1aee4d885163e723c73ff1cd0f5b0f2b5))
* remove invalid reference to name ([4661227](https://github.com/getappmap/appmap-js/commit/466122725f5922dd31573c38e0167cb2194ddc80))


### Features

* Generate sequence diagram ([870be30](https://github.com/getappmap/appmap-js/commit/870be30dbdc074672cc43495eebd396fd97c0184))
* seq diagram command prints one diagram ([ea85f38](https://github.com/getappmap/appmap-js/commit/ea85f38d91b4666e8086113f2f144d074c6b2815))
* Sequence diagram diff ([4c22101](https://github.com/getappmap/appmap-js/commit/4c2210170d19c9aa6abee7eeb14d02db7fb94178))
* When recording tests, if the directory path supplied as input ([ae33946](https://github.com/getappmap/appmap-js/commit/ae339469d907d0a49335bfce98b63b5a5e55e65c))

# [@appland/appmap-v3.47.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.46.0...@appland/appmap-v3.47.0) (2022-10-29)


### Bug Fixes

* Listing AppMap files will now ignore non-permissioned directories ([6ed2c9f](https://github.com/getappmap/appmap-js/commit/6ed2c9f29d604bbc9ae06b47561b55a5fa655743))


### Features

* Find external-route code objects ([471facb](https://github.com/getappmap/appmap-js/commit/471facbe40b7f4c2ead687c6eef8d6a0cb823fa6))

# [@appland/appmap-v3.46.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.45.0...@appland/appmap-v3.46.0) (2022-10-19)


### Features

* If validateProject fails to JSON.parse(stdout), print out the stdout that failed to be parsed and display an error message. ([0a7cc09](https://github.com/getappmap/appmap-js/commit/0a7cc098291b85f58e6825ad06dc3d4e1fe13f5f))

# [@appland/appmap-v3.45.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.44.4...@appland/appmap-v3.45.0) (2022-10-17)


### Bug Fixes

* Don't crash if there were no errors. ([471b345](https://github.com/getappmap/appmap-js/commit/471b3458c3c1688af5f485fa1942f74000e3f2a5))
* fix cli tests in windows ([6d2f7a1](https://github.com/getappmap/appmap-js/commit/6d2f7a1dc9497dcd52d610b41338f12d421ab9e6))
* fix typescript warnings ([e743a68](https://github.com/getappmap/appmap-js/commit/e743a683496aca7a5ece7df96166ea74e1cbf289))
* Install @appland/appmap-agent-js; not appmap-agent-js which doesn't exist in https://registry.npmjs.org/appmap-agent-js ([11931a9](https://github.com/getappmap/appmap-js/commit/11931a9c52a0cce52196e228f77ecd18d4b365d1))


### Features

* run more cli tests on windows in travis ([cf2baee](https://github.com/getappmap/appmap-js/commit/cf2baeedbd035d409b79628ecf8235061ec52add))

# [@appland/appmap-v3.44.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.44.3...@appland/appmap-v3.44.4) (2022-10-12)


### Bug Fixes

* Don't fail if there were no testcases in Ruby. ([cdedf6e](https://github.com/getappmap/appmap-js/commit/cdedf6ed82f866f4f4b2a6518f6307abbbadaf46))

# [@appland/appmap-v3.44.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.44.2...@appland/appmap-v3.44.3) (2022-10-11)


### Bug Fixes

* Don't show a misleading message when test fails with AppMaps ([229356b](https://github.com/getappmap/appmap-js/commit/229356be0210af46e3d4f1da221a77305e686183))

# [@appland/appmap-v3.44.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.44.1...@appland/appmap-v3.44.2) (2022-10-10)


### Bug Fixes

* fix broken CLI tests ([92c6372](https://github.com/getappmap/appmap-js/commit/92c637206dc8edaa61c4542a217d66a932364455))

# [@appland/appmap-v3.44.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.44.0...@appland/appmap-v3.44.1) (2022-10-10)


### Bug Fixes

* More reliable polling in index --watch ([8b6d18d](https://github.com/getappmap/appmap-js/commit/8b6d18de00aa61c5f7308b00e902ec6a18e09a59))

# [@appland/appmap-v3.44.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.43.2...@appland/appmap-v3.44.0) (2022-10-07)


### Features

* handle when bundler ignores test and development ([fd3b174](https://github.com/getappmap/appmap-js/commit/fd3b17467f2735261ad39878ba9c36b8b6d22e77))

# [@appland/appmap-v3.43.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.43.1...@appland/appmap-v3.43.2) (2022-10-05)


### Bug Fixes

* Fix a panic condition when indexing in watch mode ([2b91924](https://github.com/getappmap/appmap-js/commit/2b91924677820a0a778ecbaf19c10c729f3f9266))

# [@appland/appmap-v3.43.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.43.0...@appland/appmap-v3.43.1) (2022-10-04)


### Performance Improvements

* Check if index is up to date based on file mtime ([54ea658](https://github.com/getappmap/appmap-js/commit/54ea658464ced6ce59064216a8e0a5d665da6976))
* Only check version of fingerprints on the initial pass ([5e2f91d](https://github.com/getappmap/appmap-js/commit/5e2f91d8fdd218f60a56b49ef82e7d65b042e37b))

# [@appland/appmap-v3.43.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.42.0...@appland/appmap-v3.43.0) (2022-09-30)


### Features

* Send telemetry events when indexing AppMaps ([53935b1](https://github.com/getappmap/appmap-js/commit/53935b19b597646fdc454f7fe2b146318e260717))

# [@appland/appmap-v3.42.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.41.0...@appland/appmap-v3.42.0) (2022-09-29)


### Features

* Save the Stat handler's caller in the name: from_stats from_record ([e15b577](https://github.com/getappmap/appmap-js/commit/e15b577ab44fd91b705f03ee9271a6a4450a4b7e))

# [@appland/appmap-v3.41.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.40.1...@appland/appmap-v3.41.0) (2022-09-27)


### Features

* detect architecture mismatch errors in Ruby ([ff775f7](https://github.com/getappmap/appmap-js/commit/ff775f73eb76326ebac57fc9a6de05327cf158d6))

# [@appland/appmap-v3.40.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.40.0...@appland/appmap-v3.40.1) (2022-09-27)


### Bug Fixes

* Ignore node_modules and .git when watching files ([a53e2a8](https://github.com/getappmap/appmap-js/commit/a53e2a8c0de25e0e7ae7c0515763a9f46d3bc307))
* More reliable AppMap change detection when indexing ([ef5f184](https://github.com/getappmap/appmap-js/commit/ef5f184fce5e3cdf6f7a645ae1fabf78ec733f0f))


### Performance Improvements

* Don't try to index the same AppMaps more than once ([6e6e88c](https://github.com/getappmap/appmap-js/commit/6e6e88cd48dbba67cdc81a68c6c753609e04cdee))

# [@appland/appmap-v3.40.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.39.0...@appland/appmap-v3.40.0) (2022-09-27)


### Bug Fixes

* AppMapIndex isn't used. ([e29c56c](https://github.com/getappmap/appmap-js/commit/e29c56c9f05ceeac1805bfdb901eeb93436226ed))
* don't use runCommand, and use UI.success to stop the spinner. ([dc5ce8e](https://github.com/getappmap/appmap-js/commit/dc5ce8e2015134c0716b1a164ff262752b545cc1))
* rm unused import runCommand; add datatype AppMapSizeTable in sortAppMapSizes; change AppMapSize type ([046149f](https://github.com/getappmap/appmap-js/commit/046149f9e84604e5e497d0aae0e42be95f85d775))
* StatsCommand sends stats:error if there's an error. ([7c37739](https://github.com/getappmap/appmap-js/commit/7c37739468ad96b914d7b7a54f68960a56e0a8a0))
* use Event from @appland/models, and with new fields added in index.d.ts ([95870d5](https://github.com/getappmap/appmap-js/commit/95870d5e57340d8f49138dd9bb01f965e8d4c96e))
* use more descriptive Telemetry event: stats:success ([636e561](https://github.com/getappmap/appmap-js/commit/636e5612a5af815c1e89f409ac480db9e7190686))


### Features

* Add datatypes and use them in sortAppMapSizes, sortExecutionTimes, showStats ([c82e9b1](https://github.com/getappmap/appmap-js/commit/c82e9b1f96ba973762d26d2687f654888973183e))
* Add more fields in Events interface. ([35d6ee0](https://github.com/getappmap/appmap-js/commit/35d6ee07768b1b0f682b114767efeea64c154f57))
* Adjust stats defaults ([dbef98c](https://github.com/getappmap/appmap-js/commit/dbef98cc9410988ad7a254e9e00f7c00a1745f8d))
* Display stats output as a table ([337e7ee](https://github.com/getappmap/appmap-js/commit/337e7ee38214c30920607ba4af88eac033884e45))
* Report file relative path, for compactness ([94351d9](https://github.com/getappmap/appmap-js/commit/94351d9562e62302ec6321752aa7fc22f4106503))
* Show biggest AppMaps and functions with highest AppMap overhead. ([75100c8](https://github.com/getappmap/appmap-js/commit/75100c8f41c407c386c942a33c0766e012de7332))
* Simplify stats output calculations ([6736803](https://github.com/getappmap/appmap-js/commit/67368035807deabe8622310382563fac1c54e5c9))

# [@appland/appmap-v3.39.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.38.0...@appland/appmap-v3.39.0) (2022-09-24)


### Features

* add guess test command for the js agent ([8707acf](https://github.com/getappmap/appmap-js/commit/8707acfe8c66a8fd0ca2ab9b0605b2765715473d))

# [@appland/appmap-v3.38.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.37.2...@appland/appmap-v3.38.0) (2022-09-19)


### Features

* Add pipenv support ([cea19da](https://github.com/getappmap/appmap-js/commit/cea19da00ec1fbda1a6015bab4fbdf199cd13e15))

# [@appland/appmap-v3.37.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.37.1...@appland/appmap-v3.37.2) (2022-09-19)


### Bug Fixes

* users with older versions of pip can install ([9464223](https://github.com/getappmap/appmap-js/commit/946422324c14c906a8a57d1840076d1d682f68fe))

# [@appland/appmap-v3.37.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.37.0...@appland/appmap-v3.37.1) (2022-09-16)


### Bug Fixes

* Use better language when opening a ticket ([1f072a7](https://github.com/getappmap/appmap-js/commit/1f072a70d081f98fc94aa8f4e8baf82f830fef05))

# [@appland/appmap-v3.37.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.36.0...@appland/appmap-v3.37.0) (2022-09-14)

### Features

- check project dependencies before adding appmap
  ([ee200e9](https://github.com/getappmap/appmap-js/commit/ee200e9e86e57781d0152fffc511cae6e734f4fa))

# [@appland/appmap-v3.36.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.35.0...@appland/appmap-v3.36.0) (2022-09-14)

### Features

- Open a ticket when remote recording fails
  ([607d040](https://github.com/getappmap/appmap-js/commit/607d04001e35be2a05687899fa07671efa0cfca1))

# [@appland/appmap-v3.35.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.34.0...@appland/appmap-v3.35.0) (2022-09-02)

### Bug Fixes

- Don't swallow output from test commands
  ([e0b3fe0](https://github.com/getappmap/appmap-js/commit/e0b3fe0bd94c68bc31c5a8418184207a5f84b500))

### Features

- Indexing in watch mode now indexes all existing AppMaps
  ([d7fb3c6](https://github.com/getappmap/appmap-js/commit/d7fb3c6f163a4150c1ae1f2c783e08214dfa0b53))

# [@appland/appmap-v3.34.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.33.1...@appland/appmap-v3.34.0) (2022-08-25)

### Bug Fixes

- Add spacing before reporting command failure
  ([b60bf23](https://github.com/getappmap/appmap-js/commit/b60bf236c7ea941db06732cf316cf7917709e9d2))

### Features

- Create a ticket when "record test" fails.
  ([206db5e](https://github.com/getappmap/appmap-js/commit/206db5eebeeca118a400a511cdc60ada002acb5e))
- Don't require user's name for a support ticket
  ([f308fd0](https://github.com/getappmap/appmap-js/commit/f308fd0aeb1d8aad3fc7ca7fb22a55c0ef0e8d95))

# [@appland/appmap-v3.33.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.33.0...@appland/appmap-v3.33.1) (2022-08-17)

### Bug Fixes

- Don't prompt to create ticket on success
  ([054d2e6](https://github.com/getappmap/appmap-js/commit/054d2e66984d5a52e35ee426cb0e57d69c94f806))

# [@appland/appmap-v3.33.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.32.2...@appland/appmap-v3.33.0) (2022-08-16)

### Features

- Open a Zendesk ticket if install fails
  ([745f784](https://github.com/getappmap/appmap-js/commit/745f784472a300f65e5c270c0f8fb36241757d04))

# [@appland/appmap-v3.32.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.32.1...@appland/appmap-v3.32.2) (2022-08-09)

### Bug Fixes

- Improve telemetry for "appmap record remote"
  ([dbc8184](https://github.com/getappmap/appmap-js/commit/dbc8184970a9d35cf6ed52dbd6fb1676d0a6be1f))

# [@appland/appmap-v3.32.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.32.0...@appland/appmap-v3.32.1) (2022-08-05)

### Bug Fixes

- Recording metrics report 0 counts
  ([4753c9d](https://github.com/getappmap/appmap-js/commit/4753c9dd9d32e616523de722ea74f01303fa2775))

# [@appland/appmap-v3.32.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.31.0...@appland/appmap-v3.32.0) (2022-07-27)

### Bug Fixes

- analyzeSQL was being called incorrectly
  ([71ea8c4](https://github.com/getappmap/appmap-js/commit/71ea8c47d9d130c17f1db02275300de54406ae0b))
- Correct FunctionStats types to match reality
  ([72885a7](https://github.com/getappmap/appmap-js/commit/72885a7f65d0e2be15699e7fc9a2d895111a9e2f))
- De-duplicate matches
  ([e8e1019](https://github.com/getappmap/appmap-js/commit/e8e1019b9f3aa75e9ff1acc43ae9c083929875ae))
- Find matches across all AppMaps
  ([f86603a](https://github.com/getappmap/appmap-js/commit/f86603abf5252796855b4e3e656f4d5c561e028d))
- Shortcut processFiles when there are no files
  ([1254896](https://github.com/getappmap/appmap-js/commit/1254896d09f7e57d516bd1341d426740571ebcca))

### Features

- Define a RegExp to match RegExps
  ([58a28f4](https://github.com/getappmap/appmap-js/commit/58a28f420b549edca8b705b60fb8051939cac7d7))
- Iterate and find code objects by RegExp
  ([7d0e60d](https://github.com/getappmap/appmap-js/commit/7d0e60dd7c78f026f7cca2d0ebe29669ce3436dd))

# [@appland/appmap-v3.31.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.30.0...@appland/appmap-v3.31.0) (2022-07-12)

### Features

- Write a pid file on startup
  ([71b63a7](https://github.com/getappmap/appmap-js/commit/71b63a7a4de3ca3d5bdab741589ac0a24084fab6))

# [@appland/appmap-v3.30.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.29.4...@appland/appmap-v3.30.0) (2022-07-12)

### Features

- Handle -d working directory arg
  ([f8a38bb](https://github.com/getappmap/appmap-js/commit/f8a38bbbb0e0471cef68b3f94e30fdd4952429f2))

# [@appland/appmap-v3.29.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.29.3...@appland/appmap-v3.29.4) (2022-06-27)

### Bug Fixes

- Upgrade @appland/models to v1.16.2
  ([a7c3009](https://github.com/getappmap/appmap-js/commit/a7c3009b7db007f098ef8ce7a7b15e758c23d768))

# [@appland/appmap-v3.29.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.29.2...@appland/appmap-v3.29.3) (2022-06-24)

### Bug Fixes

- Emit missing data fields to JSON
  ([abf3de3](https://github.com/getappmap/appmap-js/commit/abf3de334f89432b2c7b36e02c7e4ce96e556128))

# [@appland/appmap-v3.29.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.29.1...@appland/appmap-v3.29.2) (2022-06-24)

### Bug Fixes

- record subcommand now always opens the AppMap
  ([976e3bd](https://github.com/getappmap/appmap-js/commit/976e3bd2720168336134dfc160f35f8dcf6eb38a))

# [@appland/appmap-v3.29.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.29.0...@appland/appmap-v3.29.1) (2022-06-22)

### Bug Fixes

- Indexing now works correctly even with long appmap filenames
  ([71e1a21](https://github.com/getappmap/appmap-js/commit/71e1a21f92cac0a8468fa10be14f939b72e4bbe3))

# [@appland/appmap-v3.29.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.28.1...@appland/appmap-v3.29.0) (2022-06-17)

### Bug Fixes

- Improve handling of file access errors
  ([8fdbe64](https://github.com/getappmap/appmap-js/commit/8fdbe6498482de0c3253bf8ab679fc4226a0f4ef))
- Reliably determine that an AppMap index is up-to-date
  ([17e3eba](https://github.com/getappmap/appmap-js/commit/17e3ebab54ad230ab4db21043234bebccfc29291))

### Features

- Drop ctime file from index, use mtime
  ([c57397d](https://github.com/getappmap/appmap-js/commit/c57397d00a74015b133c51e5de9410f5afb860ea))

# [@appland/appmap-v3.28.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.28.0...@appland/appmap-v3.28.1) (2022-06-08)

### Bug Fixes

- Index no longer panics on missing files
  ([b56bde3](https://github.com/getappmap/appmap-js/commit/b56bde37c5d4adeac3df39b50ef4c7f43d95b3c9))

# [@appland/appmap-v3.28.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.6...@appland/appmap-v3.28.0) (2022-06-08)

### Bug Fixes

- Ensure that maxTime is a number
  ([0e42152](https://github.com/getappmap/appmap-js/commit/0e42152fc6e56d8f2670347ed74428ec1f5720d8))
- listAppMapFiles expects transient files
  ([fd45854](https://github.com/getappmap/appmap-js/commit/fd458549a615fef39f5e335322523670b99b1fce))

### Features

- Respect appmap_dir
  ([11357d3](https://github.com/getappmap/appmap-js/commit/11357d3398af1754cf6fb9199383f44d9e5c1222))
- Suggest next step after CLI command
  ([61dca63](https://github.com/getappmap/appmap-js/commit/61dca63df62509dfaa13586e7adafcf4cc511371))

# [@appland/appmap-v3.27.6](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.5...@appland/appmap-v3.27.6) (2022-06-07)

### Bug Fixes

- User can configure extended RR URL
  ([7429fa1](https://github.com/getappmap/appmap-js/commit/7429fa1d4455efaff0dfe6320323012e8e4775ad))

# [@appland/appmap-v3.27.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.4...@appland/appmap-v3.27.5) (2022-06-06)

### Bug Fixes

- Update test command used for minitest
  ([2ac70fc](https://github.com/getappmap/appmap-js/commit/2ac70fc480df377c696f4cb60057f34fa171ba1a))

# [@appland/appmap-v3.27.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.3...@appland/appmap-v3.27.4) (2022-06-01)

### Bug Fixes

- Openapi template is packaged correctly and the command works again
  ([1c98f95](https://github.com/getappmap/appmap-js/commit/1c98f9547b3a2aaab6956c016839d862058b3216))

# [@appland/appmap-v3.27.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.2...@appland/appmap-v3.27.3) (2022-05-31)

### Bug Fixes

- Warn and reject too large AppMaps instead of raising an error
  ([901756f](https://github.com/getappmap/appmap-js/commit/901756f4a506f58098dd7ad0204b8c8edc0e0d0a))

# [@appland/appmap-v3.27.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.1...@appland/appmap-v3.27.2) (2022-05-30)

### Bug Fixes

- compare AppMap ctime to dependency mtime
  ([fd41733](https://github.com/getappmap/appmap-js/commit/fd4173372718cfabbe8c542d9bf757286404eb4d))
- Indexing no longer causes EXDEV on Linux
  ([f8b0481](https://github.com/getappmap/appmap-js/commit/f8b0481881cc48715b1dcaa6a3caeaf0782d7b08))

# [@appland/appmap-v3.27.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.27.0...@appland/appmap-v3.27.1) (2022-05-27)

### Bug Fixes

- Correct packages/cli bin script location
  ([5aafd90](https://github.com/getappmap/appmap-js/commit/5aafd90aab3c328a7ada80c80958c1139787c6fe))

# [@appland/appmap-v3.27.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.26.0...@appland/appmap-v3.27.0) (2022-05-27)

### Features

- Save remote recordings to $appmap_dir/remote
  ([81cd0c4](https://github.com/getappmap/appmap-js/commit/81cd0c4ab495fb9b7d35f0c894de7abfb0625adc))

# [@appland/appmap-v3.26.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.25.4...@appland/appmap-v3.26.0) (2022-05-27)

### Features

- install command accepts -d for target directory
  ([efc817c](https://github.com/getappmap/appmap-js/commit/efc817c4de78ea6912e03db5d36ab4a77fcfa0ae))

# [@appland/appmap-v3.25.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.25.3...@appland/appmap-v3.25.4) (2022-05-17)

### Bug Fixes

- Move index directory into place more robustly
  ([8139e44](https://github.com/getappmap/appmap-js/commit/8139e44ab1046b482ab6181926679291699d6d6b))

# [@appland/appmap-v3.25.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.25.2...@appland/appmap-v3.25.3) (2022-05-11)

### Bug Fixes

- await for locationString
  ([c8f7da7](https://github.com/getappmap/appmap-js/commit/c8f7da7d0daa5d64f1fac85c853c7e98b56e126c))
- don't print progress to a non-tty stream
  ([b1b785f](https://github.com/getappmap/appmap-js/commit/b1b785f950fc0465ca3787c073447ede3db1c4f3))

# [@appland/appmap-v3.25.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.25.1...@appland/appmap-v3.25.2) (2022-05-10)

### Bug Fixes

- Safely handle code object with no classObject
  ([10cb8a7](https://github.com/getappmap/appmap-js/commit/10cb8a7c4de6760cc6a9ed43a0408586ebb23970))

# [@appland/appmap-v3.25.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.25.0...@appland/appmap-v3.25.1) (2022-05-02)

### Bug Fixes

- Test commands must not be blank
  ([f7a6e21](https://github.com/getappmap/appmap-js/commit/f7a6e2119f32a988826aa0a3a0558213a23beb67))

# [@appland/appmap-v3.25.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.24.0...@appland/appmap-v3.25.0) (2022-04-28)

### Features

- Extended telemetry for the 'record' command
  ([99f1450](https://github.com/getappmap/appmap-js/commit/99f145038dda0ff91c3def394529edfd6b1fbff7))

# [@appland/appmap-v3.24.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.23.1...@appland/appmap-v3.24.0) (2022-04-27)

### Bug Fixes

- Fix test command guessing for Ruby
  ([7905910](https://github.com/getappmap/appmap-js/commit/790591005576d4c27b796819466476d4f277be2a))
- Suggest test recording before remote
  ([d905f7e](https://github.com/getappmap/appmap-js/commit/d905f7e6d74e40d87b34ce865621a52fee270d52))

### Features

- 'record' command finishes by prompting with next steps
  ([ec9766e](https://github.com/getappmap/appmap-js/commit/ec9766ef17ace1e4ac8cb128a30c320dc7ae202b))
- install command prompts the user to run 'record'
  ([585008a](https://github.com/getappmap/appmap-js/commit/585008a17a42f024c3fabd9b8a6a6ee43c042e17))
- Telemetry for 'record'
  ([afc19a9](https://github.com/getappmap/appmap-js/commit/afc19a953c43f74736d63949ad6a866e3bf5ee15))

# [@appland/appmap-v3.23.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.23.0...@appland/appmap-v3.23.1) (2022-04-27)

### Bug Fixes

- Don't match events that have no return event
  ([31dca43](https://github.com/getappmap/appmap-js/commit/31dca43b25af18a8927fda0ebfec3f52dca8268f))

# [@appland/appmap-v3.23.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.22.0...@appland/appmap-v3.23.0) (2022-04-27)

### Bug Fixes

- Prompt for test command
  ([b9abca2](https://github.com/getappmap/appmap-js/commit/b9abca2352904f9692c49b7fced893f4be351a6d))

### Features

- Add UI.continue
  ([36d948f](https://github.com/getappmap/appmap-js/commit/36d948f7257671d2cb64d8eee09058d07a180a77))
- Boldly print if the agent is available or not
  ([5c25abd](https://github.com/getappmap/appmap-js/commit/5c25abdf4c3c223113e7923a66caed53771f369b))
- Guess 'mvn test' command
  ([65534a8](https://github.com/getappmap/appmap-js/commit/65534a8c356450eab92bb9568edad413b17f9ba8))

# [@appland/appmap-v3.22.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.21.0...@appland/appmap-v3.22.0) (2022-04-26)

### Bug Fixes

- Fix hash key of saved settings
  ([26f54f4](https://github.com/getappmap/appmap-js/commit/26f54f479047b38b667c27b7d12c280d4d91413c))

### Features

- 'record test' sub-command
  ([9471f7f](https://github.com/getappmap/appmap-js/commit/9471f7f5de90a0f7ba52086d7385371ee50ecf23))
- Prompt for test commands
  ([93ae6f6](https://github.com/getappmap/appmap-js/commit/93ae6f6a4b0d97c4338480c1943d1ac32a0cd6d7))
- Recording mode argument is optional
  ([44b3575](https://github.com/getappmap/appmap-js/commit/44b35751ea025c6c4a33b60f6e51089ea0a709bc))
- Set a time limit on test case execution
  ([a6c2803](https://github.com/getappmap/appmap-js/commit/a6c28037123f087e7d40deecc6de1b2274820f43))

# [@appland/appmap-v3.21.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.20.0...@appland/appmap-v3.21.0) (2022-04-14)

### Features

- Reorganize code into states, actions, and tests
  ([a62c923](https://github.com/getappmap/appmap-js/commit/a62c92386a9a8388b7b39cfb54c1b83b4896fba5))
- Split dev_server options between config and settings
  ([0cde0c2](https://github.com/getappmap/appmap-js/commit/0cde0c23d0f607e36b6947d87363ab5424576215))
- Upgrade UX of the 'record' command
  ([573749f](https://github.com/getappmap/appmap-js/commit/573749fdcb79e10b8dc8fe8ef328eb74b524b1b6))

# [@appland/appmap-v3.20.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.19.0...@appland/appmap-v3.20.0) (2022-04-05)

### Features

- Add OpenAPI response schema by mime type
  ([fb96895](https://github.com/getappmap/appmap-js/commit/fb96895e071aaa010a43aaa53da7e5e480a590d8))
- Best-effort inference of schema from multiple examples
  ([d76f3c4](https://github.com/getappmap/appmap-js/commit/d76f3c4c5e665a7d261ed21d77093bb56762cfe7))
- Don't emit openapi item when type is nil/unknown
  ([6e0831a](https://github.com/getappmap/appmap-js/commit/6e0831a682d1ae50152c95d6b6e5825a7c9f5009))
- Emit 'object' for unrecognized type
  ([651b5ae](https://github.com/getappmap/appmap-js/commit/651b5ae0921ba5cfa79ba46618a79390f43a8f56))

# [@appland/appmap-v3.19.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.18.3...@appland/appmap-v3.19.0) (2022-03-10)

### Features

- check identifyGradleFile ends gradle.kts
  ([71c09f2](https://github.com/getappmap/appmap-js/commit/71c09f2af6d0a9476f3541c9247e332d62463875))
- Support gradle projects with build file written in kotlin script (build.gradle.kts)
  ([53c5e02](https://github.com/getappmap/appmap-js/commit/53c5e022ec9d97487b0245dcf3aed2711223b6c1))

# [@appland/appmap-v3.18.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.18.2...@appland/appmap-v3.18.3) (2022-02-14)

### Bug Fixes

- Ensure availability of Event.requestContentType
  ([73f44ed](https://github.com/getappmap/appmap-js/commit/73f44ede6fca001b757bd67ade8afc6459262822))
- typeof null is object - handle this
  ([8740248](https://github.com/getappmap/appmap-js/commit/8740248b62c129f2203f29a8be8dfe82051fdd60))

# [@appland/appmap-v3.18.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.18.1...@appland/appmap-v3.18.2) (2022-02-11)

### Bug Fixes

- Expect Content-Type header instead of mime_type field
  ([0886d8c](https://github.com/getappmap/appmap-js/commit/0886d8cf667e1b5b5325d26fd882a7586db29c25))
- Recognize Ruby String type
  ([f045bc5](https://github.com/getappmap/appmap-js/commit/f045bc570f7d3bd857068f72930d7ba3394a467e))

# [@appland/appmap-v3.18.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.18.0...@appland/appmap-v3.18.1) (2022-02-04)

### Bug Fixes

- Set the metadata name property before writing out AppMap data
  ([b784cd6](https://github.com/getappmap/appmap-js/commit/b784cd6a835f940d7e97f3f62e76aff001c54c55))

# [@appland/appmap-v3.18.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.17.2...@appland/appmap-v3.18.0) (2022-02-03)

### Features

- Refactor SQL utilities into @appland/models
  ([ef8a9be](https://github.com/getappmap/appmap-js/commit/ef8a9bebb08f08959272af24f8a8069514107681))

# [@appland/appmap-v3.17.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.17.1...@appland/appmap-v3.17.2) (2022-02-01)

### Bug Fixes

- Fix JS post-install message
  ([3821584](https://github.com/getappmap/appmap-js/commit/3821584c045cbb1f70c148a48d3df1cb10d7f2a7))
- Remove post-install message
  ([716c5a9](https://github.com/getappmap/appmap-js/commit/716c5a96a1d587496921e756995e7cd8831ff616))

# [@appland/appmap-v3.17.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.17.0...@appland/appmap-v3.17.1) (2022-01-27)

### Bug Fixes

- Handle spaces in CommandStruct.args
  ([30c65cc](https://github.com/getappmap/appmap-js/commit/30c65cc710f8d363c94f24ad697617452d4c5192))

# [@appland/appmap-v3.17.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.16.1...@appland/appmap-v3.17.0) (2022-01-27)

### Bug Fixes

- Don't prompt the user for confirmation if the process was obviously not found
  ([c1e7aea](https://github.com/getappmap/appmap-js/commit/c1e7aea7977b2e74b1b8f137b78435b980d0e997))
- Handle the case when no data is obtained from recording
  ([16b0a98](https://github.com/getappmap/appmap-js/commit/16b0a98b9676f7491144948c370d2f4c6eba60ff))

### Features

- Shortcut the record 'open' step when running in the VSCode terminal
  ([85d7a75](https://github.com/getappmap/appmap-js/commit/85d7a754a2da457aa39719ebdd0f75416f04e3dd))

# [@appland/appmap-v3.16.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.16.0...@appland/appmap-v3.16.1) (2022-01-25)

### Bug Fixes

- Add supports-hyperlinks dependency
  ([308c4bd](https://github.com/getappmap/appmap-js/commit/308c4bd250f36bf88df3e249fe9d36a9266980b2))

# [@appland/appmap-v3.16.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.15.1...@appland/appmap-v3.16.0) (2022-01-25)

### Features

- Add remote recording doc links for Java and JavaScript
  ([f40affe](https://github.com/getappmap/appmap-js/commit/f40affeb705d30b7bc682d388e37abc0487c7adf))

# [@appland/appmap-v3.15.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.15.0...@appland/appmap-v3.15.1) (2022-01-18)

### Bug Fixes

- Add missing dependency on JSONStream
  ([748876d](https://github.com/getappmap/appmap-js/commit/748876dcb3fc5ff0fe2be831343ff93fc92054df))

# [@appland/appmap-v3.15.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.8...@appland/appmap-v3.15.0) (2022-01-18)

### Features

- Port prune subcommand
  ([fd1d724](https://github.com/getappmap/appmap-js/commit/fd1d7240c2ce8d1fb3227713ab78a1a9761e14a5))

# [@appland/appmap-v3.14.8](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.7...@appland/appmap-v3.14.8) (2022-01-07)

### Bug Fixes

- Fix the path to static assets for the open command
  ([eed3e3e](https://github.com/getappmap/appmap-js/commit/eed3e3eaebff1484f4310bcf3c6f48d21098842e))

# [@appland/appmap-v3.14.7](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.6...@appland/appmap-v3.14.7) (2022-01-05)

### Bug Fixes

- Make dependency package versions compatible with scanner
  ([347a4f4](https://github.com/getappmap/appmap-js/commit/347a4f4844cfa89879fbc2154066c4e6eb920786))

# [@appland/appmap-v3.14.6](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.5...@appland/appmap-v3.14.6) (2021-12-09)

### Bug Fixes

- Upgrade @appland/models in packages/cli
  ([115d60a](https://github.com/getappmap/appmap-js/commit/115d60a36ee21a493a31d04e8ac015757cf931a7))

# [@appland/appmap-v3.14.5](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.4...@appland/appmap-v3.14.5) (2021-12-07)

### Bug Fixes

- Use a shell when running a command
  ([12986a5](https://github.com/getappmap/appmap-js/commit/12986a5bbaa97a8e9b671ab1308636813f06ef2d))

# [@appland/appmap-v3.14.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.3...@appland/appmap-v3.14.4) (2021-12-06)

### Bug Fixes

- Nudge user to install in current project
  ([28f358e](https://github.com/getappmap/appmap-js/commit/28f358e0479a5a919eb4d2b45be79a51f8dd9799))

# [@appland/appmap-v3.14.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.2...@appland/appmap-v3.14.3) (2021-12-03)

### Bug Fixes

- Correct post-install instructions
  ([ed8febd](https://github.com/getappmap/appmap-js/commit/ed8febd6bc0cd9c2ba1380ed5a9ccced7e907e2e))
- Use an absolute path when installing
  ([c39a784](https://github.com/getappmap/appmap-js/commit/c39a784a646662355f1aecbc4518e2b219037d10))

# [@appland/appmap-v3.14.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.1...@appland/appmap-v3.14.2) (2021-12-01)

### Bug Fixes

- Allow the user to override agent package
  ([963e15b](https://github.com/getappmap/appmap-js/commit/963e15b5684371102247efb97456f9497c96653f))
- EncodedFile now handles empty files
  ([bacf4ac](https://github.com/getappmap/appmap-js/commit/bacf4aca20f0c1364a4b4c6f7657655b6a2db794))

# [@appland/appmap-v3.14.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.14.0...@appland/appmap-v3.14.1) (2021-11-30)

### Bug Fixes

- Use correct path to JB maven plugin
  ([7bc5880](https://github.com/getappmap/appmap-js/commit/7bc588011dee9feb759c16d731b90e843fd74435))
- Wait for the user to pick an installer
  ([f16e4a3](https://github.com/getappmap/appmap-js/commit/f16e4a3a77ec72e3eb9efefdb18699c5e50f9f0f))

# [@appland/appmap-v3.14.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.13.4...@appland/appmap-v3.14.0) (2021-11-29)

### Features

- Add JavaScript project installers
  ([eb8f934](https://github.com/getappmap/appmap-js/commit/eb8f93476b85fab1a50f767c5774d5d2fc1910a7))

# [@appland/appmap-v3.13.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.13.3...@appland/appmap-v3.13.4) (2021-11-19)

### Bug Fixes

- Exit cleanly when the user aborts
  ([e570101](https://github.com/getappmap/appmap-js/commit/e5701017d01aa3597c2c66556a2c1a08ca3678a6))
- Flush telemetry events before exiting
  ([60df8e8](https://github.com/getappmap/appmap-js/commit/60df8e83eec2b3fa3d53d6339613cf4a595c03ae))
- Send success event
  ([4d05374](https://github.com/getappmap/appmap-js/commit/4d053742e6cb05f964485764a29c548ab6002582))

# [@appland/appmap-v3.13.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.13.2...@appland/appmap-v3.13.3) (2021-11-11)

### Bug Fixes

- Show the correct version with --version
  ([e695e2c](https://github.com/getappmap/appmap-js/commit/e695e2c69e1936a35c94a6c37129e06bce7b8287))

# [@appland/appmap-v3.13.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.13.1...@appland/appmap-v3.13.2) (2021-11-11)

### Bug Fixes

- Improve error reporting
  ([ac18468](https://github.com/getappmap/appmap-js/commit/ac184684d3e16a96ac98c8129d59fe5a147786bd))
- Map language types to OpenAPI types
  ([e44f906](https://github.com/getappmap/appmap-js/commit/e44f906304ac7fe568e574c9a768943ea931ec8e))

# [@appland/appmap-v3.13.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.13.0...@appland/appmap-v3.13.1) (2021-11-11)

### Bug Fixes

- Wait for debugging information on exit
  ([fe71319](https://github.com/getappmap/appmap-js/commit/fe71319feb97dafffa1065e0747abe1f05e65cee))

# [@appland/appmap-v3.13.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.12.2...@appland/appmap-v3.13.0) (2021-11-08)

### Bug Fixes

- Wait for verification before proceeding
  ([3e945fb](https://github.com/getappmap/appmap-js/commit/3e945fb5c2749a1b77a7b76ed8692f97034fa0f7))

### Features

- Use IntelliJ JDK, build tools, if available
  ([c4d8101](https://github.com/getappmap/appmap-js/commit/c4d81013040c613277fb3c21ded2474df2f317ae))

# [@appland/appmap-v3.12.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.12.1...@appland/appmap-v3.12.2) (2021-11-05)

### Bug Fixes

- include resources directory in package
  ([66e98fb](https://github.com/getappmap/appmap-js/commit/66e98fbb205452b33d064a3ee3435933db7e6e81))

# [@appland/appmap-v3.12.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.12.0...@appland/appmap-v3.12.1) (2021-11-04)

### Bug Fixes

- reverting openapi version to 3.0.1
  ([90ef5ee](https://github.com/getappmap/appmap-js/commit/90ef5ee8e1e0381ce82eda734931e7a136287ad4))

# [@appland/appmap-v3.12.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.11.0...@appland/appmap-v3.12.0) (2021-11-03)

### Bug Fixes

- Only display the command name if it's not found
  ([136ff50](https://github.com/getappmap/appmap-js/commit/136ff50bbbf3e069da79a7b8e490be24cbd6ffd4))

### Features

- Add support for sub-project installation
  ([7696ace](https://github.com/getappmap/appmap-js/commit/7696aceb813c9905580f53588327387dd06142a8))

# [@appland/appmap-v3.11.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.10.1...@appland/appmap-v3.11.0) (2021-11-01)

### Features

- Export parseNormalizeSQL and add joinsCount
  ([1f37628](https://github.com/getappmap/appmap-js/commit/1f37628e9c448176a0d068bd312ba4672e2f4925))

# [@appland/appmap-v3.10.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.10.0...@appland/appmap-v3.10.1) (2021-10-28)

### Bug Fixes

- Add missing mavenCentral repo correctly
  ([bf33ce4](https://github.com/getappmap/appmap-js/commit/bf33ce41214d3fb839b46ca85fc76a0cf2612cb6))

# [@appland/appmap-v3.10.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.9.0...@appland/appmap-v3.10.0) (2021-10-21)

### Features

- OpenAPI template is configurable
  ([e8b64d3](https://github.com/getappmap/appmap-js/commit/e8b64d3c33dd2267ce9c0aeb5cdfa7626a62aa9d))
- Rename swagger command to openapi
  ([681b608](https://github.com/getappmap/appmap-js/commit/681b6083ff47760123cf4feed9abae8aab977eb1))

# [@appland/appmap-v3.9.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.8.0...@appland/appmap-v3.9.0) (2021-10-21)

# [@appland/appmap-v3.8.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.7.4...@appland/appmap-v3.8.0) (2021-10-18)

### Features

- Notify on install startup
  ([578c4f3](https://github.com/getappmap/appmap-js/commit/578c4f348cc9852ea5be54925d4aaf9f58866aa3))

# [@appland/appmap-v3.7.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.7.3...@appland/appmap-v3.7.4) (2021-10-14)

### Bug Fixes

- Correct search for first gem in a Gemfile
  ([caed268](https://github.com/getappmap/appmap-js/commit/caed2683104af7870956bc76a63772aeaafb9d63))

# [@appland/appmap-v3.7.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.7.2...@appland/appmap-v3.7.3) (2021-10-11)

### Bug Fixes

- Use correct wrapper name on Windows
  ([485dbb9](https://github.com/getappmap/appmap-js/commit/485dbb9969506b06317becf2f5cb8072cb4957f2))

# [@appland/appmap-v3.7.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.7.1...@appland/appmap-v3.7.2) (2021-10-07)

### Bug Fixes

- Support UTF-16LE encoded build files
  ([a520438](https://github.com/getappmap/appmap-js/commit/a52043870cfcf66e5e26efb30f490df6a0e1c51e))

# [@appland/appmap-v3.7.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.7.0...@appland/appmap-v3.7.1) (2021-10-04)

### Bug Fixes

- Present user with errors generated from child process
  ([71e11e1](https://github.com/getappmap/appmap-js/commit/71e11e1e38221660f3910bf4227b9e6546c5e519))
- Sessions are now properly persisted on disk
  ([e4960cd](https://github.com/getappmap/appmap-js/commit/e4960cd31f958fd2bf895e2838cf6d8a9b2cc5a8))

# [@appland/appmap-v3.7.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.6.4...@appland/appmap-v3.7.0) (2021-09-30)

### Bug Fixes

- Add project directory debug data
  ([78c9ce7](https://github.com/getappmap/appmap-js/commit/78c9ce7292d3d0d6882fc41588fd65d4670c3809))
- Move directory argument to an optional positional argument
  ([a593924](https://github.com/getappmap/appmap-js/commit/a593924faf5beef9c0875308207e222a2eb8cd9a))

### Features

- Auto-select installer if only one is available
  ([db8ac09](https://github.com/getappmap/appmap-js/commit/db8ac0944b462f32b0909d3818b33b09f8e2342b))

# [@appland/appmap-v3.6.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.6.3...@appland/appmap-v3.6.4) (2021-09-22)

### Bug Fixes

- Correct build.gradle updates
  ([afc490c](https://github.com/getappmap/appmap-js/commit/afc490c25e55566a7a11628955fb24d22fedeb42))

# [@appland/appmap-v3.6.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.6.2...@appland/appmap-v3.6.3) (2021-09-21)

### Bug Fixes

- Run Gradle dependencyInsight task with stacktrace option in case of error
  ([91a5979](https://github.com/getappmap/appmap-js/commit/91a59796dc5b73e6208f3b452bf4b63f812583fd))

# [@appland/appmap-v3.6.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.6.1...@appland/appmap-v3.6.2) (2021-09-21)

### Bug Fixes

- Use child_process.spawn instead of exec
  ([d0d85f3](https://github.com/getappmap/appmap-js/commit/d0d85f3bf153c1d986331302d6fe865ad06547dd))

# [@appland/appmap-v3.6.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.6.0...@appland/appmap-v3.6.1) (2021-09-21)

### Bug Fixes

- Now logging commands run
  ([9a20f46](https://github.com/getappmap/appmap-js/commit/9a20f465ae47ea14c1204e49eacb97fe17a9ee32))

# [@appland/appmap-v3.6.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.5.1...@appland/appmap-v3.6.0) (2021-09-17)

### Bug Fixes

- Correct import of Error classes
  ([badd988](https://github.com/getappmap/appmap-js/commit/badd988c00abcc4720f6e346a86ef15e4beeda6b))
- Fix agent install module imports
  ([a7caa17](https://github.com/getappmap/appmap-js/commit/a7caa1719bc3e20ff6fc08ed0412bb1d224afbb1))

### Features

- appmap.html standalone page
  ([97fa02e](https://github.com/getappmap/appmap-js/commit/97fa02ec809553d185a9acadcf895562ee5b80e6))
- open an AppMap in the default browser
  ([15fb41d](https://github.com/getappmap/appmap-js/commit/15fb41d2f2adc180588f5e00ea584dd274ffb080))
- Serve the appmap file and JS map file
  ([250c26d](https://github.com/getappmap/appmap-js/commit/250c26d92665c81264a29576c2155409b144ab5c))

# [@appland/appmap-v3.5.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.5.0...@appland/appmap-v3.5.1) (2021-09-17)

### Bug Fixes

- Add debugging information for directory listing when install fails
  ([fb315c6](https://github.com/getappmap/appmap-js/commit/fb315c6b49925ad6a3d4a3f5eef265448602293a))

# [@appland/appmap-v3.5.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.4.1...@appland/appmap-v3.5.0) (2021-09-15)

### Bug Fixes

- `appland.cli.log` is now populated on failure
  ([916f84c](https://github.com/getappmap/appmap-js/commit/916f84ce2a6eb08ac463d8f37fbbc32bad2486fb))
- Capture installer information upon failure
  ([6b01a9b](https://github.com/getappmap/appmap-js/commit/6b01a9b4b8f3e6cad8d6728682b767ccad3f2fa3))
- Clarify steps to fix missing requirements
  ([e743176](https://github.com/getappmap/appmap-js/commit/e743176318369f4d887480bcce26869e95feea4b))

### Features

- Ask user to confirm installation environment
  ([17a802b](https://github.com/getappmap/appmap-js/commit/17a802b776b63b8eab5039b8d7905e430e9a8eaa))

# [@appland/appmap-v3.4.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.4.0...@appland/appmap-v3.4.1) (2021-09-15)

### Bug Fixes

- Users are now identified in the same manner as VSCode
  ([#355](https://github.com/getappmap/appmap-js/issues/355))
  ([8d9cd50](https://github.com/getappmap/appmap-js/commit/8d9cd507bcbcbecb0a0fa742206b8534ad797620))

# [@appland/appmap-v3.4.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.3.2...@appland/appmap-v3.4.0) (2021-09-13)

### Features

- Add validation step after install
  ([18effec](https://github.com/getappmap/appmap-js/commit/18effec0a4e121d24bfbfc38c6cdc1f9fcbd7b84))

# [@appland/appmap-v3.3.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.3.1...@appland/appmap-v3.3.2) (2021-09-10)

### Bug Fixes

- Fixed an issue where install-agent quit before rresolving all promises
  ([8c42539](https://github.com/getappmap/appmap-js/commit/8c42539926e05f1498676b9d844e0a4b6b92d75a))

# [@appland/appmap-v3.3.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.3.0...@appland/appmap-v3.3.1) (2021-09-10)

### Bug Fixes

- Update path of bin script
  ([da8e666](https://github.com/getappmap/appmap-js/commit/da8e666512d4ff2774fcc65c797686616ba7059e))

# [@appland/appmap-v3.3.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.2.4...@appland/appmap-v3.3.0) (2021-09-10)

### Features

- Add telemetry reporting to install-agent results
  ([d555249](https://github.com/getappmap/appmap-js/commit/d5552493ce2685befaa76df6f36b4075aa50ad8b))

# [@appland/appmap-v3.2.4](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.2.3...@appland/appmap-v3.2.4) (2021-09-09)

### Bug Fixes

- Fix missing import for `verbose` when running a Java installer
  ([4a6bba0](https://github.com/getappmap/appmap-js/commit/4a6bba0d4e8a7650e6af1e50b7783f5fc5ac00cf))

# [@appland/appmap-v3.2.3](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.2.2...@appland/appmap-v3.2.3) (2021-09-08)

### Bug Fixes

- Add Poetry installer
  ([21b0296](https://github.com/getappmap/appmap-js/commit/21b02960f79da8884806c1ce7701c52b7c0002fa))

# [@appland/appmap-v3.2.2](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.2.1...@appland/appmap-v3.2.2) (2021-09-03)

### Bug Fixes

- Index is now asynchronous
  ([6389d47](https://github.com/getappmap/appmap-js/commit/6389d475c975aa9e2aeb9c493917e2b14584af04))
- Target ES2017
  ([23ad225](https://github.com/getappmap/appmap-js/commit/23ad225ab775f2983a4ee49c2e965e7259297ce7))

# [@appland/appmap-v3.2.1](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.2.0...@appland/appmap-v3.2.1) (2021-09-01)

### Bug Fixes

- The CLI can no longer be imported as a third party library
  ([bf20ac2](https://github.com/getappmap/appmap-js/commit/bf20ac2757e101ccc2d4158fc42761d5be6e0a4b))

# [@appland/appmap-v3.2.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.1.0...@appland/appmap-v3.2.0) (2021-08-31)

### Features

- Rework the `agent-install` user experience
  ([#316](https://github.com/getappmap/appmap-js/issues/316))
  ([6e34f23](https://github.com/getappmap/appmap-js/commit/6e34f236f44ab2f0a5393ecf0ef59a0fd2af2d2d))

# [@appland/appmap-v3.1.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v3.0.0...@appland/appmap-v3.1.0) (2021-08-19)

### Bug Fixes

- Always update build.gradle and pom.xml
  ([fd3e820](https://github.com/getappmap/appmap-js/commit/fd3e820f1cc6cf16a827fc21389b78d6cda7ac48))

### Features

- Create agent configuration
  ([cdbb282](https://github.com/getappmap/appmap-js/commit/cdbb28231df51c2c0874000126f8d20bf486b2c4))

# [@appland/appmap-v3.0.0](https://github.com/getappmap/appmap-js/compare/@appland/appmap-v2.3.4...@appland/appmap-v3.0.0) (2021-08-05)

### Continuous Integration

- CLI now available as @appland/appmap
  ([bd99645](https://github.com/getappmap/appmap-js/commit/bd9964536056406181aab5b393800a7a8152ddbc))

### BREAKING CHANGES

- @appland/cli renamed to @appland/appmap

# [@appland/cli-v1.5.2](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.5.1...@appland/cli-v1.5.2) (2021-08-04)

### Bug Fixes

- Reword instructions for agent install
  ([edeacf6](https://github.com/getappmap/appmap-js/commit/edeacf6e11da1d1aad39e985c2c8be8d81307fa3))

# [@appland/cli-v1.5.1](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.5.0...@appland/cli-v1.5.1) (2021-08-03)

### Bug Fixes

- Import PythonAgentInstaller properly
  ([f59da43](https://github.com/getappmap/appmap-js/commit/f59da43ae0b52a18a6d0a5bda5b9913747881ca8))

# [@appland/cli-v1.5.0](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.4.0...@appland/cli-v1.5.0) (2021-08-03)

### Features

- Add python support to install-agent command
  ([9316233](https://github.com/getappmap/appmap-js/commit/9316233b3c703b43ecb277c6ec41f539a3a8a544))

# [@appland/cli-v1.4.0](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.3.2...@appland/cli-v1.4.0) (2021-07-29)

### Features

- Install ruby or java agent via CLI
  ([4d8cf37](https://github.com/getappmap/appmap-js/commit/4d8cf37a06eef6aa5aa7bf82fa4d15d52be25166))

# [@appland/cli-v1.3.2](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.3.1...@appland/cli-v1.3.2) (2021-07-06)

### Bug Fixes

- Fix parent tree assignment in canonicalization
  ([fd54afa](https://github.com/getappmap/appmap-js/commit/fd54afa722166ce1ac022cbd649827ac2fa84b53))

# [@appland/cli-v1.3.1](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.3.0...@appland/cli-v1.3.1) (2021-07-02)

### Bug Fixes

- Find all matching events in each AppMap
  ([de578c7](https://github.com/getappmap/appmap-js/commit/de578c73864e10c6b815ac460fb94b8a0b4eab92))

# [@appland/cli-v1.3.0](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.2.0...@appland/cli-v1.3.0) (2021-07-02)

### Bug Fixes

- Don't emit trigrams with no caller and no callee
  ([65be7e5](https://github.com/getappmap/appmap-js/commit/65be7e5c03c3cd8a233c77bbb85c5ca54a563e07))
- Only show progress bars in interactive mode
  ([6436a3b](https://github.com/getappmap/appmap-js/commit/6436a3b7bff79eafcfef554eb27dd581113bd9a0))
- Refine JSON output of inspect command
  ([101e97e](https://github.com/getappmap/appmap-js/commit/101e97e3014ac41eda49b96b2f5a4a080bbf7f07))
- Remove unused functions
  ([fe03064](https://github.com/getappmap/appmap-js/commit/fe030646ed6e85ecf3afc7a5f36948988e37e39e))
- Update the AppMap index before the 'inspect' command runs
  ([1983813](https://github.com/getappmap/appmap-js/commit/19838133180ece16879af622bf3ccb576fc6de27))

### Features

- Add 'inventory' CLI command
  ([8175fb0](https://github.com/getappmap/appmap-js/commit/8175fb0727b40fdfc35720ead7362ae46ea2d877))
- Add database_type to CodeObjectType.QUERY
  ([8787b2d](https://github.com/getappmap/appmap-js/commit/8787b2de0e05bce6753c90b3b6f08115c94e8cc7))
- Add fingerprint strategies
  ([066bf9e](https://github.com/getappmap/appmap-js/commit/066bf9e1d2cf4767ca105d6f794daf8f82acaed5))
- App.Land client
  ([775abb3](https://github.com/getappmap/appmap-js/commit/775abb3ad598031d9b95f20e7b12f88bd8d8da3b))
- Fingerprint classes and packages
  ([7448804](https://github.com/getappmap/appmap-js/commit/74488040e804a6f57a19878980fa3ace25d6feb4))
- Store the database_type in query classMap entries
  ([7a44af6](https://github.com/getappmap/appmap-js/commit/7a44af6504dc78574b3ba9eb5d1edb60d3124a44))

# [@appland/cli-v1.2.0](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.1.0...@appland/cli-v1.2.0) (2021-06-29)

### Features

- Search by package and class
  ([0b14a27](https://github.com/getappmap/appmap-js/commit/0b14a2727f9aadbb43b69ac14d53258f45b20cf5))
- Search for database:, http:, query:
  ([21df198](https://github.com/getappmap/appmap-js/commit/21df1983e47f3e77c2476dcf75fa8b8ee4ca5465))
- Show progress bar while loading 'inspect' results
  ([2e3c410](https://github.com/getappmap/appmap-js/commit/2e3c410ea5d60b69b6f0ea5ef035f30f289088b8))

# [@appland/cli-v1.1.0](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.0.4...@appland/cli-v1.1.0) (2021-06-16)

### Bug Fixes

- Remove 'example' because it adds so much noise
  ([17fb066](https://github.com/getappmap/appmap-js/commit/17fb066ba0e260911d4b204f6f6b4b310a13b7e1))

### Features

- Add 'swagger' command to the CLI
  ([3cb4380](https://github.com/getappmap/appmap-js/commit/3cb43808918dad92766b863326f0ff500cc235b2))
- Add version file and created time to the AppMap index
  ([7496e3c](https://github.com/getappmap/appmap-js/commit/7496e3ceaf1dee3f96028d64246d7ea34b314386))
- Find and print info about a named function
  ([544db5c](https://github.com/getappmap/appmap-js/commit/544db5ca402d9e3399326f28da7d3a43a606f5c4))
- Search AppMaps for tables and routes
  ([e78d5b9](https://github.com/getappmap/appmap-js/commit/e78d5b91686818001a28ac6aee93ff388ec754e8))

# [@appland/cli-v1.0.4](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.0.3...@appland/cli-v1.0.4) (2021-05-28)

### Bug Fixes

- Configure src/cli.js as the bin script for packages/cli
  ([0de396a](https://github.com/getappmap/appmap-js/commit/0de396a030c9451ee0f930a0f4a81281305ee312))
- In dependency analysis, read the file mtime properly as the value of the file
  ([3700e96](https://github.com/getappmap/appmap-js/commit/3700e96caa322969d25332a613d6a6645d7d5ca5))
- Remove dependency on yargs/helpers
  ([5e603d5](https://github.com/getappmap/appmap-js/commit/5e603d5b2c9e606ec82ae23ba2171f0327a7b658))

# [@appland/cli-v1.0.3](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.0.2...@appland/cli-v1.0.3) (2021-05-18)

### Bug Fixes

- Update local dependencies
  ([f0d3281](https://github.com/getappmap/appmap-js/commit/f0d328161499999ee98fbb3aec2d438b3095bd0f))
- Update yargs to v17.0
  ([278f1da](https://github.com/getappmap/appmap-js/commit/278f1daab7bb6fc8371ac80bf210a1a6fce76f79))

# [@appland/cli-v1.0.2](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.0.1...@appland/cli-v1.0.2) (2021-05-11)

### Bug Fixes

- Add publish config
  ([118c54f](https://github.com/getappmap/appmap-js/commit/118c54f3db08f19de39bca7d67abd36a0071a20e))

# [@appland/cli-v1.0.1](https://github.com/getappmap/appmap-js/compare/@appland/cli-v1.0.0...@appland/cli-v1.0.1) (2021-05-11)

### Bug Fixes

- Flag package as public
  ([67e179c](https://github.com/getappmap/appmap-js/commit/67e179cd72ba247903764de25d8c86e0dd07bf9b))

# @appland/cli-v1.0.0 (2021-05-11)

### Features

- Initial release ([#195](https://github.com/getappmap/appmap-js/issues/195))
  ([c4776a0](https://github.com/getappmap/appmap-js/commit/c4776a0514c333746846b8ffca88465f8c2739ee))
