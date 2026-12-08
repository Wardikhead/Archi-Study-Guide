/* ============================================================
   Three Systems, One Question — interactions
   Vanilla JS. No build step, no dependencies, works from file://
   ============================================================ */
(function () {
  "use strict";

  const D = window.SG_DATA;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 2200);
  }

  /* ---------- theme ---------- */
  const themeKey = "sg-theme";
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.innerHTML = t === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>';
    }
  }
  const savedTheme = store.get(themeKey, null);
  applyTheme(savedTheme || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const themeBtn = $("#theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    store.set(themeKey, next);
  });

  /* ---------- mobile nav ---------- */
  const sidebar = $("#sidebar");
  const navToggle = $("#nav-toggle");
  const scrim = $("#scrim");
  function closeNav() { if (sidebar) sidebar.classList.remove("is-open"); if (scrim) scrim.classList.remove("is-open"); }
  if (navToggle) navToggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    if (scrim) scrim.classList.toggle("is-open", open);
  });
  if (scrim) scrim.addEventListener("click", () => { closeNav(); closeDrawer(); });
  $$(".sidebar a[href^='#']").forEach((a) => a.addEventListener("click", closeNav));

  /* ---------- progress ---------- */
  const progressKey = "sg-progress-v1";
  const progress = store.get(progressKey, {});
  const studySections = ["foundations", "mealf", "ela", "fuzzy", "compare", "synthesis", "exam"];
  const ring = $("#progress-ring-fill");
  const ringText = $("#progress-count");
  const topCount = $("#top-progress");

  function paintProgress() {
    const done = studySections.filter((id) => progress[id]).length;
    const total = studySections.length;
    if (ring) {
      const circ = 2 * Math.PI * 18;
      ring.style.strokeDasharray = circ;
      ring.style.strokeDashoffset = circ * (1 - done / total);
    }
    if (ringText) ringText.textContent = done + " / " + total;
    if (topCount) topCount.textContent = done + "/" + total;
    $$(".nav-link[data-nav]").forEach((a) => a.classList.toggle("is-done", !!progress[a.dataset.nav]));
    $$("[data-complete]").forEach((btn) => {
      const id = btn.dataset.complete;
      const section = btn.closest("section");
      const on = !!progress[id];
      btn.textContent = on ? "✓ Section complete" : "Mark section complete";
      if (section) section.classList.toggle("is-complete", on);
    });
  }
  $$("[data-complete]").forEach((btn) => btn.addEventListener("click", () => {
    const id = btn.dataset.complete;
    progress[id] = !progress[id];
    store.set(progressKey, progress);
    paintProgress();
    toast(progress[id] ? "Section marked complete." : "Section reopened.");
  }));
  paintProgress();

  /* ---------- scroll spy ---------- */
  const navLinks = $$(".nav-link[data-nav]");
  const sections = $$("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
      });
    }, { rootMargin: "-25% 0px -65% 0px", threshold: 0 });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- source drawer ---------- */
  const drawer = $("#drawer");
  const drawerBody = $("#drawer-body");
  const drawerTitle = $("#drawer-title");
  const drawerKicker = $("#drawer-kicker");

  function openRef(id) {
    const r = D.refs[id];
    if (!r || !drawer) return;
    drawerKicker.textContent = r.kind + " · " + r.label;
    drawerTitle.textContent = r.title;
    let html = '<div class="d-meta">' + esc(r.label) + " &nbsp;·&nbsp; " + esc(r.page) + "</div>";
    html += '<p class="d-caption">' + esc(r.body) + "</p>";
    if (r.img) {
      html += '<img src="' + esc(r.img) + '" alt="' + esc(r.imgAlt || r.title) + '" loading="lazy">';
    }
    html += '<div class="d-src"><strong>Where to find it</strong><br>' + esc(r.source) + "</div>";
    html += '<div style="margin-top:1rem"><button class="btn small ghost" data-close-drawer>Close</button></div>';
    drawerBody.innerHTML = html;
    drawer.classList.add("is-open");
    if (scrim) scrim.classList.add("is-open");
    drawerBody.scrollTop = 0;
    const closeBtn = $("[data-close-drawer]", drawerBody);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (drawerTitle) drawerTitle.setAttribute("tabindex", "-1");
  }
  function closeDrawer() {
    if (drawer) drawer.classList.remove("is-open");
    if (scrim && !sidebar.classList.contains("is-open")) scrim.classList.remove("is-open");
  }
  const drawerClose = $("#drawer-close");
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);

  document.addEventListener("click", (e) => {
    const cite = e.target.closest(".cite[data-ref], .ref-row[data-ref]");
    if (cite) { e.preventDefault(); openRef(cite.dataset.ref); return; }
    const term = e.target.closest(".term[data-term]");
    if (term) {
      e.preventDefault();
      const t = D.glossary.find((g) => g[0] === term.dataset.term);
      if (t) {
        openRef("doc-compare");
        if (drawerKicker) drawerKicker.textContent = "Glossary";
        if (drawerTitle) drawerTitle.textContent = t[0];
        if (drawerBody) {
          drawerBody.innerHTML = '<p class="d-caption">' + esc(t[1]) + '</p><div class="d-src">Defined in the guide; see the cited section for context. <button class="cite" data-ref="' + esc(t[2]) + '">' + esc((D.refs[t[2]] || {}).label || "source") + "</button></div>";
        }
      }
    }
  });

  /* ---------- search ---------- */
  const overlay = $("#search-overlay");
  const input = $("#search-input");
  const results = $("#search-results");
  let selIndex = 0;
  let currentResults = [];

  function buildSearch() {
    const items = D.search.map(([title, id, kw]) => ({ title, id, kw: kw || "", type: "Section" }));
    D.glossary.forEach(([term, def, ref]) => items.push({ title: term, id: "glossary", kw: def, type: "Term", ref }));
    return items;
  }
  const searchItems = buildSearch();

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add("is-open");
    setTimeout(() => { if (input) { input.value = ""; input.focus(); } }, 30);
    renderSearch("");
  }
  function closeSearch() {
    if (overlay) overlay.classList.remove("is-open");
  }
  function renderSearch(q) {
    if (!results) return;
    const query = q.trim().toLowerCase();
    currentResults = (query
      ? searchItems.filter((it) => (it.title + " " + it.kw).toLowerCase().includes(query))
      : searchItems.slice(0, 10)
    ).slice(0, 14);
    selIndex = 0;
    if (!currentResults.length) {
      results.innerHTML = '<div class="search-empty">No match. Try “fuzzy”, “reward”, “Moodle”, or “effect size”.</div>';
      return;
    }
    results.innerHTML = currentResults.map((it, i) => {
      let title = esc(it.title);
      if (query) {
        const idx = it.title.toLowerCase().indexOf(query);
        if (idx >= 0) {
          title = esc(it.title.slice(0, idx)) + "<mark>" + esc(it.title.slice(idx, idx + query.length)) + "</mark>" + esc(it.title.slice(idx + query.length));
        }
      }
      return '<button class="search-item' + (i === 0 ? " is-sel" : "") + '" data-si="' + i + '"><span class="st">' + esc(it.type) + "</span><span>" + title + "</span></button>";
    }).join("");
    $$(".search-item", results).forEach((btn) => btn.addEventListener("click", () => goSearch(Number(btn.dataset.si))));
  }
  function goSearch(i) {
    const it = currentResults[i];
    if (!it) return;
    closeSearch();
    if (it.type === "Term" && it.ref) {
      openRef(it.ref);
      if (drawerKicker) drawerKicker.textContent = "Glossary";
      if (drawerTitle) drawerTitle.textContent = it.title;
      if (drawerBody) {
        const g = D.glossary.find((x) => x[0] === it.title);
        drawerBody.innerHTML = '<p class="d-caption">' + esc(g ? g[1] : "") + '</p>';
      }
      return;
    }
    const target = document.getElementById(it.id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const searchTrigger = $("#search-trigger");
  if (searchTrigger) searchTrigger.addEventListener("click", openSearch);
  if (input) {
    input.addEventListener("input", () => renderSearch(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!currentResults.length) return;
        selIndex = (selIndex + (e.key === "ArrowDown" ? 1 : -1) + currentResults.length) % currentResults.length;
        $$(".search-item", results).forEach((b, i) => b.classList.toggle("is-sel", i === selIndex));
        const el = $$(".search-item", results)[selIndex];
        if (el) el.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        goSearch(selIndex);
      }
    });
  }
  if (overlay) overlay.addEventListener("click", (e) => { if (e.target === overlay) closeSearch(); });

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
    else if (e.key === "Escape") { closeSearch(); closeDrawer(); closeNav(); }
    else if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); }
  });

  /* ---------- tabs ---------- */
  $$("[data-tabs]").forEach((group) => {
    const tabs = $$(".tab", group);
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
      $$(".tabpanel", group).forEach((p) => { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
    }));
  });

  /* ---------- accordions ---------- */
  $$(".acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      const body = document.getElementById(btn.getAttribute("aria-controls"));
      if (body) body.hidden = open;
    });
  });

  /* ---------- diagrams ---------- */
  function renderDetail(board, nodeId) {
    const key = board.dataset.diagram;
    const data = D.diagrams[key];
    if (!data) return;
    const node = data.nodes[nodeId];
    if (!node) return;
    const panel = $("[data-detail]", board);
    if (!panel) return;
    panel.innerHTML =
      '<div class="d-kicker">' + esc(node.kicker) + "</div>" +
      "<h4>" + esc(node.title) + "</h4>" +
      '<div class="d-body"><p>' + esc(node.body) + "</p>" +
      "<dl>" +
      "<dt>Receives</dt><dd>" + esc(node.receives) + "</dd>" +
      "<dt>Does</dt><dd>" + esc(node.does) + "</dd>" +
      "<dt>Hands on</dt><dd>" + esc(node.hands) + "</dd>" +
      "<dt>Tech</dt><dd>" + esc(node.tech) + "</dd>" +
      "</dl></div>" +
      '<div class="d-ref"><button class="cite" data-ref="' + esc(node.ref) + '">' + esc((D.refs[node.ref] || {}).label || "source") + "</button></div>";
  }

  $$("[data-diagram]").forEach((board) => {
    const key = board.dataset.diagram;
    const data = D.diagrams[key];
    if (!data) return;
    const nodes = $$("[data-node]", board);
    const first = nodes[0];
    if (first) renderDetail(board, first.dataset.node);
    nodes.forEach((n) => {
      n.addEventListener("click", () => {
        nodes.forEach((x) => x.classList.remove("is-active"));
        n.classList.add("is-active");
        renderDetail(board, n.dataset.node);
        stopTrace(board);
      });
    });

    const traceBtn = $("[data-trace-next]", board);
    const prevBtn = $("[data-trace-prev]", board);
    const traceText = $("[data-trace-text]", board);
    const dots = $("[data-trace-dots]", board);
    if (!traceBtn || !data.trace) return;
    let step = -1;
    if (dots) dots.innerHTML = data.trace.map(() => "<i></i>").join("");
    function paintTrace() {
      const t = data.trace[step];
      nodes.forEach((x) => {
        x.classList.toggle("is-active", x.dataset.node === t.node);
        x.classList.toggle("is-dim", x.dataset.node !== t.node);
      });
      renderDetail(board, t.node);
      if (traceText) traceText.textContent = "Step " + (step + 1) + " of " + data.trace.length + " — " + t.text;
      $$("i", dots).forEach((d, i) => d.classList.toggle("on", i <= step));
      traceBtn.textContent = step >= data.trace.length - 1 ? "Restart" : step < 0 ? "Trace the learner" : "Next step";
      if (prevBtn) prevBtn.disabled = step <= 0;
    }
    traceBtn.addEventListener("click", () => {
      step = step >= data.trace.length - 1 ? 0 : step + 1;
      paintTrace();
    });
    if (prevBtn) prevBtn.addEventListener("click", () => {
      if (step > 0) { step--; paintTrace(); }
    });
  });

  function stopTrace(board) {
    $$("[data-node]", board).forEach((x) => x.classList.remove("is-dim"));
    const t = $("[data-trace-text]", board);
    if (t) t.textContent = "";
    const dots = $("[data-trace-dots]", board);
    if (dots) $$("i", dots).forEach((d) => d.classList.remove("on"));
    const btn = $("[data-trace-next]", board);
    if (btn) btn.textContent = "Trace the learner";
  }

  /* ---------- fuzzy demo ---------- */
  const fuzzy = $("#fuzzy-demo");
  if (fuzzy) {
    const plot = $("#fuzzy-plot", fuzzy);
    const range = $("#fuzzy-score", fuzzy);
    const label = $("#fuzzy-score-label", fuzzy);
    const mem = {
      unknown: $('[data-set="unknown"]', fuzzy),
      ik: $('[data-set="ik"]', fuzzy),
      known: $('[data-set="known"]', fuzzy),
      learned: $('[data-set="learned"]', fuzzy)
    };
    const W = 420, H = 170, L = 34, R = 10, T = 12, B = 34;
    const x = (s) => L + (s / 100) * (W - L - R);
    const y = (v) => T + (1 - v) * (H - T - B);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const sets = {
      unknown: (s) => clamp01(1 - s / 50),
      ik: (s) => (s <= 50 ? clamp01(s / 50) : clamp01((88.333 - s) / 38.333)),
      known: (s) => (s <= 50 ? 0 : s <= 88.333 ? clamp01((s - 50) / 38.333) : clamp01((100 - s) / 11.667)),
      learned: (s) => (s <= 88.333 ? 0 : clamp01((s - 88.333) / 11.667))
    };
    function path(fn) {
      let d = "";
      for (let s = 0; s <= 100; s += 1) {
        d += (s === 0 ? "M" : "L") + x(s).toFixed(2) + "," + y(fn(s)).toFixed(2) + " ";
      }
      return d;
    }
    if (plot) {
      let svg = "";
      for (let g = 0; g <= 4; g++) {
        const yy = T + (g / 4) * (H - T - B);
        svg += '<line class="gridline" x1="' + L + '" y1="' + yy + '" x2="' + (W - R) + '" y2="' + yy + '"/>';
        svg += '<text x="' + (L - 5) + '" y="' + (yy + 2.5) + '" text-anchor="end">' + (1 - g / 4).toFixed(1) + "</text>";
      }
      svg += '<line class="axis" x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '"/>';
      [0, 25, 50, 75, 100].forEach((s) => {
        svg += '<text x="' + x(s) + '" y="' + (H - B + 14) + '" text-anchor="middle">' + s + "</text>";
      });
      svg += '<text x="' + (W / 2) + '" y="' + (H - 4) + '" text-anchor="middle" style="letter-spacing:.08em">TEST SCORE / 100</text>';
      svg += '<path class="curve c-unknown" d="' + path(sets.unknown) + '"/>';
      svg += '<path class="curve c-ik" d="' + path(sets.ik) + '"/>';
      svg += '<path class="curve c-known" d="' + path(sets.known) + '"/>';
      svg += '<path class="curve c-learned" d="' + path(sets.learned) + '"/>';
      svg += '<line class="marker" id="fuzzy-marker" x1="0" y1="' + T + '" x2="0" y2="' + (H - B) + '"/>';
      svg += '<circle class="marker-dot" id="fuzzy-dot" cx="0" cy="0" r="3"/>';
      plot.innerHTML = svg;
    }
    function paintFuzzy() {
      const s = Number(range.value);
      if (label) label.textContent = s + " / 100";
      const vals = { unknown: sets.unknown(s), ik: sets.ik(s), known: sets.known(s), learned: sets.learned(s) };
      Object.keys(mem).forEach((k) => {
        const el = mem[k];
        if (!el) return;
        const v = vals[k];
        const mv = $(".mv", el);
        const bar = $(".bar i", el);
        if (mv) mv.textContent = v.toFixed(2);
        if (bar) bar.style.width = (v * 100) + "%";
      });
      const marker = $("#fuzzy-marker", fuzzy);
      const dot = $("#fuzzy-dot", fuzzy);
      if (marker) { marker.setAttribute("x1", x(s)); marker.setAttribute("x2", x(s)); }
      if (dot) {
        dot.setAttribute("cx", x(s));
        const top = Math.max(vals.unknown, vals.ik, vals.known, vals.learned);
        dot.setAttribute("cy", y(top));
      }
    }
    if (range) {
      range.addEventListener("input", paintFuzzy);
      paintFuzzy();
    }
  }

  /* ---------- RL sandbox ---------- */
  const rlBody = $("#rl-body");
  if (rlBody) {
    const strategies = [
      { id: "ped", name: "Pedagogical agent", note: "explains theory", q: 0.5, n: 0 },
      { id: "tech", name: "Technical agent", note: "code + practice", q: 0.5, n: 0 },
      { id: "moodle", name: "Moodle assistant", note: "course data", q: 0.5, n: 0 }
    ];
    const log = $("#rl-log");
    function paintRL() {
      rlBody.innerHTML = strategies.map((s) =>
        "<tr>" +
        '<td><strong style="font-size:.78rem">' + esc(s.name) + '</strong><span style="display:block;color:var(--muted);font-size:.68rem">' + esc(s.note) + "</span></td>" +
        '<td><span class="qval">' + s.q.toFixed(2) + '</span><span class="qbar"><i style="width:' + (s.q * 100) + '%"></i></span><span style="display:block;font-family:var(--mono);font-size:.55rem;color:var(--faint);margin-top:.15rem">n=' + s.n + "</span></td>" +
        '<td><div class="rl-btns">' +
        '<button data-rl="' + s.id + '" data-r="1" aria-label="Positive reward for ' + esc(s.name) + '">+1</button>' +
        '<button data-rl="' + s.id + '" data-r="0" aria-label="Neutral reward for ' + esc(s.name) + '">0</button>' +
        '<button data-rl="' + s.id + '" data-r="-1" aria-label="Negative reward for ' + esc(s.name) + '">−1</button>' +
        "</div></td></tr>"
      ).join("");
    }
    function logLine(text, cls) {
      if (!log) return;
      const p = document.createElement("div");
      if (cls) p.className = cls;
      p.textContent = text;
      log.prepend(p);
      while (log.children.length > 14) log.lastChild.remove();
    }
    rlBody.addEventListener("click", (e) => {
      const b = e.target.closest("[data-rl]");
      if (!b) return;
      const s = strategies.find((x) => x.id === b.dataset.rl);
      if (!s) return;
      const r = Number(b.dataset.r);
      s.n += 1;
      const before = s.q;
      s.q = s.q + (r - s.q) / s.n;
      paintRL();
      logLine((r > 0 ? "+1" : r < 0 ? "−1" : " 0") + "  " + s.name + ":  Q " + before.toFixed(2) + " → " + s.q.toFixed(2) + "  (n=" + s.n + ")", r > 0 ? "pos" : r < 0 ? "neg" : "");
    });
    const reset = $("#rl-reset");
    if (reset) reset.addEventListener("click", () => {
      strategies.forEach((s) => { s.q = 0.5; s.n = 0; });
      paintRL();
      if (log) log.innerHTML = "";
      logLine("Reset. Q = 0.50 for every strategy.", "");
    });
    paintRL();
  }

  /* ---------- comparison focus ---------- */
  $$("[data-focus]").forEach((btn) => btn.addEventListener("click", () => {
    const target = btn.dataset.focus;
    $$("[data-focus]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    $$(".matrix .m-cell").forEach((cell) => {
      const show = target === "all" || cell.dataset.sys === target;
      cell.classList.toggle("is-focus", show && target !== "all");
    });
  }));

  /* ---------- fit finder ---------- */
  const fitCards = $$(".fit-card[data-fit]");
  if (fitCards.length) {
    const out = $("#fit-result");
    function paintFit(i) {
      const f = D.finder[i];
      if (!f || !out) return;
      fitCards.forEach((c, ci) => c.setAttribute("aria-pressed", String(ci === i)));
      out.innerHTML =
        '<div class="eyebrow plain" style="margin-bottom:.4rem">Recommended architecture</div>' +
        "<h4>" + esc(f.pick) + "</h4>" +
        "<p>" + esc(f.why) + "</p>" +
        '<div class="why">Reference: <button class="cite" data-ref="' + esc(f.ref) + '">' + esc((D.refs[f.ref] || {}).label || "source") + "</button></div>";
    }
    fitCards.forEach((c, i) => c.addEventListener("click", () => paintFit(i)));
  }

  /* ---------- quiz ---------- */
  const quizRoot = $("#quiz-widget");
  if (quizRoot) {
    let qi = 0, score = 0, answered = false;
    const answers = [];
    const total = D.quiz.length;
    function renderQuiz() {
      answered = false;
      const q = D.quiz[qi];
      quizRoot.innerHTML =
        '<div class="quiz-top"><div class="quiz-progress">Question ' + (qi + 1) + " of " + total + '</div><div class="quiz-score">Score ' + score + "</div></div>" +
        '<div class="quiz-bar"><i style="width:' + ((qi) / total * 100) + '%"></i></div>' +
        '<div class="quiz-q">' + esc(q.q) + "</div>" +
        '<div class="quiz-opts">' + q.opts.map((o, i) =>
          '<button class="quiz-opt" data-opt="' + i + '"><span class="key">' + String.fromCharCode(65 + i) + "</span><span>" + esc(o) + "</span></button>"
        ).join("") + "</div>" +
        '<div class="quiz-fb" id="quiz-fb" hidden></div>' +
        '<div class="quiz-foot"><span class="quiz-score" id="quiz-foot-note">Choose one answer.</span><button class="btn small accent" id="quiz-next" disabled>Next</button></div>';
      $$(".quiz-opt", quizRoot).forEach((b) => b.addEventListener("click", () => chooseQuiz(Number(b.dataset.opt))));
      const next = $("#quiz-next", quizRoot);
      if (next) next.addEventListener("click", nextQuiz);
    }
    function chooseQuiz(i) {
      if (answered) return;
      answered = true;
      const q = D.quiz[qi];
      const correct = i === q.a;
      if (correct) score++;
      answers[qi] = { chosen: i, correct };
      $$(".quiz-opt", quizRoot).forEach((b) => {
        const bi = Number(b.dataset.opt);
        b.disabled = true;
        if (bi === q.a) b.classList.add("is-correct");
        if (bi === i && !correct) b.classList.add("is-wrong");
      });
      const fb = $("#quiz-fb", quizRoot);
      if (fb) {
        fb.hidden = false;
        fb.innerHTML = "<strong>" + (correct ? "Correct." : "Not quite.") + "</strong> " + esc(q.why) +
          ' <button class="cite" data-ref="' + esc(q.ref) + '">' + esc((D.refs[q.ref] || {}).label || "source") + "</button>";
      }
      const next = $("#quiz-next", quizRoot);
      if (next) { next.disabled = false; next.textContent = qi === total - 1 ? "See result" : "Next"; }
      const note = $("#quiz-foot-note", quizRoot);
      if (note) note.textContent = correct ? "Nice — that is the distinction." : "Read the explanation, then continue.";
    }
    function nextQuiz() {
      if (qi < total - 1) { qi++; renderQuiz(); }
      else renderResult();
    }
    function renderResult() {
      const pct = Math.round((score / total) * 100);
      const wrong = D.quiz.map((q, i) => ({ q, i, a: answers[i] })).filter((x) => x.a && !x.a.correct);
      quizRoot.innerHTML =
        '<div class="quiz-end"><div class="big">' + score + " / " + total + "</div><p>" + pct + "% · " +
        (pct >= 80 ? "Strong. You can defend this." : pct >= 60 ? "Solid base — review the misses." : "Go back through the ledgers and the diagrams.") +
        '</p><button class="btn small accent" id="quiz-retry">Retry the quiz</button></div>' +
        (wrong.length ? '<div class="quiz-review"><div class="eyebrow plain">Review these</div><ul>' +
          wrong.map((x) => "<li><span class=\"no\">MISS</span> " + esc(x.q.q) + " — " + esc(x.q.opts[x.q.a]) + ' <button class="cite" data-ref="' + esc(x.q.ref) + '">' + esc((D.refs[x.q.ref] || {}).label || "source") + "</button></li>").join("") +
          "</ul></div>" : "");
      const retry = $("#quiz-retry", quizRoot);
      if (retry) retry.addEventListener("click", () => { qi = 0; score = 0; answers.length = 0; renderQuiz(); });
    }
    renderQuiz();
  }

  /* ---------- flashcards ---------- */
  const flashRoot = $("#flashcard");
  if (flashRoot) {
    let fi = 0, flipped = false;
    const order = D.flashcards.map((_, i) => i);
    function renderFlash() {
      const card = D.flashcards[order[fi]];
      flashRoot.innerHTML =
        '<div class="flash' + (flipped ? " is-flipped" : "") + '" id="flash-card" tabindex="0" role="button" aria-label="Flashcard. Activate to flip.">' +
        '<div class="flash-inner">' +
        '<div class="flash-face front"><div class="fk">Term ' + (fi + 1) + " / " + order.length + '</div><div class="ft">' + esc(card[0]) + '</div><div class="fh">Click or press Enter to reveal</div></div>' +
        '<div class="flash-face back"><div class="fk">Definition</div><div class="fd">' + esc(card[1]) + "</div>" +
        '<div class="fh"><button class="cite" data-ref="' + esc(card[2]) + '">' + esc((D.refs[card[2]] || {}).label || "source") + "</button></div></div>" +
        "</div></div>" +
        '<div class="flash-controls">' +
        '<button class="btn small ghost" id="flash-prev">← Prev</button>' +
        '<button class="btn small ghost" id="flash-next">Next →</button>' +
        '<button class="btn small ghost" id="flash-shuffle">Shuffle</button>' +
        '<span class="flash-count">' + (fi + 1) + " / " + order.length + "</span>" +
        "</div>";
      const cardEl = $("#flash-card", flashRoot);
      const flip = () => { flipped = !flipped; cardEl.classList.toggle("is-flipped", flipped); };
      cardEl.addEventListener("click", (e) => { if (!e.target.closest(".cite")) flip(); });
      cardEl.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      const prev = $("#flash-prev", flashRoot);
      const next = $("#flash-next", flashRoot);
      const shuffle = $("#flash-shuffle", flashRoot);
      if (prev) prev.addEventListener("click", () => { fi = (fi - 1 + order.length) % order.length; flipped = false; renderFlash(); });
      if (next) next.addEventListener("click", () => { fi = (fi + 1) % order.length; flipped = false; renderFlash(); });
      if (shuffle) shuffle.addEventListener("click", () => {
        for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[order[i], order[j]] = [order[j], order[i]]; }
        fi = 0; flipped = false; renderFlash(); toast("Deck shuffled.");
      });
    }
    renderFlash();
  }

  /* ---------- glossary ---------- */
  const glossaryRoot = $("#glossary-list");
  if (glossaryRoot) {
    glossaryRoot.innerHTML = D.glossary.map(([term, def, ref]) =>
      '<dl class="g-item"><dt>' + esc(term) + '</dt><dd>' + esc(def) +
      ' <button class="cite" data-ref="' + esc(ref) + '">' + esc((D.refs[ref] || {}).label || "source") + "</button></dd></dl>"
    ).join("");
  }

  /* ---------- reference library ---------- */
  const refRoot = $("#ref-list");
  if (refRoot) {
    const order = ["doc-intro", "doc-ch2", "doc-mealf-method", "doc-mealf-results", "doc-ela-method", "doc-ela-results", "doc-fuzzy-method", "doc-fuzzy-results", "doc-mealf-arch", "doc-ela-arch", "doc-fuzzy-arch", "doc-compare", "doc-summary", "doc-rec",
      "fig-2-1", "fig-2-2", "fig-2-3", "fig-2-4", "fig-2-5", "fig-3-1", "fig-3-2", "fig-3-3", "fig-3-4",
      "tab-2-2", "tab-2-5", "tab-2-7", "tab-2-9", "tab-2-10", "tab-2-11", "tab-2-21", "tab-4-1", "tab-4-2", "tab-4-3", "tab-4-4",
      "boumediene", "lopez", "chrysafiadi"];
    refRoot.innerHTML = order.map((id) => {
      const r = D.refs[id];
      if (!r) return "";
      return '<button class="ref-row" data-ref="' + esc(id) + '">' +
        '<span class="rid">' + esc(r.label) + "</span>" +
        '<span class="rt">' + esc(r.title) + "</span>" +
        '<span class="rp">' + esc(r.page) + "</span></button>";
    }).join("");
  }

  /* ---------- inline term tooltips ---------- */
  $$(".term[data-term]").forEach((t) => {
    const g = D.glossary.find((x) => x[0] === t.dataset.term);
    if (g) t.setAttribute("title", g[1]);
  });

  /* ---------- print ---------- */
  const printBtn = $("#print-cheat");
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  /* ---------- year ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
