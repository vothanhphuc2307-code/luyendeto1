/* ==========================================================================
   Góc Ôn Thi 12 (KNTT) — Unified Portal Controller
   Syncs view switching, Dark/Light theme, and live progress across Sử 12 & Sinh 12
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "onthi12_portal_theme";
  const VIEW_KEY = "onthi12_portal_view";

  const state = {
    theme: "light",
    view: "home", // 'home' | 'su_ck1' | 'su6' | 'su8' | 'sinh' | 'tin'
    stats: {
      suCk1: { mastered: 0, total: 249, fc: 0, fcTotal: 36 },
      su6: { mastered: 0, total: 60, fc: 0, fcTotal: 24 },
      su8: { mastered: 0, total: 54, fc: 0, fcTotal: 20 },
      bio: { mastered: 0, total: 313, fc: 0, fcTotal: 24 },
      tin: { mastered: 0, total: 65, fc: 0, fcTotal: 24 },
    },
    frameReady: { su: false, bio: false, tin: false },
    pendingSuCmd: null,
    pendingBioCmd: null,
    pendingTinCmd: null,
  };

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
  } catch {}

  const elHome = document.getElementById("portalHome");
  const elStage = document.getElementById("portalStage");
  const frameSu = document.getElementById("frameSu");
  const frameBio = document.getElementById("frameBio");
  const frameTin = document.getElementById("frameTin");

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    postTo(frameSu, { type: "portal:theme", theme: state.theme });
    postTo(frameBio, { type: "portal:theme", theme: state.theme });
    postTo(frameTin, { type: "portal:theme", theme: state.theme });
  }

  function postTo(iframe, payload) {
    try {
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(payload, "*");
      }
    } catch {}
  }

  function readLocalStatsFallback() {
    // Works automatically on http(s):// and same-origin deployments; on file:///, postMessage updates it too!
    try {
      const sck = JSON.parse(localStorage.getItem("su12_ck1_kntt_v1") || "null");
      if (sck) {
        state.stats.suCk1.mastered = Object.keys(sck.mastered || {}).length;
        state.stats.suCk1.fc = Object.keys(sck.fcMastered || {}).length;
      }
      const s6 = JSON.parse(localStorage.getItem("su12_bai6_kntt_v1") || "null");
      if (s6) {
        state.stats.su6.mastered = Object.keys(s6.mastered || {}).length;
        state.stats.su6.fc = Object.keys(s6.fcMastered || {}).length;
      }
      const s8 = JSON.parse(localStorage.getItem("su12_bai8_kntt_v1") || "null");
      if (s8) {
        state.stats.su8.mastered = Object.keys(s8.mastered || {}).length;
        state.stats.su8.fc = Object.keys(s8.fcMastered || {}).length;
      }
      const sb = JSON.parse(localStorage.getItem("bio12_mm_v1") || "null");
      if (sb) {
        state.stats.bio.mastered = Object.keys(sb.mastered || {}).length;
        state.stats.bio.fc = Object.keys(sb.fcMastered || {}).length;
      }
      const st = JSON.parse(localStorage.getItem("tin12_ck1_v1") || "null");
      if (st) {
        state.stats.tin.mastered = Object.keys(st.mastered || {}).length;
        state.stats.tin.fc = Object.keys(st.fcMastered || {}).length;
      }
    } catch {}
    renderStats();
  }

  function renderStats() {
    const s = state.stats;
    const totalM = s.suCk1.mastered + s.su6.mastered + s.su8.mastered + s.bio.mastered + s.tin.mastered;
    const totalQ = s.suCk1.total + s.su6.total + s.su8.total + s.bio.total + s.tin.total;
    const totalFc = s.suCk1.fc + s.su6.fc + s.su8.fc + s.bio.fc + s.tin.fc;
    const totalFcMax = s.suCk1.fcTotal + s.su6.fcTotal + s.su8.fcTotal + s.bio.fcTotal + s.tin.fcTotal;
    const pct = totalQ ? Math.round((totalM / totalQ) * 100) : 0;

    const elPct = document.getElementById("totalPctText");
    const elBar = document.getElementById("totalBarFill");
    const elM = document.getElementById("statTotalMastered");
    const elFc = document.getElementById("statTotalFc");
    if (elPct) elPct.textContent = `${pct}%`;
    if (elBar) elBar.style.width = `${pct}%`;
    if (elM) elM.textContent = `${totalM} / ${totalQ}`;
    if (elFc) elFc.textContent = `${totalFc} / ${totalFcMax}`;

    const pck = document.getElementById("progSuCk1");
    const p6 = document.getElementById("progSu6");
    const p8 = document.getElementById("progSu8");
    const pb = document.getElementById("progBio");
    const pt = document.getElementById("progTin");
    if (pck) pck.textContent = `${s.suCk1.mastered}/${s.suCk1.total} câu`;
    if (p6) p6.textContent = `${s.su6.mastered}/${s.su6.total} câu`;
    if (p8) p8.textContent = `${s.su8.mastered}/${s.su8.total} câu`;
    if (pb) pb.textContent = `${s.bio.mastered}/${s.bio.total} câu`;
    if (pt) pt.textContent = `${s.tin.mastered}/${s.tin.total} câu`;
  }

  function switchView(nextView, subTarget) {
    if (!["home", "su_ck1", "su6", "su8", "sinh", "tin"].includes(nextView)) nextView = "home";
    state.view = nextView;
    try {
      localStorage.setItem(VIEW_KEY, nextView);
    } catch {}

    document.querySelectorAll(".pnav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === nextView);
    });

    if (nextView === "home") {
      document.body.classList.remove("mode-app");
      document.body.classList.add("mode-home");
      elHome.hidden = false;
      elStage.hidden = true;
      postTo(frameSu, { type: "portal:pingStats" });
      postTo(frameBio, { type: "portal:pingStats" });
      postTo(frameTin, { type: "portal:pingStats" });
      readLocalStatsFallback();
      return;
    }

    document.body.classList.remove("mode-home");
    document.body.classList.add("mode-app");
    elHome.hidden = true;
    elStage.hidden = false;

    if (nextView === "su_ck1" || nextView === "su6" || nextView === "su8") {
      frameBio.hidden = true;
      frameTin.hidden = true;
      frameSu.hidden = false;
      const lesson = nextView === "su_ck1" ? "ck1" : nextView === "su8" ? "bai8" : "bai6";
      const cmd = { type: "portal:suNavigate", lesson, tab: subTarget || null };
      if (state.frameReady.su) postTo(frameSu, cmd);
      else state.pendingSuCmd = cmd;
    } else if (nextView === "sinh") {
      frameSu.hidden = true;
      frameTin.hidden = true;
      frameBio.hidden = false;
      const cmd = { type: "portal:bioNavigate", target: subTarget || null };
      if (state.frameReady.bio) postTo(frameBio, cmd);
      else state.pendingBioCmd = cmd;
    } else if (nextView === "tin") {
      frameSu.hidden = true;
      frameBio.hidden = true;
      frameTin.hidden = false;
      const cmd = { type: "portal:tinNavigate", target: subTarget || null };
      if (state.frameReady.tin) postTo(frameTin, cmd);
      else state.pendingTinCmd = cmd;
    }
  }

  // Listen for child readiness & live stats updates
  window.addEventListener("message", (ev) => {
    const d = ev.data;
    if (!d || typeof d !== "object") return;
    if (d.type === "su:ready") {
      state.frameReady.su = true;
      postTo(frameSu, { type: "portal:theme", theme: state.theme });
      if (state.pendingSuCmd) {
        postTo(frameSu, state.pendingSuCmd);
        state.pendingSuCmd = null;
      }
    } else if (d.type === "bio:ready") {
      state.frameReady.bio = true;
      postTo(frameBio, { type: "portal:theme", theme: state.theme });
      if (state.pendingBioCmd) {
        postTo(frameBio, state.pendingBioCmd);
        state.pendingBioCmd = null;
      }
    } else if (d.type === "tin:ready") {
      state.frameReady.tin = true;
      postTo(frameTin, { type: "portal:theme", theme: state.theme });
      if (state.pendingTinCmd) {
        postTo(frameTin, state.pendingTinCmd);
        state.pendingTinCmd = null;
      }
    } else if (d.type === "su:stats") {
      if (d.suCk1) state.stats.suCk1 = d.suCk1;
      if (d.su6) state.stats.su6 = d.su6;
      if (d.su8) state.stats.su8 = d.su8;
      renderStats();
    } else if (d.type === "bio:stats") {
      if (d.bio) state.stats.bio = d.bio;
      renderStats();
    } else if (d.type === "tin:stats") {
      if (d.tin) state.stats.tin = d.tin;
      renderStats();
    }
  });

  // Bind UI controls
  document.getElementById("portalBrandBtn").addEventListener("click", () => switchView("home"));
  document.querySelectorAll(".pnav-btn").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
  });
  document.querySelectorAll("[data-open]").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.open, b.dataset.sub || null));
  });
  document.getElementById("portalThemeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {}
    applyTheme();
  });

  // Initial route via URL hash (#home, #su6, #su8, #sinh, #morgan, #tin) or saved view
  const hash = (window.location.hash || "").replace("#", "").trim().toLowerCase();
  applyTheme();
  readLocalStatsFallback();
  if (hash === "su-ck1" || hash === "su_ck1") switchView("su_ck1");
  else if (hash === "su6") switchView("su6");
  else if (hash === "su8") switchView("su8");
  else if (hash === "sinh") switchView("sinh");
  else if (hash === "morgan") switchView("sinh", "morgan");
  else if (hash === "tin") switchView("tin");
  else if (hash === "home") switchView("home");
  else {
    let savedView = null;
    try {
      const v = localStorage.getItem(VIEW_KEY);
      if (["home", "su_ck1", "su6", "su8", "sinh", "tin"].includes(v)) savedView = v;
      if (!savedView) {
        const bioAuto = JSON.parse(localStorage.getItem("bio12_autosave_v1") || "null");
        if (bioAuto && (bioAuto.activeSession === "pdfdrill" || bioAuto.activeSession === "exam")) {
          savedView = "sinh";
        }
      }
    } catch {}
    switchView(savedView || "home");
  }
})();
