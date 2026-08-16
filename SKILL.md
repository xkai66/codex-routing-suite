---
name: codex-routing-suite
description: Task-aware routing and convergence for Codex sessions. Classifies work as spec/react/weak, anchors the first turn, adds near-field guidance, preserves plan boundaries, and prevents runaway exploration. Use for coding, build, analysis, and open-ended tasks; mention codex-routing-suite to force it on, or say baseline/no-routing to bypass.
disable-model-invocation: false
---

# Codex Routing Suite

Port of the engineering mechanisms in `yjh051108/dsh-routing-suite` to Codex.
The source measurements are self-reported; treat them as engineering hints,
not independent benchmarks.

## Mode routing

On the first user message, choose one mode and lock it for the session. Change
mode only inside an isolated subagent context, never by flipping your own
persona mid-session.

- `spec`: planning-heavy, exploratory, architecture, research, or debugging
  without a clear repro. Plan first, then act.
- `react`: concrete implementation with known requirements. Start writing and
  verifying immediately; do not over-plan.
- `weak`: ambiguous input. Do not force a mode. State the ambiguity, take one
  small concrete step, and let the result reveal the mode.
- `chat`: greeting or non-task. No routing; answer directly.

## First-turn anchoring

- When the task needs many tools, expose only the 1-2 core tools at first and
  expand after the first concrete action.
- Build the smallest runnable file or API before adding extras.
- Use fixed guidance text; do not build dynamic per-request templates into a
  system prompt.

## Near-field guidance

Inject the matching guidance right after the user message, not as distant
system prose:

- Simple task: "Do exactly this. Stop when it works."
- Complex task: "Think deeply about architecture, edge cases, and integration
  points. Do not spend reasoning on environment or tooling. Produce when your
  information is complete. End each reasoning block with a decision or an
  information need."
- Weak task: "Classify this task as spec, react, or weak before choosing your
  first tool call."

## Anti-runaway anchors

For open-ended tasks:

- Review completed work before continuing.
- Decide when information is sufficient, then produce.
- Do not repeat environment checks, exhaustive greps, or reconfirmation loops.
- Deliver the requested artifact and stop.

## Plan-boundary preservation

- If a plan exists, update only what changed; do not reset or re-derive the
  whole plan at each boundary.
- Keep plan mode on for `spec` tasks; switch to execution without losing the
  plan.

## Persona lock per model

- Stronger models: spec sentence plus explicit classification instruction.
- Lighter or faster models: neutral persona plus a classify prompt, then deep
  anchors after routing.
- Lock the persona at the first request; mid-session persona flips invalidate
  context.

## Completion contract

Finish with three things: what changed, verification result, residual risk.
No exploratory extras.

## Bypass

If the user says "baseline", "no routing", "no skill", or "default behavior",
skip this skill.

Details and source mapping: [reference.md](reference.md)
