# ponytail-review: maintainer record (keyclaw6 fork)

Fork-only record; ponytail's normal use never opens it.

## Owner decisions in force

1. **Superseded model visibility — code review merged into core `review`**
   (2026-12-11, D761 in `keyclaw6/ryote-os` `brain.md`, Kristian in T3 session
   `73b98eff-6244-4ca6-8801-ff39c275b859`): "please combine the two review
   skills and just name it 'review'". Supersedes D406's visibility carve-out
   for `ponytail-review` and refines D407: its senior-dev code review checklist
   moved into `keyclaw6/agent-company-core`'s unified `review` skill
   (`skills/review/references/code-review.md`), and `ponytail-review` is now
   hidden from model discovery like the other five Ponytail skills (still
   available if a person runs `/ponytail-review` manually).
2. **Precision rules** (2026-11-17, D406, D407). Only defects the change brings
   in, a concrete case shown from the code, nothing invented, finding nothing
   is a fine result; no deeper mode and no testing.
3. **No security in the ordinary review; no constructed edge cases**
   (2026-12-04, Kristian, verbatim in
   `keyclaw6/bot-ops@ead650aa:lead/maintenance/stop-gate-20261204-evidence/REQUEST.md`): "the review
   prompt should be created in such a way that it does not tell the agent to
   find new security things and edge cases. It should be such that it
   restrains the review to what is actually important" and "a security review
   should be completely separate from the normal review, such that the normal
   review does not concern itself about security at all". Claude Code's
   built-in `security-review` stays for that separate review (D401); when it
   runs is the owner's to decide, so this skill adds no trigger for it.
4. **Test authoring and refutation gate** (2026-12-11, Kristian in T3 session
   `73b98eff-6244-4ca6-8801-ff39c275b859`): approved adding a concise write-time
   and review-time test quality gate across `ponytail` and `ponytail-review`
   (paired with the new core `prune-tests` skill): test real behavior rather
   than internals or mocking the behavior under test, no test-only production
   seams, and prove bug-fix or invariant tests fail for the intended reason
   against the broken state before accepting them.

## Rejected

- Depth passes from `code-review` (2026-11-17, below): no change in outcome.

## Watch

- 2026-12-11: keep `skills/ponytail-review/SKILL.md` hidden across all hosts
  after upstream merges. `keyclaw6/agent-company-core`'s
  `skills/review/references/code-review.md` is the canonical code-review method;
  this hidden manual copy may lag unless explicitly synced.
- 2026-12-04: whether reviews on real changes stop raising constructed cases
  and security notes while still catching wrong results, crashes and data loss
  on real inputs. Look at the next reviews agents run with 5.1.5.
- `ponytail-audit` (whole-repo audit, hidden from the model, run only when a
  person invokes it) still lists security; the owner's instruction named the
  ordinary review only.
