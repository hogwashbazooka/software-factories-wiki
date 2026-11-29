// Shared chrome for the briefing: top bar, sidebar, heading anchors, prev/next, scroll progress.
// A trimmed copy of ../wiki/wiki.js without search, quizzes or literature citations.
(function () {
  const NAV = [
    { group: "Start here", items: [{ id: "index", num: "◎", title: "The big picture", min: 5 }] },
    { group: "The four themes", items: [
      { id: "context", num: "1", title: "Context", min: 7 },
      { id: "alignment", num: "2", title: "Alignment", min: 10 },
      { id: "quality", num: "3", title: "Quality", min: 12 },
      { id: "factory", num: "4", title: "The factory", min: 12 },
    ]},
    { group: "Take it home", items: [
      { id: "adopt", num: "5", title: "What we'd adopt", min: 5 },
      { id: "cheat-sheet", num: "A", title: "Cheat sheet" },
    ]},
  ];
  const page = document.body.dataset.page;
  const href = (id) => id + ".html";

  // theme (sessionStorage only; pages still work without storage)
  const store = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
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
    '<a class="brand" href="index.html"><span class="logo">SF</span>Software Factories · Briefing</a>' +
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

  // previous / next, in sidebar order
  const flat = NAV.flatMap((g) => g.items);
  const i = flat.findIndex((it) => it.id === page);
  if (i >= 0) {
    const link = (it, dir) => it
      ? '<a href="' + href(it.id) + '"' + (dir === "next" ? ' style="text-align:right"' : "") + "><small>" + (dir === "next" ? "Next →" : "← Previous") + "</small>" + it.num + " · " + it.title + "</a>"
      : "<span style=\"flex:1\"></span>";
    const x = document.createElement("div");
    x.className = "xref";
    x.innerHTML = link(flat[i - 1], "prev") + link(flat[i + 1], "next");
    main.append(x);
  }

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
})();
