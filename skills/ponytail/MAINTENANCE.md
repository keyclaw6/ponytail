# Maintaining `ponytail` (keyclaw6 fork)

Fork-only record; ponytail's normal use never opens it.

## Owner decisions in force

See `skills/ponytail-review/MAINTENANCE.md` (owner decision 3, 2026-12-11) and `dotfiles/agents/docs/PONYTAIL.md` (D408, D412).

## Watch

- 2026-12-11: whether coding sub-agents follow the refutation check without slowing trivial edits ("Trivial changes need none" stays intact).

## Log

Newest first.

### 2026-12-11 — `SKILL.md` & mirrored rule copies — test authoring and refutation gate (5.1.10)

- **Why:** owner decision 3 in `skills/ponytail-review/MAINTENANCE.md` (2026-12-11), paired with the new `keyclaw6/agent-company-core` `prune-tests` skill.
- **Change:** `skills/ponytail/SKILL.md` (and `AGENTS.md`, `hooks/ponytail-instructions.js`, `__init__.py` fallback, `.openclaw/skills/ponytail/SKILL.md` and the compact rule copies): added one bullet after the test reflex requiring real-behavior tests without mocking the behavior under test or adding test-only production seams (exports, flags or hooks), and proving every bug-fix or invariant test fails for the intended reason against the broken state before accepting it.
- **Checked:** Medium tier, validated and independently reviewed together with `skills/ponytail-review/MAINTENANCE.md` (2026-12-11 entry): `check-rule-copies.js` (10 invariants OK), `npm test` (133/133 + 28/28 pass), `check_skill.py --require-record` (OK), two cross-family review rounds (GPT-6.2 Sol `high` + Claude Opus 5.5 `high`); post-R2 wording alignment ("for the intended reason") shipped at the two-round bound without a third review. No live replay yet.
- **Watch:** see `## Watch`.
