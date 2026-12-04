# Slide-deck brief (shared by every section author)

## The deck
A ~30–45 min HTML slideshow walking an **experienced developer with a lot of AI / agentic-coding experience** through the Software Factories course notes in `wiki/`. Goal: he leaves with an end-to-end mental model of the course, and the presenter hears his opinion along the way (the presenter handles the conversation; the deck contains **no discussion questions**).

Six sections, in this order:
1. Working with one agent: DONE, see `slides/prototype-section-1.html`
2. Getting aligned before coding
3. Shaping the environment
4. The review pipeline
5. The factory
6. Factory patterns

Excluded entirely: infrastructure, sandboxing, secrets/PATs, choosing orchestrator/runner, swapping coding agents. Skip basics an experienced AI developer already knows.

## The reference: copy it, don't reinvent it
`slides/prototype-section-1.html` is the style reference **and** the shell. Read all of it before you start.

- Copy it to your own draft file (named in your task). Keep the `<head>`, `<style>`, the hidden arrowhead `<svg>`, and the `<script>` **unchanged**. Replace everything inside `<div class="stage">` with: one section divider slide plus your content slides.
- **Do not edit the CSS.** Use only the existing classes:
  - text: `t-label` (small caps heading), `t-big` (serif 26px), `t-box` (box text 19px), `t-sub` (muted 16px), `t-cap` (italic caption 17px), `t-mono`, `yes`, `no`
  - shapes: `box` (neutral), `box-sage` (good / the recommended path), `box-ink` (structure / container), `box-acc` (emphasis / the key point), `box-bad` (dashed accent: failure / anti-pattern)
  - lines: `arrow` (muted, arrowhead), `arrow-acc` (accent arrowhead), `axis`, `grid`, `mark` (dashed accent line), `curve`
  - fills: `zone-smart`, `zone-dumb`, `bar`, `bar-good`, `dot-model`, `dot-harness`, `dot-env`
  - Inline `style="fill:var(--sage)"`-type overrides for a text colour are OK, sparingly, and only with the existing CSS variables.
  - If you truly cannot do without a new class, add it in a block marked `/* section N additions */` at the end of `<style>` and mention it in your report. Prefer not to.
- Every content slide has the same skeleton: `.kicker` ("0N · Section name"), `<h2>` title, `.diagram` containing **one** `<svg viewBox="0 0 1180 470">`, and a `.takeaway` line.
- The divider slide copies the prototype's divider: kicker "Section 0N", `<h1>` section name, and the 6-stop `.roadmap` with **your** section marked `now`.

## Style rules
- **Flow diagrams first.** Every content slide is a diagram of a process, loop, pipeline, decision or structure. No bullet-list slides.
- **Not wordy:** box labels are 1–4 words. Captions are short italic fragments. Titles are ≤ 7 words. One takeaway sentence per slide (≤ 14 words).
- **Not cramped:** at most about 6 boxes per diagram. Leave air. Slide 1.4 in the prototype (the decision tree) is the **upper limit** for density. Minimum font sizes are what the classes give; never shrink text to fit, cut content instead.
- Box geometry used in the prototype: 180×70 boxes, `rx="12"`, 50px gaps holding an `arrow` of the form `M{x+184},{cy} H{nextx-4}`. Reuse it.
- Label arrows where the transition is not obvious (`t-mono` or `t-cap`, small).
- Use `data-step="1..n"` groups to reveal the diagram in a meaningful order (2–5 steps). Step 1 must already make sense on its own.
- Colour semantics: sage = the recommended path / good outcome, accent = key point or failure, ink = containers / structure, neutral `box` = everything else.
- English. Use the course's own vocabulary exactly (grilling, frontier, fog of war, seam, deep module, ratchet, AFK/HITL, verdict…). Check terms against the wiki.
- Content must be **faithful to the wiki**. Don't invent numbers, tools or claims. When in doubt, leave it out.

## Speaker notes
Write `slides/notes-section-N.md` with this structure for each slide (including the divider):

```
### <slide title>
- 2–4 short talking-point bullets (what to say while the steps reveal, any concrete numbers or anecdotes from the wiki worth mentioning)
- Wiki: `wiki/<page>.html#<anchor-if-any>`
```

## Verify by rendering
Render each slide at its final step and **look at the screenshots** (Read the PNG). Fix overlaps, clipped text, text crossing lines, uneven spacing, anything that looks cramped. Command (Git Bash):

```bash
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; [ -f "$E" ] || E="/c/Program Files/Google/Chrome/Application/chrome.exe"
mkdir -p "$TEMP/shots-N"
# hash = #<slide number, 1-based>.<step>, e.g. #3.4 = third slide, step 4
"$E" --headless=new --disable-gpu --hide-scrollbars --window-size=1280,720 --virtual-time-budget=3000 \
  --screenshot="$(cygpath -w "$TEMP/shots-N/s3.png")" "file:///C:/Interad/CODE/software-factories-wiki/slides/<your-file>.html#3.4"
```

Do not commit anything. Don't touch any file other than your own draft and notes files.

## Report back
At most 10 lines: the slide titles with a one-line description of each diagram, what you deliberately left out, and any CSS additions.
