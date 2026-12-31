# CLAUDE.md – Piano

## Goal
Piano learning game for all ages without prior knowledge: offline PWA on GitHub Pages, ES modules with Vue (0018). The phone (iPhone, Safari) lies on the keyboard and recognises played notes by microphone. Progress stays in the browser.
Authoritative product spec (German): `docs/spec.md`.

**Start every session by reading `docs/status.md`.** Other docs only when needed.

## Commands
```
npm run check    # must be green before a commit (pre-commit hook, CI)
npm run dev      # http://localhost:8080/piano/
```

## Roles
- The owner decides goals, scope and everything users see; Claude proposes and implements.
- Accepted decisions in `docs/decisions/` are binding while implementing.
- Missing detail: make the smallest sensible assumption, record it as `assumption` (`docs/decisions/README.md`), continue. Ask only if undoing is costly.

## Workflow
0. **Start** (done): `/start-project`, only to rework goal or scope.
1. **Plan** with the owner: `/plan-milestone` writes `plans/Mx-<name>.md`.
2. **Implement**: `/implement-plan` (owner: "Setze `plans/Mx-….md` um"), no follow-up questions.
3. **Close**: `/close-session` updates status and docs in the code's commit.
4. **Lessons learned** (`LL`, always last): process insights go to `docs/lessons-learned.md` as they come up.

One session per milestone; subagents only for milestone-end review and broad research (0007).
Push directly to `main`, even if a branch is assigned; no pull requests unless asked (0013).

## Rules
- Every fact lives in one place; others reference it.
- Domain logic is pure (no DOM, clock or randomness unless injected), tested in Node.
- A rule a test or hook can check is enforced there.
- Language: English for everything Claude reads (code, docs, plans, skills, commits); German for UI, `README.md`, `docs/spec.md`.
- Relative URLs only (site under /piano/).
- Audio is never stored or sent. The app plays no sound while it listens.
- Do not build: server, accounts, ads, tracking, touch-screen playing, build step, TypeScript.

## Changing instructions or the process
Before editing this file, `docs/meta/`, `plans/README.md` or `.claude/`: use `/change-process`.

## Doc map
| Question | File |
|---|---|
| What is done, what is next | `docs/status.md` |
| What was decided and assumed | `docs/decisions/README.md` (index, then one file) |
| How the code is organised | `docs/architecture/README.md` (index, then one topic file) |
| German term ↔ identifier | `docs/glossary.md` |
| How a plan must look | `plans/README.md` |
| How instructions are written, size limits | `docs/meta/authoring.md`, `docs/meta/limits.json` |
| Finished detail (optional) | `docs/archive.md` |
