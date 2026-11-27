// Shared chrome and behaviour for every wiki page.
(function () {
  const NAV = [
    { group: "Start here", items: [{ id: "index", num: "◎", title: "Overview & workflow" }] },
    { group: "Part 1 · Working with agents", items: [
      { id: "domain-language", num: "1", title: "Domain Language" },
      { id: "wayfinder", num: "2", title: "Wayfinder" },
      { id: "code-review", num: "3", title: "Code Review" },
      { id: "codebase-design", num: "4", title: "Code Base Design" },
      { id: "feedback-loops", num: "5", title: "Feedback Loops" },
    ]},
    { group: "6 · Software Factories · Part One", items: [
      { id: "sf-factory-goal", num: "6.1", title: "Our Factory's Goal" },
      { id: "sf-sandboxing", num: "6.2", title: "Sandboxing the Factory" },
      { id: "sf-secrets", num: "6.3", title: "Secrets & Permissions" },
      { id: "sf-coding-agent", num: "6.4", title: "Your Own Coding Agent" },
      { id: "sf-first-implementer", num: "6.5", title: "Your First Implementer" },
      { id: "sf-build-review", num: "6.6", title: "Splitting Build From Review" },
      { id: "sf-retro-run", num: "6.7", title: "Retro a Run" },
      { id: "sf-explore", num: "6.8", title: "Explore Before You Commit" },
      { id: "sf-chaining", num: "6.9", title: "Chaining the Whole Factory" },
    ]},
    { group: "6 · Software Factories · Part Two", items: [
      { id: "sf-infrastructure", num: "6.10", title: "What Infrastructure?" },
      { id: "sf-choosing-infra", num: "6.11", title: "Choosing Your Infrastructure" },
      { id: "sf-whiteboard", num: "6.12", title: "Whiteboard Your Own Tasks" },
      { id: "sf-improve-architecture", num: "6.13", title: "Improve Codebase Architecture" },
      { id: "sf-ratchet", num: "6.14", title: "The Ratchet" },
      { id: "sf-morning-rebase", num: "6.15", title: "The Morning Rebase" },
      { id: "sf-slow-query", num: "6.16", title: "The Slow-Query Monitor" },
      { id: "sf-prototyping", num: "6.17", title: "Prototyping" },
      { id: "sf-implement-spec", num: "6.18", title: "Implement Spec" },
      { id: "sf-wrapping-up", num: "6.19", title: "Wrapping Up" },
    ]},
    { group: "Reference", items: [
      { id: "skills", num: "/", title: "Skills index" },
      { id: "glossary", num: "A", title: "Glossary" },
      { id: "prompts", num: "›", title: "Prompt library" },
      { id: "literature", num: "¶", title: "Literature" },
      { id: "faq", num: "?", title: "Office hours FAQ" },
    ]},
  ];
  const page = document.body.dataset.page;
  const href = (id) => (id === "index" ? "index.html" : id + ".html");

  // theme (stored per viewer, page still works without storage)
  const root = document.documentElement;
  try { const t = localStorage.getItem("sf-theme"); if (t) root.dataset.theme = t; } catch (e) {}
  function toggleTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("sf-theme", root.dataset.theme); } catch (e) {}
  }

  // header
  const header = document.createElement("header");
  header.className = "top";
  header.innerHTML =
    '<button class="menu-btn" aria-label="Menu">☰</button>' +
    '<a class="brand" href="index.html"><span class="logo">SF</span>Software Factories</a>' +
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
      let s = '<a href="' + href(it.id) + '"' + (on ? ' class="active"' : "") + '><span class="num">' + it.num + "</span>" + it.title + "</a>";
      if (on && sections.length > 1) s += '<div class="sub">' + sections.map((x) => '<a href="#' + x.id + '">' + x.title + "</a>").join("") + "</div>";
      return s;
    }).join("")
  ).join("");
  header.querySelector(".menu-btn").onclick = () => side.classList.toggle("open");
  side.addEventListener("click", (e) => { if (e.target.closest("a")) side.classList.remove("open"); });

  // heading anchors
  main.querySelectorAll("h2[id]").forEach((h) => {
    if (!h.querySelector(".anchor")) h.insertAdjacentHTML("beforeend", ' <a class="anchor" href="#' + h.id + '">#</a>');
  });

  // scroll progress + scrollspy
  const prog = header.querySelector(".progress");
  addEventListener("scroll", () => {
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
