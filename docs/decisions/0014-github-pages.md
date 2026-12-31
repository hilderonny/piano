# 0014 – Published on GitHub Pages

- **Status:** accepted
- **Date:** 2026-12-31

## Context
Decision 0008 asks for the hosting at the start. The microphone works only on HTTPS pages.

## Decision
The folder `app/` is published at `hilderonny.github.io/piano/`. M1 adds the deploy job from `docs/meta/github-pages.md` together with `app/`, because the job fails without that folder.

## Rationale
Free, HTTPS included, same as zehnfinger.

## Alternatives
- Own server: excluded by the spec.
