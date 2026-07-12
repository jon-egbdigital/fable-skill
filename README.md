# Fable Mode

A Claude Code plugin that makes Claude Opus, Sonnet, and Haiku sessions follow the **Fable behavioral contract** — the working discipline that distinguishes Anthropic's Fable models:

- **Finish, don't promise.** Turns end when the work is done, not with a "next steps" list handing the work back to you.
- **The answer is where you'll read it.** Conclusions land in the final message, outcome first, never buried between tool calls.
- **Readable beats concise.** Complete sentences instead of fragments, arrow chains, and invented shorthand you have to decode.
- **Faithful reporting.** Failing tests reported as failing with output; skipped steps reported as skipped; "done" means verified.
- **Comment discipline.** Code comments state constraints the code can't show — never "// fixed as requested" noise.

## What this is (and isn't)

Fable's behavior comes from two places: a behavioral contract in its operating instructions, and reinforcement training. This plugin delivers a careful, original distillation of the **contract** half, injected into every session. It meaningfully shifts how Opus, Sonnet, and Haiku work and communicate — it does not turn them into Fable. Expect a strong approximation, not a model transplant.

## How it works

Two tiers:

1. **Always-on:** a `SessionStart` hook injects the compact contract (`fable-mode/contract/CORE.md`, ~50 lines) into context at the start of every session. This is what does the day-to-day work.
2. **On-demand:** the `/fable-mode:fable` skill loads the full contract with rationale and before/after examples — useful to re-anchor a long session that has drifted, or to inspect exactly what the plugin asks the model to do.

Everything the plugin injects is plain markdown you can read: the compact contract is `fable-mode/contract/CORE.md`, the full version is `fable-mode/skills/fable/SKILL.md`.

## Install

Requires Node.js (already present for every Claude Code install).

From this repository (local path or git URL):

```
/plugin marketplace add <path-or-url-to-this-repo>
/plugin install fable-mode@fable
```

Restart your session (or start a new one) — the contract is injected from the next session start onward.

## Disable / uninstall

Open `/plugin`, select **fable-mode**, and disable or uninstall it. Sessions started afterward are unaffected by the contract.

## Notes

- **Running on Fable already?** The injection is harmless — it restates the model's own working discipline.
- **Windows:** fully supported; the hook is a Node script with no shell dependencies.
- **Fail-open:** if the hook ever errors (moved files, broken install), it emits nothing and exits cleanly rather than blocking your session.
- **Precedence:** the contract never overrides safety policies, permission modes, explicit instructions, or your project's CLAUDE.md.
