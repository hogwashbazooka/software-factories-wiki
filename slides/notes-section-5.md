### Section 05 · The factory
- Everything so far was a brake: things that slow agents down to raise quality. The factory adds the other half, the accelerators: speed agents up, push more work through them, and schedule work so you don't prompt each agent by hand.
- Order matters: learn the brakes first, then jam on the accelerator safely.
- Wiki: `wiki/sf-factory-goal.html`

### The trust ladder
- Step 1: the more you trust the agents' work, the more you run at once. Most people start comfortable at 1–5; with growing trust, 50 or 100 at the same time.
- Step 2: where you stop depends on your appetite for spending tokens. Somewhere on the curve is your happy place: shipping fast enough, tokens-to-value right, work better than ever.
- Step 3: the real problem: with 50 agents running you can't prompt each one. The factory needs mechanics that start and hand off work without you.
- Step 4: the /software-factory skill: "Every trigger is an accelerator. Accelerators without brakes make a slop cannon." Its three brakes: automated checks, automated review, human review. Add one trigger at a time, throttled (one bug report in ten, a clock once a day), and open the throttle as the brakes earn trust.
- Wiki: `wiki/sf-factory-goal.html#trust-ladder`, `#brakes-accelerators`, `#software-factory`

### Five steps to merge
- Step 1: every piece of work goes Explore → Approve → Implement → Review → Merge. Today a human is in the loop at every step, even with an agent doing part of it.
- Step 2: Implement is basically AFK already. Review is close: it mainly improves the process and spots anything dangerous on one-way doors.
- Step 3: Explore goes AFK when agents find bugs, verify claims and build reproductions; Approve goes AFK for some work, e.g. an agent approving its own satisfactory bug reproduction. The human comes back only at the merge, with all the information there.
- Step 4: some PRs can auto-merge: two-way doors, small blast radius, no data migrations. A one-way door keeps a human at the merge; "an agent saying it's confident is not a check." The course factory itself doesn't auto-merge yet: the implementer always opens a draft PR.
- Wiki: `wiki/sf-factory-goal.html#steps-to-merge`, `#flipping-to-afk`, `#auto-merge`

### The chained factory
- Step 1: every task is started by a label ("that is the whole interface": no comment, no @mention). The feedback form adds `agent:explore` to every issue. Explore runs the whole batch in one read-only run: groups issues, one subagent per group, verifies claims with screenshots and repros, closes duplicates. Its verdict is one tag per issue: easy-call, needs-a-human or blocked; the workflow branches on it with a real if/else.
- Step 2: easy-call swaps in `agent:implement`. The implementer builds on a runner and opens a draft PR, then adds `agent:review`. The reviewer fixes, posts its verdict and marks the PR ready. Ready is not approved; the merge stays a human's.
- Step 3: anything else gets `needs-a-human` and the run ends. A run never waits for a human: the issue thread becomes an async grilling session. You answer and relabel `agent:implement`, which starts a new run. Example: "Landing Page" (left-align it) came back needs-a-human after three minutes; after "Give it your best shot", the implementer built it in 4m37s.
- Vocabulary, if useful: a task is defined once and run many times; a run is one execution of a task; a runner is the disposable machine a run executes on.
- Wiki: `wiki/sf-chaining.html`, `wiki/sf-explore.html`, `wiki/sf-first-implementer.html#label-trigger`, `wiki/sf-whiteboard.html#vocabulary`

### Implementing a whole spec
- Step 1: a spec labelled in the tracker. If it has no tickets, a runner runs /to-tickets and loops back. An exploration runner saves notes as Markdown on a remote branch (runners are disposable, so state lives in the tracker, git host and orchestrator). The orchestrator works out the frontier deterministically from the blocking relationships: no agent needed.
- Step 2: one runner per frontier ticket, each in its own sandbox, saving to a remote branch; a merge runner merges them. The alternative, one runner building the whole frontier in subagents, needs a runner that can run many copies of the app and tests. The course picks one runner per ticket.
- Step 3: if tickets remain, back to the frontier; when all are built, agent review produces a reviewed PR. "The night shift that builds what you wayfound on the day shift."
- The course project's own version is simpler and sequential: one frontier ticket per run, then it re-dispatches itself. "The issues are the program counter."
- Wiki: `wiki/sf-implement-spec.html#frontier`, `#per-ticket`, `#finished`
