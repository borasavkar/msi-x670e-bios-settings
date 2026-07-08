/* ==========================================================================
   MSI X670E BIOS Rehberi — Uygulama mantığı
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.BIOS_DATA;
  const SETTINGS = DATA.settings.map((s, i) => ({ ...s, id: i }));

  /* -------- Öncelik meta -------- */
  const PRIO = {
    critical: { label: "Değiştir", icon: "🔴", order: 0 },
    optional: { label: "Tercih",   icon: "🟡", order: 1 },
    keep:     { label: "Koru",     icon: "🟢", order: 2 },
    info:     { label: "Bilgi",    icon: "⚪", order: 3 },
  };

  /* -------- Menü ikonları -------- */
  const MENU_ICON = {
    "EZ Mode": "🖥️",
    "OC": "🚀",
    "Settings": "⚙️",
    "Hardware Monitor": "🌡️",
  };
  const ROOT_ORDER = ["EZ Mode", "OC", "Settings", "Hardware Monitor"];

  /* -------- Durum -------- */
  const state = { q: "", priority: "all", menu: null /* {root, sub?} */ };

  /* -------- DOM -------- */
  const $ = (id) => document.getElementById(id);
  const els = {
    search: $("search"), searchClear: $("searchClear"),
    results: $("results"), empty: $("empty"),
    stats: $("stats"), sysCard: $("sysCard"),
    resultCount: $("resultCount"), resetAll: $("resetAll"), emptyReset: $("emptyReset"),
    menuTree: $("menuTree"), sidebar: $("sidebar"), scrim: $("scrim"),
    menuToggle: $("menuToggle"), sidebarClose: $("sidebarClose"),
    themeToggle: $("themeToggle"),
    modal: $("modal"), modalBody: $("modalBody"), modalClose: $("modalClose"), modalBackdrop: $("modalBackdrop"),
    toTop: $("toTop"),
    priorityFilters: $("priorityFilters"),
  };

  /* -------- Yardımcılar -------- */
  const norm = (s) => (s == null ? "" : String(s)).toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "");
  const esc = (s) => (s == null ? "" : String(s)).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pathStr = (menu) => menu.join(" › ");

  function highlight(text) {
    const safe = esc(text);
    const q = state.q.trim();
    if (!q) return safe;
    try {
      const re = new RegExp("(" + escRe(q) + ")", "gi");
      return safe.replace(re, "<mark>$1</mark>");
    } catch (e) { return safe; }
  }

  function matchesSearch(s) {
    const q = norm(state.q.trim());
    if (!q) return true;
    const hay = norm([s.name, pathStr(s.menu), s.desc, s.detail, s.rec, s.current].join("  "));
    // her kelime ayrı ayrı eşleşsin (AND)
    return q.split(/\s+/).every((w) => hay.indexOf(w) !== -1);
  }

  function matchesPriority(s) { return state.priority === "all" || s.priority === state.priority; }
  function matchesMenu(s) {
    if (!state.menu) return true;
    if (s.menu[0] !== state.menu.root) return false;
    if (state.menu.sub && s.menu[1] !== state.menu.sub) return false;
    return true;
  }

  function filtered() { return SETTINGS.filter((s) => matchesSearch(s) && matchesPriority(s) && matchesMenu(s)); }

  /* -------- Sistem kartı -------- */
  function renderSys() {
    const y = DATA.system;
    const rows = [
      ["Anakart", y.board], ["İşlemci", y.cpu], ["Bellek", y.ram], ["Ekran Kartı", y.gpu],
      ["Soğutma", y.cooler], ["BIOS", y.bios], ["Depolama", y.storage], ["Kullanım", y.usage],
    ];
    els.sysCard.innerHTML =
      '<div class="sys-title">🧩 Sistem Özeti <span class="pill">Bu ayarlar bu donanıma göredir</span></div>' +
      '<dl class="sys-grid">' +
      rows.map(([k, v]) => `<div class="sys-item"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") +
      "</dl>";
  }

  /* -------- İstatistik -------- */
  function renderStats() {
    const counts = { all: SETTINGS.length, critical: 0, optional: 0, keep: 0 };
    SETTINGS.forEach((s) => { if (s.priority in counts) counts[s.priority]++; });
    const cards = [
      { key: "all", cls: "s-all", num: counts.all, label: "Toplam Ayar" },
      { key: "critical", cls: "s-crit", num: counts.critical, label: "Değiştirilecek" },
      { key: "optional", cls: "s-opt", num: counts.optional, label: "Tercih / Test" },
      { key: "keep", cls: "s-keep", num: counts.keep, label: "Korunacak" },
    ];
    els.stats.innerHTML = cards.map((c) =>
      `<button class="stat ${c.cls} ${state.priority === c.key ? "is-active" : ""}" data-priority="${c.key}">
         <div class="stat-num">${c.num}</div><div class="stat-label">${c.label}</div>
       </button>`).join("");
    els.stats.querySelectorAll(".stat").forEach((b) =>
      b.addEventListener("click", () => setPriority(b.dataset.priority)));
  }

  /* -------- Menü ağacı -------- */
  function buildTree() {
    const roots = [];
    const rootMap = {};
    SETTINGS.forEach((s) => {
      const r = s.menu[0];
      if (!rootMap[r]) { rootMap[r] = { name: r, count: 0, subs: [], subMap: {} }; roots.push(rootMap[r]); }
      rootMap[r].count++;
      const sub = s.menu[1];
      if (sub) {
        if (!rootMap[r].subMap[sub]) { rootMap[r].subMap[sub] = { name: sub, count: 0 }; rootMap[r].subs.push(rootMap[r].subMap[sub]); }
        rootMap[r].subMap[sub].count++;
      }
    });
    roots.sort((a, b) => (ROOT_ORDER.indexOf(a.name) + 100 * (ROOT_ORDER.indexOf(a.name) < 0)) - (ROOT_ORDER.indexOf(b.name) + 100 * (ROOT_ORDER.indexOf(b.name) < 0)));
    return roots;
  }

  function renderTree() {
    const roots = buildTree();
    let html = `<button class="menu-item ${!state.menu ? "is-active" : ""}" data-root="" data-sub="">
        <span class="mi-icon">📋</span><span class="mi-label">Tüm Ayarlar</span>
        <span class="mi-count">${SETTINGS.length}</span></button>`;

    roots.forEach((r) => {
      const activeRoot = state.menu && state.menu.root === r.name && !state.menu.sub;
      html += `<div class="menu-group">
        <button class="menu-item ${activeRoot ? "is-active" : ""}" data-root="${esc(r.name)}" data-sub="">
          <span class="mi-icon">${MENU_ICON[r.name] || "📁"}</span>
          <span class="mi-label">${esc(r.name)}</span>
          <span class="mi-count">${r.count}</span>
        </button>`;
      if (r.subs.length) {
        html += `<div class="menu-sub">`;
        r.subs.forEach((sub) => {
          const activeSub = state.menu && state.menu.root === r.name && state.menu.sub === sub.name;
          html += `<button class="menu-item ${activeSub ? "is-active" : ""}" data-root="${esc(r.name)}" data-sub="${esc(sub.name)}">
              <span class="mi-icon">↳</span>
              <span class="mi-label">${esc(sub.name)}</span>
              <span class="mi-count">${sub.count}</span>
            </button>`;
        });
        html += `</div>`;
      }
      html += `</div>`;
    });
    els.menuTree.innerHTML = html;
    els.menuTree.querySelectorAll(".menu-item").forEach((b) =>
      b.addEventListener("click", () => {
        const root = b.dataset.root || null;
        const sub = b.dataset.sub || null;
        setMenu(root ? { root, sub: sub || null } : null);
        closeSidebar();
      }));
  }

  /* -------- Kartlar -------- */
  function crumbHtml(menu) {
    return '<div class="crumbs">' + menu.map((m, i) =>
      (i ? '<span class="crumb-sep">›</span>' : "") +
      `<span class="crumb ${i === 0 ? "root" : ""}">${i === 0 ? (MENU_ICON[m] || "") + " " : ""}${highlight(m)}</span>`
    ).join("") + "</div>";
  }

  function valuesHtml(s) {
    const cur = s.current && s.current !== "—" ? s.current : null;
    let html = '<div class="values">';
    if (cur) {
      html += `<div class="val"><span class="val-label">Mevcut</span><span class="val-chip">${highlight(cur)}</span></div>`;
      html += '<span class="val-arrow">→</span>';
    }
    html += `<div class="val"><span class="val-label">Öneri</span><span class="val-chip rec">${highlight(s.rec)}</span></div>`;
    html += "</div>";
    return html;
  }

  function cardHtml(s) {
    const p = PRIO[s.priority];
    return `<article class="card p-${s.priority}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)} detayları">
      <div class="card-head">
        <div class="card-name">${highlight(s.name)}</div>
        <span class="badge p-${s.priority}">${p.icon} ${p.label}</span>
      </div>
      ${crumbHtml(s.menu)}
      ${valuesHtml(s)}
      ${s.desc && s.desc !== "—" ? `<div class="card-desc">${highlight(s.desc)}</div>` : ""}
      ${s.detail ? `<div class="detail-hint">💡 Detaylı açıklama için dokun</div>` : ""}
    </article>`;
  }

  function render() {
    const list = filtered();
    updateResultBar(list.length);

    // aktif filtre vurguları
    els.priorityFilters.querySelectorAll(".chip").forEach((c) =>
      c.classList.toggle("is-active", c.dataset.priority === state.priority));
    els.stats.querySelectorAll(".stat").forEach((c) =>
      c.classList.toggle("is-active", c.dataset.priority === state.priority));

    if (!list.length) {
      els.results.innerHTML = "";
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    // menü yoluna göre grupla (ilk görünme sırasını koru)
    const groups = [];
    const gmap = {};
    list.forEach((s) => {
      const key = pathStr(s.menu);
      if (!gmap[key]) { gmap[key] = { menu: s.menu, items: [] }; groups.push(gmap[key]); }
      gmap[key].items.push(s);
    });

    els.results.innerHTML = groups.map((g) => {
      const rootIcon = MENU_ICON[g.menu[0]] || "📁";
      const pathTail = g.menu.length > 1 ? `<span class="gt-path">${esc(g.menu.slice(1).join(" › "))}</span>` : "";
      return `<section class="group-block" data-key="${esc(pathStr(g.menu))}">
        <div class="group-title">
          <span class="gt-icon">${rootIcon}</span>
          <span>${esc(g.menu[0])}</span>
          ${pathTail}
          <span class="gt-count">${g.items.length}</span>
        </div>
        <div class="card-list">${g.items.map(cardHtml).join("")}</div>
      </section>`;
    }).join("");

    els.results.querySelectorAll(".card").forEach((c) => {
      const open = () => openModal(+c.dataset.id);
      c.addEventListener("click", open);
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  function updateResultBar(n) {
    const active = state.q || state.priority !== "all" || state.menu;
    let ctx = "";
    if (state.menu) ctx = ` · <b>${esc(state.menu.sub || state.menu.root)}</b>`;
    els.resultCount.innerHTML = `<b>${n}</b> ayar gösteriliyor${ctx}`;
    els.resetAll.hidden = !active;
  }

  /* -------- Modal -------- */
  function openModal(id) {
    const s = SETTINGS[id];
    if (!s) return;
    const p = PRIO[s.priority];
    const cur = s.current && s.current !== "—" ? s.current : null;
    els.modalBody.innerHTML = `
      <div class="card-head" style="align-items:center">
        <div class="modal-name">${esc(s.name)}</div>
      </div>
      <div style="margin-top:10px"><span class="badge p-${s.priority}">${p.icon} ${p.label}</span></div>
      <div class="modal-crumbs">${crumbHtmlPlain(s.menu)}</div>
      <div class="modal-values">
        <div class="values" style="margin-top:0">
          ${cur ? `<div class="val"><span class="val-label">Mevcut Değer</span><span class="val-chip">${esc(cur)}</span></div><span class="val-arrow">→</span>` : ""}
          <div class="val"><span class="val-label">Önerilen</span><span class="val-chip rec">${esc(s.rec)}</span></div>
        </div>
      </div>
      ${s.desc && s.desc !== "—" ? `<div class="modal-section-label">Ne işe yarar?</div><div class="modal-desc">${esc(s.desc)}</div>` : ""}
      ${s.detail ? `<div class="modal-section-label">Neden / Detay</div><div class="modal-detail">${esc(s.detail)}</div>` : ""}
    `;
    // modaldaki kartın öncelik rengini ver
    els.modalBody.parentElement.className = "modal-card p-" + s.priority;
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
    els.modalClose.focus();
  }
  function crumbHtmlPlain(menu) {
    return '<div class="crumbs">' + menu.map((m, i) =>
      (i ? '<span class="crumb-sep">›</span>' : "") +
      `<span class="crumb ${i === 0 ? "root" : ""}">${i === 0 ? (MENU_ICON[m] || "") + " " : ""}${esc(m)}</span>`
    ).join("") + "</div>";
  }
  function closeModal() { els.modal.hidden = true; document.body.style.overflow = ""; }

  /* -------- Filtre eylemleri -------- */
  function setPriority(p) { state.priority = state.priority === p && p !== "all" ? "all" : p; render(); }
  function setMenu(m) { state.menu = m; renderTree(); render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function resetAll() {
    state.q = ""; state.priority = "all"; state.menu = null;
    els.search.value = ""; els.searchClear.hidden = true;
    renderTree(); render();
  }

  /* -------- Sidebar (mobil) -------- */
  function openSidebar() { els.sidebar.classList.add("open"); els.scrim.hidden = false; }
  function closeSidebar() { els.sidebar.classList.remove("open"); els.scrim.hidden = true; }

  /* -------- Tema -------- */
  function initTheme() {
    const saved = localStorage.getItem("bios-theme");
    const theme = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    applyTheme(theme);
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeToggle.textContent = theme === "light" ? "☀️" : "🌙";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f6fb" : "#0f1420");
  }
  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("bios-theme", next);
    applyTheme(next);
  }

  /* -------- Olaylar -------- */
  let searchTimer;
  els.search.addEventListener("input", (e) => {
    els.searchClear.hidden = !e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = e.target.value; render(); }, 90);
  });
  els.searchClear.addEventListener("click", () => { els.search.value = ""; state.q = ""; els.searchClear.hidden = true; els.search.focus(); render(); });

  els.priorityFilters.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => setPriority(c.dataset.priority)));

  els.resetAll.addEventListener("click", resetAll);
  els.emptyReset.addEventListener("click", resetAll);

  els.menuToggle.addEventListener("click", openSidebar);
  els.sidebarClose.addEventListener("click", closeSidebar);
  els.scrim.addEventListener("click", closeSidebar);

  els.themeToggle.addEventListener("click", toggleTheme);

  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!els.modal.hidden) closeModal(); else closeSidebar(); }
    // "/" ile aramaya odaklan
    if (e.key === "/" && document.activeElement !== els.search) { e.preventDefault(); els.search.focus(); }
  });

  // Yukarı çık
  window.addEventListener("scroll", () => { els.toTop.hidden = window.scrollY < 500; }, { passive: true });
  els.toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* -------- Başlat -------- */
  initTheme();
  renderSys();
  renderStats();
  renderTree();
  render();
})();
