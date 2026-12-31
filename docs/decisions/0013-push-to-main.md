# 0013 – Push directly to `main`

- **Status:** accepted
- **Date:** 2026-12-31

## Context
Decision 0009 asks for the branching mode at the start.

## Decision
Every session pushes directly to `main`, without pull requests unless the owner asks. This overrides a branch assigned by the session environment.

## Rationale
One owner, one line of work; same as in zehnfinger.

## Alternatives
- Branch with pull request per session: overhead for a single owner.
