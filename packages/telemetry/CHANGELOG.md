# [@appland/telemetry-v1.3.1](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.3.0...@appland/telemetry-v1.3.1) (2026-12-07)


### Bug Fixes

* Link each package's npm page to its source repository ([e7b3553](https://github.com/getappmap/appmap-js/commit/e7b3553ed69a8b5871f0212555df491daf3ecc52))

# [@appland/telemetry-v1.3.0](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.2.2...@appland/telemetry-v1.3.0) (2026-09-16)


### Features

* **telemetry:** report APPMAP_CUSTOMER_ID as common.customerid ([5aab58d](https://github.com/getappmap/appmap-js/commit/5aab58d4b394a970b3b52f375cfce97fad469088))

# [@appland/telemetry-v1.2.2](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.2.1...@appland/telemetry-v1.2.2) (2026-09-11)


### Performance Improvements

* **telemetry:** Create the config store, session and backend on first use ([15dc378](https://github.com/getappmap/appmap-js/commit/15dc378df85e5361e54707107c84fdf918d0cfb1))

# [@appland/telemetry-v1.2.1](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.2.0...@appland/telemetry-v1.2.1) (2026-07-20)


### Bug Fixes

* **telemetry:** preserve NODE_EXTRA_CA_CERTS roots for SPLUNK_CA_CERT=system ([a61dc50](https://github.com/getappmap/appmap-js/commit/a61dc50ddde22b6b2164876d13c0e707db63cc7e))
* **telemetry:** SPLUNK_CA_CERT=system now trusts the OS certificate store ([742a4b1](https://github.com/getappmap/appmap-js/commit/742a4b13c59c5268f570d91994f31496a0a42172))

# [@appland/telemetry-v1.2.0](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.1.2...@appland/telemetry-v1.2.0) (2025-10-28)


### Features

* **telemetry:** Enhance telemetry configuration with dynamic properties ([df7c960](https://github.com/getappmap/appmap-js/commit/df7c96028211a42d49bf4f0cc5410c90a35dc848))

# [@appland/telemetry-v1.1.2](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.1.1...@appland/telemetry-v1.1.2) (2025-10-27)


### Bug Fixes

* Handle configuration save errors in session management ([566f907](https://github.com/getappmap/appmap-js/commit/566f907242598c54045cf6f2b77f7d784147d7b1))

# [@appland/telemetry-v1.1.1](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.1.0...@appland/telemetry-v1.1.1) (2025-10-09)


### Bug Fixes

* Make sure application insights telemetry quits gracefully ([a5ffd12](https://github.com/getappmap/appmap-js/commit/a5ffd12333561be117254587ace8f32553e00983))

# [@appland/telemetry-v1.1.0](https://github.com/getappmap/appmap-js/compare/@appland/telemetry-v1.0.0...@appland/telemetry-v1.1.0) (2025-10-07)


### Bug Fixes

* `git status` is now run with the porcelain flag ([#1328](https://github.com/getappmap/appmap-js/issues/1328)) ([c16eb48](https://github.com/getappmap/appmap-js/commit/c16eb48c293d49c06c0c4a3bb91c9a070e991831))
* Don't hang when git is not found ([d2faa86](https://github.com/getappmap/appmap-js/commit/d2faa861b64b9ade63e729f894838fcf1efc8b2c))
* Include contributor counts in `scan` ([1c5de40](https://github.com/getappmap/appmap-js/commit/1c5de40410ae2e1794509fb29e9ba128eaac18c0))
* Include git contributor count in OpenAPI event ([4c9ee2c](https://github.com/getappmap/appmap-js/commit/4c9ee2c419d95ef0d09f5a12c90712bab890a8b7))
* Prevent `git status` from potentially hanging ([41f4a08](https://github.com/getappmap/appmap-js/commit/41f4a087d382e1f3ef7d942c4dd83df1cd75585f))
* Report git state ([a5d3797](https://github.com/getappmap/appmap-js/commit/a5d3797815b283ed114a57351067ed911ca36fa2))
* **telemetry:** Minor UX and correctness improvements in telemetry ([c41bfca](https://github.com/getappmap/appmap-js/commit/c41bfca46fd8897d828ba9fce51a883d873cfc1f))
* The Git proxy no longer alters the return type ([3c2be34](https://github.com/getappmap/appmap-js/commit/3c2be342dfc4548d96f7f3342b3146c058691143))


### Features

* Add event usage updates to `appmap index` ([dd5dfdb](https://github.com/getappmap/appmap-js/commit/dd5dfdb10c906546bf750a382a1387ccaf14df14))
* **cli:** Use a configurable telemetry endpoint ([3de5d9f](https://github.com/getappmap/appmap-js/commit/3de5d9f1a322e6414d80d41f124f2e1d8995cc06))
* Report env var names ([6264cb6](https://github.com/getappmap/appmap-js/commit/6264cb6c73927a90fc350bfb1531d3a8dd97df69))
* Send git repository URL in appmap:openapi telemetry ([61de641](https://github.com/getappmap/appmap-js/commit/61de641ae05bdfb60558cfd91b69a5a15a6f0c98))
* **telemetry:** Add an additional telemetry backend ([52d561e](https://github.com/getappmap/appmap-js/commit/52d561ea978f3369b3a6e59f9141debd1bf9bc46))
* **telemetry:** Release @appland/telemetry as a package ([e001e9b](https://github.com/getappmap/appmap-js/commit/e001e9b2516b0e3c3d130be2dbe71d98e1849da7))
