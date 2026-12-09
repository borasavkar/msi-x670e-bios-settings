/* ==========================================================================
   MSI X670E BIOS Rehberi — Uygulama Mantığı
   Mod 1: Güncelleme Sonrası Adım Adım Checklist (Varsayılan)
   Mod 2: Tüm BIOS Ayarları Referansı (Aranabilir + Daraltılabilir Gruplar)
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.BIOS_DATA;
  const SETTINGS = DATA.settings.map((s, i) => ({ ...s, id: i }));
  const COLLAPSIBLE_SET = new Set(DATA.collapsibleGroups || []);

  const CHECKLIST_ITEMS = SETTINGS
    .filter((s) => Boolean(s.checklist))
    .sort((a, b) => a.checklist.step - b.checklist.step);

  const PHASE1_ITEMS = CHECKLIST_ITEMS.filter((s) => s.checklist.phase === 1);
  const PHASE2_ITEMS = CHECKLIST_ITEMS.filter((s) => s.checklist.phase === 2);

  /* -------- LocalStorage Anahtarları -------- */
  const LS_THEME = "bios-theme";
  const LS_CHECKS = "bios-checks-v2";
  const LS_NOTES = "bios-user-notes-v1";

  /* -------- Öncelik & Eylem Meta -------- */
  const PRIO = {
    critical: { label: "Değiştir", icon: "🔴", order: 0 },
    optional: { label: "Tercih",   icon: "🟡", order: 1 },
    keep:     { label: "Koru",     icon: "🟢", order: 2 },
    info:     { label: "Bilgi",    icon: "⚪", order: 3 },
  };

  const ACTION_META = {
    change: { label: "Değiştir",     icon: "🔴", cls: "act-change" },
    verify: { label: "Kontrol Et",   icon: "🔍", cls: "act-verify" },
    tune:   { label: "Faz 2 · Test", icon: "🧪", cls: "act-tune" },
  };

  /* -------- Menü İkonları -------- */
  const MENU_ICON = {
    "EZ Mode": "🖥️",
    "OC": "🚀",
    "Settings": "⚙️",
    "Hardware Monitor": "🌡️",
  };
  const ROOT_ORDER = ["EZ Mode", "OC", "Settings", "Hardware Monitor"];

  /* -------- Durum -------- */
  const state = {
    mode: "checklist",     // "checklist" | "reference"
    q: "",
    cfilter: "all",        // "all" | "remaining" | "change" | "phase2"
    priority: "all",       // "all" | "critical" | "optional" | "keep" | "info"
    menu: null,            // { root, sub? }
    checked: loadChecks(), // { [key]: true }
    notes: loadNotes(),    // { biosVer, biosDate, coVal, custom }
    expandedGroups: {},    // { [groupPath]: boolean }
    resetArmed: false,
  };

  /* -------- DOM -------- */
  const $ = (id) => document.getElementById(id);
  const els = {
    appLayout: $("appLayout"),
    modeTabs: $("modeTabs"),
    tabProgressPill: $("tabProgressPill"),
    search: $("search"),
    searchClear: $("searchClear"),
    checklistFilters: $("checklistFilters"),
    priorityFilters: $("priorityFilters"),
    checklistView: $("checklistView"),
    referenceView: $("referenceView"),

    // Sistem & rehberler
    sysCard: $("sysCard"),
    preGuideBody: $("preGuideBody"),
    postGuideBody: $("postGuideBody"),

    // İlerleme & notlar
    progressText: $("progressText"),
    progressFill: $("progressFill"),
    progressBarWrap: $("progressBarWrap"),
    resetChecks: $("resetChecks"),
    notesToggle: $("notesToggle"),
    notesDrawer: $("notesDrawer"),
    noteBiosVer: $("noteBiosVer"),
    noteBiosDate: $("noteBiosDate"),
    noteCoVal: $("noteCoVal"),
    noteCustom: $("noteCustom"),
    notesSavedMsg: $("notesSavedMsg"),

    // Checklist sonuçları
    checklistFilterStatus: $("checklistFilterStatus"),
    checklistFilterReset: $("checklistFilterReset"),
    checklistResults: $("checklistResults"),
    checklistEmpty: $("checklistEmpty"),
    checklistEmptyEmoji: $("checklistEmptyEmoji"),
    checklistEmptyText: $("checklistEmptyText"),
    checklistShowAllBtn: $("checklistShowAllBtn"),
    searchInRefBtn: $("searchInRefBtn"),
    f10Banner: $("f10Banner"),

    // Referans sonuçları
    results: $("results"),
    empty: $("empty"),
    stats: $("stats"),
    resultCount: $("resultCount"),
    resetAll: $("resetAll"),
    emptyReset: $("emptyReset"),
    menuTree: $("menuTree"),
    sidebar: $("sidebar"),
    scrim: $("scrim"),
    menuToggle: $("menuToggle"),
    sidebarClose: $("sidebarClose"),

    // Tema, Modal, Yukarı çık
    themeToggle: $("themeToggle"),
    modal: $("modal"),
    modalBody: $("modalBody"),
    modalClose: $("modalClose"),
    modalBackdrop: $("modalBackdrop"),
    toTop: $("toTop"),
  };

  /* -------- Depolama Yardımcıları -------- */
  function loadChecks() {
    try {
      const raw = localStorage.getItem(LS_CHECKS);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }
  function saveChecks() {
    try { localStorage.setItem(LS_CHECKS, JSON.stringify(state.checked)); } catch (_) {}
  }

  function loadNotes() {
    try {
      const raw = localStorage.getItem(LS_NOTES);
      return raw ? JSON.parse(raw) : { biosVer: "", biosDate: "", coVal: "", custom: "" };
    } catch (_) {
      return { biosVer: "", biosDate: "", coVal: "", custom: "" };
    }
  }
  function saveNotes() {
    try { localStorage.setItem(LS_NOTES, JSON.stringify(state.notes)); } catch (_) {}
  }

  /* -------- Metin & Arama Yardımcıları -------- */
  const norm = (s) =>
    (s == null ? "" : String(s))
      .toLocaleLowerCase("tr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const esc = (s) =>
    (s == null ? "" : String(s)).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));

  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pathStr = (menu) => menu.join(" › ");

  function highlight(text) {
    const safe = esc(text);
    const q = state.q.trim();
    if (!q) return safe;
    try {
      const words = q.split(/\s+/).filter(Boolean).map(escRe);
      if (!words.length) return safe;
      const re = new RegExp("(" + words.join("|") + ")", "gi");
      return safe.replace(re, "<mark>$1</mark>");
    } catch (_) {
      return safe;
    }
  }

  function matchesSearch(s) {
    const q = norm(state.q.trim());
    if (!q) return true;
    const searchKey = s.checklist ? s.checklist.searchKey : "";
    const hay = norm([s.name, pathStr(s.menu), s.desc, s.detail, s.rec, s.current, searchKey].join("   "));
    return q.split(/\s+/).every((w) => hay.indexOf(w) !== -1);
  }

  function matchesPriority(s) {
    return state.priority === "all" || s.priority === state.priority;
  }

  function matchesMenu(s) {
    if (!state.menu) return true;
    if (s.menu[0] !== state.menu.root) return false;
    if (state.menu.sub && s.menu[1] !== state.menu.sub) return false;
    return true;
  }

  function filteredReference() {
    return SETTINGS.filter((s) => matchesSearch(s) && matchesPriority(s) && matchesMenu(s));
  }

  /* -------- Sistem Özeti & Rehberler -------- */
  function renderSysAndGuides() {
    const y = DATA.system;
    const rows = [
      ["Anakart", y.board],
      ["İşlemci", y.cpu],
      ["Bellek", y.ram],
      ["Ekran Kartı", y.gpu],
      ["Soğutma", y.cooler],
      ["BIOS", y.bios],
      ["Depolama", y.storage],
      ["Kullanım", y.usage],
    ];
    els.sysCard.innerHTML =
      '<dl class="sys-grid">' +
      rows.map(([k, v]) => `<div class="sys-item"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") +
      "</dl>";

    const renderGuideItems = (arr) =>
      (arr || [])
        .map(
          (g) => `<div class="guide-card">
            <div class="guide-card-title"><span>${esc(g.icon)}</span> ${esc(g.title)}</div>
            <p class="guide-card-text">${esc(g.text)}</p>
          </div>`
        )
        .join("");

    els.preGuideBody.innerHTML = renderGuideItems(DATA.guides && DATA.guides.preUpdate);
    els.postGuideBody.innerHTML = renderGuideItems(DATA.guides && DATA.guides.postUpdate);
  }

  /* -------- Kişisel Notlar -------- */
  function initNotesUI() {
    els.noteBiosVer.value = state.notes.biosVer || "";
    els.noteBiosDate.value = state.notes.biosDate || "";
    els.noteCoVal.value = state.notes.coVal || "";
    els.noteCustom.value = state.notes.custom || "";
    updateNotesButtonBadge();
  }

  function updateNotesButtonBadge() {
    const ver = (state.notes.biosVer || "").trim();
    const co = (state.notes.coVal || "").trim();
    if (ver || co) {
      const parts = [];
      if (ver) parts.push(ver);
      if (co) parts.push("CO " + co);
      els.notesToggle.textContent = "📝 " + parts.join(" · ");
      els.notesToggle.classList.add("has-note");
    } else {
      els.notesToggle.textContent = "📝 Sürüm Notum";
      els.notesToggle.classList.remove("has-note");
    }
  }

  /* -------- İlerleme Çubuğu -------- */
  function updateProgressUI() {
    const total = PHASE1_ITEMS.length;
    const done = PHASE1_ITEMS.filter((s) => Boolean(state.checked[s.checklist.key])).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    els.tabProgressPill.textContent = done === total ? `${done}/${total} ✓` : `${done}/${total}`;
    els.tabProgressPill.classList.toggle("is-complete", done === total);

    els.progressFill.style.width = pct + "%";
    els.progressFill.classList.toggle("is-complete", done === total);
    els.progressBarWrap.setAttribute("aria-valuenow", String(pct));

    if (done === 0) {
      els.progressText.innerHTML = `<b>0 / ${total}</b> Faz 1 adımı tamamlandı — BIOS'ta yaptıkça kutucuklara dokun`;
    } else if (done === total) {
      els.progressText.innerHTML = `🎉 <b>${done} / ${total}</b> Faz 1 adımı tamamlandı! Şimdi <kbd>F10</kbd> ile kaydedip çıkabilirsin.`;
    } else {
      els.progressText.innerHTML = `<b>${done} / ${total}</b> Faz 1 adımı tamamlandı (%${pct}) · Kalan: <b>${total - done}</b>`;
    }

    // Filtre çipi sayılarını güncelle (iç DOM düğümlerini bozmadan)
    const changeCount = PHASE1_ITEMS.filter((s) => s.checklist.action === "change").length;
    const remCount = total - done;
    els.checklistFilters.querySelectorAll(".chip").forEach((btn) => {
      const f = btn.dataset.cfilter;
      const lbl = btn.querySelector(".chip-label") || btn;
      if (f === "all") lbl.textContent = `Faz 1: Tümü (${total})`;
      else if (f === "remaining") lbl.textContent = `Kalanlar (${remCount})`;
      else if (f === "change") lbl.textContent = `🔴 Değiştirilecek (${changeCount})`;
      else if (f === "phase2") lbl.textContent = `Faz 2 İnce Ayar (${PHASE2_ITEMS.length})`;
      btn.classList.toggle("is-active", state.cfilter === f);
    });
  }

  /* -------- Ortak Kart Parçaları -------- */
  function crumbHtml(menu) {
    return (
      '<div class="crumbs">' +
      menu
        .map(
          (m, i) =>
            (i ? '<span class="crumb-sep">›</span>' : "") +
            `<span class="crumb ${i === 0 ? "root" : ""}">${i === 0 ? (MENU_ICON[m] || "") + " " : ""}${highlight(m)}</span>`
        )
        .join("") +
      "</div>"
    );
  }

  function valuesHtml(s, isChecklist) {
    const cur = s.current && s.current !== "—" ? s.current : null;
    const curLabel = isChecklist ? "Varsayılan" : "Varsayılan";
    let html = '<div class="values">';
    if (cur) {
      html += `<div class="val"><span class="val-label">${curLabel}</span><span class="val-chip">${highlight(cur)}</span></div>`;
      html += '<span class="val-arrow">→</span>';
    }
    html += `<div class="val"><span class="val-label">Ayarla</span><span class="val-chip rec">${highlight(s.rec)}</span></div>`;
    html += "</div>";
    return html;
  }

  /* -------- MOD 1: Checklist Render -------- */
  function filteredChecklist() {
    const hasQuery = Boolean(state.q.trim());
    return CHECKLIST_ITEMS.filter((s) => {
      const c = s.checklist;
      if (!matchesSearch(s)) return false;

      if (state.cfilter === "phase2") return c.phase === 2;
      if (state.cfilter === "remaining") return c.phase === 1 && !state.checked[c.key];
      if (state.cfilter === "change") return c.phase === 1 && c.action === "change";
      // "all" seçiliyken: arama varsa Faz 1 + Faz 2'de ara, arama yoksa sadece Faz 1 göster
      return hasQuery ? true : c.phase === 1;
    });
  }

  function checklistCardHtml(s) {
    const c = s.checklist;
    const isDone = Boolean(state.checked[c.key]);
    const act = ACTION_META[c.action] || ACTION_META.change;
    const coNote =
      c.key === "curve-optimizer" && (state.notes.coVal || "").trim()
        ? `<div class="personal-co-pill">📌 Kayıtlı stabil değerin: <strong>${esc(state.notes.coVal.trim())}</strong></div>`
        : "";

    return `<article class="card check-card ${act.cls} ${isDone ? "is-done" : ""}" data-id="${s.id}" data-ckey="${esc(c.key)}">
      <button type="button" class="check-box-btn" data-toggle-key="${esc(c.key)}"
              aria-pressed="${isDone}" aria-label="${esc(s.name)} tamamlandı işareti">
        <span class="check-box">${isDone ? "✓" : ""}</span>
      </button>
      <div class="check-body" tabindex="0" role="button" aria-label="${esc(s.name)} detaylarını aç">
        <div class="card-head">
          <div class="card-title-wrap">
            <span class="step-num">#${c.step}</span>
            <span class="card-name">${highlight(s.name)}</span>
          </div>
          <span class="badge ${act.cls}">${act.icon} ${act.label}</span>
        </div>
        <div class="meta-row">
          ${crumbHtml(s.menu)}
          ${c.searchKey ? `<span class="ctrlf-pill" title="MSI BIOS'ta Ctrl+F ile arat">⌨️ Ctrl+F: <code>${highlight(c.searchKey)}</code></span>` : ""}
        </div>
        ${valuesHtml(s, true)}
        ${coNote}
        ${s.desc && s.desc !== "—" ? `<div class="card-desc">${highlight(s.desc)}</div>` : ""}
        ${s.detail ? `<div class="detail-hint">💡 Neden &amp; nasıl yapılır? (Dokun)</div>` : ""}
      </div>
    </article>`;
  }

  function updateChecklistBar(shownCount) {
    if (!els.checklistFilterStatus) return;
    const total = PHASE1_ITEMS.length;
    const done = PHASE1_ITEMS.filter((s) => Boolean(state.checked[s.checklist.key])).length;
    const verifyCount = total - PHASE1_ITEMS.filter((s) => s.checklist.action === "change").length;
    const hasFilter = Boolean(state.q.trim() || state.cfilter !== "all");

    let msg = "";
    if (state.cfilter === "remaining") {
      msg =
        done === 0
          ? `<b>${shownCount}</b> kalan adım gösteriliyor (henüz işaretlenmiş adım yok)`
          : `<b>${shownCount}</b> tamamlanmamış adım gösteriliyor (<b>${done}</b> tamamlanan gizlendi)`;
    } else if (state.cfilter === "change") {
      msg = `<b>${shownCount}</b> değeri değiştirilecek ayar gösteriliyor (${verifyCount} kontrol adımı gizlendi)`;
    } else if (state.cfilter === "phase2") {
      msg = `🧪 <b>${shownCount}</b> Faz 2 isteğe bağlı ince ayar gösteriliyor`;
    } else {
      msg = `<b>${shownCount}</b> Faz 1 kurulum adımı (BIOS sırasıyla) gösteriliyor`;
    }
    if (state.q.trim()) msg += ` · Arama: <b>"${esc(state.q.trim())}"</b>`;

    els.checklistFilterStatus.innerHTML = msg;
    if (els.checklistFilterReset) els.checklistFilterReset.hidden = !hasFilter;
  }

  function renderChecklist() {
    updateProgressUI();
    const list = filteredChecklist();
    updateChecklistBar(list.length);

    if (!list.length) {
      els.checklistResults.innerHTML = "";
      els.checklistEmpty.hidden = false;
      els.f10Banner.hidden = true;

      if (state.q.trim()) {
        const refMatches = SETTINGS.filter(matchesSearch).length;
        els.checklistEmptyEmoji.textContent = "🔎";
        els.checklistEmptyText.textContent = `"${state.q.trim()}" güncelleme checklist'inde bulunamadı.`;
        els.checklistShowAllBtn.textContent = "Aramayı Temizle";
        if (refMatches > 0) {
          els.searchInRefBtn.hidden = false;
          els.searchInRefBtn.textContent = `📚 Tüm BIOS Referansında Göster (${refMatches} sonuç)`;
        } else {
          els.searchInRefBtn.hidden = true;
        }
      } else {
        els.checklistEmptyEmoji.textContent = "🎉";
        els.checklistEmptyText.textContent = "Kalan adım yok — tüm Faz 1 ayarları tamamlandı!";
        els.checklistShowAllBtn.textContent = "Tüm Adımları Göster";
        els.searchInRefBtn.hidden = true;
      }
      return;
    }

    els.checklistEmpty.hidden = true;
    els.f10Banner.hidden = state.cfilter === "phase2";

    // Bölüm bazlı grupla
    const groups = [];
    const gmap = {};
    list.forEach((s) => {
      const sec = s.checklist.section;
      if (!gmap[sec]) {
        gmap[sec] = { title: sec, items: [] };
        groups.push(gmap[sec]);
      }
      gmap[sec].items.push(s);
    });

    let html = groups
      .map((g) => {
        const doneInGroup = g.items.filter((i) => state.checked[i.checklist.key]).length;
        const allGroupDone = doneInGroup === g.items.length;
        return `<section class="group-block">
          <div class="group-title">
            <span>${esc(g.title)}</span>
            <span class="gt-count ${allGroupDone ? "is-complete" : ""}">${doneInGroup} / ${g.items.length}</span>
          </div>
          <div class="card-list">${g.items.map(checklistCardHtml).join("")}</div>
        </section>`;
      })
      .join("");

    // Faz 1 görünümündeyken en altta Faz 2 geçiş kartı göster
    if (!state.q.trim() && state.cfilter === "all" && PHASE2_ITEMS.length) {
      html += `<div class="phase2-teaser">
        <div>
          <strong>🧪 Faz 2 — İsteğe Bağlı İnce Ayarlar (${PHASE2_ITEMS.length} ayar)</strong>
          <p>High-Efficiency Mode (Tighter), Boost Override (+100/+200 MHz) ve ASPM sorun giderme ayarları — Faz 1 ile sistem açılıp stabil çalıştıktan sonra bak.</p>
        </div>
        <button type="button" class="btn-ghost" data-jump-phase2="1">Faz 2'yi Göster →</button>
      </div>`;
    }

    els.checklistResults.innerHTML = html;
  }

  function toggleCheck(key) {
    if (!key) return;
    if (state.checked[key]) delete state.checked[key];
    else state.checked[key] = true;
    saveChecks();
    render();
  }

  /* -------- MOD 2: Tüm BIOS Referansı Render -------- */
  function renderStats() {
    const counts = { all: SETTINGS.length, critical: 0, optional: 0, keep: 0 };
    SETTINGS.forEach((s) => {
      if (s.priority in counts) counts[s.priority]++;
    });
    const cards = [
      { key: "all", cls: "s-all", num: counts.all, label: "Toplam Kayıt" },
      { key: "critical", cls: "s-crit", num: counts.critical, label: "Değiştirilecek" },
      { key: "optional", cls: "s-opt", num: counts.optional, label: "Tercih / Faz 2" },
      { key: "keep", cls: "s-keep", num: counts.keep, label: "Korunacak / Auto" },
    ];
    els.stats.innerHTML = cards
      .map(
        (c) =>
          `<button class="stat ${c.cls} ${state.priority === c.key ? "is-active" : ""}" data-priority="${c.key}">
             <div class="stat-num">${c.num}</div><div class="stat-label">${c.label}</div>
           </button>`
      )
      .join("");
    els.stats.querySelectorAll(".stat").forEach((b) =>
      b.addEventListener("click", () => setPriority(b.dataset.priority))
    );
  }

  function buildTree() {
    const roots = [];
    const rootMap = {};
    SETTINGS.forEach((s) => {
      const r = s.menu[0];
      if (!rootMap[r]) {
        rootMap[r] = { name: r, count: 0, subs: [], subMap: {} };
        roots.push(rootMap[r]);
      }
      rootMap[r].count++;
      const sub = s.menu[1];
      if (sub) {
        if (!rootMap[r].subMap[sub]) {
          rootMap[r].subMap[sub] = { name: sub, count: 0 };
          rootMap[r].subs.push(rootMap[r].subMap[sub]);
        }
        rootMap[r].subMap[sub].count++;
      }
    });
    roots.sort(
      (a, b) =>
        ROOT_ORDER.indexOf(a.name) +
        100 * (ROOT_ORDER.indexOf(a.name) < 0) -
        (ROOT_ORDER.indexOf(b.name) + 100 * (ROOT_ORDER.indexOf(b.name) < 0))
    );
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
      })
    );
  }

  function refCardHtml(s) {
    const p = PRIO[s.priority];
    const c = s.checklist;
    const checkTag = c
      ? `<span class="in-checklist-tag">${c.phase === 1 ? `⚡ Checklist #${c.step}` : `🧪 Faz 2`}</span>`
      : "";
    return `<article class="card p-${s.priority}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)} detayları">
      <div class="card-head">
        <div class="card-title-wrap">
          <div class="card-name">${highlight(s.name)}</div>
          ${checkTag}
        </div>
        <span class="badge p-${s.priority}">${p.icon} ${p.label}</span>
      </div>
      ${crumbHtml(s.menu)}
      ${valuesHtml(s, false)}
      ${s.desc && s.desc !== "—" ? `<div class="card-desc">${highlight(s.desc)}</div>` : ""}
      ${s.detail ? `<div class="detail-hint">💡 Detaylı açıklama için dokun</div>` : ""}
    </article>`;
  }

  function renderReference() {
    const list = filteredReference();
    const active = Boolean(state.q || state.priority !== "all" || state.menu);
    let ctx = "";
    if (state.menu) ctx = ` · <b>${esc(state.menu.sub || state.menu.root)}</b>`;
    els.resultCount.innerHTML = `<b>${list.length}</b> ayar gösteriliyor${ctx}`;
    els.resetAll.hidden = !active;

    els.priorityFilters.querySelectorAll(".chip").forEach((c) =>
      c.classList.toggle("is-active", c.dataset.priority === state.priority)
    );
    els.stats.querySelectorAll(".stat").forEach((c) =>
      c.classList.toggle("is-active", c.dataset.priority === state.priority)
    );

    if (!list.length) {
      els.results.innerHTML = "";
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    const groups = [];
    const gmap = {};
    list.forEach((s) => {
      const key = pathStr(s.menu);
      if (!gmap[key]) {
        gmap[key] = { key, menu: s.menu, items: [] };
        groups.push(gmap[key]);
      }
      gmap[key].items.push(s);
    });

    const forceExpand = Boolean(state.q.trim() || state.priority !== "all" || (state.menu && state.menu.sub));

    els.results.innerHTML = groups
      .map((g) => {
        const rootIcon = MENU_ICON[g.menu[0]] || "📁";
        const pathTail = g.menu.length > 1 ? `<span class="gt-path">${esc(g.menu.slice(1).join(" › "))}</span>` : "";
        const isCollapsible = COLLAPSIBLE_SET.has(g.key) && !forceExpand;
        const isExpanded = !isCollapsible || Boolean(state.expandedGroups[g.key]);

        if (isCollapsible && !isExpanded) {
          return `<section class="group-block is-collapsed" data-gkey="${esc(g.key)}">
            <button type="button" class="group-collapse-btn" data-toggle-group="${esc(g.key)}">
              <span class="gt-icon">${rootIcon}</span>
              <span>${esc(g.menu[0])}</span>
              ${pathTail}
              <span class="collapse-note">Dokunulmayacak (Auto) ${g.items.length} ayar · Göster ▾</span>
            </button>
          </section>`;
        }

        return `<section class="group-block" data-gkey="${esc(g.key)}">
          <div class="group-title">
            <span class="gt-icon">${rootIcon}</span>
            <span>${esc(g.menu[0])}</span>
            ${pathTail}
            ${isCollapsible ? `<button type="button" class="link-btn group-hide-btn" data-toggle-group="${esc(g.key)}">Gizle ▴</button>` : ""}
            <span class="gt-count">${g.items.length}</span>
          </div>
          <div class="card-list">${g.items.map(refCardHtml).join("")}</div>
        </section>`;
      })
      .join("");

    els.results.querySelectorAll("[data-toggle-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggleGroup;
        state.expandedGroups[k] = !state.expandedGroups[k];
        renderReference();
      });
    });

    els.results.querySelectorAll(".card").forEach((c) => {
      const open = () => openModal(+c.dataset.id);
      c.addEventListener("click", open);
      c.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* -------- Ana Render & Sekme Geçişi -------- */
  function setMode(mode) {
    state.mode = mode;
    els.appLayout.dataset.mode = mode;

    const isChecklist = mode === "checklist";
    els.checklistView.hidden = !isChecklist;
    els.referenceView.hidden = isChecklist;
    els.checklistFilters.hidden = !isChecklist;
    els.priorityFilters.hidden = isChecklist;
    els.sidebar.hidden = isChecklist;
    els.menuToggle.hidden = isChecklist;

    els.modeTabs.querySelectorAll(".mode-tab").forEach((t) => {
      const active = t.dataset.mode === mode;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    render();
  }

  function render() {
    updateProgressUI();
    if (state.mode === "checklist") {
      renderChecklist();
    } else {
      renderReference();
    }
  }

  /* -------- Modal -------- */
  function crumbHtmlPlain(menu) {
    return (
      '<div class="crumbs">' +
      menu
        .map(
          (m, i) =>
            (i ? '<span class="crumb-sep">›</span>' : "") +
            `<span class="crumb ${i === 0 ? "root" : ""}">${i === 0 ? (MENU_ICON[m] || "") + " " : ""}${esc(m)}</span>`
        )
        .join("") +
      "</div>"
    );
  }

  function openModal(id) {
    const s = SETTINGS[id];
    if (!s) return;
    const p = PRIO[s.priority];
    const c = s.checklist;
    const cur = s.current && s.current !== "—" ? s.current : null;
    const isDone = c ? Boolean(state.checked[c.key]) : false;

    const modalCheckBtn = c
      ? `<button type="button" class="modal-check-action ${isDone ? "is-done" : ""}" id="modalToggleCheck" data-ckey="${esc(c.key)}">
           ${isDone ? "✓ Tamamlandı (Geri Al)" : "☐ Bu Adımı Tamamlandı İşaretle"}
         </button>`
      : "";

    els.modalBody.innerHTML = `
      <div class="card-head" style="align-items:center">
        <div class="modal-name" id="modalTitle">${c ? `<span class="step-num">#${c.step}</span> ` : ""}${esc(s.name)}</div>
      </div>
      <div class="modal-badges">
        <span class="badge p-${s.priority}">${p.icon} ${p.label}</span>
        ${c && c.searchKey ? `<span class="ctrlf-pill">⌨️ BIOS Ctrl+F: <code>${esc(c.searchKey)}</code></span>` : ""}
      </div>
      <div class="modal-crumbs">${crumbHtmlPlain(s.menu)}</div>
      <div class="modal-values">
        <div class="values" style="margin-top:0">
          ${cur ? `<div class="val"><span class="val-label">Fabrika Varsayılanı</span><span class="val-chip">${esc(cur)}</span></div><span class="val-arrow">→</span>` : ""}
          <div class="val"><span class="val-label">Önerilen Değer</span><span class="val-chip rec">${esc(s.rec)}</span></div>
        </div>
      </div>
      ${s.desc && s.desc !== "—" ? `<div class="modal-section-label">Ne işe yarar?</div><div class="modal-desc">${esc(s.desc)}</div>` : ""}
      ${s.detail ? `<div class="modal-section-label">Neden &amp; Nasıl Yapılır?</div><div class="modal-detail">${esc(s.detail)}</div>` : ""}
      ${modalCheckBtn}
    `;
    els.modalBody.parentElement.className = "modal-card p-" + s.priority;
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";

    const mBtn = $("modalToggleCheck");
    if (mBtn) {
      mBtn.addEventListener("click", () => {
        toggleCheck(mBtn.dataset.ckey);
        closeModal();
      });
    }
    els.modalClose.focus();
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.style.overflow = "";
  }

  /* -------- Filtre Eylemleri -------- */
  function setPriority(p) {
    state.priority = state.priority === p && p !== "all" ? "all" : p;
    renderReference();
  }
  function setMenu(m) {
    state.menu = m;
    renderTree();
    renderReference();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function resetAll() {
    state.q = "";
    state.priority = "all";
    state.menu = null;
    state.cfilter = "all";
    els.search.value = "";
    els.searchClear.hidden = true;
    renderTree();
    render();
  }

  /* -------- Sidebar (Mobil) -------- */
  function openSidebar() {
    els.sidebar.classList.add("open");
    els.scrim.hidden = false;
  }
  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.scrim.hidden = true;
  }

  /* -------- Tema -------- */
  function initTheme() {
    const saved = localStorage.getItem(LS_THEME);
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
    localStorage.setItem(LS_THEME, next);
    applyTheme(next);
  }

  /* -------- Olaylar (Event Delegation ile %100 dayanıklı) -------- */
  els.modeTabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-mode]");
    if (tab) setMode(tab.dataset.mode);
  });

  let searchTimer;
  els.search.addEventListener("input", (e) => {
    els.searchClear.hidden = !e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = e.target.value;
      render();
    }, 80);
  });
  els.searchClear.addEventListener("click", () => {
    els.search.value = "";
    state.q = "";
    els.searchClear.hidden = true;
    els.search.focus();
    render();
  });

  els.checklistFilters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cfilter]");
    if (!chip) return;
    state.cfilter = chip.dataset.cfilter;
    renderChecklist();
  });

  if (els.checklistFilterReset) {
    els.checklistFilterReset.addEventListener("click", () => {
      state.cfilter = "all";
      state.q = "";
      els.search.value = "";
      els.searchClear.hidden = true;
      renderChecklist();
    });
  }

  els.checklistResults.addEventListener("click", (e) => {
    const checkBtn = e.target.closest("[data-toggle-key]");
    if (checkBtn) {
      e.stopPropagation();
      toggleCheck(checkBtn.dataset.toggleKey);
      return;
    }
    const jumpBtn = e.target.closest("[data-jump-phase2]");
    if (jumpBtn) {
      state.cfilter = "phase2";
      renderChecklist();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const card = e.target.closest(".check-card");
    if (card) openModal(+card.dataset.id);
  });

  els.checklistResults.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("[data-toggle-key]") || e.target.closest("[data-jump-phase2]")) return;
    const card = e.target.closest(".check-card");
    if (card) {
      e.preventDefault();
      openModal(+card.dataset.id);
    }
  });

  els.priorityFilters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-priority]");
    if (chip) setPriority(chip.dataset.priority);
  });

  els.checklistShowAllBtn.addEventListener("click", () => {
    if (state.q.trim()) {
      els.search.value = "";
      state.q = "";
      els.searchClear.hidden = true;
    } else {
      state.cfilter = "all";
    }
    renderChecklist();
  });

  els.searchInRefBtn.addEventListener("click", () => {
    state.priority = "all";
    state.menu = null;
    renderTree();
    setMode("reference");
  });

  // 2 dokunuşlu sıfırlama (mobil tarayıcılarda confirm() engeline takılmaz)
  let resetArmTimer;
  els.resetChecks.addEventListener("click", () => {
    const hasAny = Object.keys(state.checked).length > 0;
    if (!hasAny) {
      els.resetChecks.textContent = "✓ Zaten Sıfır";
      clearTimeout(resetArmTimer);
      resetArmTimer = setTimeout(() => {
        els.resetChecks.textContent = "🔄 Yeni Güncelleme (Sıfırla)";
      }, 1600);
      return;
    }
    if (!state.resetArmed) {
      state.resetArmed = true;
      els.resetChecks.textContent = "❗ Emin misin? Tekrar Dokun";
      els.resetChecks.classList.add("is-armed");
      clearTimeout(resetArmTimer);
      resetArmTimer = setTimeout(() => {
        state.resetArmed = false;
        els.resetChecks.textContent = "🔄 Yeni Güncelleme (Sıfırla)";
        els.resetChecks.classList.remove("is-armed");
      }, 3200);
    } else {
      state.resetArmed = false;
      clearTimeout(resetArmTimer);
      state.checked = {};
      saveChecks();
      els.resetChecks.textContent = "🔄 Yeni Güncelleme (Sıfırla)";
      els.resetChecks.classList.remove("is-armed");
      if (state.cfilter === "remaining") state.cfilter = "all";
      render();
    }
  });

  // Not çekmecesi
  els.notesToggle.addEventListener("click", () => {
    els.notesDrawer.hidden = !els.notesDrawer.hidden;
  });

  let noteSaveTimer;
  [
    [els.noteBiosVer, "biosVer"],
    [els.noteBiosDate, "biosDate"],
    [els.noteCoVal, "coVal"],
    [els.noteCustom, "custom"],
  ].forEach(([inputEl, field]) => {
    inputEl.addEventListener("input", () => {
      state.notes[field] = inputEl.value;
      saveNotes();
      updateNotesButtonBadge();
      els.notesSavedMsg.textContent = "✓ Kaydedildi";
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(() => {
        if (field === "coVal" && state.mode === "checklist") renderChecklist();
      }, 300);
    });
  });

  els.resetAll.addEventListener("click", resetAll);
  els.emptyReset.addEventListener("click", resetAll);

  els.menuToggle.addEventListener("click", openSidebar);
  els.sidebarClose.addEventListener("click", closeSidebar);
  els.scrim.addEventListener("click", closeSidebar);

  els.themeToggle.addEventListener("click", toggleTheme);

  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.modal.hidden) closeModal();
      else closeSidebar();
    }
    const tag = document.activeElement && document.activeElement.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      els.search.focus();
    }
  });

  window.addEventListener("scroll", () => {
    els.toTop.hidden = window.scrollY < 500;
  }, { passive: true });
  els.toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* -------- Başlat -------- */
  initTheme();
  renderSysAndGuides();
  initNotesUI();
  renderStats();
  renderTree();
  setMode("checklist");
})();
