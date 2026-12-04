# Hooks: maintainer record (fork)

## 2026-12-04: the ruleset once on resume (5.1.9)

Kristian (4 Dec 2026): agents must not send ponytail twice. Traces of 30 Nov–4 Dec
on both of the owner's machines: no start carried `/ponytail` twice, but T3 Code
resumes a child for every follow-up and `ponytail-activate.js` re-added the ruleset
and codebase map on each `resume` (omarchy: 144 extra copies in 119 Codex children,
12 in Claude children). A resume now adds them only when the transcript holds no
delivery since its last compaction (`holdsRuleset`).

Review: two GPT-6.2 Sol reviewers per round, two rounds (130b102, da84801). Round
two showed three defects; 4d43dce fixed them (the sub-agent prompt change dropped,
a delivery needs the rules' text in a hook record at the live level or Claude's
skill load, no transcript read when off). **Those round-two fixes shipped without a
review of their own**, on the owner's rule of 4 Dec 2026 that a change is
published at the review bound with what was not reviewed recorded. Verified before
release by the hook tests and by captured requests (a resumed follow-up carries one
copy in Claude Code and Codex).

Codex installs a new version from main on its own, so a push to main is a release
(5.1.6 and 5.1.7 reached Codex that way); test on a branch.
