# Source Mapping

Original project: https://github.com/yjh051108/dsh-routing-suite

## What maps to Codex

| DSH component | Codex equivalent |
|---|---|
| runtime injector / hot reload | skills, hooks, AGENTS.md rules (no runtime injection) |
| router-standard preset | this skill's mode routing |
| mode-boost guidance | this skill's near-field and anti-runaway guidance |
| dev_router_* tools | explicit mode choice + completion contract in this skill |

## Key self-reported numbers

- mode-boost A/B: multi-turn routing 63% -> 94%, convergence 63% -> 88%,
  related-chain routing 25% -> 42%
- simple task: 3.5 steps / 6.5k chars -> 1.0 step / 1.2k chars
- open-ended task completion: 0% -> 100% with three anchors

These are author measurements on DeepSeek V4 Pro/Flash, not independent
benchmarks, and the author retracted the theoretical explanation.

## Limits

Codex does not expose the DSH runtime, so this skill only changes workflow and
prompting behavior. It cannot inject packages, hot-reload plugins, or reshape
the tool schema the way the original suite does.
