# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [0.5.0](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.4.1...v0.5.0) (2027-01-01)

### ⚠ BREAKING CHANGES

* **utils:** remove compose and type pipe with overloads

### Bug Fixes

* **docs:** resolve descending CSS specificity ([7460b93](https://github.com/KristjanESPERANTO/temporal-kit/commit/7460b93257292612055ded2b359b53703377a777))
* **range:** reject interval steps that do not advance ([16b5260](https://github.com/KristjanESPERANTO/temporal-kit/commit/16b5260670f40be052c4815e8c9dde87fdfa265e))

### Chores

* update dependencies ([88e6290](https://github.com/KristjanESPERANTO/temporal-kit/commit/88e62901a464c3b12343b7486c0a0d2af54cf6c1))

### Documentation

* fix broken examples and data-first wording ([5b59b6e](https://github.com/KristjanESPERANTO/temporal-kit/commit/5b59b6eb079c1a3d7d4313449b917d3f8af53856))
* use npm ci for project setup ([0f26200](https://github.com/KristjanESPERANTO/temporal-kit/commit/0f26200c3ce2544bd7d54e2c94e0346cc4c3b292))

### Code Refactoring

* **utils:** remove compose and type pipe with overloads ([df8967b](https://github.com/KristjanESPERANTO/temporal-kit/commit/df8967b1ab44cfabbddaee7ba9e17ec8f2ab1e89))

## [0.4.1](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.4.0...v0.4.1) (2026-11-15)

### Bug Fixes

* **math:** handle DST transitions in endOf ([562b2eb](https://github.com/KristjanESPERANTO/temporal-kit/commit/562b2eb0be66394c42eb711ee3a8dd487347c284))

### Chores

* consolidate validation scripts ([fed08fb](https://github.com/KristjanESPERANTO/temporal-kit/commit/fed08fbdfa42897f627f7f92e7aac2add4eca8c4))
* update devDependencies ([7a2e5ee](https://github.com/KristjanESPERANTO/temporal-kit/commit/7a2e5ee8d273a8fbe1e19c9a2ec86774c7cfef80))

## [0.4.0](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.3.1...v0.4.0) (2026-11-04)

### ⚠ BREAKING CHANGES

* **business:** days must be a safe integer.
* Install temporal-polyfill separately to use
  temporal-kit/polyfilled.
* **types:** Remove unused type exports.
  Removed LocaleOptions, WeekStartOptions, TimeUnit, and DateTimeUnit.
* Rounding units must match the input Temporal type.
  Use a literal or RoundingUnit<T> instead of arbitrary string variables.
  The explicit unit now takes precedence over smallestUnit in JS options.

### build

* make temporal-polyfill an optional peer ([c46f99d](https://github.com/KristjanESPERANTO/temporal-kit/commit/c46f99dd5b54ea8b39410db1491927f2d2534bed))

### Features

* add calendar field replacement helpers ([750c914](https://github.com/KristjanESPERANTO/temporal-kit/commit/750c914c436d94668a8c72bde9d5538e099c5486))

### Bug Fixes

* enforce input-specific rounding units ([189a684](https://github.com/KristjanESPERANTO/temporal-kit/commit/189a68476abb5a4268d5ce14ed367994fe5f5158))
* handle DST boundaries and clarify scope ([d4af128](https://github.com/KristjanESPERANTO/temporal-kit/commit/d4af128c4e0383abe039c87cb960a8cca9173e1d))

### Chores

* fix new linter issues ([8a1aa95](https://github.com/KristjanESPERANTO/temporal-kit/commit/8a1aa956ca52644244805f3b905750b2a7c4997c))
* **release:** 0.3.2 ([c8705cd](https://github.com/KristjanESPERANTO/temporal-kit/commit/c8705cdc85d41a577f4e0c31568970a262bd532a))
* **release:** 0.3.3 ([3576aa5](https://github.com/KristjanESPERANTO/temporal-kit/commit/3576aa56dd4062675faf1589d50511dd0ac8c419))
* **release:** automate GitHub publishing ([b92a721](https://github.com/KristjanESPERANTO/temporal-kit/commit/b92a72134b1ad12a32af64b2872f976c65fe2a55))
* update devDependencies ([b6b61bc](https://github.com/KristjanESPERANTO/temporal-kit/commit/b6b61bcc505cd284147c86088cd6abac15b84e6c))
* update devDependencies ([20616ba](https://github.com/KristjanESPERANTO/temporal-kit/commit/20616baf6e8717c85d07cbf3261bd82ce763e168))

### Documentation

* use release:publish in maintainer flow ([b94071b](https://github.com/KristjanESPERANTO/temporal-kit/commit/b94071b93f174c9240c6036545ee0e84342e8bd9))

### Code Refactoring

* **collection:** simplify closest date search ([65a6cfa](https://github.com/KristjanESPERANTO/temporal-kit/commit/65a6cfa698ae7dee68adbb81ffe12f54be9796d8))
* **format:** share Intl formatting setup ([b0e3ac3](https://github.com/KristjanESPERANTO/temporal-kit/commit/b0e3ac3ecd8ae7410dd00f709f5928ca3cf14f58))
* **math:** unify start and end boundaries ([d40d842](https://github.com/KristjanESPERANTO/temporal-kit/commit/d40d8425cb5e3ee7350dc1a6d9c5017b1fac9cd9))
* **parse:** consolidate date and time parsing ([84f13ec](https://github.com/KristjanESPERANTO/temporal-kit/commit/84f13ec1da770f7ec8c995271ad6613a2726550c))
* **polyfilled:** reuse Temporal export ([59fb9d5](https://github.com/KristjanESPERANTO/temporal-kit/commit/59fb9d52a5651da6845efe71070019a9f7a57732))
* **range:** simplify interval stepping ([17b4f4f](https://github.com/KristjanESPERANTO/temporal-kit/commit/17b4f4f50fd0a70c4ca9684f39ab6a4a5af39fe0))
* **timezone:** share timezone validation ([385bc97](https://github.com/KristjanESPERANTO/temporal-kit/commit/385bc978ca604fe482be540c322a037803fbad13))
* **types:** remove unused public types ([c11804d](https://github.com/KristjanESPERANTO/temporal-kit/commit/c11804d324eb2735485019996d1325d3cb7818fa))
* **types:** reuse native duration input type ([0826bc0](https://github.com/KristjanESPERANTO/temporal-kit/commit/0826bc06f1db5297d4d038ad2fe6de5fa0756e46))
* **validation:** share parse guard ([2656569](https://github.com/KristjanESPERANTO/temporal-kit/commit/26565698652844add11e6bcb295b330707222d92))

### Performance Improvements

* **business:** jump full weeks ([b27d323](https://github.com/KristjanESPERANTO/temporal-kit/commit/b27d3233fd22fc28d768eb169f202a47dda7a757))
* **collection:** optimize closestTo ([db05929](https://github.com/KristjanESPERANTO/temporal-kit/commit/db05929100583c566dd0a34781db182360bffc6d))
* **compare:** use native zoned comparison ([2d2fa39](https://github.com/KristjanESPERANTO/temporal-kit/commit/2d2fa39787759d4e35f476c6c3136bbb77fe2a6c))
* **test:** remove duplicate typecheck ([5a88ed2](https://github.com/KristjanESPERANTO/temporal-kit/commit/5a88ed2c267ff6fcfc6eabe12892129d0e61cdcd))

## [0.3.3](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.3.2...v0.3.3) (2026-09-15)

### Chores

* **release:** automate GitHub publishing ([3487a4d](https://github.com/KristjanESPERANTO/temporal-kit/commit/3487a4d5482522aed19d5d6b9209441561aebf24))

## [0.3.2](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.3.1...v0.3.2) (2026-09-15)

### Chores

* update devDependencies ([bc4b8d2](https://github.com/KristjanESPERANTO/temporal-kit/commit/bc4b8d2a92d6db4de4731e8664a5a69e4a44d59a))

### Performance Improvements

* **collection:** optimize closestTo ([b3bf7e6](https://github.com/KristjanESPERANTO/temporal-kit/commit/b3bf7e67450e4e304471b9564a9bdac6bc6ee4e7))
* **test:** remove duplicate typecheck ([53f8792](https://github.com/KristjanESPERANTO/temporal-kit/commit/53f8792896787b625b0805a053c23ae43fa6d32f))

## [0.3.1](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.3.0...v0.3.1) (2026-08-02)

### Bug Fixes

* **convert:** parse ISO offsets as instants ([e3820a4](https://github.com/KristjanESPERANTO/temporal-kit/commit/e3820a4cfd6dc783852cef88d326c838b442037c))
* **format:** preserve ZonedDateTime timezone ([080a7a6](https://github.com/KristjanESPERANTO/temporal-kit/commit/080a7a63a56d1cb81201e4b5f5cd1bdef633f5f6))

### Chores

* add allowScripts configuration ([8cab625](https://github.com/KristjanESPERANTO/temporal-kit/commit/8cab6257bd4352bf0b27c261a8b9894d6e98f33d))
* update biome schema version ([2ba4faa](https://github.com/KristjanESPERANTO/temporal-kit/commit/2ba4faa4539d0b99017a27a00ff8315dcc0dc216))
* update devDependencies ([7e33c87](https://github.com/KristjanESPERANTO/temporal-kit/commit/7e33c87355e637e07df8bb86df3053a5677ff030))
* upgrade actions/setup-node to v7 ([7665ab7](https://github.com/KristjanESPERANTO/temporal-kit/commit/7665ab724920cca9c942249b51173f4e63490264))

### Code Refactoring

* **format:** extract Temporal conversion helper ([e4e9773](https://github.com/KristjanESPERANTO/temporal-kit/commit/e4e9773c1c31baf11d382b134f908f83f39f8b92))
## [0.3.0](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.9...v0.3.0) (2026-07-05)


### Bug Fixes

* make main entry truly polyfill-free via globalThis Temporal shim ([1ea6bad](https://github.com/KristjanESPERANTO/temporal-kit/commit/1ea6bad0e0d5a5e55a277cfb42d1db61d98a82c0))
* throw on cross-type Temporal comparison instead of returning misleading result ([4b5727e](https://github.com/KristjanESPERANTO/temporal-kit/commit/4b5727e10bf9999877e415c50c159e7b8a8b3c8f))


### Chores

* align release docs and next workflow with OIDC trusted publishing ([51f04c2](https://github.com/KristjanESPERANTO/temporal-kit/commit/51f04c21dba340ef460e72a6f3ec54d967e22031))
* update devDependencies ([436252a](https://github.com/KristjanESPERANTO/temporal-kit/commit/436252a131110469f78bbb73d8b5b7672add7ce8))


### Documentation

* **readme:** replace rate-limited size badge ([f8e0568](https://github.com/KristjanESPERANTO/temporal-kit/commit/f8e05689ba570325727ed52354a6a28e93ec434d))
* refine explanation of Temporal Kit's purpose and advantages ([d28fc66](https://github.com/KristjanESPERANTO/temporal-kit/commit/d28fc6660bd3f60eb6dc0aac27ec6f0497efcf53))


### Code Refactoring

* remove top-level Temporal import throw ([e855256](https://github.com/KristjanESPERANTO/temporal-kit/commit/e85525636378f4e11a60597e3fdadd674c594ee8))

## [0.2.9](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.8...v0.2.9) (2026-06-20)


### Chores

* add npm authentication and package access verification to release workflows ([3b350d9](https://github.com/KristjanESPERANTO/temporal-kit/commit/3b350d98f25309528d0c8b3a6a3fbbc84248e633))
* align temporal-polyfill v1 setup ([dc6871e](https://github.com/KristjanESPERANTO/temporal-kit/commit/dc6871ee8edc80254c77555b76066af4a04f95bf))
* update biome schema to v2.5.0 and fix linter rules configuration ([4507aec](https://github.com/KristjanESPERANTO/temporal-kit/commit/4507aec1784c300204a966fcc02d74619d80ec8b))
* update devDependencies ([6dbe220](https://github.com/KristjanESPERANTO/temporal-kit/commit/6dbe22066a414d6a43c5c5e8f74485097cdbcf0f))
* update GitHub Actions to use configure-pages@v6 and deploy-pages@v5 ([bf11aa7](https://github.com/KristjanESPERANTO/temporal-kit/commit/bf11aa7acb4ea6eb57e5fdfb7bb8579cead1d748))
* update upload-pages-artifact action to v5 ([405cc49](https://github.com/KristjanESPERANTO/temporal-kit/commit/405cc493fcaaef83e584d520a5b9eef3cb5e724d))


### Code Refactoring

* switch to OIDC (Trusted Publishing) for npm auth ([65a6f96](https://github.com/KristjanESPERANTO/temporal-kit/commit/65a6f968e4eb4a0013811912c971c40f948d4f3e))

## [0.2.8](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.7...v0.2.8) (2026-05-09)


### Features

* **test:** add property-based invariants for math/compare/range using fast-check ([8ce18dd](https://github.com/KristjanESPERANTO/temporal-kit/commit/8ce18dde5422a88eca1696d2b2afcd1f12f52a18))


### Bug Fixes

* **polyfilled:** allow globalThis.Temporal to be overridden ([708e192](https://github.com/KristjanESPERANTO/temporal-kit/commit/708e1920a1bc06293b094f469bc9e4674529ac0d))


### CI/CD

* update Node.js version matrix to include 26 ([8067f6b](https://github.com/KristjanESPERANTO/temporal-kit/commit/8067f6bb2d8388ddf9208c68a123b74876fe5d97))


### Chores

* update biome schema version to 2.4.14 ([82981a5](https://github.com/KristjanESPERANTO/temporal-kit/commit/82981a568fc40f8a0232dafd2c19f577d1acbe96))
* update devDependencies ([17dfe50](https://github.com/KristjanESPERANTO/temporal-kit/commit/17dfe50bc0f5eefd1050e83917947309381d80f8))


### Documentation

* add interoperability section for legacy Date integration ([5f96840](https://github.com/KristjanESPERANTO/temporal-kit/commit/5f968400d387626b92ade979a688e4549cf8c875))
* remove TypeScript version number from README ([a909bff](https://github.com/KristjanESPERANTO/temporal-kit/commit/a909bffd068ea4d49b3c2f400cb6a1ea46a8a6a1))
* review and refine README and CONTRIBUTING ([67f4170](https://github.com/KristjanESPERANTO/temporal-kit/commit/67f4170222c6452eb70ece1095e391e27490c004))
* update native Temporal environment support info ([0ac05f6](https://github.com/KristjanESPERANTO/temporal-kit/commit/0ac05f69ccf62b5d59440f29d2067b3b2b347734))

## [0.2.7](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.6...v0.2.7) (2026-03-11)


### Features

* add ergonomic helpers inspired by temporal-fun ([4506b51](https://github.com/KristjanESPERANTO/temporal-kit/commit/4506b51635fa2b8273aef0d4377f23fb71b08c70))


### Chores

* add additional words to the spell checker configuration ([a6c8652](https://github.com/KristjanESPERANTO/temporal-kit/commit/a6c8652e6e910bbf9389c12a09fe34c49135c569))
* update devDependencies ([bb9549c](https://github.com/KristjanESPERANTO/temporal-kit/commit/bb9549cdfcb38f01b1604360467bd7229d8a897f))


### Documentation

* update index.html API grid and playground for v0.2.7 ([eb26e4e](https://github.com/KristjanESPERANTO/temporal-kit/commit/eb26e4e7e686e65476a5faf46f797321394cc266))

## [0.2.6](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.5...v0.2.6) (2026-03-07)


### Features

* **format:** add formatCalendar() for context-aware date labels ([68bd751](https://github.com/KristjanESPERANTO/temporal-kit/commit/68bd751d3ef9a39f208253609cc0d5cf5bb5e5be))


### CI/CD

* add typecheck to pre-commit hook ([e2bbca8](https://github.com/KristjanESPERANTO/temporal-kit/commit/e2bbca8663ccf95bf71e890568472a8f13864910))


### Chores

* update upload-pages-artifact action to version 4 ([5212ce9](https://github.com/KristjanESPERANTO/temporal-kit/commit/5212ce9286885cc09118119af4fd704cda3c02f4))

## [0.2.5](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.4...v0.2.5) (2026-03-01)


### Bug Fixes

* replace backtracking-prone regex with non-backtracking pattern ([ec9297b](https://github.com/KristjanESPERANTO/temporal-kit/commit/ec9297bd9ce32eabafaecb17c90ca34b6c249eae))
* replace regex with indexOf for space-separated datetime parsing ([356ced9](https://github.com/KristjanESPERANTO/temporal-kit/commit/356ced9f0e3c08eab6480d8b47521cd7b35081ad))
* use exact hostname match instead of substring check ([304b224](https://github.com/KristjanESPERANTO/temporal-kit/commit/304b2246b4fef60ba5837ea03c53d0ec4b1cd66b))


### CI/CD

* add GitHub Actions to dependabot monitoring ([308c510](https://github.com/KristjanESPERANTO/temporal-kit/commit/308c51035cb8e2aa5fdb753daa74499988c8d8f7))
* add permissions to workflows ([2a00919](https://github.com/KristjanESPERANTO/temporal-kit/commit/2a009193c508bfd99c8dd1c525694e213903d5aa))


### Chores

* add issue templates (bug report, feature request) ([e2844cf](https://github.com/KristjanESPERANTO/temporal-kit/commit/e2844cf3f13fa02eeaca8d43ba9402f2e992f1e4))
* add pull request template ([a57aad5](https://github.com/KristjanESPERANTO/temporal-kit/commit/a57aad538539dd4ccbcd9a2bf6bc2a005821824c))
* update devDependencies ([63f3f2d](https://github.com/KristjanESPERANTO/temporal-kit/commit/63f3f2dcabbc5f0cdb6c1be2edd04b8cccf845f5))


### Documentation

* optimize release management instructions ([85f798c](https://github.com/KristjanESPERANTO/temporal-kit/commit/85f798c785ad251f602e3916fb3b8126c515bf63))

## [0.2.4](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.3...v0.2.4) (2026-02-24)


### Bug Fixes

* change button type to prevent form submission ([88faaf2](https://github.com/KristjanESPERANTO/temporal-kit/commit/88faaf2d4cbdc56d89fad42b779d64d2a7b0ed6f))
* **ci:** omit dev dependencies from security audit ([34971e8](https://github.com/KristjanESPERANTO/temporal-kit/commit/34971e8064bb5511a517faade6bc091a1093af28))


### CI/CD

* **commitlint:** migrate config to TypeScript ([768d53f](https://github.com/KristjanESPERANTO/temporal-kit/commit/768d53f3f6939f320ca79f6ec6afc156e566ff35))


### Chores

* update devDependencies ([dd78115](https://github.com/KristjanESPERANTO/temporal-kit/commit/dd781152ae86c8af12c68f959b50e6ac08331c53))
* update schema version in biome configuration ([647c803](https://github.com/KristjanESPERANTO/temporal-kit/commit/647c803bb7869533ef335bb4c52b0cae21250bac))


### Documentation

* add Moment.js and library links to comparison table ([8174a4f](https://github.com/KristjanESPERANTO/temporal-kit/commit/8174a4faf8dfcd3ce2d8a22e856ede8dde3b360a))

## [0.2.3](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.2...v0.2.3) (2026-02-14)


### CI/CD

* add automated release workflows with npm provenance ([3e5ce6e](https://github.com/KristjanESPERANTO/temporal-kit/commit/3e5ce6e8a0740921391da01ab6a617d9a6dfee20))


### Chores

* add CI/CD type to versioning configuration ([5eba60f](https://github.com/KristjanESPERANTO/temporal-kit/commit/5eba60f8d6028b2467535a3f63a62768f0f03915))
* update devDependencies ([4de28e9](https://github.com/KristjanESPERANTO/temporal-kit/commit/4de28e9feb24b8894f1ed50fca354c8f5d68878b))

## [0.2.2](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.1...v0.2.2) (2026-02-02)


### Chores

* update devDependencies ([afd6c5e](https://github.com/KristjanESPERANTO/temporal-kit/commit/afd6c5e8a00492eace76e708929749b9c60aa75b))

## [0.2.1](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.2.0...v0.2.1) (2026-01-08)


### Features

* add IIFE builds for browser usage without bundlers ([115e68f](https://github.com/KristjanESPERANTO/temporal-kit/commit/115e68f9350f709d80416e73ad9fa0ddacd0b767))


### Chores

* enforce conventional commits with commitlint ([5aa3470](https://github.com/KristjanESPERANTO/temporal-kit/commit/5aa347074027f2fad2e041d795587be1938439f9))
* enforce noAccumulatingSpread as error ([8e01d37](https://github.com/KristjanESPERANTO/temporal-kit/commit/8e01d37be92fe611031c98a215a3264dbb1a67da))
* remove redundant lcov coverage reporter ([1e51cca](https://github.com/KristjanESPERANTO/temporal-kit/commit/1e51ccaf3eb1e98e6df7271c123a0ae8446d46ba))
* update biome schema version to 2.3.11 ([6ebaad3](https://github.com/KristjanESPERANTO/temporal-kit/commit/6ebaad364d055f3cb802c8ec140a323557cff044))
* update devDependencies ([77e1062](https://github.com/KristjanESPERANTO/temporal-kit/commit/77e1062025f60511a5955a0c1f2e2650885acb86))
* update scripts to use 'node --run' instead of 'npm run' ([c4b85e5](https://github.com/KristjanESPERANTO/temporal-kit/commit/c4b85e5f0eabdcbdc1e3e6f8c9dec3f2d40b894c))


### Documentation

* fix event handlers and improve locale examples ([e144bf6](https://github.com/KristjanESPERANTO/temporal-kit/commit/e144bf6683305778d25117787fb748beead58e48))
* fix race condition in examples by merging scripts into module ([6df6df0](https://github.com/KristjanESPERANTO/temporal-kit/commit/6df6df0ca7c2e2d02af7a31f9ecf3ee94f621b66))
* fix size description in README ([a687bd7](https://github.com/KristjanESPERANTO/temporal-kit/commit/a687bd7966d12df0eaa30a8055330a50d6ecb576))

## [0.2.0](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.1.1...v0.2.0) (2025-12-01)


### Features

* add business day utilities and missing type guards ([3dd96e1](https://github.com/KristjanESPERANTO/temporal-kit/commit/3dd96e1d3eddc06cf46d4e784dd08e0cdff0a0ee))
* add security infrastructure ([0fc054d](https://github.com/KristjanESPERANTO/temporal-kit/commit/0fc054d0c2b56f7d98defbf7e12cabbe746946cd))
* enhance landing page with improvements ([3efe9a5](https://github.com/KristjanESPERANTO/temporal-kit/commit/3efe9a50d06654c235aee7a728ff10fc7373e176))


### Bug Fixes

* update includes in biome.json to include examples directory; clean up README.md ([e646ec1](https://github.com/KristjanESPERANTO/temporal-kit/commit/e646ec16b132c1591f855d806fed99ee9a553564))


### Code Refactoring

* **release:** convert update-html-version script from CJS to ESM ([ad47b87](https://github.com/KristjanESPERANTO/temporal-kit/commit/ad47b87db0bc444fc386045120f409bec50be9f6))
* switch biome to blacklist approach; fix all linting issues ([5eaba3d](https://github.com/KristjanESPERANTO/temporal-kit/commit/5eaba3d3e6b4b39f3d14cbe518a841d7bbd8ca4e))

## [0.1.1](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.1.0...v0.1.1) (2025-12-01)


### Bug Fixes

* disable noConsole rule in linter and clean up TypeScript example formatting ([1d8a9c0](https://github.com/KristjanESPERANTO/temporal-kit/commit/1d8a9c0d9aa8c7fc76644501a276c9c535e1fc13))
* make format tests timezone-independent for CI ([35a68a1](https://github.com/KristjanESPERANTO/temporal-kit/commit/35a68a18b78abe17e6df6e76a68cde4ae16beabb))


### Chores

* improve npm keywords for better discoverability ([414a0c7](https://github.com/KristjanESPERANTO/temporal-kit/commit/414a0c7f948acd04b1147a351031a38866a542e3))


### Documentation

* add bundle size and license badges to README ([d9381bc](https://github.com/KristjanESPERANTO/temporal-kit/commit/d9381bcb405bb76a72bd8f154eca2b38ecb24c26))
* add SEO meta tags to landing page ([4db6f43](https://github.com/KristjanESPERANTO/temporal-kit/commit/4db6f43598b9d9d1bb87bf9f03c29d78617d11ed))
* cleanup examples and update readme ([0a1d0b6](https://github.com/KristjanESPERANTO/temporal-kit/commit/0a1d0b6c3037aa36497fb856836cc64a0cb6396c))

## [0.1.0](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.0.3...v0.1.0) (2025-12-01)


### Features

* add functional rounding utilities ([7a14ca2](https://github.com/KristjanESPERANTO/temporal-kit/commit/7a14ca29e73429e1964ea41773ca02086a224051))
* add isBetween/clamp helpers and finalize documentation ([929e188](https://github.com/KristjanESPERANTO/temporal-kit/commit/929e1889ab7ea7e80794ae7c6c475777440c9a84))
* add nextDay/previousDay helpers ([4859861](https://github.com/KristjanESPERANTO/temporal-kit/commit/48598611b08852b0d0e50dade474ae88dd6439d9))
* add timezone utilities isValidTimezone() and getTimezoneName() ([4895b46](https://github.com/KristjanESPERANTO/temporal-kit/commit/4895b46c16fdde3dad6983585410f3df95c18125))
* add version updater script for HTML documentation ([a79cd15](https://github.com/KristjanESPERANTO/temporal-kit/commit/a79cd158908dc9c46c0ae69aecc4c16000dc5b36))
* **collection:** add sortAsc, sortDesc, closestTo helpers ([dee23d2](https://github.com/KristjanESPERANTO/temporal-kit/commit/dee23d2698cb4771eab75a92eb17d10570d6b299))
* **compare:** add specific comparison helpers (isSameDay, isSameWeek, etc.) ([63056c4](https://github.com/KristjanESPERANTO/temporal-kit/commit/63056c4903f41b6ea738f19f01548fcf88fe3408))
* **format:** Enhance formatRelative with time unit support ([00c8976](https://github.com/KristjanESPERANTO/temporal-kit/commit/00c89764e92eea8e4af4f2c2664b9f4c0b0ecb48))
* implement validation helpers `isValidDateString`, `isValidTimeString`, and `isValidDateTimeString` ([039529c](https://github.com/KristjanESPERANTO/temporal-kit/commit/039529c57af1db8a053876dd2bfd35429603accf))
* **range:** Add range operations module ([bc00773](https://github.com/KristjanESPERANTO/temporal-kit/commit/bc007733f915b910f949a07f84a7c825dcdb4379))


### Bug Fixes

* resolve type errors in parse tests ([ddd88dd](https://github.com/KristjanESPERANTO/temporal-kit/commit/ddd88dd935d3518d8104167aef796dac116956c5))


### Chores

* setup pre-commit hooks with simple-git-hooks and lint-staged ([701d0dc](https://github.com/KristjanESPERANTO/temporal-kit/commit/701d0dc403dd88b82f7177d35f83c11ccce1e401))
* update cspell configuration words list ([6e1b610](https://github.com/KristjanESPERANTO/temporal-kit/commit/6e1b61094676890829a7e79d1784d7b1414b54ac))


### Documentation

* redesign landing page features and API overview ([ae42978](https://github.com/KristjanESPERANTO/temporal-kit/commit/ae429783841d45528bdd080cdbfcd36867ebc0a4))
* update status to 'Ready for Early Adopters' in README and index.html ([40b00bb](https://github.com/KristjanESPERANTO/temporal-kit/commit/40b00bb80892e0db921f5dd7f4c127e0ea934ed4))


### Code Refactoring

* fix linting issues in collection and format modules ([251f0e5](https://github.com/KristjanESPERANTO/temporal-kit/commit/251f0e5b8f1ebef36dca71e3439c078eae46bacc))

## [0.0.3](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.0.2...v0.0.3) (2025-11-30)


### Features

* add Intl-based formatting module with locale support ([fccf89f](https://github.com/KristjanESPERANTO/temporal-kit/commit/fccf89f678f06b581e77cb6a8e96c92fec713181))
* implement math module (add, subtract, startOf, endOf) ([bf769df](https://github.com/KristjanESPERANTO/temporal-kit/commit/bf769df1fd28c48a3c7171c92f2a55b399ca17f6))
* implement utils module (pipe, compose) ([2ab5e83](https://github.com/KristjanESPERANTO/temporal-kit/commit/2ab5e832cb533256e7d02b1d39f3f36349745024))
* **parse:** add smart string-to-Temporal parsing with format detection ([a6d4e46](https://github.com/KristjanESPERANTO/temporal-kit/commit/a6d4e46743aa50adb536cdc41bc1889f43704b09))


### Bug Fixes

* **compare:** Handle cross-timezone ZonedDateTime comparison correctly ([481d88c](https://github.com/KristjanESPERANTO/temporal-kit/commit/481d88c43a8f158a4c8d5546532d5865c75a6b0a))
* export Temporal from polyfilled entry and fix example ([0158094](https://github.com/KristjanESPERANTO/temporal-kit/commit/0158094d0a57d57d2259c9159ba4f4ce90f0383e))


### Chores

* update temporal-kit version to 0.0.2 in GitHub page ([d61eeee](https://github.com/KristjanESPERANTO/temporal-kit/commit/d61eeeefefd8c87dc6b9cf33fa55d558e4c700eb))


### Documentation

* add comprehensive documentation ([a11b247](https://github.com/KristjanESPERANTO/temporal-kit/commit/a11b247e63e987ca53e267b6feb15c4aa240983f))
* **examples:** add comprehensive timezone and DST examples ([94ad492](https://github.com/KristjanESPERANTO/temporal-kit/commit/94ad49287aeae237a5d9bb161de78d1d24f7ea62))

## [0.0.2](https://github.com/KristjanESPERANTO/temporal-kit/compare/v0.0.1...v0.0.2) (2025-11-30)


### Features

* add GitHub Pages ([22e3519](https://github.com/KristjanESPERANTO/temporal-kit/commit/22e3519cc8c959ecee1a56af2a5dfb4fe272c2ad))
* implement comparison functions (isBefore, isAfter, isSame, min, max) ([768e224](https://github.com/KristjanESPERANTO/temporal-kit/commit/768e2244932b1a60619136faefa5d8eb20e2f21f))
* implement convert module (now, fromISO, type conversions) ([a2f8244](https://github.com/KristjanESPERANTO/temporal-kit/commit/a2f8244ef2059be5cfbdf915aa1839c8569a03ab))


### Chores

* add commit-and-tag-version for automated releases ([b1e266e](https://github.com/KristjanESPERANTO/temporal-kit/commit/b1e266e8b46aaab3d6705cda99093c94d43076b3))
* remove dist/ from git tracking ([2145003](https://github.com/KristjanESPERANTO/temporal-kit/commit/2145003f1bada8f134e5e6c58de5ee6938b83b0d))

## [0.0.1] (2025-11-30)

Initial release of Temporal Kit, a functional utility library for working with Temporal API in TypeScript and JavaScript.
