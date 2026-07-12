# Changelog

## 1.0.2 — 2026-07-13

- Fix "Duplicate hooks file detected" error: `hooks/hooks.json` is loaded
  automatically by convention, so the redundant `hooks` entry in
  `plugin.json` is removed.

## 1.0.1 — 2026-07-13

- Shorter skill description so the slash-command menu stays readable.

## 1.0.0 — 2026-07-13

Initial release.

- Compact behavioral contract (`contract/CORE.md`) injected at every session start via a `SessionStart` hook.
- Full contract with rationale and before/after examples as an on-demand skill (`/fable-mode:fable`).
- Five rule clusters: finish-don't-promise, answer placement, readable prose, faithful reporting, code/comment discipline, plus orchestration habits.
- Hook fails open: on any error it emits an empty result and exits 0, so a broken install never blocks a session.
