# Speaker notes · Section 02 · Getting aligned

### Getting aligned (divider)
- Section 1 ended with grill → execute → clear for one session. This section covers what grilling leaves behind, and what to do when the work is too big for one session.
- Path through the section: idea → grilling → map with fog of war → spec → sliced tickets → execution, then when to use which.
- Wiki: `wiki/domain-language.html`, `wiki/wayfinder.html`

### Grilling with docs
- Step 1: `/grill-with-docs` is just two skills layered: `/grilling` (the interview) plus `/domain-modeling`, which challenges your terms and invents edge-case scenarios. When a question is hard to pin down, ask the agent to "do some scenario testing".
- Step 2: it writes `GLOSSARY.md` and ADRs in `docs/adr/` the moment decisions crystallise. Glossary: domain concepts only, each with words to avoid. ADRs: tiny (1–3 sentences), and only when all three hold: hard to reverse, surprising without context, a real trade-off. A decision *not* to do something is often the best ADR.
- Step 3: every other skill reads the glossary, so you and all your skills use the same words. Why it matters: agents invent their own names to save tokens. "Code is the answer with all of the working rubbed out"; ADRs keep the working.
- Step 4: the code is the primary source. Glossary and ADRs are secondary and only fill gaps the code can't explain. Prune them. An agent shouldn't own the glossary without a human in the loop.
- Wiki: `wiki/domain-language.html#grill-with-docs`, `#glossary`, `#adrs`, `#sources`

### Wayfinder: a map with fog of war
- Why: grilling lives in one session and drifts into the dumb zone. Compacting loses information, and splitting by hand means you have to know the shape of the work up front.
- Step 1: the map is one issue (`wayfinder:map`). It is an index of decisions, and each decision ticket is a child issue. Naming the destination comes first (for coding work: a spec). The frontier is the set of open, unblocked, unclaimed tickets. The four ticket types are all on screen: grilling and prototype (with you; a prototype is "grilling with something to look at", kept on a throwaway branch), research (AFK subagent, findings attached to the ticket), task (manual checklist, maybe via `/wizard`).
- Step 2–3: you only see a few decisions ahead. Working a ticket reveals new questions, and new tickets go onto the map until the fog clears. The test for fog vs. ticket is whether you can state the question precisely now, not whether you can answer it. The tickets form a DAG, and maps can reach 50–60 tickets.
- Step 4: never resolve more than one ticket per session (except research). When all are closed, `/to-spec`.
- Wiki: `wiki/wayfinder.html#limits`, `#map`, `#fog`, `#ticket-types`, `#running`

### From loose idea to executed tickets
- Step 1–2: skill chain `/wayfinder` → `/to-spec` → `/to-tickets` → `/implement` (or `/implement-spec`). `/to-spec` doesn't interview you. It synthesises what was decided: problem statement (the why breaks ties), numbered user stories, implementation and testing decisions, out of scope. Course example: about 40k tokens of planning gave 49 user stories. Don't read your own specs unless the grilling took a twisty turn.
- Step 3: tickets are vertical (tracer-bullet) slices, each sized to one smart zone. Agents slice horizontally even when told not to, so a human checks the proposal. In the course, the first proposal was 10 horizontal tickets; the right answer was 5 vertical ones.
- Step 4: clear the planning session, then per ticket: implement, review, close, clear. If it's 50/50, clear rather than compact. The course's five tickets landed at 125k–144k tokens, just under the smart zone.
- Step 5: for neatly scoped work, `/grill-with-docs` goes straight to a spec, skipping the map. Spec and tickets live on the issue tracker. After shipping, close the spec (it's secondary and will drift). Tickets are disposable and the spec is editable, which makes rerouting cheap.
- Wiki: `wiki/wayfinder.html#implementation`, `#spec`, `#slicing`, `#executing`, `#after-the-spec`

### One-shot, grill, or Wayfinder?
- Step 1: tiny diff, quick to review and almost free to retry → one-shot it and align after you see the diff.
- Step 2: otherwise `/grill-with-docs`: align before you build and firm up the domain language.
- Step 3–4: while grilling, ask whether it's bigger than you thought (heading into the dumb zone, more fog than expected). If yes, turn the grilling session into a Wayfinder map and continue from there. If not, keep grilling.
- Wiki: `wiki/wayfinder.html#choosing`
