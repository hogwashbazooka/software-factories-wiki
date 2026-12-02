// Shared chrome and behaviour for every wiki page.
(function () {
  const NAV = [
    { group: "Part 1 · Foundations", items: [
      { id: "concepts", num: "1", title: "Concepts" },
      { id: "fundamentals", num: "2", title: "Fundamentals" },
      { id: "steering", num: "3", title: "Steering" },
    ]},
    { group: "Part 2 · Working with agents", items: [
      { id: "domain-language", num: "4", title: "Domain Language" },
      { id: "wayfinder", num: "5", title: "Wayfinder" },
      { id: "code-review", num: "6", title: "Code Review" },
      { id: "codebase-design", num: "7", title: "Code Base Design" },
      { id: "feedback-loops", num: "8", title: "Feedback Loops" },
    ]},
    { group: "9 · Software Factories · Part One", items: [
      { id: "sf-factory-goal", num: "9.1", title: "Our Factory's Goal" },
      { id: "sf-sandboxing", num: "9.2", title: "Sandboxing the Factory" },
      { id: "sf-secrets", num: "9.3", title: "Secrets & Permissions" },
      { id: "sf-coding-agent", num: "9.4", title: "Your Own Coding Agent" },
      { id: "sf-first-implementer", num: "9.5", title: "Your First Implementer" },
      { id: "sf-build-review", num: "9.6", title: "Splitting Build From Review" },
      { id: "sf-retro-run", num: "9.7", title: "Retro a Run" },
      { id: "sf-explore", num: "9.8", title: "Explore Before You Commit" },
      { id: "sf-chaining", num: "9.9", title: "Chaining the Whole Factory" },
    ]},
    { group: "9 · Software Factories · Part Two", items: [
      { id: "sf-infrastructure", num: "9.10", title: "What Infrastructure?" },
      { id: "sf-choosing-infra", num: "9.11", title: "Choosing Your Infrastructure" },
      { id: "sf-whiteboard", num: "9.12", title: "Whiteboard Your Own Tasks" },
      { id: "sf-improve-architecture", num: "9.13", title: "Improve Codebase Architecture" },
      { id: "sf-ratchet", num: "9.14", title: "The Ratchet" },
      { id: "sf-morning-rebase", num: "9.15", title: "The Morning Rebase" },
      { id: "sf-slow-query", num: "9.16", title: "The Slow-Query Monitor" },
      { id: "sf-prototyping", num: "9.17", title: "Prototyping" },
      { id: "sf-implement-spec", num: "9.18", title: "Implement Spec" },
      { id: "sf-wrapping-up", num: "9.19", title: "Wrapping Up" },
    ]},
    { group: "Reference", items: [
      { id: "skills", num: "/", title: "Skills index" },
      { id: "glossary", num: "A", title: "Glossary" },
      { id: "prompts", num: "›", title: "Prompt library" },
      { id: "literature", num: "¶", title: "Literature" },
      { id: "faq", num: "?", title: "Office hours FAQ" },
    ]},
  ];
  // One quiz per chapter or part. `page` is where its "Test yourself" box goes; `group` is its section on the hub.
  const QUIZZES = [
    { id: "concepts", num: "1", title: "Concepts", page: "concepts", group: "Part 1 · Foundations", blurb: "Agent anatomy, non-determinism, turns, context, the smart zone, statelessness, cost, hallucination, effort, models, subagents" },
    { id: "fundamentals", num: "2", title: "Fundamentals", page: "fundamentals", group: "Part 1 · Foundations", blurb: "Starting context, bloat, exploration, plan mode, grill-execute-clear, compaction, handoff, phase boundaries" },
    { id: "steering", num: "3", title: "Steering", page: "steering", group: "Part 1 · Foundations", blurb: "Context load, push vs point, pointers, skills, navigation pointers, pruning, automatic memory" },
    { id: "domain-language", num: "4", title: "Domain Language", page: "domain-language", group: "Part 2 · Working with agents", blurb: "Glossary, /grill-with-docs, ADRs, sources, pruning, bounded contexts" },
    { id: "wayfinder", num: "5", title: "Wayfinder", page: "wayfinder", group: "Part 2 · Working with agents", blurb: "Limits, maps, fog of war, ticket types, running the map, specs, slicing tickets, executing and rerouting" },
    { id: "code-review", num: "6", title: "Code Review", page: "code-review", group: "Part 2 · Working with agents", blurb: "The pipeline, /implement and /tdd, automated review, human review, /retro" },
    { id: "codebase-design", num: "7", title: "Code Base Design", page: "codebase-design", group: "Part 2 · Working with agents", blurb: "Deep modules, tests, seams, adapters, rescuing a codebase" },
    { id: "feedback-loops", num: "8", title: "Feedback Loops", page: "feedback-loops", group: "Part 2 · Working with agents", blurb: "Determinism, pre-commit, lint rules, mutation testing, data sources, diagnosing bugs" },
    { id: "sf-part-one", num: "9a", title: "Software Factories · Part One", page: "sf-chaining", group: "9 · Software Factories", blurb: "9.1–9.9: sandboxing, secrets, your own agent, implementer, build vs review, retro, explore, chaining" },
    { id: "sf-part-two", num: "9b", title: "Software Factories · Part Two", page: "sf-wrapping-up", group: "9 · Software Factories", blurb: "9.10–9.19: infrastructure, whiteboarding tasks, architecture loop, ratchet, rebase, slow queries, prototyping, implement-spec" },
    { id: "skills", num: "/", title: "Skills", page: "skills", group: "Reference", blurb: "Which skill when, what each hands off, what each deliberately doesn't do" },
    { id: "glossary", num: "A", title: "Glossary", page: "glossary", group: "Reference", blurb: "Telling near-identical terms apart, naming what's happening in a scenario" },
    { id: "prompts", num: "›", title: "Prompts", page: "prompts", group: "Reference", blurb: "Which prompt fits the situation, and what problem each one solves" },
  ];
  NAV.push({ group: "Self-test", items: [
    { id: "self-test", num: "✓", title: "Your progress" },
    ...QUIZZES.map((q) => ({ id: "quiz-" + q.id, num: q.num, title: q.title, quiz: q.id })),
  ]});
  const page = document.body.dataset.page;
  const href = (id) => id + ".html";

  // State lives in sessionStorage only, so nothing outlives the browser session; pages still work without storage.
  const store = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  // Best score per quiz, as { right, total }.
  const best = (id) => {
    const b = store.get("quiz-best-" + id);
    return b && typeof b === "object" && b.total > 0 ? b : null;
  };
  // Every [data-score] element shows its quiz's best score, or its data-empty text.
  function refreshScores() {
    document.querySelectorAll("[data-score]").forEach((el) => {
      const b = best(el.dataset.score);
      el.textContent = b ? (el.dataset.prefix || "") + b.right + " / " + b.total : el.dataset.empty || "";
      el.classList.toggle("done", !!b);
    });
    const sum = document.getElementById("quiz-progress");
    if (sum) {
      const taken = QUIZZES.map((q) => best(q.id)).filter(Boolean);
      const right = taken.reduce((s, b) => s + b.right, 0), total = taken.reduce((s, b) => s + b.total, 0);
      sum.querySelector(".big").textContent = taken.length + " / " + QUIZZES.length;
      sum.querySelector("p").textContent = taken.length
        ? "quizzes taken this session · " + Math.round((right / total) * 100) + "% correct across them (best attempts)"
        : "quizzes taken this session. Pick one below to start.";
      sum.querySelector(".meter i").style.width = (taken.length / QUIZZES.length) * 100 + "%";
    }
  }
  window.SF = { store, best, refreshScores };

  // theme
  const root = document.documentElement;
  const theme = store.get("sf-theme");
  if (theme) root.dataset.theme = theme;
  function toggleTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    store.set("sf-theme", root.dataset.theme);
  }

  // header
  const header = document.createElement("header");
  header.className = "top";
  header.innerHTML =
    '<button class="menu-btn" aria-label="Menu">☰</button>' +
    '<a class="brand" href="concepts.html"><span class="logo">SF</span>Software Factories</a>' +
    '<button class="search-btn" aria-label="Search">⌕ <span class="lbl">Search wiki…</span><kbd>⌘K</kbd></button>' +
    '<button class="theme-btn" title="Toggle theme" aria-label="Toggle theme">◐</button>' +
    '<div class="progress"></div>';
  document.body.prepend(header);
  header.querySelector(".theme-btn").onclick = toggleTheme;

  // sidebar
  const side = document.querySelector(".side");
  const main = document.querySelector("main");
  const sections = [...main.querySelectorAll("h2[id]")].map((h) => {
    const c = h.cloneNode(true);
    c.querySelectorAll(".sec,.anchor").forEach((n) => n.remove());
    return { id: h.id, title: c.textContent.trim() };
  });
  side.innerHTML = NAV.map((g) =>
    "<h6>" + g.group + "</h6>" + g.items.map((it) => {
      const on = it.id === page;
      const badge = it.quiz ? '<span class="badge" data-score="' + it.quiz + '"></span>' : "";
      const subs = on && sections.length > 1;
      const caret = subs ? '<span class="caret" aria-hidden="true">▾</span>' : "";
      let s = '<a href="' + href(it.id) + '"' + (on ? ' class="active"' : "") + (subs ? ' aria-expanded="true"' : "") + '><span class="num">' + it.num + "</span>" + it.title + badge + caret + "</a>";
      if (subs) s += '<div class="sub">' + sections.map((x) => '<a href="#' + x.id + '">' + x.title + "</a>").join("") + "</div>";
      return s;
    }).join("")
  ).join("");
  header.querySelector(".menu-btn").onclick = () => side.classList.toggle("open");
  // Clicking the current chapter collapses or expands its section list. Every page load starts expanded.
  const cur = side.querySelector("a.active[aria-expanded]");
  const setSubs = (open) => {
    cur.setAttribute("aria-expanded", open);
    cur.nextElementSibling.hidden = !open;
  };
  side.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a === cur) {
      e.preventDefault();
      setSubs(cur.getAttribute("aria-expanded") !== "true");
      return;
    }
    side.classList.remove("open");
  });

  // Keep the sidebar where it was on the last page; if the current page's link is out of view there, centre it.
  const saved = store.get("sf-side-scroll");
  if (typeof saved === "number") side.scrollTop = saved;
  const act = side.querySelector("a.active");
  if (act) {
    const box = side.getBoundingClientRect(), r = act.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) side.scrollTop += r.top - box.top - (box.height - r.height) / 2;
  }
  addEventListener("pagehide", () => store.set("sf-side-scroll", side.scrollTop));

  // heading anchors
  main.querySelectorAll("h2[id]").forEach((h) => {
    if (!h.querySelector(".anchor")) h.insertAdjacentHTML("beforeend", ' <a class="anchor" href="#' + h.id + '">#</a>');
  });

  // "Test yourself" box at the end of a page that has a quiz
  const quiz = QUIZZES.find((q) => q.page === page);
  if (quiz) {
    const box = document.createElement("div");
    box.className = "quiz-cta";
    box.innerHTML =
      '<div><b class="t">Test yourself</b><p>Check what stuck with the <i>' + quiz.title + "</i> quiz. " +
      "Every explanation links back to the section that covers it.</p>" +
      '<span class="score-line" data-score="' + quiz.id + '" data-prefix="Your best this session: "></span></div>' +
      '<a class="btn" href="quiz-' + quiz.id + '.html">Take the quiz →</a>';
    const xref = main.querySelector(".xref");
    xref ? xref.before(box) : main.append(box);
  }

  // quiz hub
  const hub = document.getElementById("quiz-cards");
  if (hub) {
    const groups = [...new Set(QUIZZES.map((q) => q.group))];
    hub.innerHTML = groups.map((g) =>
      '<h2 class="hub-h">' + g + '</h2><div class="quiz-cards">' + QUIZZES.filter((q) => q.group === g).map((q) =>
        '<a class="quiz-card" href="quiz-' + q.id + '.html"><span class="num">' + q.num + "</span><div><b>" + q.title + "</b><span>" + q.blurb +
        '</span></div><span class="best" data-score="' + q.id + '" data-prefix="Best " data-empty="Not taken"></span></a>').join("") + "</div>"
    ).join("");
  }
  refreshScores();

  // scroll progress + scrollspy (a quiz page uses the bar for answered questions instead)
  const prog = header.querySelector(".progress");
  if (!document.body.hasAttribute("data-quiz")) addEventListener("scroll", () => {
    const d = document.documentElement;
    const max = d.scrollHeight - d.clientHeight;
    prog.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });
  const subLinks = [...side.querySelectorAll(".sub a")];
  if (subLinks.length) {
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) subLinks.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-15% 0px -75% 0px" });
    main.querySelectorAll("h2[id]").forEach((h) => obs.observe(h));
  }

  // lightbox
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.innerHTML = '<img alt="">';
  document.body.append(lb);
  lb.onclick = () => lb.classList.remove("open");
  main.querySelectorAll("figure img").forEach((img) => (img.onclick = () => {
    lb.querySelector("img").src = img.src;
    lb.querySelector("img").alt = img.alt;
    lb.classList.add("open");
  }));

  // copy buttons on prompts
  main.querySelectorAll(".prompt").forEach((p) => {
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.textContent = "Copy";
    btn.onclick = () => {
      const text = p.querySelector("pre").innerText;
      const done = () => { btn.textContent = "Copied"; setTimeout(() => (btn.textContent = "Copy"), 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done); else done();
    };
    p.querySelector("header").append(btn);
  });

  // citation markers jump to their literature reference
  main.querySelectorAll("sup.cite").forEach((s) => (s.onclick = () => {
    const t = [...main.querySelectorAll(".lit")].find((l) => l.querySelector(".n").textContent === s.textContent);
    if (!t) return;
    t.scrollIntoView({ block: "center", behavior: "smooth" });
    t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash");
  }));

  // search
  const sr = document.createElement("div");
  sr.className = "sr";
  sr.innerHTML = '<div class="sr-box"><input placeholder="Search terms, skills, sections…" aria-label="Search"><div class="sr-list"></div></div>';
  document.body.append(sr);
  const input = sr.querySelector("input"), list = sr.querySelector(".sr-list");
  let sel = 0;
  const idx = window.SEARCH_INDEX || [];
  function render() {
    const q = input.value.trim().toLowerCase();
    if (!q) { list.innerHTML = '<div class="sr-empty">Type to search across all chapters.</div>'; return; }
    const words = q.split(/\s+/);
    const hits = idx.map((e) => {
      const t = e.t.toLowerCase(), x = e.x.toLowerCase();
      if (!words.every((w) => t.includes(w) || x.includes(w))) return null;
      const score = words.reduce((s, w) => s + (t.includes(w) ? 10 : 0) + (t.startsWith(w) ? 5 : 0), 0);
      let snip = "";
      const i = x.indexOf(words[0]);
      if (i >= 0) snip = (i > 40 ? "…" : "") + e.x.slice(Math.max(0, i - 40), i + 90);
      return { e, score, snip };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 30);
    sel = 0;
    list.innerHTML = hits.length
      ? hits.map((h, i) => '<a href="' + h.e.u + '"' + (i === 0 ? ' class="sel"' : "") + "><small>" + h.e.p + "</small>" + h.e.t + (h.snip ? '<span class="snip">' + h.snip.replace(/</g, "&lt;") + "</span>" : "") + "</a>").join("")
      : '<div class="sr-empty">No matches.</div>';
  }
  function open() { sr.classList.add("open"); input.value = ""; render(); setTimeout(() => input.focus(), 0); }
  function close() { sr.classList.remove("open"); }
  header.querySelector(".search-btn").onclick = open;
  sr.onclick = (e) => { if (e.target === sr) close(); };
  input.oninput = render;
  input.onkeydown = (e) => {
    const items = [...list.querySelectorAll("a")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((a, i) => a.classList.toggle("sel", i === sel));
      items[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && items[sel]) { location.href = items[sel].href; close(); }
  };
  list.addEventListener("click", close);
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); sr.classList.contains("open") ? close() : open(); }
    else if (e.key === "Escape") { close(); lb.classList.remove("open"); }
    else if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
  });
})();
