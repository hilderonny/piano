# Decisions

One file per decision: `NNNN-short-title.md` (four digits, no gaps, never renumbered). This index lists every file with its status; `tests/meta.test.mjs` checks both.

## Format
```markdown
# NNNN – <title>

- **Status:** accepted | assumption | superseded by NNNN
- **Date:** YYYY-MM-DD

## Context
## Decision
## Rationale
## Alternatives
```

- `accepted` = decided by the owner, binding.
- `assumption` = made by Claude while implementing; the owner may overturn it (then a new file replaces it).
- A changed decision gets a new file; the old one is kept with `Status: superseded by NNNN`. Never rewrite an accepted decision; add a `Note:` line pointing to the newer one.

## Index
| No. | Title | Status |
|---|---|---|
| [0001](0001-development-model-opus.md) | Development model is Claude Opus | accepted |
| [0002](0002-instruction-size-limits.md) | Size limits for instructions, enforced by test | accepted |
| [0003](0003-start-project-dialogue.md) | New projects start with `/start-project` in dialogue | accepted |
| [0004](0004-one-file-per-decision.md) | One file per decision with context and alternatives | accepted |
| [0005](0005-milestones-as-only-work-list.md) | Milestone table is the only work list | accepted |
| [0006](0006-lessons-learned-milestone.md) | Lessons learned is always the last milestone | accepted |
| [0007](0007-token-efficiency.md) | Token efficiency: quiet checks, one session per milestone, targeted subagents | accepted |
| [0008](0008-hosting-asked-at-start.md) | Hosting is asked at the start; Pages projects get a deploy job and a link | accepted |
| [0009](0009-branching-asked-at-start.md) | Branching is asked at the start | accepted |
| [0010](0010-mockups-for-ui-milestones.md) | UI milestones are planned with mockups stored in the repository | accepted |
| [0011](0011-claude-projects.md) | Claude projects: the repository is the source | accepted |
| [0012](0012-plain-js-pwa.md) | Plain JavaScript PWA without build step | superseded by 0018 |
| [0013](0013-push-to-main.md) | Push directly to `main` | accepted |
| [0014](0014-github-pages.md) | Published on GitHub Pages | accepted |
| [0015](0015-microphone-first.md) | Microphone test comes before the game | accepted |
| [0016](0016-staff-and-keys.md) | Notes are shown on a staff and on keys, with German names | accepted |
| [0017](0017-landscape-light-only.md) | Landscape only, light look only | accepted |
| [0018](0018-vue-without-build.md) | Vue as ES module, no build step, no TypeScript | accepted |
| [0019](0019-microphone-test-details.md) | Details of the microphone test | assumption |
| [0020](0020-lesson-rules.md) | Rules of the first lesson | assumption |
| [0021](0021-lessons-stars-progress.md) | Five lessons, stars, finger numbers, saved progress | accepted |
| [0022](0022-lesson-five-hint-and-storage.md) | Hint in the reading lesson, storage details | assumption |