- 2026-11-17 hypothesis, still open: a single pass misses what a multi-angle
  review finds (that entry's "Open"). Since 2026-12-04 only cases real inputs
  reach count, so any depth added for it must stay within that. The
  2026-12-04 replays show both texts miss a real defect in about one run of
  three.

## Log

Newest first.

### 2026-12-11 — `ponytail-review` hidden from model discovery; code review merged into core `review` (D761, 5.1.11)

- **Why:** owner decision D761 (decision 1 above). Keeping `ponytail-review`
  visible alongside the new unified core `review` skill would offer models two
  competing code review skills.
- **Change:** added `disable-model-invocation: true` to
  `skills/ponytail-review/SKILL.md` frontmatter and set
  `allow_implicit_invocation: false` in
  `skills/ponytail-review/agents/openai.yaml`; updated
  `tests/grok-plugin.test.js` and `tests/opencode-plugin.test.js` so all six
  skills stay hidden from model auto-invocation (explicit `/ponytail-review`
  still works); bumped version 5.1.10 → 5.1.11 across the eight plugin
  manifests so Claude Code updates installed copies. Paired with
  `keyclaw6/agent-company-core` (`skills/review/`) and `keyclaw6/dotfiles`
  (`install-ponytail.py` and `PONYTAIL.md`).
- **Checked:** Medium tier (reviewed together with `keyclaw6/agent-company-core`
  `skills/review/`; Codex unavailable on 0% weekly quota until 2026-12-12 08:48
  UTC, so both independent reviewers per round are cross-family Claude Opus 5.5
  `high`). Unit/structural: `node scripts/build-openclaw-skills.js`,
  `node scripts/check-rule-copies.js` (10 invariants OK), `npm test` (133/133 +
  28/28 pass), `check_skill.py --require-record --diff HEAD skills/ponytail-review`
  OK. Round 1 (`ponytail.diff` `afbed9d8`): R1-A and R1-B flagged missing D761
  in `brain.md` (fixed at `keyclaw6/ryote-os@0f1cdd9a`), `install-ponytail.py`
  publish ordering (`VISIBLE_SKILL` removal scheduled in the paired Dotfiles
  commit immediately after publishing), and placeholder `Checked:` text. Round 2
  (`ponytail.diff` `1d6b2bb6`): R2-B `CLEAN ENOUGH: yes`; R2-A flagged zero
  Ponytail defects (only a core `SKILL.md` wording fix and optional canonical-sync
  Watch wording, both updated post-R2 at the Medium two-round bound without a
  third review). No live behavioral replay run.
- **Watch:** see `## Watch` above.

### 2026-12-11 — `ponytail` & `ponytail-review` §2, §4 — test authoring and refutation gate (5.1.10)

- **Why:** owner decision 3 above. Companion to the new `keyclaw6/agent-company-core` `prune-tests` skill so low-value mock tautologies, test-only production seams and unrefuted regression tests are caught at write time and review time instead of accumulating.
- **Change:** `skills/ponytail/SKILL.md` (and `AGENTS.md`, `hooks/ponytail-instructions.js`, `__init__.py` fallback, compact rule copies, `.openclaw/skills/ponytail/SKILL.md`): added one bullet after the test reflex requiring real-behavior tests without mocking the behavior under test or adding test-only production seams (exports, flags or hooks), and proving bug-fix/invariant tests fail for the intended reason against the broken state before accepting them. `skills/ponytail-review/SKILL.md` §2 item 4 & §4 `Should fix` (and `commands/ponytail-review.toml`, `.opencode/command/ponytail-review.md`, `__init__.py` review fallback, `.openclaw/skills/ponytail-review/SKILL.md`): widened "Missing test" to "Missing or fake test" flagging new tests that mock the behavior they assert, echo production logic, rely on a test-only production seam, or — when claiming to catch a regression or invariant violation — would still pass on the broken code, while keeping §4 `Should fix` concise ("risky code without a real test") and leaving security out. Added paired `skills/ponytail/MAINTENANCE.md`. Version bumped 5.1.9 → 5.1.10.
- **Checked:** Medium tier. Unit/structural: `node scripts/build-openclaw-skills.js`, `node scripts/check-rule-copies.js` (10 invariants OK), `npm test` (133/133 + 28/28 tests pass), and `check_skill.py --require-record` on both `ponytail` and `ponytail-review` (OK). Independent cross-family read-only review, two rounds (GPT-6.2 Sol `high` + Claude Opus 5.5 `high`): Round 1 both `CLEAN ENOUGH: no` — taken: replaced "not mocks or internals" with "not internals: don't mock the behavior under test or add test-only production seams", replaced uncheckable "was not proven failing pre-fix" in review with diff-checkable wording, simplified §4 `Should fix`, aligned Hermes `__init__.py` fallbacks, added `skills/ponytail/MAINTENANCE.md`; Round 2 Opus `CLEAN ENOUGH: yes` (aligned owner decision 3 paraphrase and `ponytail/MAINTENANCE.md` fields), Sol `CLEAN ENOUGH: no` on two residual items (require "for the intended reason" at write time, scope review counterfactual to claimed regression/invariant tests, and carry refutation into Hermes review fallback) — all fixed and retested at the Medium two-round bound without a third independent review. No live coding replay yet (see `## Watch`).
- **Watch:** whether coding sub-agents follow the refutation check without slowing trivial edits ("Trivial changes need none" kept intact), and whether `ponytail-review` flags genuinely vacuous new tests without reopening pre-existing tests.

### 2026-12-04 — SKILL.md §intro, §2, §3, §4 — security out, only reachable cases count

- **Why:** owner decision 2 above. Evidence for the rule (not a trace of this
  skill): Klarkladde's engine integration ran 42 ad-hoc-briefed review rounds;
  100 of 144 findings were constructed cases, improvements or safeguards, 18
  real failures, and four real faults came from fixes for findings classed only as
  notes or unclear
  (`keyclaw6/bot-ops@ead650aa:lead/maintenance/stop-gate-20261204-evidence/R4-klarkladde-findings.md`).
  The core's `quality-review` takes the same rule for all other deliverables.
- **Change:** order of importance "correct, safe, holds under load, ..." →
  "correct, holds under load, ..." plus four lines: security is not part of
  this review, also where a project rule names it; a security review is
  separate and runs when a person or the project's instructions ask; a
  requirement the change's own brief states still counts. "Bug: ... missed
  edge case (empty, zero, last item, rounding, time zones)" → "wrong result or
  crash on input the change really gets". "Risk: security holes (...), data
  loss (...)" → "Data loss: ...". "security" dropped from Missing test and
  Must fix. §3: a case counts only when the change's real inputs, callers or
  users reach it; a constructed case nothing reaches is not a finding; "inputs
  or state the code accepts" → "really gets". Same in the command prompts
  (`commands/ponytail-review.toml`, `.opencode/command/ponytail-review.md`),
  the Hermes command (`__init__.py`), the OpenClaw copy, `ponytail-help` and
  the READMEs, where audit is no longer "the same checks" (it keeps security).
  Version 5.1.5.
- **Checked:** Medium (one skill and every copy of its prompt, all coding
  harnesses). `node --test tests/*.test.js`: 132 pass, 1 fail (csv pandas),
  the same as before. Live replay, Opus 5.5 high, read-only shallow checkouts
  of the owner's Dotfiles: on 305696c (a real defect: `agy` starts before the
  check that makes its answer useless, so a test runs the real CLI) the old
  text found it in 2 of 3 runs (once only as nice-to-have) and twice made a
  should-fix of a constructed "a future agy may bill turns" safeguard; the new
  text found it in 3 of 4 runs and raised no constructed case. On 1761059
  (nothing in it was ever fixed) the old text asked to fix a note lost when
  two rare conditions meet; the new text said Ship twice. Independent review
  (GPT-6.2 Sol high): round 1 not clean, five findings all fixed (Hermes
  command, a project security rule, edge-case examples, READMEs, evidence
  wording); round 2 no residual defect in the fixes, one finding from a single
  missed replay, settled by the four runs above as run-to-run variance.
