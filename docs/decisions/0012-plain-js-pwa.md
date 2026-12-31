# 0012 – Plain JavaScript PWA without build step

- **Status:** superseded by 0018
- **Date:** 2026-12-31

## Context
The game must run on an iPhone without an app store and use the microphone. Zehnfinger already works as an offline web app.

## Decision
Plain JavaScript (ES modules), no framework, no build step, own service worker. Progress only in the browser, with export and import as a file. Main target is Safari on iPhone.

## Rationale
One code base for all phones, no installation hurdle, and the owner knows the setup from zehnfinger.

## Alternatives
- Native iOS app: better microphone control, but needs a Mac, a developer account and store review.
- Framework: more tooling without a need.
- MIDI input: exact, but Safari on iPhone does not support Web MIDI.
