### Software Factories (title)
- The course: Software Factories cohort by Matt Pocock (AI Hero). Two halves: working well with one agent, then turning that into a factory that runs AFK.
- Six sections, bottom-up: each layer is what the next one depends on.
- Wiki: `wiki/index.html`

### Section 01 · Working with one agent
- The foundation: how a single agent session actually works and where it breaks down.
- Wiki: `wiki/concepts.html`, `wiki/fundamentals.html`

### Anatomy of an agent
- Four parts: model (engine, text in/text out), harness (Claude Code, Codex, Pi), environment (file system, git, tests, docs). "Agent" is just the name for a model harnessed in an environment.
- Only the harness and environment hold state. The model forgets everything between requests, and the harness forgets everything when you clear.
- Everyone reaches for the newest model, but you can't train your own. The leverage is the harness and especially the environment, which is what most of the course is about.
- Wiki: `wiki/concepts.html` §1, §6

### Smart zone, dumb zone
- Attention relationships grow quadratically: 1k tokens is about 1M relationships, 100k tokens about 10B. The model gets worse at finding what matters.
- The consensus at recording time was that the dumb zone starts around 150k tokens (up from 100–120k an edition earlier). It's a slope, not a cliff: a signal to plan your exit.
- Starting context: a default Claude Code config sat at ~23k tokens before any work (mostly MCP tools). Pruned, it was 6.6k. `permissions.deny` removes a tool's definition from the system prompt.
- Wiki: `wiki/concepts.html` §5, `wiki/fundamentals.html` §1–2

### Asset rush vs. grilling
- Baseline: the ratings feature was built with 17 tests in ~75k tokens, and it shipped a critical bug (the DB driver was bundled into the browser). Nobody had checked what to build.
- Plan mode only rushes to a different asset: the plan already names the tables, services and components. That's the implementation in prose.
- `/grill-me` uses a design tree and a frontier, one round at a time, with a recommendation for each question. In the lesson-comments run it caught a contradiction and found a stored XSS hole mid-grill.
- Grill until you share a mental model, execute while the context is warm, clear once committed.
- Wiki: `wiki/fundamentals.html` §6–8

### At every phase boundary: what happens to the context?
- Sessions fall into phases (grill, implement, QA). Between them, decide on purpose. The first "yes" wins.
- Compaction: the session is a primary source and the summary a secondary one, so it's lossy. In the course, 156k became 28k. Give `/compact` a one-sentence instruction.
- `/handoff` writes the summary to a temp file for a different agent, repo or colleague.
- Wiki: `wiki/fundamentals.html` §9–11
