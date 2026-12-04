### Section 06 · Factory patterns
- Section 05 built the factory. This section walks through five whiteboard designs for tasks inside it, each shaped trigger → runner → outcome.
- Each design adds one idea: loops with a stop condition, branching, determinism first, pull instead of push, and an iterative loop through the tracker.
- Wiki: `wiki/sf-improve-architecture.html` to `wiki/sf-prototyping.html`

### Improve Codebase Architecture: a bounded loop
- Read it top row first, as one day: the clock fires and a fresh, disposable runner starts. It remembers nothing from yesterday.
- "Check backlog": before scanning, the run fetches the open tickets this flow filed earlier (they carry the flow's label). These are the "earlier suggestions". More than 20 open means the run stops and adds nothing today, because humans are behind. That's the brake.
- Otherwise `/improve-codebase-architecture` scans for shallow modules, given the open tickets so it doesn't suggest the same thing twice. Without that it produces "endless versions of the same ticket". Each candidate becomes a new labelled ticket.
- The loop closes across days through the tracker, not within one run. Humans review later: close a ticket (which frees the brake) or approve it with a different label, which starts the implement chain from section 05.
- Knobs: loop frequency, stop threshold (5 with one ticket per run, 20 with one per candidate), candidate strength (the skill rates Strong / Worth exploring / Speculative). A less conservative variant implements "ready" candidates directly; it's iffy because refactors are context hungry and the scanner judges its own candidates.
- Wiki: `wiki/sf-improve-architecture.html#safeguards`, `#tuning`, `#no-human`

### The Ratchet: one fix a day
- Problem: the file-size check runs through lint-staged, so agents only hit oversized files when they touch them. Fixing the whole repo at once is a big, risky PR; the ratchet makes many small ones instead.
- Same setup as the architecture loop: daily clock, fetch open ratchet PRs, stop if more than five. Otherwise run the rules, fix one failure, open a PR with the ratchet label. The label prevents duplicate fixes and pauses the ratchet if nobody reviews.
- Branching: two grades of rules, `lint:all` and `lint:strict` (hypothetical scripts). If a rule has no failures left, the runner graduates it into `lint:strict` as a PR. Eventually `lint:all` can be deleted.
- Accelerators: four runs a day, threshold 10, five fixes per run (each its own PR). The merge trigger is the nicest one: each merge spawns the next run, so it adapts to the speed the developer wants that day.
- Wiki: `wiki/sf-ratchet.html#loop`, `#accelerators`, `#graduation`

### The Ratchet: graduating a rule
- Two lists of rules (hypothetical npm scripts in the wiki, not in the course repo). `lint:all` is every rule you want, including ones the codebase still breaks. It doesn't block anything; it's the ratchet's to-do list. `lint:strict` is only the rules that pass everywhere, and it blocks in the pre-commit hook and CI.
- A new rule starts in `lint:all` only; putting it in strict on day 1 would block every commit. The ratchet fixes one violation per day from `lint:all`.
- When a run finds a rule with zero failures, it doesn't fix anything. It opens a PR moving the rule into `lint:strict`: the graduation. After the merge, anyone (person or agent) who breaks it is blocked, so progress can't slip back. That's the "click" of the ratchet.
- Repeat per rule until both lists are identical, then delete `lint:all`. Works for any rule, including custom lint rules from chapter 8.
- Variant in the `/software-factory` skill: the rule is enforced from day one, with failing files on an exception list. Each run takes one file off the list. An empty list means the migration is done.
- Wiki: `wiki/sf-ratchet.html` §4 (Two grades of lint rules)

### The Morning Rebase: determinism first
- Auto-Rebase: at midnight, fetch PRs the git host flags as conflicting, one runner per PR (runners are cheap, and the code must be checked out to test the rebase anyway).
- Inside the runner a script tries the rebase first. Often that's all it takes, and it costs zero tokens. Only on conflict does an agent spin up. Every push is `--force-with-lease`, so a rebase never overwrites a developer's newer commits.
- Non-happy path: the agent fails, or the PR was superseded by work on main. The run files a ticket for a human, labels the PR blocked and ends. It never waits. The orchestrator then fetches only unblocked PRs.
- Second trigger: adding a label to a PR schedules a runner straight away (e.g. a merge just made another PR conflict). Watch out: state now lives in tracker and git host, so they need syncing.
- Wiki: `wiki/sf-morning-rebase.html#determinism`, `#label-trigger`, `#blocked`

### The Slow-Query Monitor: pull, don't be pushed
- Naive design: the monitor pushes alerts to the orchestrator, one runner per alert. The trigger rate is outside your control: a hundred alerts means a hundred runners, many on the same problem.
- Fix 1: queue the alerts and pull once a day; a grouping runner groups related alerts, reads existing slow-query tickets to drop duplicates, and files one ticket per group. Fix 2: if the database host already stores slow queries (e.g. PlanetScale's API), pull from the API and drop the queue entirely.
- The grouping runner also gives a verdict per group: severe or mild (can change as tables grow). The orchestrator only triggers fixes for severe tickets without a PR.
- The course project plants work for this: the decomposer prompt forbids indexing `purchases.created_at` and `courses.instructor_id`, so revenue reports become full table scans. Same shape works for logs, errors, performance monitoring.
- Wiki: `wiki/sf-slow-query.html#naive`, `#pull`, `#severity`

### Prototyping: the third verdict
- Builds on the explore step's two verdicts (complex → comment, leave to a human; simple → implement runner). Some requests are visual and need something to look at: a third verdict, "prototype needed".
- A prototype runner builds it, ideally deploys it, saves the code as a draft PR labelled so nobody merges it, and comments a link on the ticket.
- The loop: the human reacts, comments and tags the agent; the orchestrator starts a new run with the existing prototype and every comment as its history. A run never waits for a human. A human can also tag an issue "needs prototype" directly: if an agent can trigger a workflow, a human probably needs a route in too.
- Non-technical people can build prototypes with no local environment, just reacting. "What they're shipping is more like a very detailed spec than working code." It still goes through proper review, grilling or a Wayfinder map.
- The ⓘ on "Explore the feature request" opens a panel on how explore works (section 05 task): batch via `agent:explore`, group, verify per group with subagents (browser, screenshots, files and lines), one PR-style comment plus a verdict per issue. It's read-only by construction (no write token; a separate apply step posts) and the prompt warns about prompt injection from public issues. Wiki: `wiki/sf-explore.html`.
- Wiki: `wiki/sf-prototyping.html#third-verdict`, `#loop`, `#non-technical`

### How each part feeds the factory
- The factory runs AFK and calls you when it needs you. Its triggers are the accelerators; Wayfinder, though taught as a brake, is really an accelerator too: a way to push more work through.
- The skill names three brakes, each from an earlier part: automated checks (feedback loops, which a well-designed codebase makes possible), automated review and human review. What human review catches becomes new automated checks and sharper automated review.
- Underneath: HITL work with one agent builds the trust that lets you step away, and the shared domain language runs through review, codebase design, Wayfinder and human–agent communication in the factory.
- Wiki: `wiki/sf-wrapping-up.html#feeds`
