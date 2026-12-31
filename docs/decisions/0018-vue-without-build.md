# 0018 – Vue as ES module, no build step, no TypeScript

- **Status:** accepted
- **Date:** 2026-12-31

## Context
0012 chose plain JavaScript without a framework. The owner then asked for ES6 modules and Vue, without a build engine and without TypeScript.

## Decision
- The app is an offline PWA of ES modules that the browser loads directly, with components as plain objects with `template` strings.
- Vue is the only runtime dependency. Its browser build with template compiler lies in `app/src/vendor/`; nothing is loaded from a CDN.
- No bundler, no transpiler, no TypeScript, also not for type checks.
- Unchanged from 0012: own service worker, progress only in the browser with export and import as a file, main target Safari on iPhone.

## Rationale
Owner's choice. The vendored file keeps the app working offline and independent of other servers. The compiler build is needed because templates are not precompiled.

## Alternatives
- Vue from a CDN: breaks offline use and contacts a third party.
- Single-file components: need a build step.
- No framework (0012): rejected by the owner.