- **Watch:** see `## Watch`.

### 2026-11-17 — the agents' one review skill (D406)

**Decision.** Kristian made `ponytail-review` the one code review skill for his
agents in every harness, replacing Claude Code's `code-review` and Codex's
`review-agent`, improved with `review-agent`'s precision rules ("Please go
ahead", D406, after: "just finding a lot of issue is not nessaryly a good
things, if there are all super niche egde cases or false"). It is visible to the
model again; the other ponytail skills stay hidden and the mode stays off.

**Added.** From `review-agent`: only defects the change brings in (not
pre-existing, intentional, style or speculative); a case shown from the code;
confirmed against tests and call sites; the whole change read after the first
finding; the author would fix it; never invent a finding; read AGENTS.md and
CLAUDE.md; review a branch from its merge base. Load now decides scale
findings only.

**Evidence.** Trial on Dotfiles 843e830 (the comparison report is in
ryote-os 7f186d1; the trial outputs and these reruns are reported with D406). The one clearly real, would-fix defect there: the
installer's hidden-skills check reads only `skills/ponytail` of six skills
(found by `code-review high` only). 5.1.2 said "Ship". Three clean reruns
on Opus 5.5 (a 5.1.2 copy with only the review body swapped; medium and high
effort; two of them with the depth passes below) also said "Ship": no false or
niche findings, one valid duplication note at high effort, the real defect
missed each time. Each run confirmed the live copies pass the check and
stopped. The old text at high effort did the same. A fourth run is excluded:
the new fork sat next to the repo and the review judged against it.

**Rejected.** Two depth passes taken from `code-review` (name the job of every
removed line; check the change against its own promises) were tried and
removed: they did not change the outcome on this commit.

**Open.** Hypothesis, not shown: a single pass misses what a multi-angle review
finds, because it stops once the happy path passes and does not try negative
cases. Options not taken yet: independent finder passes with a verification
vote (like `code-review`), or a terse agent output. Test on a few more real
diffs before adding either.
