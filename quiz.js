// Renders window.QUIZ = { id, label, title, lede, wiki, questions: [{ q, a, w, why, ref }] }.
// Single-answer: `a` is a string and `w` holds 3 wrong options.
// Select-all-that-apply: `a` is an array of correct options; `a` + `w` make 5 options, scored all-or-nothing.
// `ref` is an anchor in the `wiki` page, rendered as a "Read more" link under the explanation.
// Option order is shuffled deterministically per question, so letters stay stable across reloads.
(function () {
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  // Theme toggle, shared with the index page.
  const root = document.documentElement;
  const saved = store.get("quiz-theme");
  if (saved) root.dataset.theme = saved;
  const themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    store.set("quiz-theme", root.dataset.theme);
  });

  const Q = window.QUIZ;
  if (!Q) return;

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  function shuffle(arr, seed) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0;
      const j = seed % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  document.title = `Quiz · ${Q.title}`;
  document.querySelector(".tag").textContent = `${Q.label} · Quiz`;
  document.querySelector("h1").textContent = Q.title;
  document.querySelector(".lede").innerHTML = fmt(Q.lede);

  const list = document.getElementById("quiz");
  const total = Q.questions.length;
  const isMulti = (item) => Array.isArray(item.a);
  // Spread the single-answer correct option evenly over A–D, then shuffle the distractors around it.
  const singles = Q.questions.filter((item) => !isMulti(item)).length;
  const slots = shuffle(Array.from({ length: singles }, (_, i) => i % 4), hash(Q.id));
  let s = 0;
  Q.questions.forEach((item, i) => {
    const multi = isMulti(item);
    let opts;
    if (multi) {
      opts = shuffle([...item.a.map((t) => ({ t, ok: true })), ...item.w.map((t) => ({ t, ok: false }))], hash(item.q));
    } else {
      opts = shuffle(item.w.map((t) => ({ t, ok: false })), hash(item.q));
      opts.splice(slots[s++], 0, { t: item.a, ok: true });
    }
    const type = multi ? "checkbox" : "radio";
    const more = item.ref && Q.wiki ? ` <a class="more" href="${Q.wiki}#${item.ref}" target="_blank" rel="noopener">Read more →</a>` : "";
    const el = document.createElement("section");
    el.className = multi ? "q multi" : "q";
    el.innerHTML =
      `<div class="n">Question ${i + 1} of ${total}${multi ? ` <span class="kind">Select all that apply</span>` : ""}<span class="verdict"></span></div>` +
      `<p class="stem">${fmt(item.q)}</p>` +
      opts.map((o, k) =>
        `<label class="opt" data-ok="${o.ok}"><input type="${type}" name="q${i}" value="${k}">` +
        `<span class="l">${"ABCDE"[k]}</span><span>${fmt(o.t)}</span></label>`).join("") +
      `<div class="why"><b>Why:</b> ${fmt(item.why)}${more}</div>`;
    list.appendChild(el);
  });

  const count = document.querySelector(".top .count");
  const bar = document.querySelector(".bar");
  const submit = document.getElementById("submit");
  const retake = document.getElementById("retake");
  const missed = document.getElementById("missed");
  const hint = document.getElementById("hint");
  const score = document.getElementById("score");
  let graded = false;

  function answered() { return [...list.querySelectorAll(".q")].filter((q) => q.querySelector("input:checked")).length; }
  function update() {
    const n = answered();
    if (!graded) count.textContent = `${n} / ${total} answered`;
    bar.style.width = `${(n / total) * 100}%`;
    hint.textContent = !graded && n < total ? `${total - n} unanswered (they count as wrong)` : "";
  }
  list.addEventListener("change", update);

  submit.addEventListener("click", () => {
    let right = 0;
    list.querySelectorAll(".q").forEach((q) => {
      const any = q.querySelector("input:checked");
      let ok = true;
      q.querySelectorAll(".opt").forEach((o) => {
        const correct = o.dataset.ok === "true";
        const chosen = o.querySelector("input").checked;
        if (correct) o.classList.add("right");
        else if (chosen) o.classList.add("wrong");
        if (correct !== chosen) ok = false;
      });
      if (ok) right++;
      q.classList.add(ok ? "ok" : "miss");
      q.querySelector(".verdict").textContent = ok ? "Correct" : any ? "Incorrect" : "Unanswered";
      q.querySelectorAll("input").forEach((inp) => (inp.disabled = true));
    });
    graded = true;
    list.classList.add("graded");
    const pct = Math.round((right / total) * 100);
    const verdict = pct >= 90 ? "Excellent. You know this material cold."
      : pct >= 75 ? "Solid. Read the explanations for the ones you missed."
      : pct >= 50 ? "Partial grasp. Worth rereading the page, then retaking."
      : "Reread the page before retaking.";
    score.innerHTML = `<div class="big">${right}<small> / ${total} · ${pct}%</small></div><p>${verdict}</p>`;
    score.classList.add("show");
    count.textContent = `Score ${right} / ${total}`;
    // Best scores are stored as { right, total }; a stale total (the quiz changed size) is overwritten.
    const best = store.get(`quiz-best-${Q.id}`);
    if (!best || typeof best !== "object" || best.total !== total || right > best.right) store.set(`quiz-best-${Q.id}`, { right, total });
    submit.hidden = true; retake.hidden = false; missed.hidden = right === total;
    update();
    score.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  missed.addEventListener("click", () => {
    const on = list.classList.toggle("only-missed");
    missed.textContent = on ? "Show all questions" : "Show only missed";
  });

  retake.addEventListener("click", () => {
    graded = false;
    list.classList.remove("graded", "only-missed");
    list.querySelectorAll(".q").forEach((q) => {
      q.classList.remove("ok", "miss");
      q.querySelectorAll(".opt").forEach((o) => o.classList.remove("right", "wrong"));
      q.querySelectorAll("input").forEach((inp) => { inp.disabled = false; inp.checked = false; });
    });
    score.classList.remove("show");
    submit.hidden = false; retake.hidden = true; missed.hidden = true;
    missed.textContent = "Show only missed";
    update();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  update();
})();
