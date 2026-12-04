### Section 03 · Shaping the environment
- Section 1 ended on "your leverage is the environment". This section is how to shape it: what steers the agent, what checks it, and the codebase it works in.
- Three chapters: Steering, Feedback Loops, Code Base Design.
- Wiki: `wiki/steering.html`, `wiki/feedback-loops.html`, `wiki/codebase-design.html`

### The steering map: push or point
- One rule underneath everything: whatever you load up front is re-sent on every request. A turn can hold hundreds of requests. Caching softens the price but doesn't remove the context load (tokens plus attention).
- Push = always in context (AGENTS.md / CLAUDE.md). Second problem: agents can't tell when a pushed rule applies. The PCI DSS example: asked for a chocolate cake recipe, the agent advised considering the security implications of the cake.
- Point = doc plus pointer. The course project's hidden rule (every schema change also updates `scripts/seed.ts`) moved to `docs/database-migrations.md`, with one line in AGENTS.md. A pointer needs a stable path and a "when", worded the way the task presents. Test: making `salesCopy` non-nullable, the agent read the doc on its own and reseeded.
- A skill is the same idea, packaged (agentskills.io): the description is the always-on pointer, and SKILL.md and reference files load on demand. Set `disable-model-invocation: true` and the skill becomes user-invoked: zero context load, but you have to remember it. Navigation pointers ("highways") work the same way, and a stale one is worse than none.
- Wiki: `wiki/steering.html#steering-map`, `#doc-plus-pointer`, `#skills`, `#navigation-pointers`

### Prune every line
- Shared steering files only grow: five lines become 500. Adding feels safe; removing feels like stamping on a colleague's work.
- Three tests per line: single source of truth (duplicates drift, cost context load, and gain false prominence), sediment (dangerous precisely because it was once correct), no-op ("write a detailed commit message": it would anyway). Find no-ops by deleting the line and checking whether behaviour changes.
- What survived in the course project: config-based routing (unregistered routes 404, and agents miss it every time) and the `vi.mock` getter pattern. Predictable triggers (adding a route, writing a test) became skills. Error recovery stayed inline as a small triage table. Final file: 11 lines.
- Same logic for auto-memory: it is auto-sediment, outside the repo and never reviewed. The course recommends turning it off.
- Wiki: `wiki/steering.html#pruning`, `#pruning-in-practice`, `#automatic-memory`

### Determinism first
- Principle: when you can choose between deterministic and non-deterministic, pick determinism. `/retro` used only for its reference material: "for each rule in CODING_STANDARDS.md, delete it or turn it into an automated check".
- Custom checks beyond linters: a 5,000-token file cap (bytes / 4), whose error message tells the agent how to split along seams. A targeted Oxlint rule that bans dynamic strings in `sql.raw` after the agent found a SQL injection in `courses.tsx`. The agent writes these rules cheaply.
- Run checks at commit time, not on every edit (slow, noisy, wastes tokens). Keep the hook under ~3 s. The final hook runs four checks in parallel in under a second: lint-staged (Biome, token cap, Oxlint, Prettier for Markdown), typecheck, boundaries (dependency-cruiser), and modules-have-tests. Tests moved to CI.
- The hook isn't a hard gate: agents can skip it (`HUSKY=0`). CI is the only real hard stop. Mutation testing (Stryker on changed lines) is information for the agent, not a gate.
- Wiki: `wiki/feedback-loops.html#determinism`, `#pre-commit`, `#speed`, `#lint-rules`, `#mutation-testing`

### Deep modules, not shallow ones
- Framing: agents are tactical tornadoes. They produce endless code and never ask whether the codebase is getting worse. Benchmarks measure tactics. The strategic work is yours.
- Depth (Ousterhout) = behaviour a caller can exercise per unit of interface. JSON.parse is the canonical deep module. Leverage goes to callers, locality to maintainers.
- With twelve callers of a shallow module, the agent will eventually call things in the wrong order. With a deep module, every call behaves the same way. The agent only has to hold interfaces, not implementations.
- Tests: given many small functions, the agent tests each one and may miss the flow. Given only a deep module, it has to test the flows you expose. "The interface is the test surface."
- Wiki: `wiki/codebase-design.html#environment`, `#deep-modules`, `#tests`

### Rescuing a codebase
- Find shallow modules with the deletion test: if deleting the module makes the complexity disappear, it was a pass-through, so delete it. If the complexity reappears in every caller, deepen the module instead.
- Seam (Feathers): a point where you can change behaviour without editing the code at that point. Adapter: the concrete thing behind it. A vibe-coded codebase is legacy code: too few seams to test at. The course example: the instructor analytics loader had all its logic inline, and the job was to insert seams so it could be tested.
- Enforce the boundaries deterministically: `/setup-ts-deep-modules` wires in dependency-cruiser, so module internals are reachable only through entry points. That's the "boundaries" check from the previous slide.
- Make it a routine: `/improve-codebase-architecture` (user-invoked) scans for hotspots via git log, produces an HTML report, then grills and calls `/domain-modeling`. Refactors are token-hungry, so route them through spec and tickets.
- Wiki: `wiki/codebase-design.html#seams`, `#rescuing`, `#improve-architecture`
