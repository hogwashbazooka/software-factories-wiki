### Section 04 · The review pipeline
- Automated review is often not done properly. Work passes three quality gates: automated checks, automated review, human review. Checks were covered with the environment; this section is the two review gates and how review feeds back into the system.
- Wiki: `wiki/code-review.html`, `wiki/sf-retro-run.html`

### Quality rises at every stage
- Step 1: `/implement` (with `/tdd` at pre-agreed seams) produces the draft, `/code-review` polishes it, a human reviews the PR written by `/pr`. By the time work reaches a human, it should be as good as it can possibly be.
- Step 2: while reviewing, you're not only checking the code. You're reviewing the system that produced it. `/retro` turns that into suggested changes to the agent's environment.
- Step 3: human review improves two other layers: automated review (LLM-as-a-judge, driven by coding standards) and automated checks (deterministic). Key idea: you should never have to leave the same comment twice.
- Wiki: `wiki/code-review.html#pipeline`, `wiki/code-review.html#retro`

### Each stage has one job
- Step 1: implementation and review are different shapes of job. The implementer explores, codes and debugs, so it has the most context pressure. The reviewer runs as a sub-agent with a fresh context, gets the diff, and needs neither to explore nor to debug. So standards are enforced by the reviewer, not the implementer.
- Step 2: `CODING_STANDARDS.md` is loaded only by the reviewer (not pushed via AGENTS.md), so it can grow large. Every line arrives the same way: you saw the agent do something you didn't like and wrote it down. "Don't shout at the agent": write it into the standards instead of correcting it in chat. `/code-review` reviews two axes in parallel (Standards and Spec) and only reports by default; tell it to fix as well.
- Step 3: `/pr` makes human review fast and prioritised. Summary: show, don't tell (diagrams, trees). Evidence: before/after; screenshots are S-tier, test runs and console output A-tier. Merge Danger: one-way vs. two-way door (Amazon) plus blast radius. Two-way, small might not need human review; one-way, large needs a very close look.
- Anecdote: the reviewer deleted a test that only restated configuration: it asserted `PLATFORM_FEE_RATE` was 0.2, because review checks the tests too.
- Wiki: `wiki/code-review.html#implement`, `wiki/code-review.html#automated-review`, `wiki/code-review.html#human-review`

