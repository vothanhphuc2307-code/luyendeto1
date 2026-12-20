/* ==========================================================================
   Sinh học 12 (KNTT) — Bài 8–11 Mendel, Mở Rộng, Giới Tính, Liên Kết & Hoán Vị
   Interactive Genetics Lab + 20-Min 3-Part Exam + 56-Item Bank + Flashcards & Game
   100% Offline-Ready (file:/// compatible, zero external JS dependencies)
   ========================================================================== */
(function () {
  "use strict";

  const RAW_DB = window.BIO12_MM;
  if (!RAW_DB) {
    document.getElementById("mainContent").innerHTML =
      '<div class="container"><div class="card" style="padding:28px"><h2>Lỗi nạp dữ liệu</h2><p>Không tìm thấy <code>data.js</code>. Hãy mở đủ bộ tệp cùng thư mục nhé!</p></div></div>';
    return;
  }

  const PDF_DB = window.BIO12_CK1_PDF || { categories: [], mc: [], tf: [], sa: [], essays: [], exams: [] };
  const MOCK5_DB = window.BIO12_CK1_MOCK5 || { mc: [], tf: [], sa: [], exams: [] };
  const DIAG_MAP = window.BIO12_DIAG_MAP || {};
  const SGK_REFS = window.BIO12_SGK_REFS || {};
  const EXP_MM = window.BIO12_EXPLAIN_MM || {};
  const EXP_PDF = window.BIO12_EXPLAIN_PDF || {};
  const EXP_MC = { ...(EXP_MM.mc || {}), ...(EXP_PDF.mc || {}) };
  const EXP_TF = { ...(EXP_MM.tf || {}), ...(EXP_PDF.tf || {}) };
  const EXP_SA = { ...(EXP_MM.sa || {}), ...(EXP_PDF.sa || {}) };

  const DB = {
    ...RAW_DB,
    categories: [...RAW_DB.categories, ...(PDF_DB.categories || [])],
    mc: [
      ...RAW_DB.mc.map((q) => ({ ...q, source: q.source || "lab" })),
      ...(PDF_DB.mc || []),
      ...(MOCK5_DB.mc || []),
    ].map((q) => ({
      ...q,
      ...(EXP_MC[q.id] || {}),
    })),
    tf: [
      ...RAW_DB.tf.map((q) => ({ ...q, source: q.source || "lab" })),
      ...(PDF_DB.tf || []),
      ...(MOCK5_DB.tf || []),
    ].map((q) => {
      const expQ = EXP_TF[q.id] || {};
      return {
        ...q,
        statements: (q.statements || []).map((st) => {
          const es = expQ[st.key] || {};
          return {
            ...st,
            deepExplanation: es.explanation || st.explanation,
            trapNote: es.trapNote || "",
          };
        }),
      };
    }),
    sa: [
      ...RAW_DB.sa.map((q) => ({ ...q, source: q.source || "lab" })),
      ...(PDF_DB.sa || []),
      ...(MOCK5_DB.sa || []),
    ].map((q) => ({
      ...q,
      ...(EXP_SA[q.id] || {}),
    })),
    essays: [...(PDF_DB.essays || [])],
    exams: [...(MOCK5_DB.exams || []), ...(PDF_DB.exams || []), ...RAW_DB.exams],
  };

  const STORAGE_KEY = "bio12_mm_v1";
  const OPT_LETTERS = ["A", "B", "C", "D"];
  const TF_POINTS = [0, 0.16, 0.4, 0.8, 1.6]; // 0..4 statements correct out of 1.6 pts
  const TF_POINTS_STD = [0, 0.1, 0.25, 0.5, 1.0]; // 0..4 statements correct out of 1.0 pt

  function getExamWeights(ex) {
    if (ex && ex.tf_ids && ex.tf_ids.length === 4 && ex.mc_ids.length === 18 && ex.sa_ids.length === 4) {
      return { mcEach: 0.25, mcTotal: 4.5, tfArr: TF_POINTS_STD, tfEach: 1.0, tfTotal: 4.0, saEach: 0.375, saTotal: 1.5 };
    }
    const mcLen = (ex && ex.mc_ids && ex.mc_ids.length) || 12;
    const saLen = (ex && ex.sa_ids && ex.sa_ids.length) || 4;
    return { mcEach: 4.8 / mcLen, mcTotal: 4.8, tfArr: TF_POINTS, tfEach: 1.6, tfTotal: 3.2, saEach: 2.0 / saLen, saTotal: 2.0 };
  }

  const CAT_MAP = Object.fromEntries(DB.categories.map((c) => [c.id, c]));
  const MC_MAP = Object.fromEntries(DB.mc.map((q) => [q.id, q]));
  const TF_MAP = Object.fromEntries(DB.tf.map((q) => [q.id, q]));
  const SA_MAP = Object.fromEntries(DB.sa.map((q) => [q.id, q]));
  const ES_MAP = Object.fromEntries(DB.essays.map((q) => [q.id, q]));

  const ALL_ITEMS = [
    ...DB.mc.map((q) => ({ type: "mc", id: q.id, cat: q.cat, data: q })),
    ...DB.tf.map((q) => ({ type: "tf", id: q.id, cat: q.cat, data: q })),
    ...DB.sa.map((q) => ({ type: "sa", id: q.id, cat: q.cat, data: q })),
  ];
  const PDF_ITEMS = ALL_ITEMS.filter((x) => (x.data.source || "lab") === "pdf");

  // =========================================================================
  // Persistent Store
  // =========================================================================
  function loadStore() {
    const def = {
      theme: "light",
      mastered: {},
      wrong: {},
      fcMastered: {},
      pdfWrongNotes: {},
      history: [],
      bestRatioScore: 0,
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        theme: p.theme === "dark" ? "dark" : "light",
        mastered: p.mastered || {},
        wrong: p.wrong || {},
        fcMastered: p.fcMastered || {},
        pdfWrongNotes: p.pdfWrongNotes && typeof p.pdfWrongNotes === "object" ? p.pdfWrongNotes : {},
        history: Array.isArray(p.history) ? p.history : [],
        bestRatioScore: Number(p.bestRatioScore) || 0,
      };
    } catch {
      return def;
    }
  }

  const store = loadStore();
  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
    emitPortalStats();
  }

  const AUTOSAVE_KEY = "bio12_autosave_v1";
  let lastExamSavedClock = "";
  let lastPdfSavedClock = "";

  function fmtSavedClock(ts) {
    try {
      const d = new Date(ts || Date.now());
      return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
    } catch {
      return "vừa xong";
    }
  }

  function loadAutoSave() {
    try {
      const raw = localStorage.getItem(AUTOSAVE_KEY);
      if (!raw) return { exam: null, pdfDrill: null, essayDrafts: {}, lastTab: null, activeSession: null, practice: null };
      const d = JSON.parse(raw);
      return {
        exam: d && d.exam ? d.exam : null,
        pdfDrill: d && d.pdfDrill ? d.pdfDrill : null,
        essayDrafts: d && d.essayDrafts && typeof d.essayDrafts === "object" ? d.essayDrafts : {},
        lastTab: d && typeof d.lastTab === "string" ? d.lastTab : null,
        activeSession: d && (d.activeSession === "pdfdrill" || d.activeSession === "exam") ? d.activeSession : null,
        practice: d && d.practice && typeof d.practice === "object" ? d.practice : null,
      };
    } catch {
      return { exam: null, pdfDrill: null, essayDrafts: {}, lastTab: null, activeSession: null, practice: null };
    }
  }

  function writeAutoSave(data) {
    try {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(data));
    } catch {}
  }

  function saveNavState(tab) {
    const cur = loadAutoSave();
    cur.lastTab = tab;
    if (tab !== "exam" && tab !== "pdfdrill") {
      cur.activeSession = null;
    }
    writeAutoSave(cur);
  }

  function setAutoSaveActiveSession(sess) {
    const cur = loadAutoSave();
    cur.activeSession = sess;
    writeAutoSave(cur);
  }

  function savePracticeDraft() {
    const p = state.practice;
    const cur = loadAutoSave();
    cur.practice = {
      source: p.source,
      cat: p.cat,
      type: p.type,
      mode: p.mode,
      idx: p.idx,
      answers: p.answers,
      tfSubmitted: p.tfSubmitted,
      saInputs: p.saInputs,
      saSubmitted: p.saSubmitted,
      savedAt: Date.now(),
    };
    writeAutoSave(cur);
  }

  function restoreScrollTarget(anchorId, scrollY) {
    requestAnimationFrame(() => {
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          return;
        }
      }
      if (Number(scrollY) > 0) window.scrollTo(0, Number(scrollY));
    });
  }

  function saveExamDraft(anchorId) {
    const ex = state.exam;
    if (ex.phase !== "taking" || !ex.current) return;
    if (anchorId) ex.lastAnchorId = anchorId;
    const now = Date.now();
    const cur = loadAutoSave();
    cur.exam = {
      spec: ex.current,
      mcAns: ex.mcAns,
      tfAns: ex.tfAns,
      saAns: ex.saAns,
      essayAns: ex.essayAns,
      remainSec: ex.remainSec,
      lastAnchorId: ex.lastAnchorId || null,
      scrollY: Math.round(window.scrollY || 0),
      savedAt: now,
    };
    cur.activeSession = "exam";
    cur.lastTab = "exam";
    writeAutoSave(cur);
    lastExamSavedClock = fmtSavedClock(now);
    const badge = document.getElementById("examAutoSaveBadge");
    if (badge) badge.textContent = `💾 Đã lưu ${lastExamSavedClock}`;
  }

  function clearExamDraft() {
    const cur = loadAutoSave();
    cur.exam = null;
    if (cur.activeSession === "exam") cur.activeSession = null;
    writeAutoSave(cur);
    lastExamSavedClock = "";
  }

  function resumeExamDraft(opts) {
    const o = opts || {};
    const saved = loadAutoSave().exam;
    if (!saved || !saved.spec) return false;
    stopExamTimer();
    state.tab = "exam";
    state.exam.current = saved.spec;
    state.exam.phase = "taking";
    state.exam.mcAns = saved.mcAns || {};
    state.exam.tfAns = saved.tfAns || {};
    state.exam.saAns = saved.saAns || {};
    state.exam.essayAns = saved.essayAns || {};
    state.exam.remainSec = Math.max(10, Number(saved.remainSec) || saved.spec.duration_min * 60);
    state.exam.paused = false;
    state.exam.lastAnchorId = saved.lastAnchorId || null;
    state.exam.reviewFilter = "all";
    state.exam.lastResult = null;
    lastExamSavedClock = fmtSavedClock(saved.savedAt);
    const cur = loadAutoSave();
    cur.activeSession = "exam";
    cur.lastTab = "exam";
    writeAutoSave(cur);
    startExamTimer();
    if (!o.skipRender) {
      syncNav();
      render();
      restoreScrollTarget(saved.lastAnchorId, saved.scrollY);
      if (!o.silent) {
        toast(o.auto ? "💾 Đã tự động khôi phục đề thi thử đang làm dở!" : "💾 Đã khôi phục đề thi thử đang làm dở!");
      }
    }
    return true;
  }

  function savePdfDrillDraft(anchorId) {
    const pd = state.pdfDrill;
    if (pd.phase !== "taking" || !pd.items || !pd.items.length) return;
    if (anchorId) pd.lastAnchorId = anchorId;
    const now = Date.now();
    const cur = loadAutoSave();
    cur.pdfDrill = {
      scope: pd.scope,
      cat: pd.cat,
      durationMin: pd.durationMin,
      customMin: pd.customMin,
      shuffle: pd.shuffle,
      splitView: pd.splitView,
      petHint: pd.petHint,
      petHinted: pd.petHinted || {},
      viewerMode: pd.viewerMode,
      itemIds: pd.items.map((x) => x.id),
      optOrders: pd.optOrders,
      mcAns: pd.mcAns,
      tfAns: pd.tfAns,
      saAns: pd.saAns,
      remainSec: pd.remainSec,
      elapsedSec: pd.elapsedSec,
      lastAnchorId: pd.lastAnchorId || null,
      scrollY: Math.round(window.scrollY || 0),
      savedAt: now,
    };
    cur.activeSession = "pdfdrill";
    cur.lastTab = "pdfdrill";
    writeAutoSave(cur);
    lastPdfSavedClock = fmtSavedClock(now);
    const badge = document.getElementById("pdfAutoSaveBadge");
    if (badge) badge.textContent = `💾 Đã lưu ${lastPdfSavedClock}`;
  }

  function clearPdfDrillDraft() {
    const cur = loadAutoSave();
    cur.pdfDrill = null;
    if (cur.activeSession === "pdfdrill") cur.activeSession = null;
    writeAutoSave(cur);
    lastPdfSavedClock = "";
  }

  function resumePdfDrillDraft(opts) {
    const o = opts || {};
    const saved = loadAutoSave().pdfDrill;
    if (!saved || !Array.isArray(saved.itemIds) || !saved.itemIds.length) return false;
    const itemMap = Object.fromEntries(PDF_ITEMS.map((x) => [x.id, x]));
    const items = saved.itemIds.map((id) => itemMap[id]).filter(Boolean);
    if (!items.length) {
      clearPdfDrillDraft();
      return false;
    }
    stopPdfDrillTimer();
    const pd = state.pdfDrill;
    state.tab = "pdfdrill";
    pd.phase = "taking";
    pd.scope = saved.scope || "all";
    pd.cat = saved.cat || "all";
    pd.durationMin = Number(saved.durationMin) || 0;
    pd.customMin = saved.customMin || "";
    pd.shuffle = !!saved.shuffle;
    pd.splitView = saved.splitView !== false;
    pd.petHint = saved.petHint !== false;
    pd.petHinted = saved.petHinted && typeof saved.petHinted === "object" ? saved.petHinted : {};
    pd.hadWrong = {};
    pd.viewerMode = saved.viewerMode || "quiz";
    pd.items = items;
    pd.optOrders = saved.optOrders || {};
    pd.mcAns = saved.mcAns || {};
    pd.tfAns = saved.tfAns || {};
    pd.saAns = saved.saAns || {};
    pd.remainSec = Number(saved.remainSec) || 0;
    pd.elapsedSec = Number(saved.elapsedSec) || 0;
    pd.lastAnchorId = saved.lastAnchorId || null;
    pd.paused = false;
    pd.reviewFilter = "all";
    pd.lastResult = null;
    lastPdfSavedClock = fmtSavedClock(saved.savedAt);
    const cur = loadAutoSave();
    cur.activeSession = "pdfdrill";
    cur.lastTab = "pdfdrill";
    writeAutoSave(cur);
    startPdfDrillTimer();
    if (!o.skipRender) {
      syncNav();
      render();
      restoreScrollTarget(saved.lastAnchorId, saved.scrollY);
      if (!o.silent) {
        const doneCnt = countPdfDrillDone();
        toast(
          o.auto
            ? `💾 Đã tự động khôi phục bài Luyện PDF (${doneCnt}/${items.length} câu)!`
            : `💾 Đã khôi phục bài Luyện PDF (${doneCnt}/${items.length} câu)!`
        );
      }
    }
    return true;
  }

  function saveEssayDrafts() {
    const cur = loadAutoSave();
    cur.essayDrafts = state.essay.drafts || {};
    writeAutoSave(cur);
  }

  function emitPortalStats() {
    if (window.self === window.top) return;
    try {
      window.parent.postMessage({
        type: "bio:stats",
        bio: {
          mastered: Object.keys(store.mastered || {}).length,
          total: ALL_ITEMS.length + (DB.essays ? DB.essays.length : 0),
          fc: Object.keys(store.fcMastered || {}).length,
          fcTotal: DB.flashcards.length,
        },
      }, "*");
    } catch {}
  }

  // =========================================================================
  // App State
  // =========================================================================
  const state = {
    tab: "lab",
    labSub: "punnett",
    punnettId: "m1_tc",
    morganId: "tc_cis",
    morganF: 17,
    sexId: "fly_rev",
    practice: {
      cat: "all",
      type: "all",
      source: "all",
      onlyTestcross: false,
      onlyTrap: false,
      onlyWrong: false,
      search: "",
      mode: "focus",
      idx: 0,
      order: ALL_ITEMS.map((x) => x.id),
      answers: {},
      tfSubmitted: {},
      saInputs: {},
      saSubmitted: {},
      pinnedWrong: {},
    },
    essay: {
      drafts: {},
      openSol: {},
      checked: {},
      hintLevel: {},
      undoStack: {},
    },
    exam: {
      phase: "hub",
      current: null,
      mcAns: {},
      tfAns: {},
      saAns: {},
      essayAns: {},
      remainSec: 20 * 60,
      lastAnchorId: null,
      paused: false,
      shuffle: false,
      reviewFilter: "all",
      lastResult: null,
      timerId: null,
    },
    pdfDrill: {
      phase: "setup", // setup | taking | result
      scope: "all", // all | mc | tf | sa | wrong
      cat: "all",
      durationMin: 0, // 0 = untimed
      customMin: "",
      shuffle: false,
      splitView: typeof window !== "undefined" ? window.innerWidth > 900 : true,
      petHint: true,
      petHinted: {},
      hadWrong: {},
      viewerMode: "quiz", // quiz | full
      items: [],
      optOrders: {},
      mcAns: {},
      tfAns: {},
      saAns: {},
      remainSec: 0,
      elapsedSec: 0,
      lastAnchorId: null,
      paused: false,
      timerId: null,
      reviewFilter: "all",
      expandAllWrong: true,
      wrongFirst: true,
      lastResult: null,
    },
    games: {
      sub: "flashcard",
      fcCat: "all",
      fcIdx: 0,
      fcFlipped: false,
      fcOrder: DB.flashcards.map((f) => f.id),
      rgOrder: DB.ratioGame.map((r) => r.id),
      rgIdx: 0,
      rgPicked: null,
      rgScore: 0,
      rgStreak: 0,
      rgDone: false,
    },
    theory: {
      maskTraps: false,
      openLesson: "all",
    },
  };

  // =========================================================================
  // Helpers
  // =========================================================================
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBio(s) {
    return esc(s)
      .replace(/`([^`\n]+?)`/g, '<code class="bio-code">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>")
      .replace(/\b([XYIZ])\^([A-Za-z0-9]+)/g, "$1<sup>$2</sup>")
      .replace(/\bF([12a])\b/g, "F<sub>$1</sub>");
  }

  function adaptTrapForCorrect(note) {
    return String(note || "")
      .replace(/^Bạn chọn (ĐÚNG|SAI)\s+(?:là|tức là)\s+/i, "Nếu chọn nhầm $1 là ")
      .replace(/^Bạn chọn (ĐÚNG|SAI)\s+/i, "Nếu chọn nhầm $1 ")
      .replace(/^Nếu bạn chọn (ĐÚNG|SAI)/i, "Nếu chọn nhầm $1");
  }

  function buildSaMismatchDiag(q, userVal) {
    const uStr = String(userVal || "").trim();
    const aStr = String(q.answer || "").trim();
    const uMatch = uStr.replace(/,/g, ".").match(/-?\d+(?:\.\d+)?/);
    const aMatch = aStr.replace(/,/g, ".").match(/-?\d+(?:\.\d+)?/);
    if (uMatch && aMatch) {
      const uNum = Number(uMatch[0]);
      const aNum = Number(aMatch[0]);
      if (Number.isFinite(uNum) && Number.isFinite(aNum)) {
        if (Math.abs(uNum * 100 - aNum) < 0.08 && aNum !== 0) {
          return `Có vẻ bạn đang để dạng thập phân/tỉ lệ (<strong>${esc(uStr)}</strong>) mà quên nhân 100 để đổi sang phần trăm (%)!`;
        }
        if (Math.abs(uNum / 100 - aNum) < 0.005 && uNum !== 0) {
          return `Đề đang yêu cầu giá trị thập phân/số nguyên (<strong>${esc(aStr)}</strong>), có vẻ bạn đang nhân thêm 100%!`;
        }
        if (Math.abs(uNum + aNum) < 0.01 && aNum !== 0) {
          return `Đáp số bạn nhập (<strong>${esc(uStr)}</strong>) bị ngược dấu so với đáp án chuẩn (<strong>${esc(aStr)}</strong>)!`;
        }
      }
    }
    return `Đáp số bạn nhập (“<strong>${esc(uStr)}</strong>”) chưa khớp đáp án chuẩn (“<strong>${esc(aStr)}</strong>”) — hãy rà từng bước tính và bẫy sai bên dưới!`;
  }

  function renderMcExplanation(q, picked, order, opts) {
    const expandAllWrong = !!(opts && opts.expandAllWrong);
    const hintRec = opts && opts.hintRec && opts.hintRec.type === "mc" ? opts.hintRec : null;
    const ord = Array.isArray(order) && order.length === 4 ? order : [0, 1, 2, 3];
    const letterOf = (origIdx) => {
      const pos = ord.indexOf(origIdx);
      return OPT_LETTERS[pos >= 0 ? pos : origIdx];
    };
    const answered = picked !== undefined && picked !== null;
    const ok = answered && picked === q.answer;
    const hintedBeforeRight =
      ok && hintRec && hintRec.firstWrongVal !== undefined && hintRec.firstWrongVal !== q.answer;
    const effectiveOk = ok && !hintedBeforeRight;
    const ansLetter = letterOf(q.answer);
    const diagIdx = hintedBeforeRight ? hintRec.firstWrongVal : picked;

    const headText = !answered
      ? `⚠️ Bạn bỏ trống câu này — Đáp án chuẩn là ${ansLetter}`
      : hintedBeforeRight
      ? `🐾 Đã chọn sai trước đó (Bé Mèo nhắc) → Bạn đã đổi sang ${ansLetter} (Chuẩn)`
      : ok
      ? `✨ Chuẩn xác! Đáp án đúng là ${ansLetter}`
      : `❌ Chưa đúng rồi! Bạn chọn ${letterOf(picked)} — Đáp án chuẩn là ${ansLetter}`;

    const wrongDiagHtml =
      hintedBeforeRight
        ? `<div class="exp-wrong-diag">
             <div class="exp-wrong-title">🔍 Vì sao lần đầu bạn chọn ${letterOf(diagIdx)} (“${fmtBio(q.options[diagIdx])}”) lại SAI?</div>
             <div>${fmtBio((q.wrongReasons && q.wrongReasons[diagIdx]) || "Phương án này không khớp với dữ kiện hoặc công thức chuẩn của bài toán.")}</div>
           </div>`
        : answered && !ok
        ? `<div class="exp-wrong-diag">
             <div class="exp-wrong-title">🔍 Vì sao bạn chọn ${letterOf(picked)} (“${fmtBio(q.options[picked])}”) lại SAI?</div>
             <div>${fmtBio((q.wrongReasons && q.wrongReasons[picked]) || "Phương án này không khớp với dữ kiện hoặc công thức chuẩn của bài toán.")}</div>
           </div>`
        : !answered
        ? `<div class="exp-wrong-diag is-skipped">
             <div class="exp-wrong-title">⚠️ Bạn chưa chọn đáp án ở câu này</div>
             <div>Đáp án chuẩn là <strong>${ansLetter}</strong> (“${fmtBio(q.options[q.answer])}”) — xem phân tích từng bước và lí do các phương án kia không chuẩn ở bên dưới nhé!</div>
           </div>`
        : "";

    const conceptHtml = q.concept
      ? `<div class="exp-concept">
           <div class="exp-concept-title">📌 Kiến thức gốc cần nhớ (dễ hiểu nhất)</div>
           <div>${fmtBio(q.concept)}</div>
         </div>`
      : "";

    const stepsHtml =
      Array.isArray(q.steps) && q.steps.length
        ? `<div class="exp-steps">
             <div class="exp-steps-title">📝 Giải thích chi tiết từng bước (vì sao đáp án ${ansLetter} chuẩn):</div>
             <ol class="exp-steps-list">
               ${q.steps.map((st) => `<li>${fmtBio(st)}</li>`).join("")}
             </ol>
           </div>`
        : `<div class="exp-steps"><div>${fmtBio(q.explanation)}</div></div>`;

    const otherWrongIndices = ord.filter((origIdx) => {
      if (origIdx === q.answer) return false;
      if (hintedBeforeRight) return origIdx !== diagIdx;
      return ok || !answered || origIdx !== picked;
    });
    const othersSummary =
      ok && !hintedBeforeRight
        ? `🔎 Vì sao cả ${otherWrongIndices.length} phương án còn lại (${otherWrongIndices.map((idx) => letterOf(idx)).join(", ")}) đều KHÔNG chuẩn? (xem kỹ kể cả khi chọn đúng)`
        : (answered && !ok) || hintedBeforeRight
        ? `🔎 Vì sao ${otherWrongIndices.length} phương án còn lại (${otherWrongIndices.map((idx) => letterOf(idx)).join(", ")}) cũng KHÔNG chuẩn?`
        : `🔎 Vì sao cả ${otherWrongIndices.length} phương án sai (${otherWrongIndices.map((idx) => letterOf(idx)).join(", ")}) đều KHÔNG chuẩn?`;
    const othersHtml =
      q.wrongReasons && otherWrongIndices.length
        ? `<details class="exp-others"${expandAllWrong ? " open" : ""}>
             <summary>${othersSummary}</summary>
             <div class="exp-others-list">
               ${otherWrongIndices
                 .map(
                   (origIdx) => `
                   <div class="exp-other-row">
                     <span class="exp-other-key">${letterOf(origIdx)}</span>
                     <div class="exp-other-body">
                       <div class="exp-other-opt">${fmtBio(q.options[origIdx])} <span class="exp-other-tag">✗ Không chuẩn</span></div>
                       <div class="exp-other-why">${fmtBio(q.wrongReasons[origIdx] || "Phương án này không khớp với dữ kiện hoặc lí thuyết SGK KNTT.")}</div>
                     </div>
                   </div>`
                 )
                 .join("")}
             </div>
           </details>`
        : "";

    return `
      <div class="exp-box ${effectiveOk ? "" : "is-wrong"}">
        <div class="exp-head">${headText}</div>
        ${renderSgkCite(q.id)}
        ${wrongDiagHtml}
        ${conceptHtml}
        ${stepsHtml}
        ${othersHtml}
        ${q.tip ? `<div class="exp-tip">💡 ${fmtBio(q.tip)}</div>` : ""}
        ${renderDiagAid(q.id)}
      </div>`;
  }

  function renderSaExplanation(q, ok, userVal, opts) {
    const hintRec = opts && opts.hintRec && opts.hintRec.type === "sa" ? opts.hintRec : null;
    const finalOk = !!(opts && opts.finalOk);
    const hintedBeforeRight = !ok && finalOk && hintRec && hintRec.firstWrongVal !== undefined;
    const hasVal = userVal !== undefined && String(userVal).trim() !== "" && userVal !== "(Bỏ trống)";
    const headText = ok
      ? `✨ Tuyệt vời! Đáp án chuẩn là ${esc(q.answer)} ${esc(q.unit || "")}`.trim()
      : hintedBeforeRight
      ? `🐾 Đã nhập sai trước đó (“${esc(hintRec.firstWrongVal)}”, Bé Mèo đã nhắc) → Bạn đã sửa thành ${esc(q.answer)} ${esc(q.unit || "")}`.trim()
      : `❌ Chưa đúng! ${hasVal ? `Bạn nhập “${esc(userVal)}” — ` : ""}Đáp án đúng là ${esc(q.answer)} ${esc(q.unit || "")}`.trim();

    const mismatchHtml =
      hintedBeforeRight
        ? `<div class="exp-wrong-diag">
             <div class="exp-wrong-title">🔍 Chẩn đoán đáp số sai lần đầu (“${esc(hintRec.firstWrongVal)}”):</div>
             <div>${buildSaMismatchDiag(q, hintRec.firstWrongVal)}</div>
           </div>`
        : !ok && hasVal
        ? `<div class="exp-wrong-diag">
             <div class="exp-wrong-title">🔍 Chẩn đoán đáp số bạn nhập:</div>
             <div>${buildSaMismatchDiag(q, userVal)}</div>
           </div>`
        : !ok && !hasVal
        ? `<div class="exp-wrong-diag is-skipped">
             <div class="exp-wrong-title">⚠️ Bạn chưa điền đáp số ở câu này</div>
             <div>Xem công thức và từng bước giải bên dưới để rút kinh nghiệm lần sau nhé!</div>
           </div>`
        : "";

    const conceptHtml = q.concept
      ? `<div class="exp-concept">
           <div class="exp-concept-title">📌 Kiến thức gốc &amp; công thức nền</div>
           <div>${fmtBio(q.concept)}</div>
         </div>`
      : "";

    const stepsHtml =
      Array.isArray(q.steps) && q.steps.length
        ? `<div class="exp-steps">
             <div class="exp-steps-title">📝 Giải chi tiết từng bước:</div>
             <ol class="exp-steps-list">
               ${q.steps.map((st) => `<li>${fmtBio(st)}</li>`).join("")}
             </ol>
           </div>`
        : `<div class="exp-steps"><div>${fmtBio(q.explanation)}</div></div>`;

    const mistakeHtml = q.commonMistakes
      ? `<div class="exp-wrong-diag${ok ? " is-info" : ""}">
           <div class="exp-wrong-title">${ok ? "⚠️ Lỗi học sinh hay tính nhầm (ghi nhớ kể cả khi bạn làm đúng):" : "⚠️ Lỗi học sinh hay tính nhầm ở dạng này:"}</div>
           <div>${fmtBio(q.commonMistakes)}</div>
         </div>`
      : "";

    return `
      <div class="exp-box ${ok ? "" : "is-wrong"}">
        <div class="exp-head">${headText}</div>
        ${renderSgkCite(q.id)}
        ${mismatchHtml}
        ${conceptHtml}
        ${stepsHtml}
        ${mistakeHtml}
        ${q.tip ? `<div class="exp-tip">💡 ${fmtBio(q.tip)}</div>` : ""}
        ${renderDiagAid(q.id)}
      </div>`;
  }

  function renderTfStatementExp(st, userVal, ok, opts) {
    const alwaysShowTrap = !!(opts && opts.alwaysShowTrap);
    const trapHtml =
      !ok && userVal !== undefined && st.trapNote
        ? `<div class="tf-trap-note"><strong>🔍 Vì sao chọn ${userVal ? "ĐÚNG" : "SAI"} bị dính bẫy?</strong> ${fmtBio(st.trapNote)}</div>`
        : (ok || userVal === undefined) && alwaysShowTrap && st.trapNote
        ? `<div class="tf-trap-note is-info"><strong>⚠️ Bẫy dễ chọn nhầm (ghi nhớ kể cả khi bạn làm đúng):</strong> ${fmtBio(adaptTrapForCorrect(st.trapNote))}</div>`
        : "";
    return `${trapHtml}<div>${fmtBio(st.deepExplanation || st.explanation)}</div>`;
  }

  function renderQuestionFigure(q) {
    if (!q || !q.img) return "";
    return `<figure class="q-figure"><img src="${esc(q.img)}" alt="Hình minh họa câu hỏi" loading="lazy" /></figure>`;
  }

  function renderSgkCite(qId) {
    const ref = SGK_REFS[qId];
    if (!ref) return "";
    return `<div class="sgk-cite-bar">📖 <strong>${esc(ref.sgkRef)}:</strong> ${fmtBio(ref.sgkRule)}</div>`;
  }

  function renderDiagAid(qId) {
    const d = DIAG_MAP[qId];
    if (!d) return "";
    return `<figure class="q-figure diag-aid" style="margin-top:10px;border:1px solid var(--border);border-radius:10px;padding:10px;background:var(--surface-soft, #f8fafc)">
      <div style="font-size:12.5px;font-weight:800;color:var(--primary);margin-bottom:6px">🖼️ ${esc(d.title)}</div>
      <img src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy" style="width:100%;max-width:720px;height:auto;border-radius:6px;background:#fff" />
      ${d.legend ? `<figcaption style="font-size:12.3px;color:var(--text-primary);margin-top:7px;line-height:1.45;text-align:left"><strong>Chú thích hình (theo số):</strong> ${fmtBio(d.legend)}</figcaption>` : ""}
      <figcaption style="font-size:12.3px;color:var(--text-secondary);margin-top:4px;line-height:1.45;text-align:left"><strong>Mẹo nhớ nhanh:</strong> ${fmtBio(d.caption)}</figcaption>
    </figure>`;
  }

  function normVi(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function fmtPct(v) {
    const n = Math.round(v * 100) / 100;
    return Number.isInteger(n) ? `${n}%` : `${n.toFixed(2).replace(/0$/, "").replace(".", ",")}%`;
  }

  function checkShortAnswer(saItem, rawVal) {
    const cleaned = String(rawVal || "")
      .trim()
      .replace(/%/g, "")
      .replace(/cm|cM|loại kiểu hình|kiểu gene/gi, "")
      .trim()
      .replace(",", ".");
    if (!cleaned) return false;
    const accepted = (saItem.accept && saItem.accept.length ? saItem.accept : [saItem.answer]).map((x) =>
      String(x).trim().replace(",", ".")
    );
    if (accepted.includes(cleaned)) return true;
    const numIn = Number(cleaned);
    const numAns = Number(String(saItem.answer).replace(",", "."));
    if (!Number.isNaN(numIn) && !Number.isNaN(numAns) && Math.abs(numIn - numAns) < 0.06) return true;
    return false;
  }

  function markProgress(id, isCorrect) {
    if (isCorrect) {
      store.mastered[id] = true;
      delete store.wrong[id];
    } else {
      store.wrong[id] = true;
    }
    saveStore();
  }

  function toast(msg) {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 2200);
  }

  function openModal(title, bodyHtml, buttons) {
    const back = document.getElementById("modalBackdrop");
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    const foot = document.getElementById("modalFooter");
    foot.innerHTML = "";
    buttons.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn ${b.cls || ""}`;
      btn.textContent = b.label;
      btn.addEventListener("click", () => {
        closeModal();
        if (b.onClick) b.onClick();
      });
      foot.appendChild(btn);
    });
    back.hidden = false;
  }

  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", store.theme);
  }

  function catBadge(catId) {
    const c = CAT_MAP[catId];
    if (!c) return "";
    const cls =
      catId === "bai8"
        ? "badge-green"
        : catId === "bai9"
        ? "badge-amber"
        : catId === "bai10"
        ? "badge-lavender"
        : "badge-peach";
    return `<span class="badge ${cls}">${c.emoji} ${esc(c.short)}</span>`;
  }

  // =========================================================================
  // Interactive Lab Presets Data (100% Mathematically Verified)
  // =========================================================================
  const PUNNETT_PRESETS = [
    {
      id: "m1_tc",
      short: "🧪 Aa × aa (Lai phân tích 1:1)",
      title: "Lai Phân Tích 1 Cặp Tính Trạng (Mendel)",
      cross: "P: Hạt vàng dị hợp (Aa) × Hạt xanh lặn (aa)",
      rule: "Bài 8 • Lai phân tích 1 cặp",
      colGametes: ["A (50%)", "a (50%)"],
      rowGametes: ["a (100%)"],
      cells: [
        [
          { g: "Aa", p: "🟡 Hạt vàng", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "aa", p: "🟢 Hạt xanh", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
        ],
      ],
      ratios: [
        { label: "🟡 Hạt vàng (Aa)", pct: 50, color: "#d97706", count: "1/2" },
        { label: "🟢 Hạt xanh (aa)", pct: 50, color: "#2d8a62", count: "1/2" },
      ],
      summary: "2 kiểu gene (1 Aa : 1 aa) • 2 kiểu hình (1 vàng : 1 xanh)",
      takeaway:
        "Vì cơ thể đồng hợp lặn (aa) chỉ cho duy nhất 1 loại giao tử lặn (a), nên tỉ lệ kiểu hình đời con Fa (1 : 1) phản ánh CHÍNH XÁC tỉ lệ giao tử (1 A : 1 a) của cơ thể trội đem lai! Nếu ra 100% vàng → P thuần chủng AA.",
    },
    {
      id: "m1_31",
      short: "🌱 Aa × Aa (Phân li 3:1)",
      title: "Quy Luật Phân Li 1 Cặp Tính Trạng (Mendel)",
      cross: "F1 × F1: Hạt vàng (Aa) × Hạt vàng (Aa)",
      rule: "Bài 8 • Quy luật phân li",
      colGametes: ["A (1/2)", "a (1/2)"],
      rowGametes: ["A (1/2)", "a (1/2)"],
      cells: [
        [
          { g: "AA", p: "🟡 Vàng (TC)", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "Aa", p: "🟡 Vàng (DH)", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
        ],
        [
          { g: "Aa", p: "🟡 Vàng (DH)", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "aa", p: "🟢 Xanh (TC)", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
        ],
      ],
      ratios: [
        { label: "🟡 Hạt vàng (1 AA : 2 Aa)", pct: 75, color: "#d97706", count: "3/4" },
        { label: "🟢 Hạt xanh (1 aa)", pct: 25, color: "#2d8a62", count: "1/4" },
      ],
      summary: "3 kiểu gene (1 AA : 2 Aa : 1 aa) • 2 kiểu hình (3 : 1)",
      takeaway:
        "Trong nhóm hạt vàng ở F2 (3 phần), tỉ lệ cây THUẦN CHỦNG (AA) là 1/3 và dị hợp (Aa) là 2/3 — cực hay hỏi trong đề trắc nghiệm!",
    },
    {
      id: "m2_tc",
      short: "🧪 AaBb × aabb (Lai phân tích 1:1:1:1)",
      title: "Lai Phân Tích 2 Cặp Phân Li Độc Lập (Mendel)",
      cross: "P: Vàng, trơn dị hợp (AaBb) × Xanh, nhăn (aabb)",
      rule: "Bài 8 • Lai phân tích 2 cặp PLĐL",
      colGametes: ["AB (25%)", "Ab (25%)", "aB (25%)", "ab (25%)"],
      rowGametes: ["ab (100%)"],
      cells: [
        [
          { g: "AaBb", p: "🟡⚪ Vàng, trơn", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "Aabb", p: "🟡〰 Vàng, nhăn", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "aaBb", p: "🟢⚪ Xanh, trơn", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
          { g: "aabb", p: "🟢〰 Xanh, nhăn", bg: "var(--lavender-soft)", bd: "var(--lavender-border)" },
        ],
      ],
      ratios: [
        { label: "🟡⚪ Vàng, trơn (AaBb)", pct: 25, color: "#d97706", count: "1/4" },
        { label: "🟡〰 Vàng, nhăn (Aabb)", pct: 25, color: "#e07a5f", count: "1/4" },
        { label: "🟢⚪ Xanh, trơn (aaBb)", pct: 25, color: "#2d8a62", count: "1/4" },
        { label: "🟢〰 Xanh, nhăn (aabb)", pct: 25, color: "#7c5cfa", count: "1/4" },
      ],
      summary: "4 kiểu gene : 4 kiểu hình tỉ lệ 1 : 1 : 1 : 1",
      takeaway:
        "So sánh ngay với Morgan (Bài 11): Nếu 2 cặp gene PLĐL → lai phân tích ra 1:1:1:1. Nếu liên kết hoàn toàn → chỉ ra 1:1. Nếu hoán vị gene (f < 50%) → ra 4 lớp KHÔNG bằng nhau (2 lớn : 2 nhỏ)!",
    },
    {
      id: "m2_9331",
      short: "🌿 AaBb × AaBb (PLĐL 9:3:3:1)",
      title: "Quy Luật Phân Li Độc Lập 2 Cặp (16 Tổ Hợp)",
      cross: "F1 × F1: Vàng, trơn (AaBb) × Vàng, trơn (AaBb)",
      rule: "Bài 8 • PLĐL 2 cặp",
      colGametes: ["AB", "Ab", "aB", "ab"],
      rowGametes: ["AB", "Ab", "aB", "ab"],
      cells: [
        [
          { g: "AABB", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "AABb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "AaBB", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "AaBb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
        ],
        [
          { g: "AABb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "AAbb", p: "🟡〰", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AaBb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "Aabb", p: "🟡〰", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
        ],
        [
          { g: "AaBB", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "AaBb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "aaBB", p: "🟢⚪", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
          { g: "aaBb", p: "🟢⚪", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
        ],
        [
          { g: "AaBb", p: "🟡⚪", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "Aabb", p: "🟡〰", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "aaBb", p: "🟢⚪", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
          { g: "aabb", p: "🟢〰", bg: "var(--lavender-soft)", bd: "var(--lavender-border)" },
        ],
      ],
      ratios: [
        { label: "🟡⚪ Vàng, trơn (A_B_)", pct: 56.25, color: "#d97706", count: "9/16" },
        { label: "🟡〰 Vàng, nhăn (A_bb)", pct: 18.75, color: "#e07a5f", count: "3/16" },
        { label: "🟢⚪ Xanh, trơn (aaB_)", pct: 18.75, color: "#2d8a62", count: "3/16" },
        { label: "🟢〰 Xanh, nhăn (aabb)", pct: 6.25, color: "#7c5cfa", count: "1/16" },
      ],
      summary: "16 tổ hợp • 9 loại kiểu gene (3×3) • 4 kiểu hình (9:3:3:1)",
      takeaway:
        "Đừng bị lừa: F2 có 16 TỔ HỢP giao tử nhưng chỉ có 9 loại KIỂU GENE! Và kiểu hình tái tổ hợp (vàng-nhăn + xanh-trơn) chiếm 6/16 = 37,5%.",
    },
    {
      id: "m9_inc",
      short: "🌸 Trội không hoàn toàn (1:2:1)",
      title: "Mở Rộng Mendel — Trội Không Hoàn Toàn (Hoa Mõm Chó)",
      cross: "F1 × F1: Hoa hồng (Aa) × Hoa hồng (Aa)",
      rule: "Bài 9 • Trội không hoàn toàn",
      colGametes: ["A (1/2)", "a (1/2)"],
      rowGametes: ["A (1/2)", "a (1/2)"],
      cells: [
        [
          { g: "AA", p: "🌺 Hoa đỏ", bg: "var(--danger-soft)", bd: "var(--danger-border)" },
          { g: "Aa", p: "🌸 Hoa hồng", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
        ],
        [
          { g: "Aa", p: "🌸 Hoa hồng", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "aa", p: "🤍 Hoa trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
        ],
      ],
      ratios: [
        { label: "🌺 Hoa đỏ (AA)", pct: 25, color: "#dc2626", count: "1/4" },
        { label: "🌸 Hoa hồng trung gian (Aa)", pct: 50, color: "#e07a5f", count: "2/4" },
        { label: "🤍 Hoa trắng (aa)", pct: 25, color: "#758a7e", count: "1/4" },
      ],
      summary: "Tỉ lệ kiểu hình = Tỉ lệ kiểu gene = 1 : 2 : 1",
      takeaway:
        "Thể dị hợp Aa biểu hiện kiểu hình TRUNG GIAN (hoa hồng) → không cần lai phân tích vẫn biết ngay hoa đỏ là AA, hoa hồng là Aa, hoa trắng là aa!",
    },
    {
      id: "m9_97",
      short: "💐 Tương tác bổ sung (9:7)",
      title: "Tương Tác Gene Không Allele — Bổ Sung 9 Đỏ : 7 Trắng",
      cross: "F1 × F1: Hoa đỏ (AaBb) × Hoa đỏ (AaBb) — Cần cả A và B tạo màu đỏ",
      rule: "Bài 9 • Tương tác bổ sung",
      colGametes: ["AB", "Ab", "aB", "ab"],
      rowGametes: ["AB", "Ab", "aB", "ab"],
      cells: [
        [
          { g: "AABB", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AABb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AaBB", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AaBb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
        ],
        [
          { g: "AABb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AAbb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
          { g: "AaBb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "Aabb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
        ],
        [
          { g: "AaBB", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "AaBb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "aaBB", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
          { g: "aaBb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
        ],
        [
          { g: "AaBb", p: "🌺 Đỏ", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "Aabb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
          { g: "aaBb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
          { g: "aabb", p: "🤍 Trắng", bg: "var(--surface-alt)", bd: "var(--border-strong)" },
        ],
      ],
      ratios: [
        { label: "🌺 Hoa đỏ (A_B_ — có đủ cả A và B)", pct: 56.25, color: "#e07a5f", count: "9/16" },
        { label: "🤍 Hoa trắng (A_bb + aaB_ + aabb)", pct: 43.75, color: "#758a7e", count: "7/16" },
      ],
      summary: "9 + 7 = 16 tổ hợp (biến dạng của 9:3:3:1) • Lai phân tích AaBb × aabb → 1 đỏ : 3 trắng!",
      takeaway:
        "Thấy tổng các tỉ lệ = 16 cho 1 tính trạng duy nhất (9:7, 9:6:1, 15:1, 13:3, 9:3:4) → 100% là Tương tác 2 gene không allele phân li độc lập! Và nhớ: lai phân tích AaBb × aabb cho 1 đỏ : 3 trắng (KHÔNG phải 1:1)!",
    },
  ];

  const MORGAN_PRESETS = [
    {
      id: "tc_cis",
      short: "🧪 Lai phân tích Đều (AB/ab × ab/ab)",
      title: "Lai Phân Tích Dị Hợp ĐỀU — Thí Nghiệm Ruồi Cái Morgan",
      cross: "♀ AB/ab (hoán vị f%) × ♂ ab/ab (đồng hợp lặn)",
      cis: true,
      mode: "tc_cis",
    },
    {
      id: "tc_trans",
      short: "🧪 Lai phân tích Chéo (Ab/aB × ab/ab)",
      title: "Lai Phân Tích Dị Hợp CHÉO — Đảo Ngược Nhóm Tái Tổ Hợp!",
      cross: "♀ Ab/aB (hoán vị f%) × ♂ ab/ab (đồng hợp lặn)",
      cis: false,
      mode: "tc_trans",
    },
    {
      id: "plant_cis",
      short: "🌿 Thực vật 2 bên HV (AB/ab × AB/ab)",
      title: "Thực Vật Hoán Vị Cả 2 Bên (Dùng Công Thức Giải Nhanh!)",
      cross: "P: AB/ab (HV f%) × AB/ab (HV f%)",
      cis: true,
      mode: "plant_cis",
    },
    {
      id: "fly_cis",
      short: "🪰 Bẫy Ruồi Giấm (♀ AB/ab × ♂ AB/ab)",
      title: "BẪY KINH ĐIỂN: Ruồi Giấm Đực Liên Kết Hoàn Toàn (f = 0%)!",
      cross: "P: ♀ AB/ab (HV f%) × ♂ AB/ab (Đực KHÔNG hoán vị!)",
      cis: true,
      mode: "fly_cis",
    },
  ];

  const SEX_PRESETS = [
    {
      id: "fly_rev",
      short: "🪰 Lai nghịch Ruồi giấm (Di truyền chéo!)",
      title: "Thí Nghiệm Morgan — Lai Nghịch (Di Truyền Chéo Trên NST X)",
      cross: "P: ♀ Mắt trắng (X^w X^w) × ♂ Mắt đỏ (X^W Y)",
      colGametes: ["X^W (50%)", "Y (50%)"],
      rowGametes: ["X^w (100%)"],
      cells: [
        [
          { g: "X^W X^w", p: "♀ Cái mắt đỏ 🔴", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "X^w Y", p: "♂ Đực mắt trắng ⚪", bg: "var(--lavender-soft)", bd: "var(--lavender-border)" },
        ],
      ],
      femaleSummary: "100% ruồi CÁI mắt đỏ (X^W X^w — giống BỐ!)",
      maleSummary: "100% ruồi ĐỰC mắt trắng (X^w Y — giống MẸ!)",
      takeaway:
        "Bố truyền X^W cho con gái, Mẹ truyền X^w cho con trai → Hiện tượng DI TRUYỀN CHÉO! Đây là dấu hiệu nhận diện ngay gene nằm trên vùng không tương đồng của NST X.",
    },
    {
      id: "fly_fwd",
      short: "🪰 Lai thuận Ruồi giấm (F1 × F1 → F2)",
      title: "Thí Nghiệm Morgan — F2 Của Phép Lai Thuận (3 Đỏ : 1 Trắng Toàn Đực)",
      cross: "F1 × F1: ♀ Mắt đỏ (X^W X^w) × ♂ Mắt đỏ (X^W Y)",
      colGametes: ["X^W (50%)", "Y (50%)"],
      rowGametes: ["X^W (50%)", "X^w (50%)"],
      cells: [
        [
          { g: "X^W X^W", p: "♀ Cái đỏ 🔴", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "X^W Y", p: "♂ Đực đỏ 🔴", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
        ],
        [
          { g: "X^W X^w", p: "♀ Cái đỏ 🔴", bg: "var(--peach-soft)", bd: "var(--peach-border)" },
          { g: "X^w Y", p: "♂ Đực trắng ⚪", bg: "var(--lavender-soft)", bd: "var(--lavender-border)" },
        ],
      ],
      femaleSummary: "100% ruồi CÁI mắt đỏ (50% X^W X^W : 50% X^W X^w)",
      maleSummary: "50% ruồi ĐỰC mắt đỏ (X^W Y) : 50% ruồi ĐỰC mắt trắng (X^w Y)",
      takeaway:
        "Tổng F2 vẫn là 3 đỏ : 1 trắng nhưng 100% ruồi mắt trắng đều là CON ĐỰC → tính trạng phân bố không đều giữa 2 giới!",
    },
    {
      id: "human_hemo",
      short: "🩺 Bệnh Máu khó đông / Mù màu ở người",
      title: "Mẹ Dị Hợp Mang Gene Bệnh × Bố Bình Thường (NST X)",
      cross: "P: ♀ Mẹ bình thường dị hợp (X^H X^h) × ♂ Bố bình thường (X^H Y)",
      colGametes: ["X^H (50%)", "Y (50%)"],
      rowGametes: ["X^H (50%)", "X^h (50%)"],
      cells: [
        [
          { g: "X^H X^H", p: "👧 Gái bình thường", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
          { g: "X^H Y", p: "👦 Trai bình thường", bg: "var(--primary-soft)", bd: "var(--primary-border)" },
        ],
        [
          { g: "X^H X^h", p: "👧 Gái mang gene (BT)", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "X^h Y", p: "👦 Trai BỊ BỆNH (25%)", bg: "var(--danger-soft)", bd: "var(--danger-border)" },
        ],
      ],
      femaleSummary: "100% con gái bình thường (nhưng 50% mang allele lặn X^h)",
      maleSummary: "50% con trai bình thường : 50% con trai bị bệnh (tính trên tổng số con là 25%)",
      takeaway:
        "Mẹo phân biệt hay gặp trong đề: 'Xác suất sinh 1 đứa con trai bị bệnh' = 1/4 (25%). Còn 'Trong số các con trai, tỉ lệ bị bệnh' = 1/2 (50%)!",
    },
    {
      id: "chicken_zz",
      short: "🐤 Gà Lông Vằn (Hệ ZZ đực – ZW cái)",
      title: "Ứng Dụng Thực Tiễn — Phân Biệt Giới Tính Gà Con Ngay Khi Nở!",
      cross: "P: ♂ Gà trống lông đen (Z^b Z^b) × ♀ Gà mái lông vằn (Z^B W)",
      colGametes: ["Z^B (50%)", "W (50%)"],
      rowGametes: ["Z^b (100%)"],
      cells: [
        [
          { g: "Z^B Z^b", p: "🐓 Gà TRỐNG lông vằn", bg: "var(--amber-soft)", bd: "var(--amber-border)" },
          { g: "Z^b W", p: "🐔 Gà MÁI lông đen", bg: "var(--lavender-soft)", bd: "var(--lavender-border)" },
        ],
      ],
      femaleSummary: "100% gà MÁI (ZW) có lông đen (Z^b W)",
      maleSummary: "100% gà TRỐNG (ZZ) có lông vằn (Z^B Z^b)",
      takeaway:
        "Nhớ hệ Chim/Gà/Bướm ngược với người: Đực là ZZ, Cái là ZW! Nhờ phép lai này trại giống nhìn màu lông gà mới nở là tách được ngay gà mái đẻ trứng và gà trống lấy thịt!",
    },
  ];

  // =========================================================================
  // Navigation & Top-level Render
  // =========================================================================
  function syncStickyOffsets() {
    const topbar = document.querySelector(".topbar");
    const stickyBar = document.querySelector(".exam-sticky-bar");
    const topH = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 64;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--topbar-h", `${topH}px`);
    const offset = stickyBar ? topH + Math.ceil(stickyBar.getBoundingClientRect().height) + 16 : topH + 16;
    rootStyle.setProperty("--sticky-offset", `${offset}px`);
  }

  let navScrollSyncFn = null;
  function setupMainNavScroll() {
    const nav = document.getElementById("mainNav");
    const leftBtn = document.getElementById("navScrollLeft");
    const rightBtn = document.getElementById("navScrollRight");
    if (!nav) return;

    const updateBtns = () => {
      const canScroll = nav.scrollWidth > nav.clientWidth + 4;
      if (leftBtn) leftBtn.hidden = !canScroll || nav.scrollLeft <= 3;
      if (rightBtn) rightBtn.hidden = !canScroll || nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 3;
    };
    navScrollSyncFn = updateBtns;

    if (leftBtn) {
      leftBtn.addEventListener("click", () => nav.scrollBy({ left: -220, behavior: "smooth" }));
    }
    if (rightBtn) {
      rightBtn.addEventListener("click", () => nav.scrollBy({ left: 220, behavior: "smooth" }));
    }
    nav.addEventListener("scroll", updateBtns, { passive: true });
    window.addEventListener("resize", () => {
      updateBtns();
      syncStickyOffsets();
    });
    nav.addEventListener(
      "wheel",
      (e) => {
        if (nav.scrollWidth <= nav.clientWidth) return;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (delta !== 0) {
          e.preventDefault();
          nav.scrollLeft += delta;
        }
      },
      { passive: false }
    );

    let dragging = false;
    let dragged = false;
    let startX = 0;
    let startLeft = 0;
    nav.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || nav.scrollWidth <= nav.clientWidth) return;
      dragging = true;
      dragged = false;
      startX = e.clientX;
      startLeft = nav.scrollLeft;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        nav.classList.add("is-dragging");
      }
      if (dragged) nav.scrollLeft = startLeft - dx;
    });
    window.addEventListener("mouseup", () => {
      if (!dragging) return;
      dragging = false;
      nav.classList.remove("is-dragging");
      if (dragged) {
        const blockClick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        nav.addEventListener("click", blockClick, { capture: true, once: true });
        setTimeout(() => nav.removeEventListener("click", blockClick, true), 50);
      }
    });
    requestAnimationFrame(updateBtns);
  }

  function setTab(nextTab) {
    if (state.tab === "exam" && state.exam.phase === "taking" && nextTab !== "exam") {
      openModal(
        "Đang làm bài thi thử",
        "<p>Bạn đang làm dở đề thi thử. Rời khỏi tab này sẽ <strong>tự động lưu &amp; tạm dừng đồng hồ</strong> để bạn làm tiếp bất kỳ lúc nào.</p>",
        [
          { label: "Ở lại làm tiếp", cls: "btn-primary" },
          {
            label: "Tạm dừng & chuyển tab",
            onClick: () => {
              state.exam.paused = true;
              saveExamDraft();
              setAutoSaveActiveSession(null);
              state.tab = nextTab;
              saveNavState(nextTab);
              syncNav();
              render();
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
          },
        ]
      );
      return;
    }
    if (state.tab === "pdfdrill" && state.pdfDrill.phase === "taking" && nextTab !== "pdfdrill") {
      openModal(
        "Đang luyện Đề cương PDF",
        "<p>Bạn đang làm dở bài luyện Đề cương PDF. Rời khỏi tab này sẽ <strong>tự động lưu &amp; tạm dừng đồng hồ</strong> để bạn làm tiếp bất kỳ lúc nào.</p>",
        [
          { label: "Ở lại làm tiếp", cls: "btn-primary" },
          {
            label: "Tạm dừng & chuyển tab",
            onClick: () => {
              state.pdfDrill.paused = true;
              savePdfDrillDraft();
              setAutoSaveActiveSession(null);
              state.tab = nextTab;
              saveNavState(nextTab);
              syncNav();
              render();
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
          },
        ]
      );
      return;
    }
    state.tab = nextTab;
    saveNavState(nextTab);
    syncNav();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncNav() {
    let activeEl = null;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const isAct = b.dataset.tab === state.tab;
      b.classList.toggle("active", isAct);
      if (isAct) activeEl = b;
    });
    const excnt = document.getElementById("navCountExam");
    if (excnt) excnt.textContent = String(DB.exams.length);
    const pdfcnt = document.getElementById("navCountPdf");
    if (pdfcnt) pdfcnt.textContent = String(PDF_ITEMS.length);
    const cnt = document.getElementById("navCountPractice");
    if (cnt) cnt.textContent = String(ALL_ITEMS.length);
    const ecnt = document.getElementById("navCountEssay");
    if (ecnt) ecnt.textContent = String((DB.essays || []).length);
    if (activeEl && activeEl.scrollIntoView) {
      try {
        activeEl.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      } catch {}
    }
    if (navScrollSyncFn) requestAnimationFrame(navScrollSyncFn);
  }

  function render() {
    const main = document.getElementById("mainContent");
    if (state.tab === "lab") main.innerHTML = renderLabView();
    else if (state.tab === "exam") main.innerHTML = renderExamView();
    else if (state.tab === "pdfdrill") main.innerHTML = renderPdfDrillView();
    else if (state.tab === "practice") main.innerHTML = renderPracticeView();
    else if (state.tab === "essay") main.innerHTML = renderEssayView();
    else if (state.tab === "games") main.innerHTML = renderGamesView();
    else if (state.tab === "theory") main.innerHTML = renderTheoryView();
    bindViewEvents();
    requestAnimationFrame(syncStickyOffsets);
  }

  // =========================================================================
  // TAB 1: INTERACTIVE GENETICS LAB
  // =========================================================================
  function renderLabView() {
    const masteredCnt = Object.keys(store.mastered).length;
    const wrongCnt = Object.keys(store.wrong).length;
    const fcCnt = Object.keys(store.fcMastered).length;

    return `
      <div class="container">
        <section class="hero-cute">
          <div>
            <span class="hero-kicker">🌱 Sinh học 12 (KNTT) • Chương II: Bài 8 → Bài 11</span>
            <h1 class="hero-title">Ôn Mendel – Morgan &amp; Lai Phân Tích thật nhẹ nhàng ✨</h1>
            <p class="hero-desc">
              Kéo thanh trượt tần số hoán vị <strong>f</strong>, xem bảng Punnett đổi màu trực tiếp, nắm trọn công thức giải nhanh
              <strong>A_B_ − aabb = 50%</strong> rồi làm đề 20 phút chuẩn 3 phần của Bộ GD&amp;ĐT!
            </p>
            <div class="hero-cta-row">
              <button class="btn btn-primary" data-goto="exam">⚡ Làm đề thi thử 20p</button>
              <button class="btn btn-peach" data-action="practice-testcross">🧪 Luyện riêng Lai Phân Tích</button>
              <button class="btn" data-action="goto-ratio-game">🎮 Chơi Game Đoán Tỉ Lệ</button>
            </div>
          </div>
          <div class="hero-stats">
            <div class="stat-pill">
              <div class="stat-val">${masteredCnt}/${ALL_ITEMS.length}</div>
              <div class="stat-lbl">Câu đã làm đúng</div>
            </div>
            <div class="stat-pill">
              <div class="stat-val" style="color:var(--peach)">${fcCnt}/${DB.flashcards.length}</div>
              <div class="stat-lbl">Flashcard đã thuộc</div>
            </div>
            <div class="stat-pill">
              <div class="stat-val" style="color:var(--lavender)">${store.bestRatioScore}/${DB.ratioGame.length}</div>
              <div class="stat-lbl">Kỷ lục Game Tỉ lệ</div>
            </div>
            <div class="stat-pill">
              <div class="stat-val" style="color:${wrongCnt ? "var(--danger)" : "var(--primary)"}">${wrongCnt}</div>
              <div class="stat-lbl">Câu từng sai cần ôn</div>
            </div>
          </div>
        </section>

        <div class="section-header-row">
          <div>
            <h2 class="section-title">🧪 Phòng Thí Nghiệm Lai Tương Tác</h2>
            <p class="section-sub">Chọn một phòng mô phỏng bên dưới để thấy tận mắt giao tử, bảng Punnett và cách tỉ lệ biến đổi!</p>
          </div>
        </div>

        <div class="subtabs">
          <button class="subtab-btn ${state.labSub === "punnett" ? "active" : ""}" data-labsub="punnett">🌱 Bảng Punnett Mendel &amp; Lai Phân Tích</button>
          <button class="subtab-btn ${state.labSub === "morgan" ? "active" : ""}" data-labsub="morgan">🧬 Máy Kéo Hoán Vị Gene Morgan (f%)</button>
          <button class="subtab-btn ${state.labSub === "sex" ? "active" : ""}" data-labsub="sex">🦋 Lai Giới Tính X/Y &amp; Gà ZZ/ZW</button>
        </div>

        ${state.labSub === "punnett" ? renderPunnettLab() : state.labSub === "morgan" ? renderMorganLab() : renderSexLab()}
      </div>
    `;
  }

  function renderPunnettLab() {
    const p = PUNNETT_PRESETS.find((x) => x.id === state.punnettId) || PUNNETT_PRESETS[0];
    return `
      <div class="preset-row">
        ${PUNNETT_PRESETS.map(
          (x) =>
            `<button class="preset-chip ${x.id === p.id ? "active" : ""}" data-punnett="${x.id}">${esc(x.short)}</button>`
        ).join("")}
      </div>

      <div class="lab-grid">
        <div class="card" style="padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <span class="badge badge-green">${esc(p.rule)}</span>
            <span class="badge badge-neutral">${p.rowGametes.length} × ${p.colGametes.length} tổ hợp</span>
          </div>
          <h3 style="margin:0 0 4px 0;font-size:18px">${esc(p.title)}</h3>
          <p style="margin:0 0 14px 0;color:var(--text-secondary);font-size:13.8px"><strong>${fmtBio(p.cross)}</strong></p>

          <div style="overflow-x:auto">
            <table class="punnett-table">
              <thead>
                <tr>
                  <th>♂ \\ ♀</th>
                  ${p.colGametes.map((g) => `<th>${fmtBio(g)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${p.rowGametes
                  .map(
                    (rg, ri) => `
                  <tr>
                    <th>${fmtBio(rg)}</th>
                    ${p.cells[ri]
                      .map(
                        (c) => `
                      <td style="background:${c.bg};border-color:${c.bd}">
                        <div class="pun-geno">${fmtBio(c.g)}</div>
                        <div class="pun-pheno">${esc(c.p)}</div>
                      </td>`
                      )
                      .join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card" style="padding:20px">
          <h3 style="margin:0 0 12px 0;font-size:17.5px">📊 Tỉ Lệ Kiểu Hình Đời Con</h3>
          ${p.ratios
            .map(
              (r) => `
            <div class="ratio-bar-item">
              <div class="ratio-bar-top">
                <span>${esc(r.label)}</span>
                <span style="color:${r.color}">${esc(r.count)} (${fmtPct(r.pct)})</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${r.pct}%;background:${r.color}"></div>
              </div>
            </div>`
            )
            .join("")}

          <div style="margin:14px 0;padding:10px 13px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);font-size:13.5px;font-weight:700;color:var(--text-secondary)">
            ✨ Tóm tắt: ${esc(p.summary)}
          </div>

          <div class="formula-callout">
            <strong>💡 Mẹo nhớ nhanh đi thi:</strong><br/>${fmtBio(p.takeaway)}
          </div>
        </div>
      </div>
    `;
  }

  function renderMorganLab() {
    const mp = MORGAN_PRESETS.find((x) => x.id === state.morganId) || MORGAN_PRESETS[0];
    const f = Math.max(0, Math.min(50, Number(state.morganF) || 0));
    const lk = (100 - f) / 2;
    const hv = f / 2;

    // Parent 1 gametes
    const g1 = mp.cis
      ? [
          { name: "AB", pct: lk, kind: "lk" },
          { name: "ab", pct: lk, kind: "lk" },
          { name: "Ab", pct: hv, kind: "hv" },
          { name: "aB", pct: hv, kind: "hv" },
        ]
      : [
          { name: "Ab", pct: lk, kind: "lk" },
          { name: "aB", pct: lk, kind: "lk" },
          { name: "AB", pct: hv, kind: "hv" },
          { name: "ab", pct: hv, kind: "hv" },
        ];

    // Offspring phenotypes (100% verified genetics math)
    let pAB, pAb, paB, pab, formulaNote;
    if (mp.mode === "tc_cis") {
      pAB = lk;
      pab = lk;
      pAb = hv;
      paB = hv;
      formulaNote = `<strong>Lai phân tích AB/ab × ab/ab:</strong> Tỉ lệ kiểu hình đời con BẰNG ĐÚNG tỉ lệ giao tử! Hai nhóm nhỏ (A_bb + aaB_) = <strong>${fmtPct(pAb)} + ${fmtPct(paB)} = ${f}% = f</strong> ↔ Khoảng cách trên bản đồ di truyền = <strong>${f} cM</strong>!`;
    } else if (mp.mode === "tc_trans") {
      pAb = lk;
      paB = lk;
      pAB = hv;
      pab = hv;
      formulaNote = `<strong>Lai phân tích dị hợp chéo Ab/aB × ab/ab:</strong> Cẩn thận ngược chiều! Nhóm LIÊN KẾT chiếm đa số là A_bb &amp; aaB_ (${fmtPct(lk)}), còn nhóm HOÁN VỊ chiếm ít hơn là A_B_ &amp; aabb (${fmtPct(hv)}) → f = <strong>${fmtPct(pAB)} + ${fmtPct(pab)} = ${f}%</strong>!`;
    } else if (mp.mode === "plant_cis") {
      const ab1 = lk / 100;
      pab = ab1 * ab1 * 100;
      pAB = 50 + pab;
      pAb = 25 - pab;
      paB = 25 - pab;
      formulaNote = `<strong>Đẳng thức vàng 2 bên hoán vị (f = ${f}%):</strong> ab = (1 − f)/2 = <strong>${fmtPct(lk)}</strong> → aabb = (${(ab1).toFixed(3).replace(/0+$/, "").replace(/\.$/, "")})² = <strong>${fmtPct(pab)}</strong>.<br/>Suy ra ngay: A_B_ = 50% + aabb = <strong>${fmtPct(pAB)}</strong> | A_bb = aaB_ = 25% − aabb = <strong>${fmtPct(pAb)}</strong>!`;
    } else {
      const abF = lk / 100;
      pab = abF * 0.5 * 100;
      pAB = 50 + pab;
      pAb = 25 - pab;
      paB = 25 - pab;
      formulaNote = `<strong>BẪY RUỒI GIẤM (♀ HV f = ${f}%, ♂ Liên kết HT cho ab = 50%):</strong> aabb = ${fmtPct(lk)} × 50% = <strong>${fmtPct(pab)}</strong>.<br/>Vẫn áp dụng được đẳng thức vàng: A_B_ = 50% + aabb = <strong>${fmtPct(pAB)}</strong> | A_bb = aaB_ = 25% − aabb = <strong>${fmtPct(pAb)}</strong>!`;
    }

    const topRightGene = mp.cis ? "B" : "b";
    const botRightGene = mp.cis ? "b" : "B";
    const crossOpacity = f === 0 ? 0.12 : Math.min(1, 0.3 + (f / 50) * 0.7);
    const geneDistX = 78 + (f / 50) * 140; // visual distance scales smoothly with f!

    return `
      <div class="preset-row">
        ${MORGAN_PRESETS.map(
          (x) =>
            `<button class="preset-chip ${x.id === mp.id ? "active" : ""}" data-morgan="${x.id}">${esc(x.short)}</button>`
        ).join("")}
      </div>

      <div class="lab-grid">
        <div class="card" style="padding:20px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <span class="badge badge-peach">🧬 Bài 11 • Morgan</span>
            <span class="badge badge-green">Khoảng cách bản đồ: ${f} cM</span>
          </div>
          <h3 style="margin:0 0 4px 0;font-size:18px">${esc(mp.title)}</h3>
          <p style="margin:0 0 14px 0;color:var(--text-secondary);font-size:13.8px"><strong>${fmtBio(mp.cross)}</strong></p>

          <div class="slider-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <label for="morganSlider" style="font-weight:800;font-size:14.5px">
                🎚️ Kéo tần số hoán vị gene (f):
                <span style="color:var(--peach);font-size:17px" id="morganFVal">${f}%</span>
              </label>
              <span class="badge ${f === 0 ? "badge-green" : f === 50 ? "badge-lavender" : "badge-peach"}">
                ${f === 0 ? "Liên kết hoàn toàn!" : f === 50 ? "Giống PLĐL (50%)!" : `Hoán vị ${f}% (${f} cM)`}
              </span>
            </div>
            <input type="range" id="morganSlider" min="0" max="50" step="1" value="${f}" />
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
              ${[
                { v: 0, l: "0% (LK HT)" },
                { v: 17, l: "17% (Ruồi Morgan)" },
                { v: 20, l: "20%" },
                { v: 30, l: "30%" },
                { v: 40, l: "40%" },
                { v: 50, l: "50% (Tối đa)" },
              ]
                .map(
                  (q) =>
                    `<button type="button" class="chip ${f === q.v ? "active" : ""}" data-setf="${q.v}">${q.l}</button>`
                )
                .join("")}
            </div>
          </div>

          <!-- Cute SVG Chromosome Crossing-Over Diagram -->
          <div style="background:var(--surface-alt);border:1.5px solid var(--border);border-radius:16px;padding:12px 14px;margin-bottom:14px">
            <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;display:flex;justify-content:space-between">
              <span>Mô phỏng cặp NST tương đồng (kì đầu GP I)</span>
              <span>d(A–B) = ${f} cM</span>
            </div>
            <svg viewBox="0 0 360 116" width="100%" style="display:block;max-height:118px">
              <!-- Top Chromosome (green) -->
              <rect x="28" y="24" width="304" height="16" rx="8" fill="#a7e3c7" stroke="#2d8a62" stroke-width="2"/>
              <!-- Bottom Chromosome (peach) -->
              <rect x="28" y="76" width="304" height="16" rx="8" fill="#fbc9ba" stroke="#e07a5f" stroke-width="2"/>
              <!-- Crossing-over X lines -->
              <g opacity="${crossOpacity}">
                <line x1="${58 + (geneDistX - 58) * 0.4}" y1="40" x2="${58 + (geneDistX - 58) * 0.6}" y2="76" stroke="#7c5cfa" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>
                <line x1="${58 + (geneDistX - 58) * 0.6}" y1="40" x2="${58 + (geneDistX - 58) * 0.4}" y2="76" stroke="#7c5cfa" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>
                <rect x="${geneDistX + 20}" y="49" width="76" height="19" rx="9" fill="#f3efff" stroke="#d5c8fe" stroke-width="1"/>
                <text x="${geneDistX + 58}" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c5cfa">${f > 0 ? `TĐC ${f}%` : "Không TĐC"}</text>
              </g>
              <!-- Locus A / a -->
              <circle cx="58" cy="32" r="11" fill="#2d8a62"/>
              <text x="58" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">A</text>
              <circle cx="58" cy="84" r="11" fill="#e07a5f"/>
              <text x="58" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">a</text>
              <!-- Locus B / b (moves farther as f grows!) -->
              <circle cx="${geneDistX}" cy="32" r="11" fill="#2d8a62"/>
              <text x="${geneDistX}" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${topRightGene}</text>
              <circle cx="${geneDistX}" cy="84" r="11" fill="#e07a5f"/>
              <text x="${geneDistX}" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${botRightGene}</text>
              <!-- Map distance bracket -->
              <line x1="58" y1="106" x2="${geneDistX}" y2="106" stroke="#4e6358" stroke-width="1.5"/>
              <text x="${(58 + geneDistX) / 2}" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4e6358">${f} cM</text>
            </svg>
          </div>

          <div style="font-size:13.5px;font-weight:800;margin-bottom:4px">
            Giao tử cơ thể có hoán vị (${mp.cis ? "AB/ab" : "Ab/aB"}):
          </div>
          <div class="gamete-grid">
            ${g1
              .map(
                (g) => `
              <div class="gamete-pill ${g.kind}">
                <div class="gamete-name">${g.name}</div>
                <div class="gamete-pct">${fmtPct(g.pct)}</div>
                <div class="gamete-tag">${g.kind === "lk" ? "Liên kết" : "Hoán vị"}</div>
              </div>`
              )
              .join("")}
          </div>
          ${
            mp.mode === "fly_cis"
              ? `<div style="font-size:13px;padding:9px 12px;border-radius:12px;background:var(--lavender-soft);border:1px solid var(--lavender-border);color:var(--lavender);font-weight:700">
                   🪰 Giao tử ruồi ĐỰC (AB/ab — KHÔNG hoán vị): <strong>50% AB : 50% ab</strong> (0% Ab, 0% aB)!
                 </div>`
              : ""
          }
        </div>

        <div class="card" style="padding:20px">
          <h3 style="margin:0 0 12px 0;font-size:17.5px">📊 Tỉ Lệ 4 Kiểu Hình Đời Con (Cập nhật trực tiếp)</h3>
          ${[
            { lbl: "🌟 Trội cả 2 tính trạng (A_B_)", pct: pAB, col: "#2d8a62" },
            { lbl: "🌿 Trội A, lặn b (A_bb)", pct: pAb, col: "#e07a5f" },
            { lbl: "🌼 Lặn a, trội B (aaB_)", pct: paB, col: "#d97706" },
            { lbl: "🫐 Lặn cả 2 tính trạng (aabb)", pct: pab, col: "#7c5cfa" },
          ]
            .map(
              (r) => `
            <div class="ratio-bar-item">
              <div class="ratio-bar-top">
                <span>${r.lbl}</span>
                <span style="color:${r.col}">${fmtPct(r.pct)}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${Math.max(0, Math.min(100, r.pct))}%;background:${r.col}"></div>
              </div>
            </div>`
            )
            .join("")}

          <div class="formula-callout" style="margin-top:16px">
            ${formulaNote}
          </div>

          <div style="margin-top:14px;padding:11px 14px;border-radius:14px;background:var(--primary-soft);border:1px solid var(--primary-border);font-size:13px">
            <strong>📌 Quy tắc mốc 25%:</strong> Giao tử <strong>&gt; 25%</strong> là giao tử LIÊN KẾT <code>(1−f)/2</code>; giao tử <strong>&lt; 25%</strong> là giao tử HOÁN VỊ <code>f/2</code>. Không bao giờ có <code>f &gt; 50%</code>!
          </div>
        </div>
      </div>
    `;
  }

  function renderSexLab() {
    const sp = SEX_PRESETS.find((x) => x.id === state.sexId) || SEX_PRESETS[0];
    return `
      <div class="preset-row">
        ${SEX_PRESETS.map(
          (x) =>
            `<button class="preset-chip ${x.id === sp.id ? "active" : ""}" data-sex="${x.id}">${esc(x.short)}</button>`
        ).join("")}
      </div>

      <div class="lab-grid">
        <div class="card" style="padding:20px">
          <div style="margin-bottom:8px"><span class="badge badge-lavender">🦋 Bài 10 • Di truyền liên kết giới tính</span></div>
          <h3 style="margin:0 0 4px 0;font-size:18px">${esc(sp.title)}</h3>
          <p style="margin:0 0 14px 0;color:var(--text-secondary);font-size:13.8px"><strong>${fmtBio(sp.cross)}</strong></p>

          <div style="overflow-x:auto">
            <table class="punnett-table">
              <thead>
                <tr>
                  <th>Giao tử</th>
                  ${sp.colGametes.map((g) => `<th>${fmtBio(g)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${sp.rowGametes
                  .map(
                    (rg, ri) => `
                  <tr>
                    <th>${fmtBio(rg)}</th>
                    ${sp.cells[ri]
                      .map(
                        (c) => `
                      <td style="background:${c.bg};border-color:${c.bd}">
                        <div class="pun-geno">${fmtBio(c.g)}</div>
                        <div class="pun-pheno">${esc(c.p)}</div>
                      </td>`
                      )
                      .join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card" style="padding:20px">
          <h3 style="margin:0 0 12px 0;font-size:17.5px">⚖️ Phân Bố Kiểu Hình Theo Từng Giới</h3>
          <div style="padding:12px 14px;border-radius:14px;background:var(--peach-soft);border:1.5px solid var(--peach-border);margin-bottom:10px">
            <div style="font-weight:800;color:var(--peach);font-size:13.5px;margin-bottom:3px">♀ GIỚI CÁI</div>
            <div style="font-size:14px;font-weight:600">${fmtBio(sp.femaleSummary)}</div>
          </div>
          <div style="padding:12px 14px;border-radius:14px;background:var(--lavender-soft);border:1.5px solid var(--lavender-border);margin-bottom:14px">
            <div style="font-weight:800;color:var(--lavender);font-size:13.5px;margin-bottom:3px">♂ GIỚI ĐỰC</div>
            <div style="font-size:14px;font-weight:600">${fmtBio(sp.maleSummary)}</div>
          </div>

          <div class="formula-callout">
            <strong>💡 Điểm ăn điểm Bài 10:</strong><br/>${fmtBio(sp.takeaway)}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 2: 20-MINUTE 3-PART MOCK EXAM
  // =========================================================================
  function renderExamView() {
    if (state.exam.phase === "taking") return renderExamTaking();
    if (state.exam.phase === "result") return renderExamResult();
    return renderExamHub();
  }

  function renderExamHub() {
    const mockExams = DB.exams.filter((ex) => ex.group === "mock5");
    const otherExams = DB.exams.filter((ex) => ex.group !== "mock5");
    const bestScoreMap = {};
    (store.history || []).forEach((h) => {
      if (!bestScoreMap[h.examName] || h.score > bestScoreMap[h.examName]) {
        bestScoreMap[h.examName] = h.score;
      }
    });
    const renderExamCard = (ex, highlight) => {
      const essayCnt = Array.isArray(ex.essay_ids) ? ex.essay_ids.length : 0;
      const best = bestScoreMap[ex.name];
      return `
            <div class="card exam-card" ${highlight ? 'style="border-color:var(--primary-border);background:linear-gradient(155deg, var(--surface) 0%, var(--primary-soft) 100%)"' : ""}>
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge badge-green">${esc(ex.code)}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    ${best !== undefined ? `<span class="badge badge-amber">🏆 Cao nhất: ${best.toFixed(2)}đ</span>` : ""}
                    <span class="badge badge-peach">${esc(ex.badge)}</span>
                  </div>
                </div>
                <h3 style="margin:0 0 6px 0;font-size:18px">${esc(ex.name)}</h3>
                <p style="margin:0;color:var(--text-secondary);font-size:13.8px">${esc(ex.subtitle)}</p>
              </div>
              <div class="exam-card-foot">
                <span style="font-size:13px;color:var(--text-muted);font-weight:700">⏱ ${ex.duration_min} phút • ${ex.mc_ids.length} TN + ${ex.tf_ids.length} Đ/S + ${ex.sa_ids.length} TLN${essayCnt ? ` + ${essayCnt} Tự luận` : ""}</span>
                <button class="btn btn-primary btn-sm" data-start-exam="${ex.id}">Bắt đầu làm đề →</button>
              </div>
            </div>`;
    };

    const savedExamDraft = loadAutoSave().exam;
    const examDraftBanner = (() => {
      if (!savedExamDraft || !savedExamDraft.spec) return "";
      const ex = savedExamDraft.spec;
      const mcDone = (ex.mc_ids || []).filter((id) => (savedExamDraft.mcAns || {})[id] !== undefined).length;
      const tfDone = (ex.tf_ids || []).filter((id) => Object.keys(((savedExamDraft.tfAns || {})[id] || {})).length === 4).length;
      const saDone = (ex.sa_ids || []).filter((id) => String((savedExamDraft.saAns || {})[id] || "").trim() !== "").length;
      const totalQ = (ex.mc_ids || []).length + (ex.tf_ids || []).length + (ex.sa_ids || []).length;
      return `
        <div class="card" style="padding:14px 18px;margin-bottom:16px;border-color:var(--primary-border);background:linear-gradient(155deg, var(--surface) 0%, var(--primary-soft) 100%);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-weight:800;font-size:15px;color:var(--primary)">💾 Phát hiện đề thi đang làm dở: ${esc(ex.name)}</div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:2px">
              Đã làm <strong>${mcDone + tfDone + saDone}/${totalQ}</strong> câu • Còn <strong>${fmtTime(savedExamDraft.remainSec || 0)}</strong> • Lưu lúc ${fmtSavedClock(savedExamDraft.savedAt)}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-primary btn-sm" id="examResumeDraftBtn">▶ Tiếp tục làm tiếp</button>
            <button type="button" class="btn btn-sm btn-soft-danger" id="examDiscardDraftBtn">🗑️ Xóa bản nháp</button>
          </div>
        </div>`;
    })();

    return `
      <div class="container">
        ${examDraftBanner}
        <div class="section-header-row">
          <div>
            <h2 class="section-title">⚡ Luyện Đề Thi Thử CK1 &amp; Mendel–Morgan (Thang 10)</h2>
            <p class="section-sub">Gồm <strong>5 đề thi thử CK1 mới (kèm Tự luận chuẩn đề cương)</strong>, <strong>2 đề PDF trường (45p)</strong> và <strong>3 đề Mendel–Morgan (20p)</strong>!</p>
          </div>
          <label class="chip" style="display:inline-flex;align-items:center;gap:7px;cursor:pointer">
            <input type="checkbox" id="examShuffleToggle" ${state.exam.shuffle ? "checked" : ""} />
            <span>Trộn thứ tự câu &amp; đáp án</span>
          </label>
        </div>

        ${
          mockExams.length
            ? `
          <div style="margin:4px 0 12px 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <h3 style="margin:0;font-size:17px;color:var(--primary)">🔥 Bộ 5 Đề Thi Thử CK1 Mới (Đề 01 → Đề 05)</h3>
            <span class="badge badge-green">Giải siêu chi tiết cho người mất gốc • Tự luận đúng đề cương</span>
          </div>
          <div class="exam-grid" style="margin-bottom:22px">
            ${mockExams.map((ex) => renderExamCard(ex, true)).join("")}
          </div>`
            : ""
        }

        <div style="margin:4px 0 12px 0">
          <h3 style="margin:0;font-size:16.5px;color:var(--text-secondary)">📚 Đề PDF Trường &amp; Đề Ngẫu Nhiên</h3>
        </div>
        <div class="exam-grid">
          ${otherExams.map((ex) => renderExamCard(ex, false)).join("")}

          <div class="card exam-card" style="background:linear-gradient(145deg, var(--surface) 0%, var(--lavender-soft) 100%);border-color:var(--lavender-border)">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
                <span class="badge badge-lavender">🎲 ĐỀ NGẪU NHIÊN CUỐI HK1</span>
                <span class="badge badge-amber">Đủ 5 chủ đề PDF</span>
              </div>
              <h3 style="margin:0 0 6px 0;font-size:18px">Sinh Đề Ngẫu Nhiên Đề Cương PDF (45p)</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:13.8px">
                Tự động bốc 18 câu Trắc nghiệm từ 5 chủ đề PDF + 4 câu Đúng/Sai + 4 bài Trả lời ngắn chuẩn thang điểm 10!
              </p>
            </div>
            <div class="exam-card-foot">
              <span style="font-size:13px;color:var(--text-muted);font-weight:700">⏱ 45 phút • Thang 10,0đ</span>
              <button class="btn btn-lavender btn-sm" data-start-exam="__random_pdf__">Tạo đề PDF 🎲</button>
            </div>
          </div>

          <div class="card exam-card" style="background:linear-gradient(145deg, var(--surface) 0%, var(--primary-soft) 100%);border-color:var(--primary-border)">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
                <span class="badge badge-green">🎲 ĐỀ MENDEL – MORGAN</span>
                <span class="badge badge-amber">Bài 8 → 11</span>
              </div>
              <h3 style="margin:0 0 6px 0;font-size:18px">Sinh Đề Nhanh 20 Phút (Mendel–Morgan)</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:13.8px">
                Tự động bốc 12 Trắc nghiệm + 2 Đúng/Sai + 4 Trả lời ngắn chuyên sâu quy luật di truyền &amp; hoán vị gene!
              </p>
            </div>
            <div class="exam-card-foot">
              <span style="font-size:13px;color:var(--text-muted);font-weight:700">⏱ 20 phút • Thang 10,0đ</span>
              <button class="btn btn-primary btn-sm" data-start-exam="__random__">Tạo đề 20p 🎲</button>
            </div>
          </div>
        </div>

        ${
          store.history.length
            ? `
          <div class="card" style="padding:20px">
            <div class="section-header-row" style="margin-bottom:10px">
              <h3 style="margin:0;font-size:17px">📜 Lịch Sử Điểm Thi Gần Đây</h3>
              <button class="btn btn-sm btn-soft-danger" id="clearHistoryBtn">Xóa lịch sử</button>
            </div>
            <div style="overflow-x:auto">
              <table class="std-table">
                <thead>
                  <tr><th>Đề thi</th><th>Điểm</th><th>Trắc nghiệm</th><th>Đúng/Sai</th><th>Trả lời ngắn</th><th>Thời gian</th></tr>
                </thead>
                <tbody>
                  ${store.history
                    .slice(0, 10)
                    .map(
                      (h) => `
                    <tr>
                      <td><strong>${esc(h.examName)}</strong></td>
                      <td><span class="badge ${h.score >= 8 ? "badge-green" : h.score >= 6.5 ? "badge-amber" : "badge-danger"}">${h.score.toFixed(2)} / 10</span></td>
                      <td>${h.mcCorrect}/${h.mcTotal || 12}</td>
                      <td>${h.tfScore.toFixed(2)}/${(h.tfMax || 3.2).toFixed(1)}đ</td>
                      <td>${h.saCorrect}/${h.saTotal || 4}</td>
                      <td>${fmtTime(h.durationSec)}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>`
            : ""
        }
      </div>
    `;
  }

  function startExam(examId) {
    let spec;
    if (examId === "__random_pdf__") {
      const pdfPool = DB.mc.filter((q) => q.source === "pdf");
      const mcIds = shuffleArr(pdfPool).slice(0, 18).map((q) => q.id);
      const tfIds = shuffleArr(DB.tf.filter((q) => q.source === "pdf")).slice(0, 4).map((q) => q.id);
      const saIds = shuffleArr(DB.sa.filter((q) => q.source === "pdf")).slice(0, 4).map((q) => q.id);
      spec = {
        id: "random-pdf-" + Date.now(),
        code: "ĐỀ PDF NGẪU NHIÊN",
        name: "Đề Cuối HK1 Ngẫu Nhiên (Đề cương PDF)",
        duration_min: 45,
        mc_ids: mcIds,
        tf_ids: tfIds,
        sa_ids: saIds,
      };
    } else if (examId === "__random__") {
      const mcIds = [];
      RAW_DB.categories.forEach((c) => {
        const pool = shuffleArr(DB.mc.filter((q) => q.cat === c.id)).slice(0, 3);
        pool.forEach((q) => mcIds.push(q.id));
      });
      const tfIds = shuffleArr(DB.tf.filter((q) => (q.source || "lab") === "lab")).slice(0, 2).map((q) => q.id);
      const saIds = shuffleArr(DB.sa.filter((q) => (q.source || "lab") === "lab")).slice(0, 4).map((q) => q.id);
      spec = {
        id: "random-" + Date.now(),
        code: "ĐỀ NGẪU NHIÊN",
        name: "Đề Ngẫu Nhiên • Mendel – Morgan (Bài 8–11)",
        duration_min: 20,
        mc_ids: state.exam.shuffle ? shuffleArr(mcIds) : mcIds,
        tf_ids: tfIds,
        sa_ids: saIds,
      };
    } else {
      const base = DB.exams.find((e) => e.id === examId);
      if (!base) return;
      spec = {
        ...base,
        mc_ids: state.exam.shuffle ? shuffleArr(base.mc_ids) : base.mc_ids.slice(),
        tf_ids: state.exam.shuffle ? shuffleArr(base.tf_ids) : base.tf_ids.slice(),
        sa_ids: state.exam.shuffle ? shuffleArr(base.sa_ids) : base.sa_ids.slice(),
      };
    }

    // Build option permutations if shuffle enabled
    const optOrders = {};
    spec.mc_ids.forEach((id) => {
      optOrders[id] = state.exam.shuffle ? shuffleArr([0, 1, 2, 3]) : [0, 1, 2, 3];
    });
    spec.optOrders = optOrders;

    stopExamTimer();
    state.exam.current = spec;
    state.exam.phase = "taking";
    state.exam.mcAns = {};
    state.exam.tfAns = {};
    state.exam.saAns = {};
    state.exam.essayAns = {};
    state.exam.remainSec = spec.duration_min * 60;
    state.exam.lastAnchorId = null;
    state.exam.paused = false;
    state.exam.reviewFilter = "all";
    state.exam.lastResult = null;
    startExamTimer();
    saveExamDraft();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startExamTimer() {
    stopExamTimer();
    state.exam.timerId = setInterval(() => {
      if (state.exam.phase !== "taking" || state.exam.paused) return;
      state.exam.remainSec -= 1;
      if (state.exam.remainSec % 5 === 0) saveExamDraft();
      const el = document.getElementById("examTimerDisplay");
      if (el) {
        el.textContent = `⏱ ${fmtTime(state.exam.remainSec)}`;
        el.className = `timer-pill ${state.exam.remainSec <= 60 ? "danger" : state.exam.remainSec <= 240 ? "warn" : ""}`;
      }
      if (state.exam.remainSec <= 0) {
        stopExamTimer();
        toast("⏰ Hết giờ! Hệ thống tự động chấm bài cho bạn.");
        gradeAndShowResult();
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
  }

  function renderExamTaking() {
    const ex = state.exam.current;
    const w = getExamWeights(ex);
    const mcDone = ex.mc_ids.filter((id) => state.exam.mcAns[id] !== undefined).length;
    const tfDone = ex.tf_ids.filter((id) => {
      const a = state.exam.tfAns[id] || {};
      return Object.keys(a).length === 4;
    }).length;
    const saDone = ex.sa_ids.filter((id) => String(state.exam.saAns[id] || "").trim() !== "").length;
    const totalDone = mcDone + tfDone + saDone;
    const totalQ = ex.mc_ids.length + ex.tf_ids.length + ex.sa_ids.length;

    return `
      <div class="container">
        <div class="exam-sticky-bar">
          <div>
            <strong style="font-size:15.5px">${esc(ex.name)}</strong>
            <div style="font-size:12.5px;color:var(--text-muted)">Đã làm: <strong id="examDoneCount">${totalDone}/${totalQ}</strong> câu • Điểm tối đa 10,0</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span id="examAutoSaveBadge" class="badge badge-green">${lastExamSavedClock ? `💾 Đã lưu ${lastExamSavedClock}` : "💾 Tự động lưu"}</span>
            <span id="examTimerDisplay" class="timer-pill ${state.exam.remainSec <= 60 ? "danger" : state.exam.remainSec <= 240 ? "warn" : ""}">⏱ ${fmtTime(state.exam.remainSec)}</span>
            <button class="btn btn-sm" id="examPauseBtn">${state.exam.paused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}</button>
            <button class="btn btn-primary btn-sm" id="examSubmitBtn">Nộp bài &amp; Chấm điểm</button>
          </div>
        </div>

        <div class="exam-workspace">
          <div>
            <div class="part-divider">
              <h3>PHẦN I • TRẮC NGHIỆM NHIỀU LỰA CHỌN (${ex.mc_ids.length} câu × ${w.mcEach.toFixed(2).replace(".", ",")}đ = ${w.mcTotal.toFixed(1).replace(".", ",")} điểm)</h3>
              <p>Chọn 1 đáp án đúng nhất cho mỗi câu hỏi.</p>
            </div>
            ${ex.mc_ids
              .map((id, idx) => {
                const q = MC_MAP[id];
                const order = ex.optOrders[id] || [0, 1, 2, 3];
                const picked = state.exam.mcAns[id];
                return `
                  <div class="card q-card" id="ex-mc-${idx}">
                    <div class="q-card-head">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <span class="badge badge-green">Câu ${idx + 1}</span>
                        ${catBadge(q.cat)}
                        ${q.testcross ? '<span class="badge badge-peach">🧪 Lai phân tích</span>' : ""}
                      </div>
                      <span class="badge badge-neutral">${esc(q.level)}</span>
                    </div>
                    <p class="q-stem">${fmtBio(q.question)}</p>
                    ${renderQuestionFigure(q)}
                    <div class="options-list">
                      ${order
                        .map(
                          (origIdx, pos) => `
                        <button type="button" class="opt-btn ${picked === origIdx ? "selected" : ""}" data-ex-mc="${id}" data-val="${origIdx}">
                          <span class="opt-key">${OPT_LETTERS[pos]}</span>
                          <span>${fmtBio(q.options[origIdx])}</span>
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>`;
              })
              .join("")}

            <div class="part-divider" style="margin-top:22px">
              <h3>PHẦN II • TRẮC NGHIỆM ĐÚNG / SAI (${ex.tf_ids.length} câu × ${w.tfEach.toFixed(1).replace(".", ",")}đ = ${w.tfTotal.toFixed(1).replace(".", ",")} điểm)</h3>
              <p>Đúng 1 ý: ${w.tfArr[1]}đ • 2 ý: ${w.tfArr[2]}đ • 3 ý: ${w.tfArr[3]}đ • 4 ý: ${w.tfArr[4].toFixed(2)}đ (chuẩn thang điểm Bộ GD&amp;ĐT).</p>
            </div>
            ${ex.tf_ids
              .map((id, idx) => {
                const q = TF_MAP[id];
                const ansMap = state.exam.tfAns[id] || {};
                return `
                  <div class="card q-card" id="ex-tf-${idx}">
                    <div class="q-card-head">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <span class="badge badge-lavender">Đúng/Sai ${idx + 1}</span>
                        ${catBadge(q.cat)}
                      </div>
                    </div>
                    <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
                    <div class="passage-box">${fmtBio(q.passage)}</div>
                    ${renderQuestionFigure(q)}
                    <div class="tf-list">
                      ${q.statements
                        .map((st) => {
                          const v = ansMap[st.key];
                          return `
                            <div class="tf-row">
                              <div class="tf-row-main">
                                <div><strong>${st.key})</strong> ${fmtBio(st.text)}</div>
                                <div class="tf-toggles">
                                  <button type="button" class="tf-pill ${v === true ? "picked-true" : ""}" data-ex-tf="${id}" data-key="${st.key}" data-val="true">Đúng</button>
                                  <button type="button" class="tf-pill ${v === false ? "picked-false" : ""}" data-ex-tf="${id}" data-key="${st.key}" data-val="false">Sai</button>
                                </div>
                              </div>
                            </div>`;
                        })
                        .join("")}
                    </div>
                  </div>`;
              })
              .join("")}

            <div class="part-divider" style="margin-top:22px">
              <h3>PHẦN III • TRẢ LỜI NGẮN TÍNH TOÁN (${ex.sa_ids.length} câu × ${w.saEach.toFixed(3).replace(/0$/, "").replace(".", ",")}đ = ${w.saTotal.toFixed(1).replace(".", ",")} điểm)</h3>
              <p>Nhập con số kết quả (hỗ trợ cả dấu chấm <code>.</code> và dấu phẩy <code>,</code>).</p>
            </div>
            ${ex.sa_ids
              .map((id, idx) => {
                const q = SA_MAP[id];
                const val = state.exam.saAns[id] || "";
                return `
                  <div class="card q-card" id="ex-sa-${idx}">
                    <div class="q-card-head">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                        <span class="badge badge-amber">Trả lời ngắn ${idx + 1}</span>
                        ${catBadge(q.cat)}
                        ${q.testcross ? '<span class="badge badge-peach">🧪 Lai phân tích</span>' : ""}
                      </div>
                    </div>
                    <p class="q-stem">${fmtBio(q.question)}</p>
                    ${renderQuestionFigure(q)}
                    <div class="sa-input-row">
                      <input class="sa-input" type="text" placeholder="Nhập đáp số..." value="${esc(val)}" data-ex-sa="${id}" />
                      <span style="font-weight:700;color:var(--text-muted)">${esc(q.unit)}</span>
                    </div>
                  </div>`;
              })
              .join("")}

            ${
              Array.isArray(ex.essay_ids) && ex.essay_ids.length
                ? `
              <div class="part-divider" style="margin-top:22px">
                <h3>PHẦN IV • TỰ LUẬN CHUẨN ĐỀ CƯƠNG (${ex.essay_ids.length} câu — Tự kiểm tra theo đáp án mẫu)</h3>
                <p>Phần này giữ nguyên đề Tự luận trong Đề cương trường để bạn tập viết; sau khi nộp bài sẽ hiện đầy đủ ý chính và lời giải chi tiết.</p>
              </div>
              ${ex.essay_ids
                .map((id, idx) => {
                  const es = ES_MAP[id];
                  if (!es) return "";
                  const draft = state.exam.essayAns[id] || "";
                  return `
                    <div class="card q-card" id="ex-es-${idx}">
                      <div class="q-card-head">
                        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                          <span class="badge badge-peach">Tự luận ${idx + 1}</span>
                          ${catBadge(es.cat)}
                        </div>
                        <span class="badge badge-neutral">Chuẩn đề cương gốc</span>
                      </div>
                      <h4 style="margin:0 0 8px 0">${esc(es.title)}</h4>
                      <p class="q-stem">${fmtBio(es.question)}</p>
                      ${renderQuestionFigure(es)}
                      <textarea class="essay-textarea" data-exessay="${es.id}" placeholder="Gõ nhanh dàn ý / bài giải tự luận của bạn để đối chiếu đáp án mẫu sau khi nộp bài...">${esc(draft)}</textarea>
                    </div>`;
                })
                .join("")}`
                : ""
            }
          </div>

          <aside class="card exam-sidebar">
            <div class="exam-sidebar-head">
              <strong style="font-size:13.5px;color:var(--primary)">📋 Bảng câu hỏi</strong>
              <span id="examSidebarDone" class="badge badge-green">${totalDone}/${totalQ}</span>
            </div>
            <div class="exam-sidebar-body">
              <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--primary)">Phần I — Trắc nghiệm (${ex.mc_ids.length})</div>
              <div class="palette-grid">
                ${ex.mc_ids
                  .map(
                    (id, i) =>
                      `<button type="button" id="ex-mc-pal-${id}" class="pal-btn ${state.exam.mcAns[id] !== undefined ? "answered" : ""}" data-scroll="ex-mc-${i}">${i + 1}</button>`
                  )
                  .join("")}
              </div>
              <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--lavender)">Phần II — Đúng/Sai (${ex.tf_ids.length})</div>
              <div class="palette-grid" style="grid-template-columns:repeat(2,1fr)">
                ${ex.tf_ids
                  .map((id, i) => {
                    const n = Object.keys(state.exam.tfAns[id] || {}).length;
                    const cls = n === 4 ? "answered" : n > 0 ? "partial" : "";
                    return `<button type="button" id="ex-tf-pal-${id}" class="pal-btn ${cls}" data-scroll="ex-tf-${i}">Đ/S ${i + 1} (${n}/4)</button>`;
                  })
                  .join("")}
              </div>
              <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--amber)">Phần III — Trả lời ngắn (${ex.sa_ids.length})</div>
              <div class="palette-grid">
                ${ex.sa_ids
                  .map(
                    (id, i) =>
                      `<button type="button" id="ex-sa-pal-${id}" class="pal-btn ${String(state.exam.saAns[id] || "").trim() ? "answered" : ""}" data-scroll="ex-sa-${i}">T${i + 1}</button>`
                  )
                  .join("")}
              </div>
              ${
                Array.isArray(ex.essay_ids) && ex.essay_ids.length
                  ? `
                <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--text-secondary)">Phần IV — Tự luận (${ex.essay_ids.length})</div>
                <div class="palette-grid">
                  ${ex.essay_ids
                    .map(
                      (id, i) =>
                        `<button type="button" id="pal-es-${id}" class="pal-btn ${String(state.exam.essayAns[id] || "").trim() ? "answered" : ""}" data-scroll="ex-es-${i}">TL${i + 1}</button>`
                    )
                    .join("")}
                </div>`
                  : ""
              }
            </div>
            <div class="exam-sidebar-foot">
              <button class="btn btn-soft-danger btn-sm" style="width:100%" id="examQuitBtn">Thoát về danh sách đề</button>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function gradeAndShowResult() {
    stopExamTimer();
    const ex = state.exam.current;
    const w = getExamWeights(ex);
    let mcCorrect = 0;
    const wrongIds = [];

    ex.mc_ids.forEach((id) => {
      const ok = state.exam.mcAns[id] === MC_MAP[id].answer;
      if (ok) mcCorrect++;
      else wrongIds.push(id);
      markProgress(id, ok);
    });

    let tfScore = 0;
    const tfDetails = {};
    ex.tf_ids.forEach((id) => {
      const q = TF_MAP[id];
      const userMap = state.exam.tfAns[id] || {};
      let rightCnt = 0;
      q.statements.forEach((st) => {
        if (userMap[st.key] === st.answer) rightCnt++;
      });
      const pts = w.tfArr[rightCnt];
      tfScore += pts;
      tfDetails[id] = { rightCnt, pts };
      const allOk = rightCnt === 4;
      if (!allOk) wrongIds.push(id);
      markProgress(id, allOk);
    });

    let saCorrect = 0;
    const saOkMap = {};
    ex.sa_ids.forEach((id) => {
      const ok = checkShortAnswer(SA_MAP[id], state.exam.saAns[id]);
      saOkMap[id] = ok;
      if (ok) saCorrect++;
      else wrongIds.push(id);
      markProgress(id, ok);
    });

    const mcScore = mcCorrect * w.mcEach;
    const saScore = saCorrect * w.saEach;
    const totalScore = Math.round((mcScore + tfScore + saScore) * 100) / 100;
    const usedSec = Math.max(1, ex.duration_min * 60 - state.exam.remainSec);

    state.exam.lastResult = {
      totalScore,
      mcCorrect,
      mcScore,
      mcTotal: ex.mc_ids.length,
      tfScore,
      tfMax: w.tfTotal,
      tfDetails,
      saCorrect,
      saScore,
      saTotal: ex.sa_ids.length,
      w,
      usedSec,
      wrongIds,
      saOkMap,
    };

    store.history.unshift({
      examName: ex.name,
      score: totalScore,
      mcCorrect,
      mcTotal: ex.mc_ids.length,
      tfScore,
      tfMax: w.tfTotal,
      saCorrect,
      saTotal: ex.sa_ids.length,
      durationSec: usedSec,
      at: Date.now(),
    });
    if (store.history.length > 20) store.history.length = 20;
    saveStore();
    clearExamDraft();

    state.exam.phase = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamResult() {
    const ex = state.exam.current;
    const res = state.exam.lastResult;
    const w = res.w || getExamWeights(ex);
    const totalQ = ex.mc_ids.length + ex.tf_ids.length + ex.sa_ids.length;
    const retryTarget = ex.id.startsWith("random-pdf-") ? "__random_pdf__" : ex.id.startsWith("random-") ? "__random__" : ex.id;
    const pct = Math.round(res.totalScore * 10);
    const cheer =
      res.totalScore >= 9
        ? "🌟 Quá đỉnh luôn! Chắc kèo điểm 9–10 Sinh 12 rồi!"
        : res.totalScore >= 7.5
        ? "🌱 Rất tốt! Xem kỹ vài câu sai nữa là trọn vẹn điểm 10!"
        : "💪 Khởi động ổn áp! Bấm luyện lại các câu sai bên dưới để nhớ lâu nha!";

    return `
      <div class="container">
        <div class="card result-hero">
          <div class="score-circle" style="--pct:${pct}">
            <div class="score-circle-inner">
              <div class="score-num">${res.totalScore.toFixed(2)}</div>
              <div style="font-size:12px;color:var(--text-muted);font-weight:700">/ 10 điểm</div>
            </div>
          </div>
          <div>
            <span class="badge badge-green">${esc(ex.code)} • Hoàn thành trong ${fmtTime(res.usedSec)}</span>
            <h2 style="margin:8px 0 4px 0">${cheer}</h2>
            <div class="result-breakdown">
              <div class="rb-box">
                <div class="rb-val" style="color:var(--primary)">${res.mcCorrect}/${res.mcTotal} (${res.mcScore.toFixed(2)}đ)</div>
                <div class="rb-lbl">Phần I • Trắc nghiệm</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--lavender)">${res.tfScore.toFixed(2)} / ${res.tfMax.toFixed(1)}đ</div>
                <div class="rb-lbl">Phần II • Đúng/Sai</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--amber)">${res.saCorrect}/${res.saTotal} (${res.saScore.toFixed(2)}đ)</div>
                <div class="rb-lbl">Phần III • Trả lời ngắn</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button class="btn btn-primary btn-sm" id="examBackHubBtn">← Chọn đề khác</button>
              <button class="btn btn-sm" data-start-exam="${retryTarget}">🔄 Làm lại đề này</button>
              ${
                res.wrongIds.length
                  ? `<button class="btn btn-peach btn-sm" id="drillWrongBtn">🎯 Ôn lại ${res.wrongIds.length} câu sai</button>`
                  : ""
              }
            </div>
          </div>
        </div>

        <div class="section-header-row">
          <h3 class="section-title">🔎 Chấm Chi Tiết &amp; Lời Giải</h3>
          <div style="display:flex;gap:8px">
            <button class="chip ${state.exam.reviewFilter === "all" ? "active" : ""}" data-revfilter="all">Tất cả (${totalQ} câu)</button>
            <button class="chip ${state.exam.reviewFilter === "wrong" ? "active" : ""}" data-revfilter="wrong">Chỉ câu sai (${res.wrongIds.length})</button>
          </div>
        </div>

        ${ex.mc_ids
          .map((id, idx) => {
            const q = MC_MAP[id];
            const picked = state.exam.mcAns[id];
            const ok = picked === q.answer;
            if (state.exam.reviewFilter === "wrong" && ok) return "";
            const order = ex.optOrders[id] || [0, 1, 2, 3];
            return `
              <div class="card q-card">
                <div class="q-card-head">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span class="badge ${ok ? "badge-green" : "badge-danger"}">Câu ${idx + 1} • ${ok ? `Đúng (+${w.mcEach.toFixed(2)}đ)` : "Sai"}</span>
                    ${catBadge(q.cat)}
                  </div>
                </div>
                <p class="q-stem">${fmtBio(q.question)}</p>
                ${renderQuestionFigure(q)}
                <div class="options-list">
                  ${order
                    .map((origIdx, pos) => {
                      const cls =
                        origIdx === q.answer ? "correct" : origIdx === picked && !ok ? "wrong" : "";
                      return `
                        <div class="opt-btn ${cls}" style="cursor:default">
                          <span class="opt-key">${OPT_LETTERS[pos]}</span>
                          <span>${fmtBio(q.options[origIdx])}</span>
                        </div>`;
                    })
                    .join("")}
                </div>
                ${renderMcExplanation(q, picked, order, { expandAllWrong: true })}
              </div>`;
          })
          .join("")}

        ${ex.tf_ids
          .map((id, idx) => {
            const q = TF_MAP[id];
            const det = res.tfDetails[id];
            if (state.exam.reviewFilter === "wrong" && det.rightCnt === 4) return "";
            const userMap = state.exam.tfAns[id] || {};
            return `
              <div class="card q-card">
                <div class="q-card-head">
                  <span class="badge ${det.rightCnt === 4 ? "badge-green" : "badge-danger"}">Đúng/Sai ${idx + 1} • Đúng ${det.rightCnt}/4 ý (+${det.pts.toFixed(2)}đ)</span>
                  ${catBadge(q.cat)}
                </div>
                <div class="passage-box">${fmtBio(q.passage)}</div>
                ${renderSgkCite(q.id)}
                ${renderQuestionFigure(q)}
                <div class="tf-list">
                  ${q.statements
                    .map((st) => {
                      const u = userMap[st.key];
                      const ok = u === st.answer;
                      return `
                        <div class="tf-row ${ok ? "ok" : "bad"}">
                          <div class="tf-row-main">
                            <div><strong>${st.key})</strong> ${fmtBio(st.text)}</div>
                            <span class="badge ${ok ? "badge-green" : "badge-danger"}">
                              Đáp án: ${st.answer ? "ĐÚNG" : "SAI"} ${u === undefined ? "(Bỏ trống)" : ok ? "✓" : "✗"}
                            </span>
                          </div>
                          <div class="tf-row-exp">${renderTfStatementExp(st, u, ok, { alwaysShowTrap: true })}</div>
                        </div>`;
                    })
                    .join("")}
                </div>
                ${renderDiagAid(q.id)}
              </div>`;
          })
          .join("")}

        ${ex.sa_ids
          .map((id, idx) => {
            const q = SA_MAP[id];
            const ok = res.saOkMap[id];
            if (state.exam.reviewFilter === "wrong" && ok) return "";
            const userVal = state.exam.saAns[id] || "(Bỏ trống)";
            return `
              <div class="card q-card">
                <div class="q-card-head">
                  <span class="badge ${ok ? "badge-green" : "badge-danger"}">Trả lời ngắn ${idx + 1} • ${ok ? `Đúng (+${w.saEach.toFixed(2)}đ)` : "Sai"}</span>
                  ${catBadge(q.cat)}
                </div>
                <p class="q-stem">${fmtBio(q.question)}</p>
                ${renderQuestionFigure(q)}
                <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:14px;font-weight:700">
                  <span>Bạn nhập: <strong style="color:${ok ? "var(--success)" : "var(--danger)"}">${esc(userVal)}</strong></span>
                  <span>Đáp án chuẩn: <strong style="color:var(--primary)">${esc(q.answer)} ${esc(q.unit)}</strong></span>
                </div>
                ${renderSaExplanation(q, ok, userVal)}
              </div>`;
          })
          .join("")}

        ${
          Array.isArray(ex.essay_ids) && ex.essay_ids.length
            ? `
          <div class="part-divider" style="margin-top:22px">
            <h3>PHẦN IV • ĐÁP ÁN MẪU TỰ LUẬN CHUẨN ĐỀ CƯƠNG</h3>
            <p>Đối chiếu bài làm của bạn với các ý chính và bài giải mẫu chuẩn đề cương trường bên dưới.</p>
          </div>
          ${ex.essay_ids
            .map((id, idx) => {
              const es = ES_MAP[id];
              if (!es) return "";
              const draft = String(state.exam.essayAns[id] || "").trim();
              return `
                <article class="card essay-card">
                  <div class="q-card-head">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                      <span class="badge badge-peach">Tự luận ${idx + 1}</span>
                      ${catBadge(es.cat)}
                    </div>
                    <span class="badge badge-green">Đáp án chuẩn đề cương</span>
                  </div>
                  <h3 style="margin:6px 0 8px 0;font-size:17.5px">${esc(es.title)}</h3>
                  <p class="q-stem">${fmtBio(es.question)}</p>
                  ${renderQuestionFigure(es)}
                  ${
                    draft
                      ? `<div class="passage-box" style="margin-bottom:10px"><strong>✍️ Bài bạn đã gõ:</strong>\n${fmtBio(draft)}</div>
                         ${window.BIO12_ESSAY_GRADER ? window.BIO12_ESSAY_GRADER.renderPanelHtml(es.id, draft, { readOnly: true }) : ""}`
                      : ""
                  }
                  <div class="essay-points">
                    <strong>📌 Ý chính ăn trọn điểm:</strong>
                    <ul>${es.points.map((pt) => `<li>${fmtBio(pt)}</li>`).join("")}</ul>
                  </div>
                  <div class="essay-solution"><strong>✨ Đáp án gợi ý chi tiết:</strong>\n${fmtBio(es.modelAnswer)}</div>
                  ${renderDiagAid(es.id)}
                </article>`;
            })
            .join("")}`
            : ""
        }
      </div>
    `;
  }

  // =========================================================================
  // TAB 2B: PDF DRILL STUDIO (SPLIT-SCREEN PDF + CUSTOM TIMER + REMEDIATION)
  // =========================================================================
  const CHAPTER_REMEDIATION = {
    pdf_cd1: {
      title: "CĐ1: Gene, Đột biến gene & Công nghệ DNA",
      fix: "Ôn lại 3 vùng của gene (3' Điều hòa → Mã hóa → 5' Kết thúc), phân biệt Exon/Intron, nhớ A=T (2H) & G≡C (3H), Restrictase cắt vs Ligase nối, và dùng cDNA cho E. coli.",
      actionTab: "theory",
      actionLabel: "📖 Xem tóm tắt Chương 1",
    },
    pdf_cd2: {
      title: "CĐ2: NST, Nguyên phân & Giảm phân",
      fix: "Thuộc thứ tự xoắn 2 → 10 → 30 → 300 → 700 → 1400 nm; phân biệt Kì giữa Nguyên phân xếp 1 HÀNG vs Kì giữa Giảm phân I xếp 2 HÀNG.",
      actionTab: "theory",
      actionLabel: "📖 Ôn lại NST & Phân bào",
    },
    pdf_cd3: {
      title: "CĐ3: Đột biến cấu trúc & số lượng NST",
      fix: "Nhớ mẹo: Đảo đoạn KHÔNG đổi chiều dài/số gene; Chuyển đoạn đổi nhóm liên kết; 3n bất thụ tạo quả không hạt; Down = 3 NST 21 (2n+1), Turner = XO (2n-1).",
      actionTab: "theory",
      actionLabel: "📖 Ôn lại Đột biến NST",
    },
    pdf_cd4: {
      title: "CĐ4: Quy luật Mendel & Mở rộng học thuyết",
      fix: "Tập tách từng cặp (Aa×Aa → 3/4 A- : 1/4 aa) rồi NHÂN lại; nhớ tỉ lệ nhận biết: 1:2:1 (trội không hoàn toàn) và 9:7 / 9:6:1 (tương tác bổ sung).",
      actionTab: "lab",
      actionSub: "punnett",
      actionLabel: "🧪 Thực hành Bảng Punnett",
    },
    pdf_cd5: {
      title: "CĐ5: Liên kết, Hoán vị f% & Giới tính",
      fix: "Nhớ Dị hợp ĐỀU AB/ab (giao tử LK: AB, ab) vs CHÉO Ab/aB (giao tử LK: Ab, aB); LK = (100%−f)/2, HV = f/2; ruồi giấm ĐỰC không hoán vị; % TB hoán vị = 2×f; X không tương đồng di truyền chéo.",
      actionTab: "lab",
      actionSub: "morgan",
      actionLabel: "🧬 Kéo thanh trượt Hoán vị f%",
    },
  };

  function getPdfWrongIds() {
    const notes = store.pdfWrongNotes || {};
    return PDF_ITEMS.filter((it) => notes[it.id] || store.wrong[it.id]).map((it) => it.id);
  }

  function getPdfDrillPool(scopeOverride, catOverride) {
    const pd = state.pdfDrill;
    const sc = scopeOverride || pd.scope;
    const cat = catOverride || pd.cat;
    const wrongSet = new Set(getPdfWrongIds());
    return PDF_ITEMS.filter((it) => {
      if (sc === "mc" && it.type !== "mc") return false;
      if (sc === "tf" && it.type !== "tf") return false;
      if (sc === "sa" && it.type !== "sa") return false;
      if (sc === "wrong" && !wrongSet.has(it.id)) return false;
      if (cat !== "all" && it.cat !== cat) return false;
      return true;
    });
  }

  function buildWrongFixHint(it, userAns, hintRec) {
    const q = it.data;
    const ref = SGK_REFS[it.id];
    const parts = [];
    if (hintRec) {
      parts.push("🐾 Bé Mèo đã nhắc ở câu này (bạn từng chọn nhầm trước khi sửa lại) — hệ thống tự ghi nhận ĐÃ CHỌN SAI để bạn ôn kỹ hơn!");
    }
    if (it.type === "mc") {
      const wrongIdx =
        userAns !== undefined && userAns !== q.answer
          ? userAns
          : hintRec && hintRec.firstWrongVal !== undefined && hintRec.firstWrongVal !== q.answer
          ? hintRec.firstWrongVal
          : undefined;
      if (wrongIdx !== undefined && q.wrongReasons && q.wrongReasons[wrongIdx]) {
        parts.push(`Lí do nhầm: ${q.wrongReasons[wrongIdx]}`);
      } else if (userAns === undefined) {
        parts.push("Câu này bị bỏ trống — đọc kỹ lại từ khóa trọng tâm và chốt đáp án nhé.");
      }
      if (q.concept) parts.push(`Chìa khóa nhớ: ${q.concept}`);
    } else if (it.type === "tf") {
      const uMap = { ...(userAns || {}) };
      if (hintRec && hintRec.wrongKeys) {
        Object.keys(hintRec.wrongKeys).forEach((k) => {
          uMap[k] = hintRec.wrongKeys[k];
        });
      }
      const badSts = (q.statements || []).filter((st) => uMap[st.key] !== st.answer);
      if (badSts.length) {
        const first = badSts[0];
        parts.push(
          `Sai/từng nhầm ${badSts.length}/4 ý (chú ý ý ${first.key}: đáp án là ${first.answer ? "ĐÚNG" : "SAI"}). ${first.trapNote || first.deepExplanation || first.explanation || ""}`
        );
      }
    } else {
      if (hintRec && hintRec.firstWrongVal !== undefined) {
        parts.push(`Lần đầu bạn nhập nhầm “${hintRec.firstWrongVal}”.`);
      }
      if (q.commonMistakes) parts.push(`Lỗi hay tính nhầm: ${q.commonMistakes}`);
      if (q.concept) parts.push(`Công thức: ${q.concept}`);
    }
    if (ref && ref.sgkRule) parts.push(`Kiến thức SGK (${ref.sgkRef}): ${ref.sgkRule}`);
    return parts.join(" ");
  }

  function stopPdfDrillTimer() {
    if (state.pdfDrill.timerId) {
      clearInterval(state.pdfDrill.timerId);
      state.pdfDrill.timerId = null;
    }
  }

  function startPdfDrillTimer() {
    stopPdfDrillTimer();
    state.pdfDrill.timerId = setInterval(() => {
      const pd = state.pdfDrill;
      if (pd.phase !== "taking" || pd.paused) return;
      pd.elapsedSec += 1;
      const el = document.getElementById("pdfTimerDisplay");
      if (pd.durationMin > 0) {
        pd.remainSec = Math.max(0, pd.remainSec - 1);
        if (pd.elapsedSec % 5 === 0) savePdfDrillDraft();
        if (el) {
          el.textContent = `⏱ ${fmtTime(pd.remainSec)}`;
          el.className = `timer-pill ${pd.remainSec <= 60 ? "danger" : pd.remainSec <= 240 ? "warn" : ""}`;
        }
        if (pd.remainSec <= 0) {
          stopPdfDrillTimer();
          toast("⏰ Hết thời gian! Hệ thống tự động nộp bài và phân tích lỗi sai cho bạn.");
          gradePdfDrill();
        }
      } else {
        if (pd.elapsedSec % 5 === 0) savePdfDrillDraft();
        if (el) el.textContent = `⏱ Đã làm: ${fmtTime(pd.elapsedSec)}`;
      }
    }, 1000);
  }

  function getEffectivePdfMinutes() {
    const pd = state.pdfDrill;
    const cm = Number(pd.customMin);
    if (String(pd.customMin || "").trim() !== "" && Number.isFinite(cm) && cm > 0) {
      return Math.min(240, Math.round(cm));
    }
    return pd.durationMin;
  }

  function startPdfDrill(customItems) {
    const pd = state.pdfDrill;
    const pool = Array.isArray(customItems) && customItems.length ? customItems.slice() : getPdfDrillPool();
    if (!pool.length) {
      toast("Chưa có câu hỏi nào khớp phạm vi bạn chọn!");
      return;
    }
    const items = pd.shuffle ? shuffleArr(pool) : pool.slice();
    const optOrders = {};
    items.forEach((it) => {
      if (it.type === "mc") {
        optOrders[it.id] = pd.shuffle ? shuffleArr([0, 1, 2, 3]) : [0, 1, 2, 3];
      }
    });
    const mins = getEffectivePdfMinutes();
    stopPdfDrillTimer();
    pd.phase = "taking";
    pd.items = items;
    pd.optOrders = optOrders;
    pd.mcAns = {};
    pd.tfAns = {};
    pd.saAns = {};
    pd.hadWrong = {};
    pd.petHinted = {};
    pd.durationMin = mins;
    pd.remainSec = mins * 60;
    pd.elapsedSec = 0;
    pd.lastAnchorId = null;
    pd.paused = false;
    pd.reviewFilter = "all";
    pd.lastResult = null;
    startPdfDrillTimer();
    savePdfDrillDraft();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function shufflePdfDrillCurrent() {
    const pd = state.pdfDrill;
    if (!pd.items || !pd.items.length) return;
    pd.shuffle = true;
    pd.items = shuffleArr(pd.items);
    pd.items.forEach((it) => {
      if (it.type === "mc") {
        pd.optOrders[it.id] = shuffleArr([0, 1, 2, 3]);
      }
    });
    savePdfDrillDraft();
    render();
    toast("🔀 Đã xáo trộn ngẫu nhiên toàn bộ câu hỏi và đáp án!");
  }

  function gradePdfDrill() {
    stopPdfDrillTimer();
    const pd = state.pdfDrill;
    let earned = 0;
    let totalW = 0;
    let rightCount = 0;
    let skippedCount = 0;
    let hintedCount = 0;
    const wrongItems = [];
    const perCat = {};
    const statusMap = {};

    pd.items.forEach((it) => {
      if (!perCat[it.cat]) perCat[it.cat] = { cat: it.cat, total: 0, right: 0, wrong: 0 };
      perCat[it.cat].total += 1;

      const hintRec = (pd.petHinted && pd.petHinted[it.id]) || null;
      const wasHinted = !!hintRec;
      let ok = false;
      let finalOk = false;
      let skipped = false;
      let pts = 0;
      let maxPts = 1;
      let userAns;

      if (it.type === "mc") {
        userAns = pd.mcAns[it.id];
        skipped = userAns === undefined || userAns === null;
        finalOk = !skipped && userAns === it.data.answer;
        ok = finalOk && !wasHinted;
        pts = ok ? 1 : 0;
        maxPts = 1;
      } else if (it.type === "tf") {
        userAns = pd.tfAns[it.id] || {};
        skipped = Object.keys(userAns).length === 0;
        let rawRc = 0;
        let effectiveRc = 0;
        it.data.statements.forEach((st) => {
          const stRight = userAns[st.key] === st.answer;
          const stHinted = !!(hintRec && hintRec.wrongKeys && hintRec.wrongKeys[st.key] !== undefined);
          if (stRight) rawRc += 1;
          if (stRight && !stHinted) effectiveRc += 1;
        });
        pts = TF_POINTS_STD[effectiveRc] || 0;
        maxPts = 1;
        finalOk = rawRc === 4;
        ok = effectiveRc === 4 && !wasHinted;
        statusMap[it.id] = { ok, finalOk, wasHinted, hintRec, skipped, rightCnt: effectiveRc, rawRightCnt: rawRc, pts };
      } else {
        userAns = pd.saAns[it.id];
        skipped = String(userAns || "").trim() === "";
        finalOk = !skipped && checkShortAnswer(it.data, userAns);
        ok = finalOk && !wasHinted;
        pts = ok ? 1 : 0;
        maxPts = 1;
      }

      if (it.type !== "tf") statusMap[it.id] = { ok, finalOk, wasHinted, hintRec, skipped, pts };
      if (skipped) skippedCount += 1;
      if (wasHinted) hintedCount += 1;
      earned += pts;
      totalW += maxPts;
      markProgress(it.id, ok);

      if (ok) {
        rightCount += 1;
        perCat[it.cat].right += 1;
      } else {
        perCat[it.cat].wrong += 1;
        wrongItems.push(it);
        const prev = (store.pdfWrongNotes && store.pdfWrongNotes[it.id]) || {};
        if (!store.pdfWrongNotes) store.pdfWrongNotes = {};
        store.pdfWrongNotes[it.id] = {
          count: (prev.count || 0) + 1,
          lastWrongAt: Date.now(),
          note: prev.note || "",
          petHinted: wasHinted,
          lastHint: buildWrongFixHint(it, userAns, hintRec),
        };
      }
    });

    saveStore();
    clearPdfDrillDraft();
    const score10 = totalW > 0 ? Math.round((earned / totalW) * 10 * 100) / 100 : 0;
    const actualWrongCount = Math.max(0, wrongItems.length - skippedCount);
    pd.lastResult = {
      score10,
      rightCount,
      wrongCount: wrongItems.length,
      actualWrongCount,
      skippedCount,
      hintedCount,
      total: pd.items.length,
      usedSec: Math.max(1, pd.elapsedSec),
      wrongIds: wrongItems.map((x) => x.id),
      perCat: Object.values(perCat),
      statusMap,
    };
    pd.phase = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPdfDrillView() {
    if (state.pdfDrill.phase === "taking") return renderPdfDrillTaking();
    if (state.pdfDrill.phase === "result") return renderPdfDrillResult();
    return renderPdfDrillSetup();
  }

  function renderPdfDrillSetup() {
    const pd = state.pdfDrill;
    const wrongIds = getPdfWrongIds();
    const mcCnt = PDF_ITEMS.filter((x) => x.type === "mc").length;
    const tfCnt = PDF_ITEMS.filter((x) => x.type === "tf").length;
    const saCnt = PDF_ITEMS.filter((x) => x.type === "sa").length;
    const previewPool = getPdfDrillPool();
    const effMin = getEffectivePdfMinutes();
    const pdfCats = PDF_DB.categories || [];
    const savedNoteEntries = Object.keys(store.pdfWrongNotes || {})
      .map((id) => PDF_ITEMS.find((x) => x.id === id))
      .filter(Boolean);

    const savedPdfDraft = loadAutoSave().pdfDrill;
    const pdfDraftBanner = (() => {
      if (!savedPdfDraft || !Array.isArray(savedPdfDraft.itemIds) || !savedPdfDraft.itemIds.length) return "";
      let dDone = 0;
      const itemMap = Object.fromEntries(PDF_ITEMS.map((x) => [x.id, x]));
      savedPdfDraft.itemIds.forEach((id) => {
        const it = itemMap[id];
        if (!it) return;
        if (it.type === "mc" && (savedPdfDraft.mcAns || {})[id] !== undefined) dDone += 1;
        else if (it.type === "tf" && Object.keys((savedPdfDraft.tfAns || {})[id] || {}).length === 4) dDone += 1;
        else if (it.type === "sa" && String((savedPdfDraft.saAns || {})[id] || "").trim() !== "") dDone += 1;
      });
      const timeInfo =
        Number(savedPdfDraft.durationMin) > 0
          ? `Còn ${fmtTime(savedPdfDraft.remainSec || 0)}`
          : `Đã làm ${fmtTime(savedPdfDraft.elapsedSec || 0)}`;
      return `
        <div class="card" style="padding:14px 18px;margin-bottom:16px;border-color:var(--primary-border);background:linear-gradient(155deg, var(--surface) 0%, var(--primary-soft) 100%);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <div style="font-weight:800;font-size:15px;color:var(--primary)">💾 Phát hiện bài Luyện Đề cương PDF đang làm dở</div>
            <div style="font-size:13px;color:var(--text-secondary);margin-top:2px">
              Đã làm <strong>${dDone}/${savedPdfDraft.itemIds.length}</strong> câu • <strong>${timeInfo}</strong> • Tự động lưu lúc ${fmtSavedClock(savedPdfDraft.savedAt)}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-primary btn-sm" id="pdfResumeDraftBtn">▶ Tiếp tục làm tiếp</button>
            <button type="button" class="btn btn-sm btn-soft-danger" id="pdfDiscardDraftBtn">🗑️ Xóa bản nháp</button>
          </div>
        </div>`;
    })();

    return `
      <div class="container">
        ${pdfDraftBanner}
        <div class="section-header-row">
          <div>
            <h2 class="section-title">📄 Luyện Đề Cương PDF Mới 87 Trang (${PDF_ITEMS.length} Câu • SGK KNTT + 12 Hình Vẽ)</h2>
            <p class="section-sub">Tích hợp trực tiếp <strong>bản PDF mới 87 trang (chuẩn SGK KNTT + 12 hình vẽ khoa học)</strong> ngay bên trái (bật/tắt ẩn đáp án khi luyện), kèm trắc nghiệm tương tác bên phải, tùy chọn thời gian, xáo trộn &amp; sổ tay khắc phục lỗi sai!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="pdf-link-btn" href="Bo_Giai_Chi_Tiet_De_Cuong_Cuoi_HK1_Sinh_12_SGK_KNTT.pdf" target="_blank" rel="noopener">📖 Mở PDF mới 89 trang (In/Tải)</a>
            <a class="pdf-link-btn" href="Bo_Cau_Hoi_On_Tap_Cuoi_HK1_Sinh_12.pdf" target="_blank" rel="noopener">📄 PDF gốc trường</a>
          </div>
        </div>

        <div class="pdf-setup-grid">
          <div class="card pdf-setup-box">
            <h3 style="margin:0 0 10px 0;font-size:16.5px">1️⃣ Chọn phạm vi câu hỏi trong Đề cương PDF</h3>
            <div class="filter-row" style="margin-bottom:10px">
              <button type="button" class="chip ${pd.scope === "all" ? "active" : ""}" data-pdf-scope="all">Trọn bộ PDF (${PDF_ITEMS.length})</button>
              <button type="button" class="chip ${pd.scope === "mc" ? "active" : ""}" data-pdf-scope="mc">Trắc nghiệm (${mcCnt})</button>
              <button type="button" class="chip ${pd.scope === "tf" ? "active" : ""}" data-pdf-scope="tf">Đúng / Sai (${tfCnt})</button>
              <button type="button" class="chip ${pd.scope === "sa" ? "active" : ""}" data-pdf-scope="sa">Trả lời ngắn (${saCnt})</button>
              <button type="button" class="chip ${pd.scope === "wrong" ? "active" : ""}" data-pdf-scope="wrong">📓 Sổ lỗi sai (${wrongIds.length})</button>
            </div>
            <div style="font-size:13px;font-weight:800;color:var(--text-secondary);margin-bottom:6px">Lọc theo Chuyên đề Đề cương:</div>
            <div class="filter-row">
              <button type="button" class="chip ${pd.cat === "all" ? "active" : ""}" data-pdf-cat="all">Tất cả 5 CĐ</button>
              ${pdfCats
                .map(
                  (c) => `<button type="button" class="chip ${pd.cat === c.id ? "active" : ""}" data-pdf-cat="${c.id}">${c.emoji} ${esc(c.short)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="card pdf-setup-box">
            <h3 style="margin:0 0 10px 0;font-size:16.5px">2️⃣ Cài đặt Thời gian, Xáo trộn &amp; Giao diện PDF</h3>
            <div class="filter-row" style="margin-bottom:10px;align-items:center">
              <button type="button" class="chip ${effMin === 0 ? "active" : ""}" data-pdf-min="0">∞ Tự do</button>
              ${[15, 30, 45, 60, 90]
                .map(
                  (m) => `<button type="button" class="chip ${effMin === m ? "active" : ""}" data-pdf-min="${m}">${m} phút</button>`
                )
                .join("")}
              <input id="pdfCustomMin" class="pdf-custom-min" type="number" min="1" max="240" placeholder="Tự nhập phút" value="${esc(pd.customMin)}" />
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
              <label class="chip" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;width:fit-content">
                <input type="checkbox" id="pdfShuffleToggle" ${pd.shuffle ? "checked" : ""} />
                <span>🔀 Xáo trộn thứ tự câu hỏi &amp; đảo đáp án A/B/C/D</span>
              </label>
              <label class="chip" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;width:fit-content">
                <input type="checkbox" id="pdfSplitToggle" ${pd.splitView ? "checked" : ""} />
                <span>📖 Chia đôi màn hình: Bên trái xem bản PDF mới • Bên phải chọn đáp án</span>
              </label>
            </div>
          </div>
        </div>

        <div class="card" style="padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;border-color:var(--primary-border);background:linear-gradient(155deg, var(--surface) 0%, var(--primary-soft) 100%)">
          <div>
            <div style="font-size:16.5px;font-weight:800;color:var(--primary)">
              Sẵn sàng: ${previewPool.length} câu hỏi • ${effMin > 0 ? `Giới hạn ${effMin} phút` : "Không giới hạn thời gian"} • ${pd.shuffle ? "Đã bật xáo trộn" : "Đúng thứ tự Đề cương"}
            </div>
            <div style="font-size:13.5px;color:var(--text-secondary);margin-top:3px">
              Tất cả câu có hình trong PDF đều đã được cắt nét rõ kèm phía trên mỗi câu hỏi; sau khi ấn Nộp bài sẽ hiện giải thích chuẩn SGK Kết nối tri thức và hình vẽ minh họa!
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${
              wrongIds.length
                ? `<button type="button" class="btn btn-peach" id="pdfStartWrongBtn">🎯 Ôn ${wrongIds.length} câu từng sai (xáo trộn)</button>`
                : ""
            }
            <button type="button" class="btn btn-primary" id="pdfStartBtn" ${previewPool.length === 0 ? "disabled" : ""}>🚀 Bắt đầu luyện Đề cương PDF →</button>
          </div>
        </div>

        ${
          savedNoteEntries.length
            ? `
          <div class="card" style="padding:18px 20px">
            <div class="section-header-row" style="margin-bottom:10px">
              <div>
                <h3 style="margin:0;font-size:17px">📓 Sổ Tay Lỗi Sai Đề Cương PDF (${savedNoteEntries.length} câu đã ghi nhận)</h3>
                <p class="section-sub" style="margin:2px 0 0 0">Hệ thống tự lưu lại các câu bạn làm sai cùng gợi ý sửa lỗi và ghi chú riêng của bạn.</p>
              </div>
              <button type="button" class="btn btn-sm btn-soft-danger" id="pdfClearAllNotesBtn">Xóa toàn bộ sổ lỗi</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${savedNoteEntries
                .map((it) => {
                  const rec = store.pdfWrongNotes[it.id] || {};
                  const title = it.type === "tf" ? it.data.title : it.data.question;
                  return `
                    <div class="wrong-note-box">
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap">
                        <div style="font-weight:800;font-size:14px">
                          ${catBadge(it.cat)} <span class="badge badge-danger" style="margin-left:4px">Sai ${rec.count || 1} lần</span>
                          <div style="margin-top:5px">${fmtBio(title)}</div>
                        </div>
                        <button type="button" class="btn btn-sm" data-pdf-clearnote="${it.id}">✓ Đã hiểu, gỡ</button>
                      </div>
                      ${rec.lastHint ? `<div style="font-size:13px;margin-top:6px;line-height:1.45"><strong>💡 Gợi ý khắc phục:</strong> ${fmtBio(rec.lastHint)}</div>` : ""}
                      <textarea class="wrong-note-ta" data-pdfnote="${it.id}" placeholder="Viết tự nhắc bản thân cho câu này (vd: Nhớ đổi Ab/aB sang hoán vị = f/2)...">${esc(rec.note || "")}</textarea>
                    </div>`;
                })
                .join("")}
            </div>
          </div>`
            : ""
        }
      </div>
    `;
  }

  function countPdfDrillDone() {
    const pd = state.pdfDrill;
    let done = 0;
    pd.items.forEach((it) => {
      if (it.type === "mc" && pd.mcAns[it.id] !== undefined) done += 1;
      else if (it.type === "tf" && Object.keys(pd.tfAns[it.id] || {}).length === 4) done += 1;
      else if (it.type === "sa" && String(pd.saAns[it.id] || "").trim() !== "") done += 1;
    });
    return done;
  }

  function renderPdfDrillQuestionCard(it, idx) {
    const pd = state.pdfDrill;
    const q = it.data;
    if (it.type === "mc") {
      const order = pd.optOrders[it.id] || [0, 1, 2, 3];
      const picked = pd.mcAns[it.id];
      return `
        <div class="card q-card" id="pd-q-${idx}">
          <div class="q-card-head">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge badge-green">Câu ${idx + 1} • Trắc nghiệm</span>
              ${catBadge(q.cat)}
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              <button type="button" class="pdf-jump-btn" data-pdf-sync="${it.id}">👁 Xem trên PDF</button>
              <span class="badge badge-neutral">${esc(q.level || "Ôn thi")}</span>
            </div>
          </div>
          <p class="q-stem">${fmtBio(q.question)}</p>
          ${renderQuestionFigure(q)}
          <div class="options-list">
            ${order
              .map(
                (origIdx, pos) => `
              <button type="button" class="opt-btn ${picked === origIdx ? "selected" : ""}" data-pd-mc="${it.id}" data-val="${origIdx}">
                <span class="opt-key">${OPT_LETTERS[pos]}</span>
                <span>${fmtBio(q.options[origIdx])}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>`;
    }
    if (it.type === "tf") {
      const ansMap = pd.tfAns[it.id] || {};
      return `
        <div class="card q-card" id="pd-q-${idx}">
          <div class="q-card-head">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge badge-lavender">Câu ${idx + 1} • Đúng/Sai</span>
              ${catBadge(q.cat)}
            </div>
            <button type="button" class="pdf-jump-btn" data-pdf-sync="${it.id}">👁 Xem trên PDF</button>
          </div>
          <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
          <div class="passage-box">${fmtBio(q.passage)}</div>
          ${renderQuestionFigure(q)}
          <div class="tf-list">
            ${q.statements
              .map((st) => {
                const v = ansMap[st.key];
                return `
                  <div class="tf-row">
                    <div class="tf-row-main">
                      <div><strong>${st.key})</strong> ${fmtBio(st.text)}</div>
                      <div class="tf-toggles">
                        <button type="button" class="tf-pill ${v === true ? "picked-true" : ""}" data-pd-tf="${it.id}" data-key="${st.key}" data-val="true">Đúng</button>
                        <button type="button" class="tf-pill ${v === false ? "picked-false" : ""}" data-pd-tf="${it.id}" data-key="${st.key}" data-val="false">Sai</button>
                      </div>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>`;
    }
    const val = pd.saAns[it.id] || "";
    return `
      <div class="card q-card" id="pd-q-${idx}">
        <div class="q-card-head">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="badge badge-amber">Câu ${idx + 1} • Trả lời ngắn</span>
            ${catBadge(q.cat)}
          </div>
          <button type="button" class="pdf-jump-btn" data-pdf-sync="${it.id}">👁 Xem trên PDF</button>
        </div>
        <p class="q-stem">${fmtBio(q.question)}</p>
        ${renderQuestionFigure(q)}
        <div class="sa-wrap">
          <input class="sa-input" type="text" placeholder="Nhập đáp số của bạn..." value="${esc(val)}" data-pd-sa="${it.id}" />
          <span style="font-weight:700;color:var(--text-muted)">${esc(q.unit || "")}</span>
        </div>
      </div>`;
  }

  function renderPdfDrillTaking() {
    const pd = state.pdfDrill;
    const totalDone = countPdfDrillDone();
    const timerCls =
      pd.durationMin > 0
        ? pd.remainSec <= 60
          ? "danger"
          : pd.remainSec <= 240
          ? "warn"
          : ""
        : "";
    const timerText = pd.durationMin > 0 ? `⏱ ${fmtTime(pd.remainSec)}` : `⏱ Đã làm: ${fmtTime(pd.elapsedSec)}`;

    const questionCardsHtml = pd.items.map((it, idx) => renderPdfDrillQuestionCard(it, idx)).join("");

    return `
      <div class="container">
        <div class="exam-sticky-bar">
          <div>
            <strong style="font-size:15.5px">📄 Đang luyện Đề cương PDF (${pd.items.length} câu)</strong>
            <div style="font-size:12.5px;color:var(--text-muted)">
              Đã làm: <strong id="pdfDoneCount">${totalDone}/${pd.items.length}</strong> câu • ${pd.shuffle ? "🔀 Đã xáo trộn" : "Theo thứ tự đề cương"}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span id="pdfAutoSaveBadge" class="badge badge-green">${lastPdfSavedClock ? `💾 Đã lưu ${lastPdfSavedClock}` : "💾 Tự động lưu"}</span>
            <span id="pdfTimerDisplay" class="timer-pill ${timerCls}">${timerText}</span>
            <button type="button" class="btn btn-sm" id="pdfToggleSplitBtn">${pd.splitView ? "🙈 Ẩn PDF bên trái" : "📖 Hiện PDF bên trái"}</button>
            <button type="button" class="btn btn-sm ${pd.petHint ? "btn-primary" : ""}" id="pdfTogglePetHintBtn">🐾 Pet gợi ý: ${pd.petHint ? "Bật" : "Tắt"}</button>
            <button type="button" class="btn btn-sm" id="pdfReshuffleBtn">🔀 Xáo trộn câu</button>
            <button type="button" class="btn btn-sm" id="pdfPauseBtn">${pd.paused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}</button>
            <button type="button" class="btn btn-primary btn-sm" id="pdfSubmitBtn">✅ Nộp bài &amp; Chấm điểm</button>
            <button type="button" class="btn btn-soft-danger btn-sm" id="pdfQuitBtn">Thoát</button>
          </div>
        </div>

        ${
          pd.splitView
            ? `
          <div class="pdf-split-shell">
            <aside class="card pdf-viewer-pane">
              <div class="pdf-viewer-head">
                <strong style="font-size:13px">📖 PDF Mới 87 trang (SGK KNTT + 12 hình)</strong>
                <a class="btn btn-sm" href="Bo_Giai_Chi_Tiet_De_Cuong_Cuoi_HK1_Sinh_12_SGK_KNTT.pdf" target="_blank" rel="noopener">Mở file PDF ↗</a>
              </div>
              <div class="pdf-page-jump">
                <button type="button" class="pdf-jump-btn ${pd.viewerMode === "quiz" ? "active" : ""}" data-pdf-vmode="quiz">📝 Ẩn đáp án (Luyện)</button>
                <button type="button" class="pdf-jump-btn ${pd.viewerMode === "full" ? "active" : ""}" data-pdf-vmode="full">📖 Hiện full giải &amp; 12 hình SGK</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-sgk">Tóm tắt SGK</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-qk">Bảng Đ/A</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-p1">Phần I</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-p2">Phần II</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-p3">Phần III</button>
                <button type="button" class="pdf-jump-btn" data-pdf-vsec="sec-es">Tự luận</button>
              </div>
              <iframe id="pdfNewViewerFrame" class="pdf-viewer-frame" src="de_cuong_moi_viewer.html?mode=${pd.viewerMode}" title="Bản PDF Đề cương Sinh 12 mới (SGK KNTT)"></iframe>
            </aside>
            <div>${questionCardsHtml}</div>
          </div>`
            : `
          <div class="exam-workspace">
            <div>${questionCardsHtml}</div>
            <aside class="card exam-sidebar">
              <div class="exam-sidebar-head">
                <strong style="font-size:13.5px;color:var(--primary)">Danh sách ${pd.items.length} câu</strong>
                <span id="pdfSidebarDone" class="badge badge-green">${totalDone}/${pd.items.length}</span>
              </div>
              <div class="exam-sidebar-body">
                <div class="palette-grid ${pd.items.length > 40 ? "palette-compact" : ""}">
                  ${pd.items
                    .map((it, i) => {
                      let cls = "";
                      if (it.type === "mc") {
                        if (pd.mcAns[it.id] !== undefined) cls = "answered";
                      } else if (it.type === "tf") {
                        const n = Object.keys(pd.tfAns[it.id] || {}).length;
                        cls = n === 4 ? "answered" : n > 0 ? "partial" : "";
                      } else if (String(pd.saAns[it.id] || "").trim() !== "") {
                        cls = "answered";
                      }
                      return `<button type="button" id="pd-pal-${it.id}" class="pal-btn ${cls}" data-scroll="pd-q-${i}">${i + 1}</button>`;
                    })
                    .join("")}
                </div>
              </div>
              <div class="exam-sidebar-foot">
                <button type="button" class="btn btn-soft-danger btn-sm" style="width:100%" id="pdfQuitBtnSide">← Lưu tạm &amp; quay lại</button>
              </div>
            </aside>
          </div>`
        }
      </div>
    `;
  }

  function renderPdfDrillResult() {
    const pd = state.pdfDrill;
    const res = pd.lastResult;
    const pct = Math.round(res.score10 * 10);
    const cheer =
      res.score10 >= 9
        ? "🌟 Quá đỉnh luôn! Nắm chắc gần trọn Đề cương PDF rồi!"
        : res.score10 >= 7
        ? "🌱 Rất ổn áp! Ôn kỹ các câu sai & sơ đồ bên dưới để chốt 9–10 nha!"
        : "💪 Khởi đầu tuyệt vời cho người đang lấy lại gốc! Đọc chậm từng bước giải & làm lại các câu sai bên dưới nhé!";

    const sortedCats = res.perCat
      .slice()
      .sort((a, b) => a.right / Math.max(1, a.total) - b.right / Math.max(1, b.total));

    const actualWrongCnt = res.actualWrongCount != null ? res.actualWrongCount : res.wrongCount;
    const skippedCnt = res.skippedCount || 0;
    const hintedCnt = res.hintedCount || 0;
    const expandAll = pd.expandAllWrong !== false;
    const wrongFirst = pd.wrongFirst !== false;
    const orderedEntries = pd.items.map((it, origIdx) => ({ it, origIdx }));
    if (wrongFirst) {
      orderedEntries.sort((a, b) => {
        const aOk = !!(res.statusMap[a.it.id] && res.statusMap[a.it.id].ok);
        const bOk = !!(res.statusMap[b.it.id] && res.statusMap[b.it.id].ok);
        if (aOk !== bOk) return aOk ? 1 : -1;
        return a.origIdx - b.origIdx;
      });
    }

    return `
      <div class="container">
        <div class="card result-hero">
          <div class="score-circle" style="--pct:${pct}">
            <div class="score-circle-inner">
              <div class="score-num">${res.score10.toFixed(2)}</div>
              <div style="font-size:12px;color:var(--text-muted);font-weight:700">/ 10 điểm</div>
            </div>
          </div>
          <div>
            <span class="badge badge-green">📄 Kết quả Luyện Đề cương PDF • Thời gian ${fmtTime(res.usedSec)}</span>
            <h2 style="margin:8px 0 4px 0">${cheer}</h2>
            ${
              hintedCnt > 0
                ? `<div class="pet-hint-summary-pill">🐾 Có <strong>${hintedCnt} câu</strong> được Bé Mèo gợi ý khi bạn chọn sai → hệ thống tự tính <strong>SAI</strong> &amp; lưu vào Sổ Lỗi Sai!</div>`
                : ""
            }
            <div class="result-breakdown">
              <div class="rb-box">
                <div class="rb-val" style="color:var(--success)">${res.rightCount} / ${res.total}</div>
                <div class="rb-lbl">Câu làm đúng</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--danger)">${actualWrongCnt}</div>
                <div class="rb-lbl">Câu làm sai</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--amber)">${skippedCnt}</div>
                <div class="rb-lbl">Bỏ trống</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--primary)">${pct}%</div>
                <div class="rb-lbl">Hoàn thành</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
              <button type="button" class="btn btn-sm" id="pdfBackSetupBtn">← Đổi phạm vi / Cài đặt</button>
              <button type="button" class="btn btn-primary btn-sm" id="pdfRetryShuffleBtn">🔀 Xáo trộn &amp; Làm lại bộ này</button>
              ${
                res.wrongIds.length
                  ? `<button type="button" class="btn btn-peach btn-sm" id="pdfRetryWrongBtn">🎯 Làm lại ngay ${res.wrongIds.length} câu sai/bỏ trống (đã trộn)</button>`
                  : ""
              }
            </div>
          </div>
        </div>

        <div class="card pdf-rev-map">
          <div class="pdf-rev-map-head">
            <strong style="font-size:15px">🗺️ Bản đồ rà soát nhanh từng câu (${res.total} câu)</strong>
            <div class="pdf-rev-legend">
              <span class="leg-item is-right">✅ Đúng (${res.rightCount})</span>
              <span class="leg-item is-wrong">❌ Sai (${actualWrongCnt})</span>
              ${hintedCnt > 0 ? `<span class="leg-item is-hinted">🐾 Pet nhắc (${hintedCnt})</span>` : ""}
              ${skippedCnt > 0 ? `<span class="leg-item is-skipped">⚠️ Bỏ trống (${skippedCnt})</span>` : ""}
            </div>
          </div>
          <div class="pdf-rev-map-grid">
            ${pd.items
              .map((it, idx) => {
                const stInfo = res.statusMap[it.id] || { ok: false };
                const tileCls = stInfo.ok
                  ? "is-right"
                  : stInfo.wasHinted
                  ? "is-hinted"
                  : stInfo.skipped
                  ? "is-skipped"
                  : it.type === "tf" && (stInfo.rightCnt || 0) > 0
                  ? "is-partial"
                  : "is-wrong";
                const tileTip = stInfo.ok
                  ? "Đúng"
                  : stInfo.wasHinted
                  ? "🐾 Bị Pet nhắc (tự tính sai)"
                  : stInfo.skipped
                  ? "Bỏ trống"
                  : it.type === "tf"
                  ? `Đúng ${stInfo.rightCnt || 0}/4 ý`
                  : "Sai";
                return `<button type="button" class="pdf-rev-tile ${tileCls}" data-pdjump="${it.id}" title="Câu ${idx + 1}: ${tileTip}">${idx + 1}</button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="card" style="padding:18px 20px;margin-bottom:18px">
          <h3 style="margin:0 0 4px 0;font-size:17px">🧠 Chẩn đoán Lỗ hổng &amp; Gợi ý Khắc phục theo Chuyên đề</h3>
          <p class="section-sub" style="margin:0">Hệ thống xếp chuyên đề yếu nhất lên đầu và gợi ý cách sửa lỗi cho từng phần:</p>
          <div class="remediation-grid">
            ${sortedCats
              .map((c) => {
                const rem = CHAPTER_REMEDIATION[c.cat] || { title: c.cat, fix: "", actionTab: "theory", actionLabel: "Ôn lí thuyết" };
                const rate = Math.round((c.right / Math.max(1, c.total)) * 100);
                const weak = c.wrong > 0 && rate < 75;
                return `
                  <div class="remediation-card ${weak ? "is-weak" : ""}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
                      <strong style="font-size:13.8px">${esc(rem.title)}</strong>
                      <span class="badge ${weak ? "badge-danger" : "badge-green"}">${c.right}/${c.total} đúng (${rate}%)</span>
                    </div>
                    <div class="bar-track" style="margin-bottom:8px"><div class="bar-fill" style="width:${rate}%;background:${weak ? "var(--danger)" : "var(--success)"}"></div></div>
                    <p style="margin:0 0 8px 0;font-size:12.8px;line-height:1.45;color:var(--text-secondary)"><strong>💡 Gợi ý sửa lỗi:</strong> ${esc(rem.fix)}</p>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                      <button type="button" class="btn btn-sm" data-pdf-drillcat="${c.cat}">🎯 Luyện riêng CĐ này</button>
                      <button type="button" class="btn btn-sm" data-pdf-nav="${rem.actionTab}" data-pdf-navsub="${rem.actionSub || ""}">${esc(rem.actionLabel)}</button>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>

        <div class="section-header-row" style="margin-bottom:10px">
          <div>
            <h3 class="section-title">🔎 Giải Đáp Siêu Chi Tiết Câu Đúng &amp; Câu Sai (Bám Sát SGK KNTT)</h3>
            <p class="section-sub" style="margin:2px 0 0 0">Đã tự động phân tích rõ <strong>vì sao câu bạn chọn sai</strong> VÀ <strong>vì sao các phương án còn lại không chuẩn</strong> (kể cả ở câu bạn làm đúng!).</p>
          </div>
        </div>
        <div class="pdf-rev-controls">
          <div style="display:flex;gap:7px;flex-wrap:wrap">
            <button type="button" class="chip ${pd.reviewFilter === "all" ? "active" : ""}" data-pdrev="all">Tất cả (${res.total})</button>
            <button type="button" class="chip ${pd.reviewFilter === "wrong" ? "active" : ""}" data-pdrev="wrong">❌ Sai &amp; bỏ trống (${res.wrongCount})</button>
            ${
              hintedCnt > 0
                ? `<button type="button" class="chip ${pd.reviewFilter === "hinted" ? "active" : ""}" data-pdrev="hinted">🐾 Bị Pet nhắc (${hintedCnt})</button>`
                : ""
            }
            ${
              skippedCnt > 0
                ? `<button type="button" class="chip ${pd.reviewFilter === "skipped" ? "active" : ""}" data-pdrev="skipped">⚠️ Bỏ trống (${skippedCnt})</button>`
                : ""
            }
            <button type="button" class="chip ${pd.reviewFilter === "right" ? "active" : ""}" data-pdrev="right">✅ Chỉ câu đúng (${res.rightCount})</button>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap">
            <button type="button" class="chip ${wrongFirst ? "active" : ""}" id="pdfWrongFirstToggle">⚡ Xếp câu sai lên đầu</button>
            <button type="button" class="chip ${expandAll ? "active" : ""}" id="pdfExpandWrongToggle">🔓 Mở sẵn phân tích mọi đáp án không chuẩn</button>
          </div>
        </div>

        ${orderedEntries
          .map(({ it, origIdx }) => {
            const q = it.data;
            const stInfo = res.statusMap[it.id] || { ok: false };
            const ok = !!stInfo.ok;
            const isSkipped = !!stInfo.skipped;
            const wasHinted = !!stInfo.wasHinted;
            const hintRec = stInfo.hintRec || null;
            if (pd.reviewFilter === "wrong" && ok) return "";
            if (pd.reviewFilter === "right" && !ok) return "";
            if (pd.reviewFilter === "skipped" && !isSkipped) return "";
            if (pd.reviewFilter === "hinted" && !wasHinted) return "";
            const noteRec = (store.pdfWrongNotes && store.pdfWrongNotes[it.id]) || {};
            const statusLbl = ok
              ? "✅ Đúng"
              : wasHinted && stInfo.finalOk
              ? "🐾 Bị Pet nhắc (tính sai)"
              : wasHinted
              ? "❌ Sai (🐾 Pet đã nhắc)"
              : isSkipped
              ? "⚠️ Bỏ trống"
              : "❌ Sai";
            const statusCls = ok ? "badge-green" : isSkipped && !wasHinted ? "badge-peach" : "badge-danger";

            const buildPetHintBanner = () => {
              if (!wasHinted || !hintRec) return "";
              if (it.type === "mc") {
                const ord = pd.optOrders[it.id] || [0, 1, 2, 3];
                const lOf = (oi) => {
                  const p = ord.indexOf(oi);
                  return OPT_LETTERS[p >= 0 ? p : oi];
                };
                const origWrongL = hintRec.firstWrongVal !== undefined ? lOf(hintRec.firstWrongVal) : "?";
                const picked = pd.mcAns[it.id];
                const msg = stInfo.finalOk
                  ? `Bạn từng chọn nhầm <strong>${origWrongL}</strong> rồi được Bé Mèo nhắc trước khi đổi sang <strong>${lOf(picked)}</strong>`
                  : `Bạn đã được Bé Mèo nhắc ${hintRec.count || 1} lần ở câu này (lần đầu chọn <strong>${origWrongL}</strong>)`;
                return `<div class="pet-hinted-banner">🐾 <strong>Tự ghi nhận ĐÃ CHỌN SAI:</strong> ${msg} — hệ thống đã lưu vào <strong>Sổ Lỗi Sai</strong> để bạn ôn lại!</div>`;
              }
              if (it.type === "tf") {
                const wk = Object.keys(hintRec.wrongKeys || {});
                const wkTxt = wk.map((k) => `<strong>${k})</strong> (${hintRec.wrongKeys[k] ? "ĐÚNG" : "SAI"})`).join(", ");
                return `<div class="pet-hinted-banner">🐾 <strong>Tự ghi nhận ĐÃ CHỌN SAI:</strong> Bé Mèo đã nhắc ở ý ${wkTxt || "sai"} — hệ thống đã chấm không đạt ý đó và lưu vào <strong>Sổ Lỗi Sai</strong>!</div>`;
              }
              const msgSa = stInfo.finalOk
                ? `Bạn từng nhập nhầm <strong>“${esc(hintRec.firstWrongVal)}”</strong> rồi được Bé Mèo nhắc trước khi sửa thành <strong>${esc(pd.saAns[it.id])}</strong>`
                : `Bạn đã được Bé Mèo nhắc ở câu này (lần đầu nhập <strong>“${esc(hintRec.firstWrongVal)}”</strong>)`;
              return `<div class="pet-hinted-banner">🐾 <strong>Tự ghi nhận ĐÃ CHỌN SAI:</strong> ${msgSa} — hệ thống đã lưu vào <strong>Sổ Lỗi Sai</strong>!</div>`;
            };
            const petBannerHtml = buildPetHintBanner();

            const wrongBoxHtml = !ok
              ? `<div class="wrong-note-box">
                   <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                     <strong style="font-size:13.5px;color:#92400e">📓 Đã lưu vào Sổ Lỗi Sai • Gợi ý khắc phục:</strong>
                     <button type="button" class="btn btn-sm" data-pdf-clearnote="${it.id}">✓ Đã hiểu, gỡ khỏi sổ lỗi</button>
                   </div>
                   <div style="font-size:13px;margin-top:4px;line-height:1.45">${fmtBio(noteRec.lastHint || buildWrongFixHint(it, it.type === "mc" ? pd.mcAns[it.id] : it.type === "tf" ? pd.tfAns[it.id] : pd.saAns[it.id], hintRec))}</div>
                   <textarea class="wrong-note-ta" data-pdfnote="${it.id}" placeholder="Ghi chú tự nhắc bản thân cho câu này để lần sau không dính bẫy...">${esc(noteRec.note || "")}</textarea>
                 </div>`
              : "";

            if (it.type === "mc") {
              const picked = pd.mcAns[it.id];
              const order = pd.optOrders[it.id] || [0, 1, 2, 3];
              const hintedWrongIdx = hintRec && hintRec.firstWrongVal !== undefined ? hintRec.firstWrongVal : null;
              return `
                <div class="card q-card" id="pdf-rev-card-${it.id}">
                  <div class="q-card-head">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                      <span class="badge ${statusCls}">Câu ${origIdx + 1} • ${statusLbl}</span>
                      ${catBadge(q.cat)}
                    </div>
                  </div>
                  ${petBannerHtml}
                  <p class="q-stem">${fmtBio(q.question)}</p>
                  ${renderQuestionFigure(q)}
                  <div class="options-list">
                    ${order
                      .map((origOptIdx, pos) => {
                        const cls =
                          origOptIdx === q.answer
                            ? "correct"
                            : origOptIdx === picked && !stInfo.finalOk
                            ? "wrong"
                            : hintedWrongIdx !== null && origOptIdx === hintedWrongIdx && origOptIdx !== q.answer
                            ? "hinted-wrong"
                            : "";
                        return `
                          <div class="opt-btn ${cls}" style="cursor:default">
                            <span class="opt-key">${OPT_LETTERS[pos]}</span>
                            <span>${fmtBio(q.options[origOptIdx])}</span>
                          </div>`;
                      })
                      .join("")}
                  </div>
                  ${renderMcExplanation(q, picked, order, { expandAllWrong: expandAll, hintRec })}
                  ${wrongBoxHtml}
                </div>`;
            }

            if (it.type === "tf") {
              const userMap = pd.tfAns[it.id] || {};
              return `
                <div class="card q-card" id="pdf-rev-card-${it.id}">
                  <div class="q-card-head">
                    <span class="badge ${statusCls}">Câu ${origIdx + 1} (Đ/S) • ${statusLbl} (${stInfo.rightCnt || 0}/4 ý • +${(stInfo.pts || 0).toFixed(2)}đ)</span>
                    ${catBadge(q.cat)}
                  </div>
                  ${petBannerHtml}
                  <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
                  <div class="passage-box">${fmtBio(q.passage)}</div>
                  ${renderSgkCite(q.id)}
                  ${renderQuestionFigure(q)}
                  <div class="tf-list">
                    ${q.statements
                      .map((st) => {
                        const u = userMap[st.key];
                        const stHinted = !!(hintRec && hintRec.wrongKeys && hintRec.wrongKeys[st.key] !== undefined);
                        const prevV = stHinted ? hintRec.wrongKeys[st.key] : undefined;
                        const stOk = u === st.answer && !stHinted;
                        const tfBadgeTxt =
                          stHinted && u === st.answer
                            ? `🐾 Từng chọn sai (${prevV ? "ĐÚNG" : "SAI"}) • Pet nhắc`
                            : u === undefined
                            ? `Bỏ trống • Chuẩn: ${st.answer ? "ĐÚNG" : "SAI"}`
                            : stOk
                            ? `Bạn chọn ${u ? "ĐÚNG" : "SAI"} ✓`
                            : `Bạn chọn ${u ? "ĐÚNG" : "SAI"} ✗ • Chuẩn: ${st.answer ? "ĐÚNG" : "SAI"}`;
                        return `
                          <div class="tf-row ${stOk ? "ok" : "bad"}">
                            <div class="tf-row-main">
                              <div><strong>${st.key})</strong> ${fmtBio(st.text)}</div>
                              <span class="badge ${stOk ? "badge-green" : "badge-danger"}">${tfBadgeTxt}</span>
                            </div>
                            <div class="tf-row-exp">${renderTfStatementExp(st, stHinted ? prevV : u, stOk, { alwaysShowTrap: expandAll })}</div>
                          </div>`;
                      })
                      .join("")}
                  </div>
                  ${renderDiagAid(q.id)}
                  ${wrongBoxHtml}
                </div>`;
            }

            const userVal = pd.saAns[it.id] || "(Bỏ trống)";
            return `
              <div class="card q-card" id="pdf-rev-card-${it.id}">
                <div class="q-card-head">
                  <span class="badge ${statusCls}">Câu ${origIdx + 1} (Trả lời ngắn) • ${statusLbl}</span>
                  ${catBadge(q.cat)}
                </div>
                ${petBannerHtml}
                <p class="q-stem">${fmtBio(q.question)}</p>
                ${renderQuestionFigure(q)}
                <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:14px;font-weight:700">
                  <span>Bạn nhập: <strong style="color:${ok ? "var(--success)" : "var(--danger)"}">${esc(userVal)}</strong></span>
                  <span>Đáp án chuẩn: <strong style="color:var(--primary)">${esc(q.answer)} ${esc(q.unit || "")}</strong></span>
                </div>
                ${renderSaExplanation(q, ok, userVal, { hintRec, finalOk: stInfo.finalOk })}
                ${wrongBoxHtml}
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // TAB 3: PRACTICE BANK (56 ITEMS)
  // =========================================================================
  function getFilteredPracticeItems() {
    const p = state.practice;
    const itemMap = Object.fromEntries(ALL_ITEMS.map((x) => [x.id, x]));
    const qNorm = normVi(p.search.trim());
    return p.order
      .map((id) => itemMap[id])
      .filter((it) => {
        if (!it) return false;
        const src = it.data.source || "lab";
        if (p.source === "pdf" && src !== "pdf") return false;
        if (p.source === "mock5" && src !== "mock5") return false;
        if (p.source === "lab" && src !== "lab") return false;
        if (p.cat !== "all" && it.cat !== p.cat) return false;
        if (p.type !== "all" && it.type !== p.type) return false;
        if (p.onlyTestcross && !it.data.testcross) return false;
        if (p.onlyTrap && !it.data.trap) return false;
        if (p.onlyWrong && !store.wrong[it.id] && !p.pinnedWrong[it.id]) return false;
        if (qNorm) {
          const hay = normVi(
            (it.data.question || "") +
              " " +
              (it.data.title || "") +
              " " +
              (it.data.passage || "") +
              " " +
              (it.data.explanation || "")
          );
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });
  }

  function renderPracticeView() {
    const p = state.practice;
    const list = getFilteredPracticeItems();
    if (p.idx >= list.length) p.idx = Math.max(0, list.length - 1);

    const pdfCount = ALL_ITEMS.filter((x) => (x.data.source || "lab") === "pdf").length;
    const mock5Count = ALL_ITEMS.filter((x) => (x.data.source || "lab") === "mock5").length;
    const labCount = ALL_ITEMS.filter((x) => (x.data.source || "lab") === "lab").length;

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">🎯 Ngân Hàng Luyện Tập (${ALL_ITEMS.length} Câu Chuẩn KNTT + PDF + 5 Đề Mới)</h2>
            <p class="section-sub">Lọc nhanh theo <strong>5 Đề thi thử CK1 mới</strong>, <strong>Đề cương PDF Cuối HK1</strong> hoặc <strong>Bài 8–11 Mendel–Morgan</strong>!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm ${p.mode === "focus" ? "btn-primary" : ""}" data-pmode="focus">🃏 Từng câu</button>
            <button class="btn btn-sm ${p.mode === "list" ? "btn-primary" : ""}" data-pmode="list">📃 Danh sách</button>
            <button class="btn btn-sm" id="pShuffleBtn">🔀 Trộn</button>
            <button class="btn btn-sm" id="pResetBtn">↺ Làm mới phiên</button>
          </div>
        </div>

        <div class="card filter-panel">
          <div class="filter-row">
            <button class="chip ${p.source === "all" ? "active" : ""}" data-psrc="all">Tất cả (${ALL_ITEMS.length})</button>
            <button class="chip ${p.source === "mock5" ? "active" : ""}" data-psrc="mock5">🔥 5 Đề thi thử mới (${mock5Count})</button>
            <button class="chip ${p.source === "pdf" ? "active" : ""}" data-psrc="pdf">📄 Đề cương PDF (${pdfCount})</button>
            <button class="chip ${p.source === "lab" ? "active" : ""}" data-psrc="lab">🧬 Mendel–Morgan gốc (${labCount})</button>
          </div>
          <div class="filter-row">
            <button class="chip ${p.cat === "all" ? "active" : ""}" data-pcat="all">Tất cả chủ đề</button>
            ${DB.categories
              .map(
                (c) =>
                  `<button class="chip ${p.cat === c.id ? "active" : ""}" data-pcat="${c.id}">${c.emoji} ${esc(c.short)}</button>`
              )
              .join("")}
          </div>
          <div class="filter-row">
            <button class="chip ${p.type === "all" ? "active" : ""}" data-ptype="all">Mọi dạng (${ALL_ITEMS.length})</button>
            <button class="chip ${p.type === "mc" ? "active" : ""}" data-ptype="mc">Trắc nghiệm (${DB.mc.length})</button>
            <button class="chip ${p.type === "tf" ? "active" : ""}" data-ptype="tf">Đúng/Sai (${DB.tf.length})</button>
            <button class="chip ${p.type === "sa" ? "active" : ""}" data-ptype="sa">Trả lời ngắn (${DB.sa.length})</button>
            <button class="chip ${p.onlyTestcross ? "active" : ""}" id="pToggleTC">🧪 Chỉ Lai phân tích</button>
            <button class="chip ${p.onlyTrap ? "active" : ""}" id="pToggleTrap">⚠ Chỉ câu bẫy</button>
            <button class="chip ${p.onlyWrong ? "active" : ""}" id="pToggleWrong">❌ Từng sai (${Object.keys(store.wrong).length})</button>
          </div>
          <div class="filter-row">
            <input class="search-input" id="pSearchInput" type="search" placeholder="🔍 Tìm nhanh từ khóa (vd: lai phân tích, ruồi đực, 17 cM, bổ sung, chéo...)" value="${esc(p.search)}" />
            <span class="badge badge-green">Đang hiện: ${list.length} câu</span>
          </div>
        </div>

        ${
          list.length === 0
            ? `<div class="card" style="padding:32px;text-align:center">
                 <h3>🌱 Không có câu nào khớp bộ lọc</h3>
                 <p style="color:var(--text-muted)">Thử bỏ bớt bộ lọc hoặc xóa ô tìm kiếm nha!</p>
                 <button class="btn btn-primary btn-sm" id="pClearFiltersBtn">Hiện lại tất cả</button>
               </div>`
            : p.mode === "focus"
            ? `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
                <button class="btn btn-sm" id="pPrevBtn" ${p.idx === 0 ? "disabled" : ""}>← Câu trước</button>
                <span style="font-weight:800;color:var(--text-secondary)">Câu ${p.idx + 1} / ${list.length}</span>
                <button class="btn btn-sm btn-primary" id="pNextBtn" ${p.idx >= list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
              </div>
              ${renderPracticeCard(list[p.idx], p.idx + 1)}
              <p style="text-align:center;font-size:12.5px;color:var(--text-muted);margin-top:8px">
                ⌨️ Mẹo nhanh: Bấm phím <strong>1–4</strong> (hoặc A–D) để chọn đáp án, phím <strong>← / →</strong> để chuyển câu!
              </p>`
            : list.map((it, i) => renderPracticeCard(it, i + 1)).join("")
        }
      </div>
    `;
  }

  function renderPracticeCard(it, num) {
    const p = state.practice;
    if (it.type === "mc") {
      const q = it.data;
      const picked = p.answers[it.id];
      const answered = picked !== undefined;
      const ok = answered && picked === q.answer;
      return `
        <div class="card q-card">
          <div class="q-card-head">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge badge-green">TN #${num}</span>
              ${catBadge(q.cat)}
              ${q.testcross ? '<span class="badge badge-peach">🧪 Lai phân tích</span>' : ""}
              ${q.trap ? '<span class="badge badge-danger">⚠ Hay bẫy</span>' : ""}
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              <span class="badge badge-neutral">${esc(q.level)}</span>
              ${answered ? `<button type="button" class="btn btn-sm" data-pmc-retry="${it.id}">↺ Làm lại câu này</button>` : ""}
            </div>
          </div>
          <p class="q-stem">${fmtBio(q.question)}</p>
          ${renderQuestionFigure(q)}
          <div class="options-list">
            ${q.options
              .map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === q.answer) cls = "correct";
                  else if (idx === picked) cls = "wrong";
                }
                return `
                  <button type="button" class="opt-btn ${cls}" ${answered ? "disabled" : ""} data-pmc="${it.id}" data-val="${idx}">
                    <span class="opt-key">${OPT_LETTERS[idx]}</span>
                    <span>${fmtBio(opt)}</span>
                  </button>`;
              })
              .join("")}
          </div>
          ${answered ? renderMcExplanation(q, picked, [0, 1, 2, 3]) : ""}
        </div>`;
    }

    if (it.type === "tf") {
      const q = it.data;
      const ansMap = p.answers[it.id] || {};
      const submitted = !!p.tfSubmitted[it.id];
      return `
        <div class="card q-card">
          <div class="q-card-head">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <span class="badge badge-lavender">Đúng/Sai #${num}</span>
              ${catBadge(q.cat)}
            </div>
            ${
              !submitted
                ? `<button type="button" class="btn btn-primary btn-sm" data-ptf-submit="${it.id}">Chấm 4 ý</button>`
                : `<button type="button" class="btn btn-sm" data-ptf-retry="${it.id}">Làm lại câu này</button>`
            }
          </div>
          <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
          <div class="passage-box">${fmtBio(q.passage)}</div>
          ${submitted ? renderSgkCite(q.id) : ""}
          ${renderQuestionFigure(q)}
          <div class="tf-list">
            ${q.statements
              .map((st) => {
                const v = ansMap[st.key];
                const ok = submitted && v === st.answer;
                const rowCls = submitted ? (ok ? "ok" : "bad") : "";
                return `
                  <div class="tf-row ${rowCls}">
                    <div class="tf-row-main">
                      <div><strong>${st.key})</strong> ${fmtBio(st.text)}</div>
                      <div class="tf-toggles">
                        <button type="button" class="tf-pill ${
                          submitted
                            ? st.answer === true
                              ? "reveal-ok"
                              : v === true
                              ? "reveal-bad"
                              : ""
                            : v === true
                            ? "picked-true"
                            : ""
                        }" ${submitted ? "disabled" : ""} data-ptf="${it.id}" data-key="${st.key}" data-val="true">Đúng</button>
                        <button type="button" class="tf-pill ${
                          submitted
                            ? st.answer === false
                              ? "reveal-ok"
                              : v === false
                              ? "reveal-bad"
                              : ""
                            : v === false
                            ? "picked-false"
                            : ""
                        }" ${submitted ? "disabled" : ""} data-ptf="${it.id}" data-key="${st.key}" data-val="false">Sai</button>
                      </div>
                    </div>
                    ${submitted ? `<div class="tf-row-exp">${renderTfStatementExp(st, v, ok)}</div>` : ""}
                  </div>`;
              })
              .join("")}
          </div>
          ${submitted ? renderDiagAid(q.id) : ""}
        </div>`;
    }

    // Short Answer
    const q = it.data;
    const val = p.saInputs[it.id] || "";
    const submitted = !!p.saSubmitted[it.id];
    const ok = submitted && checkShortAnswer(q, val);
    return `
      <div class="card q-card">
        <div class="q-card-head">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span class="badge badge-amber">Trả lời ngắn #${num}</span>
            ${catBadge(q.cat)}
            ${q.testcross ? '<span class="badge badge-peach">🧪 Lai phân tích</span>' : ""}
          </div>
        </div>
        <p class="q-stem">${fmtBio(q.question)}</p>
        ${renderQuestionFigure(q)}
        <div class="sa-input-row">
          <input class="sa-input" type="text" placeholder="Nhập đáp số..." value="${esc(val)}" ${submitted ? "disabled" : ""} data-psa-input="${it.id}" />
          <span style="font-weight:700;color:var(--text-muted)">${esc(q.unit)}</span>
          ${
            !submitted
              ? `<button type="button" class="btn btn-primary btn-sm" data-psa-submit="${it.id}">Kiểm tra</button>`
              : `<button type="button" class="btn btn-sm" data-psa-retry="${it.id}">Nhập lại</button>`
          }
        </div>
        ${submitted ? renderSaExplanation(q, ok, val) : ""}
      </div>`;
  }

  // =========================================================================
  // TAB 3B: TỰ LUẬN ĐỀ CƯƠNG PDF (6 CÂU + PHẢ HỆ)
  // =========================================================================
  function renderEssayDashboard(list) {
    const eg = window.BIO12_ESSAY_GRADER;
    const total = list.length || 1;
    let readyCnt = 0;
    let attemptedCnt = 0;
    let scoreSum = 0;
    const doneCnt = list.filter((e) => store.mastered[e.id]).length;

    const pillsHtml = list
      .map((es) => {
        const draft = state.essay.drafts[es.id] || "";
        const an = eg ? eg.analyze(es.id, draft) : null;
        const shortCode = String(es.code || es.id).replace(/\s*\(.*?\)\s*/g, "").trim() || es.id;
        let cls = "is-empty";
        let sub = "Chưa viết";
        if (an && !an.empty) {
          attemptedCnt++;
          scoreSum += an.score10;
          const scoreStr = an.score10.toFixed(1).replace(/\.0$/, "") + "đ";
          if (an.factualErrors.length > 0) {
            cls = "is-danger";
            sub = `🔴 ${an.factualErrors.length} lỗi • ${scoreStr}`;
          } else if (an.score10 >= 9) {
            readyCnt++;
            cls = "is-ready";
            sub = `✓ ${scoreStr}`;
          } else {
            cls = "is-warn";
            sub = `◐ ${scoreStr}`;
          }
        } else if (store.mastered[es.id]) {
          cls = "is-ready";
          sub = "✓ Đã thuộc";
        }
        return `
          <button type="button" class="eg-dash-pill ${cls}" data-scroll="essay-card-${es.id}">
            <strong>${esc(shortCode)}</strong>
            <span>${esc(sub)}</span>
          </button>`;
      })
      .join("");

    const avgStr = attemptedCnt > 0 ? (scoreSum / attemptedCnt).toFixed(1).replace(/\.0$/, "") : "—";
    const pct = Math.round((readyCnt / total) * 100);
    return `
      <div class="eg-dashboard card">
        <div class="eg-dash-top">
          <div>
            <div class="eg-dash-title">🎯 Tiến độ Tự luận đêm trước thi: <strong>${readyCnt}/${list.length}</strong> câu đạt chuẩn ≥ 9đ</div>
            <div class="eg-dash-sub">Đã đánh dấu thuộc: <strong>${doneCnt}/${list.length}</strong> • Điểm TB bài đang làm: <strong>${avgStr}/10</strong></div>
          </div>
          <button type="button" class="btn btn-sm" id="esHideAllSolBtn">🎯 Chế độ Tự viết (Ẩn hết đáp án)</button>
        </div>
        <div class="eg-dash-bar"><div class="eg-dash-bar-fill" style="width:${pct}%"></div></div>
        <div class="eg-dash-pills">${pillsHtml}</div>
      </div>
    `;
  }

  function renderEssayView() {
    const list = DB.essays || [];
    const doneCnt = list.filter((e) => store.mastered[e.id]).length;
    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">✍️ Tự Luận Trọng Tâm Đề Cương PDF (${list.length} Câu)</h2>
            <p class="section-sub">Luyện viết đầy đủ lí thuyết NST giới tính, tư vấn di truyền và 2 bài toán phả hệ (Máu khó đông &amp; PKU). Đã nắm: <strong>${doneCnt}/${list.length}</strong> câu.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="pdf-link-btn" href="Bo_Giai_Chi_Tiet_De_Cuong_Cuoi_HK1_Sinh_12_SGK_KNTT.pdf" target="_blank" rel="noopener">📖 PDF Giải chi tiết KNTT</a>
            <a class="pdf-link-btn" href="Bo_Cau_Hoi_On_Tap_Cuoi_HK1_Sinh_12.pdf" target="_blank" rel="noopener">📄 PDF đề gốc</a>
          </div>
        </div>

        <div id="essayDashboardHost">${renderEssayDashboard(list)}</div>

        ${list
          .map((es) => {
            const isOpen = !!state.essay.openSol[es.id];
            const isDone = !!store.mastered[es.id];
            const draft = state.essay.drafts[es.id] || "";
            const eg = window.BIO12_ESSAY_GRADER;
            const liveText = eg ? eg.renderLiveBadge(es.id, draft) : "";
            const liveTone = eg ? eg.getBadgeTone(es.id, draft) : "neutral";
            const isChecked = !!state.essay.checked[es.id];
            const hLvl = Number(state.essay.hintLevel[es.id] || 0);
            const hMax = eg ? eg.getMaxHintLevel(es.id) : 0;
            return `
              <article class="card essay-card" id="essay-card-${es.id}">
                <div class="q-card-head">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span class="badge badge-green">${esc(es.code)}</span>
                    ${catBadge(es.cat)}
                    ${isDone ? '<span class="badge badge-peach">✓ Đã thuộc</span>' : ""}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button type="button" class="btn btn-sm ${isOpen ? "btn-primary" : ""}" data-es-toggle="${es.id}">
                      ${isOpen ? "🙈 Ẩn đáp án" : "👁 Xem đáp án chuẩn"}
                    </button>
                    <button type="button" class="btn btn-sm ${isDone ? "btn-primary" : ""}" data-es-master="${es.id}">
                      ${isDone ? "✓ Đã nắm" : "Đánh dấu thuộc"}
                    </button>
                  </div>
                </div>
                <h3 style="margin:6px 0 8px 0;font-size:17.5px">${esc(es.title)}</h3>
                <p class="q-stem">${fmtBio(es.question)}</p>
                ${renderQuestionFigure(es)}
                <textarea class="essay-textarea" placeholder="Gõ bài giải theo ý hiểu của bạn (sai chính tả hay thiếu ý cũng không sao), rồi bấm “Kiểm tra & Sửa lỗi câu chữ” để máy soi và gợi ý sửa 1 chạm..." data-es-draft="${es.id}">${esc(draft)}</textarea>
                <div class="eg-live-checklist" data-es-checklist="${es.id}">${eg && eg.renderLiveChecklistHtml ? eg.renderLiveChecklistHtml(es.id, draft) : ""}</div>
                <div class="es-action-bar">
                  <button type="button" class="btn btn-sm btn-primary" data-es-check="${es.id}">🔍 Kiểm tra &amp; Sửa lỗi câu chữ</button>
                  ${eg && hMax ? `<button type="button" class="btn btn-sm" data-es-hint="${es.id}">💡 Gợi ý${hLvl ? ` (${hLvl}/${hMax})` : ""}</button>` : ""}
                  ${eg ? `<span class="eg-live-pill is-${liveTone}" data-es-live="${es.id}">${esc(liveText)}</span>` : ""}
                  <button type="button" class="btn btn-sm" data-es-clear="${es.id}">🗑 Xóa nháp</button>
                </div>
                <div class="eg-hint-host" data-es-hintbox="${es.id}">${hLvl && eg ? eg.renderHintBoxHtml(es.id, hLvl) : ""}</div>
                <div class="eg-host" data-es-feedback="${es.id}">${isChecked && eg ? eg.renderPanelHtml(es.id, draft, { canUndo: (state.essay.undoStack[es.id] || []).length > 0 }) : ""}</div>
                ${
                  isOpen
                    ? `<div class="essay-points">
                         <strong>📌 Ý chính ăn trọn điểm:</strong>
                         <ul>${es.points.map((pt) => `<li>${fmtBio(pt)}</li>`).join("")}</ul>
                       </div>
                       <div class="essay-solution"><strong>✨ Đáp án gợi ý chi tiết:</strong>\n${fmtBio(es.modelAnswer)}</div>
                       ${renderDiagAid(es.id)}`
                    : ""
                }
              </article>`;
          })
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // TAB 4: FLASHCARDS & RATIO RECOGNITION MINIGAME
  // =========================================================================
  function renderGamesView() {
    return `
      <div class="container">
        <div class="subtabs">
          <button class="subtab-btn ${state.games.sub === "flashcard" ? "active" : ""}" data-gsub="flashcard">🃏 Flashcard 24 Thẻ (Bài 8–11)</button>
          <button class="subtab-btn ${state.games.sub === "ratio" ? "active" : ""}" data-gsub="ratio">🎮 Minigame: Nhìn Tỉ Lệ → Đoán Quy Luật!</button>
        </div>
        ${state.games.sub === "flashcard" ? renderFlashcards() : renderRatioGame()}
      </div>
    `;
  }

  function getFilteredFlashcards() {
    const fcMap = Object.fromEntries(DB.flashcards.map((f) => [f.id, f]));
    return state.games.fcOrder
      .map((id) => fcMap[id])
      .filter((f) => f && (state.games.fcCat === "all" || f.cat === state.games.fcCat));
  }

  function renderFlashcards() {
    const g = state.games;
    const list = getFilteredFlashcards();
    if (g.fcIdx >= list.length) g.fcIdx = Math.max(0, list.length - 1);
    const cur = list[g.fcIdx];
    const masteredTotal = Object.keys(store.fcMastered).length;
    const pct = Math.round((masteredTotal / DB.flashcards.length) * 100);

    return `
      <div class="fc-stage">
        <div class="card" style="padding:16px 18px;margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <div class="filter-row">
              <button class="chip ${g.fcCat === "all" ? "active" : ""}" data-fccat="all">Tất cả (${DB.flashcards.length})</button>
              ${DB.categories
                .map(
                  (c) =>
                    `<button class="chip ${g.fcCat === c.id ? "active" : ""}" data-fccat="${c.id}">${c.emoji} ${esc(c.short)}</button>`
                )
                .join("")}
            </div>
            <button class="btn btn-sm" id="fcShuffleBtn">🔀 Trộn thẻ</button>
          </div>
          <div class="ratio-bar-top" style="font-size:12.5px">
            <span>Tiến độ thuộc Flashcard</span>
            <span style="color:var(--primary)">${masteredTotal}/${DB.flashcards.length} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:var(--primary)"></div></div>
        </div>

        ${
          cur
            ? `
          <div class="fc-card-wrap">
            <div class="fc-card ${g.fcFlipped ? "flipped" : ""}" id="fcFlipBox">
              <div class="fc-face fc-front">
                <div style="display:flex;justify-content:space-between;width:100%">
                  ${catBadge(cur.cat)}
                  <span class="badge ${store.fcMastered[cur.id] ? "badge-green" : "badge-neutral"}">
                    ${store.fcMastered[cur.id] ? "✓ Đã thuộc" : `Thẻ ${g.fcIdx + 1}/${list.length}`}
                  </span>
                </div>
                <div class="fc-q">${fmtBio(cur.front)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);font-weight:700">👆 Chạm thẻ hoặc bấm phím Space để lật xem đáp án</div>
              </div>
              <div class="fc-face fc-back">
                <div style="display:flex;justify-content:space-between;width:100%">
                  <span class="badge badge-green">✨ Đáp án chuẩn</span>
                  ${catBadge(cur.cat)}
                </div>
                <div class="fc-a">${fmtBio(cur.back)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);font-weight:700">Bấm Space để lật lại mặt trước</div>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <button class="btn btn-sm" id="fcPrevBtn" ${g.fcIdx === 0 ? "disabled" : ""}>← Thẻ trước</button>
            <div style="display:flex;gap:8px">
              <button class="btn btn-sm ${store.fcMastered[cur.id] ? "" : "btn-primary"}" id="fcMarkOkBtn">✅ Đã thuộc</button>
              <button class="btn btn-sm" id="fcMarkLaterBtn">📌 Ôn lại sau</button>
            </div>
            <button class="btn btn-sm btn-primary" id="fcNextBtn" ${g.fcIdx >= list.length - 1 ? "disabled" : ""}>Thẻ tiếp →</button>
          </div>`
            : ""
        }
      </div>
    `;
  }

  function renderRatioGame() {
    const g = state.games;
    const rgMap = Object.fromEntries(DB.ratioGame.map((r) => [r.id, r]));
    const list = g.rgOrder.map((id) => rgMap[id]).filter(Boolean);

    if (g.rgDone) {
      const pct = Math.round((g.rgScore / list.length) * 100);
      return `
        <div class="fc-stage">
          <div class="card" style="padding:32px;text-align:center">
            <div style="font-size:46px;margin-bottom:8px">${g.rgScore >= 10 ? "🏆" : g.rgScore >= 7 ? "🌟" : "🌱"}</div>
            <h2 style="margin:0 0 6px 0">Hoàn Thành Thử Thách Nhìn Tỉ Lệ!</h2>
            <p style="font-size:17px;font-weight:800;color:var(--primary);margin:0 0 10px 0">
              Bạn đoán đúng ${g.rgScore} / ${list.length} câu (${pct}%)!
            </p>
            <p style="color:var(--text-secondary);margin:0 0 20px 0">
              Kỷ lục cao nhất của bạn: <strong>${store.bestRatioScore}/${list.length}</strong>. Nhìn tỉ lệ ra ngay quy luật là vũ khí tốc chiến số 1 môn Sinh 12!
            </p>
            <button class="btn btn-primary" id="rgReplayBtn">🔄 Chơi lại &amp; Trộn câu mới</button>
          </div>
        </div>`;
    }

    const cur = list[g.rgIdx];
    const picked = g.rgPicked;
    const answered = picked !== null;
    const ok = answered && picked === cur.answer;

    return `
      <div class="fc-stage">
        <div class="card" style="padding:22px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <span class="badge badge-lavender">🎮 Câu ${g.rgIdx + 1} / ${list.length}</span>
            <div style="display:flex;gap:8px">
              <span class="badge badge-green">Điểm: ${g.rgScore}</span>
              <span class="badge badge-peach">🔥 Chuỗi: ${g.rgStreak}</span>
            </div>
          </div>

          <div style="padding:20px;border-radius:18px;background:var(--surface-alt);border:1.5px solid var(--border);text-align:center;margin-bottom:16px">
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;margin-bottom:6px">Nhìn kết quả phép lai sau đây:</div>
            <div style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--text)">${fmtBio(cur.prompt)}</div>
          </div>

          <div class="options-list">
            ${cur.options
              .map((opt, i) => {
                let cls = "";
                if (answered) {
                  if (i === cur.answer) cls = "correct";
                  else if (i === picked) cls = "wrong";
                }
                return `
                  <button type="button" class="opt-btn ${cls}" ${answered ? "disabled" : ""} data-rgpick="${i}">
                    <span class="opt-key">${OPT_LETTERS[i]}</span>
                    <span>${fmtBio(opt)}</span>
                  </button>`;
              })
              .join("")}
          </div>

          ${
            answered
              ? `
            <div class="exp-box ${ok ? "" : "is-wrong"}">
              <strong>${ok ? "🎉 Quá nhanh quá chuẩn!" : "😅 Nhầm nhẹ rồi nè!"}</strong> ${fmtBio(cur.note)}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:14px">
              <button class="btn btn-primary" id="rgNextBtn">${g.rgIdx >= list.length - 1 ? "Xem tổng kết 🏆" : "Câu tiếp theo →"}</button>
            </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 5: FORMULAS, CHEAT SHEET & CLASSIC TRAPS
  // =========================================================================
  function renderTheoryView() {
    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">⚡ Bảng "Nhìn Tỉ Lệ → Ra Ngay Quy Luật"</h2>
            <p class="section-sub">Đọc thuộc 12 dòng này là giải cực nhanh mọi câu Mendel – Mở rộng – Giới tính – Hoán vị gene!</p>
          </div>
        </div>

        <div class="card" style="padding:16px;margin-bottom:24px;overflow-x:auto">
          <table class="std-table">
            <thead>
              <tr><th>Tỉ lệ đời con / Dấu hiệu</th><th>Phép lai kinh điển</th><th>Quy luật di truyền</th><th>Bài</th></tr>
            </thead>
            <tbody>
              ${DB.ratioCheatsheet
                .map(
                  (r) => `
                <tr>
                  <td><strong style="color:var(--primary)">${fmtBio(r.ratio)}</strong></td>
                  <td><code>${fmtBio(r.cross)}</code></td>
                  <td>${fmtBio(r.rule)}</td>
                  <td>${catBadge(r.cat)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="section-header-row">
          <div>
            <h2 class="section-title">⚠ 8 Bẫy Kinh Điển Hay Mất Điểm Nhất (Mendel – Morgan)</h2>
            <p class="section-sub">Bật chế độ che đáp án để tự dò bài trước khi thi nha!</p>
          </div>
          <button class="btn btn-sm ${state.theory.maskTraps ? "btn-peach" : ""}" id="toggleMaskTrapsBtn">
            ${state.theory.maskTraps ? "👁 Hiện lại đáp án chuẩn" : "🙈 Che đáp án để tự dò"}
          </button>
        </div>

        <div class="traps-grid">
          ${DB.traps
            .map(
              (t) => `
            <div class="card trap-card">
              <div style="font-weight:800;font-size:15px;margin-bottom:10px;color:var(--text)">
                <span class="badge badge-danger" style="margin-right:6px">Bẫy #${t.num}</span>${esc(t.title)}
              </div>
              <div class="trap-wrong"><strong>✗ Hay hiểu nhầm:</strong> ${fmtBio(t.wrong)}</div>
              <div class="trap-right ${state.theory.maskTraps ? "masked" : ""}" data-peek="1">
                <strong>✓ Chuẩn SGK KNTT:</strong> ${fmtBio(t.right)}
              </div>
              <div style="font-size:13px;color:var(--text-secondary)"><strong>💡 Vì sao?</strong> ${fmtBio(t.why)}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="section-header-row">
          <div>
            <h2 class="section-title">📖 Tóm Tắt Trọng Tâm 4 Bài (SGK Sinh 12 KNTT)</h2>
            <p class="section-sub">Cô đọng, rõ ý, gạch sẵn từ khóa trọng tâm và công thức tính nhanh.</p>
          </div>
        </div>

        ${DB.theory
          .map(
            (sec) => `
          <div class="card" style="padding:20px;margin-bottom:16px">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
              ${catBadge(sec.cat)}
              <h3 style="margin:0;font-size:19px">${esc(sec.title)}</h3>
            </div>
            <p style="margin:0 0 14px 0;font-size:13.5px;color:var(--text-muted)">${esc(sec.subtitle)}</p>
            ${sec.blocks
              .map(
                (b) => `
              <div style="margin-bottom:12px;padding:13px 16px;border-radius:14px;background:var(--surface-alt);border:1px solid var(--border)">
                <h4 style="margin:0 0 8px 0;font-size:15px;color:var(--primary)">${esc(b.heading)}</h4>
                <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14px">
                  ${b.points.map((pt) => `<li>${fmtBio(pt)}</li>`).join("")}
                </ul>
              </div>`
              )
              .join("")}
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // Event Binding
  // =========================================================================
  function bindViewEvents() {
    const root = document.getElementById("mainContent");

    // Shortcuts
    root.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => setTab(el.dataset.goto));
    });

    const tcQuick = root.querySelector('[data-action="practice-testcross"]');
    if (tcQuick) {
      tcQuick.addEventListener("click", () => {
        state.practice.cat = "all";
        state.practice.type = "all";
        state.practice.onlyTestcross = true;
        state.practice.onlyTrap = false;
        state.practice.onlyWrong = false;
        state.practice.search = "";
        state.practice.idx = 0;
        setTab("practice");
        toast("🧪 Đang lọc riêng tất cả các câu về Lai Phân Tích!");
      });
    }

    const rgQuick = root.querySelector('[data-action="goto-ratio-game"]');
    if (rgQuick) {
      rgQuick.addEventListener("click", () => {
        state.games.sub = "ratio";
        setTab("games");
      });
    }

    // Lab events
    root.querySelectorAll("[data-labsub]").forEach((b) => {
      b.addEventListener("click", () => {
        state.labSub = b.dataset.labsub;
        render();
      });
    });
    root.querySelectorAll("[data-punnett]").forEach((b) => {
      b.addEventListener("click", () => {
        state.punnettId = b.dataset.punnett;
        render();
      });
    });
    root.querySelectorAll("[data-morgan]").forEach((b) => {
      b.addEventListener("click", () => {
        state.morganId = b.dataset.morgan;
        render();
      });
    });
    root.querySelectorAll("[data-setf]").forEach((b) => {
      b.addEventListener("click", () => {
        state.morganF = Number(b.dataset.setf);
        render();
      });
    });
    const slider = document.getElementById("morganSlider");
    if (slider) {
      slider.addEventListener("input", (e) => {
        state.morganF = Number(e.target.value);
        render();
        const s2 = document.getElementById("morganSlider");
        if (s2) s2.focus();
      });
    }
    root.querySelectorAll("[data-sex]").forEach((b) => {
      b.addEventListener("click", () => {
        state.sexId = b.dataset.sex;
        render();
      });
    });

    // Exam Hub & Taking & Result
    const shuf = document.getElementById("examShuffleToggle");
    if (shuf) {
      shuf.addEventListener("change", (e) => {
        state.exam.shuffle = e.target.checked;
      });
    }
    root.querySelectorAll("[data-start-exam]").forEach((b) => {
      b.addEventListener("click", () => startExam(b.dataset.startExam));
    });
    const clearHist = document.getElementById("clearHistoryBtn");
    if (clearHist) {
      clearHist.addEventListener("click", () => {
        store.history = [];
        saveStore();
        render();
        toast("Đã xóa lịch sử điểm thi.");
      });
    }
    const examResume = document.getElementById("examResumeDraftBtn");
    if (examResume) examResume.addEventListener("click", resumeExamDraft);
    const examDiscard = document.getElementById("examDiscardDraftBtn");
    if (examDiscard) {
      examDiscard.addEventListener("click", () => {
        clearExamDraft();
        render();
        toast("Đã xóa bản nháp đề thi thử.");
      });
    }
    const updateExamProgressCounters = () => {
      const ex = state.exam.current;
      if (!ex) return;
      const mcDone = ex.mc_ids.filter((id) => state.exam.mcAns[id] !== undefined).length;
      const tfDone = ex.tf_ids.filter((id) => Object.keys(state.exam.tfAns[id] || {}).length === 4).length;
      const saDone = ex.sa_ids.filter((id) => String(state.exam.saAns[id] || "").trim() !== "").length;
      const totalDone = mcDone + tfDone + saDone;
      const totalQ = ex.mc_ids.length + ex.tf_ids.length + ex.sa_ids.length;
      const dc = document.getElementById("examDoneCount");
      if (dc) dc.textContent = `${totalDone}/${totalQ}`;
      const sd = document.getElementById("examSidebarDone");
      if (sd) sd.textContent = `${totalDone}/${totalQ}`;
    };

    root.querySelectorAll("[data-ex-mc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.exMc;
        const val = Number(b.dataset.val);
        state.exam.mcAns[id] = val;
        const list = b.closest(".options-list");
        if (list) {
          list.querySelectorAll(`[data-ex-mc="${id}"]`).forEach((btn) => {
            btn.classList.toggle("selected", Number(btn.dataset.val) === val);
          });
        }
        const pal = document.getElementById(`ex-mc-pal-${id}`);
        if (pal) pal.classList.add("answered");
        updateExamProgressCounters();
        const card = b.closest(".q-card");
        saveExamDraft(card ? card.id : null);
      });
    });
    root.querySelectorAll("[data-ex-tf]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.exTf;
        const key = b.dataset.key;
        const val = b.dataset.val === "true";
        if (!state.exam.tfAns[id]) state.exam.tfAns[id] = {};
        state.exam.tfAns[id][key] = val;
        const tg = b.closest(".tf-toggles");
        if (tg) {
          tg.querySelectorAll(`[data-ex-tf="${id}"][data-key="${key}"]`).forEach((btn) => {
            const isT = btn.dataset.val === "true";
            btn.classList.toggle("picked-true", isT && val === true);
            btn.classList.toggle("picked-false", !isT && val === false);
          });
        }
        const n = Object.keys(state.exam.tfAns[id]).length;
        const pal = document.getElementById(`ex-tf-pal-${id}`);
        if (pal) {
          pal.classList.toggle("answered", n === 4);
          pal.classList.toggle("partial", n > 0 && n < 4);
          const idxNum = ((state.exam.current && state.exam.current.tf_ids) || []).indexOf(id) + 1;
          if (idxNum > 0) pal.textContent = `Đ/S ${idxNum} (${n}/4)`;
        }
        updateExamProgressCounters();
        const card = b.closest(".q-card");
        saveExamDraft(card ? card.id : null);
      });
    });
    root.querySelectorAll("[data-ex-sa]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const id = inp.dataset.exSa;
        state.exam.saAns[id] = e.target.value;
        const pal = document.getElementById(`ex-sa-pal-${id}`);
        if (pal) pal.classList.toggle("answered", String(e.target.value).trim() !== "");
        updateExamProgressCounters();
        const card = inp.closest(".q-card");
        saveExamDraft(card ? card.id : null);
      });
    });
    root.querySelectorAll("[data-exessay]").forEach((ta) => {
      ta.addEventListener("focus", () => {
        if (window.BIO12_STUDY_PET) window.BIO12_STUDY_PET.watchElement(ta, ta.dataset.exessay);
      });
      ta.addEventListener("blur", () => {
        if (window.BIO12_STUDY_PET) window.BIO12_STUDY_PET.stopWatching();
      });
      ta.addEventListener("input", (e) => {
        const eid = ta.dataset.exessay;
        state.exam.essayAns[eid] = e.target.value;
        const pal = document.getElementById(`pal-es-${eid}`);
        if (pal) pal.classList.toggle("answered", String(e.target.value).trim() !== "");
        const card = ta.closest(".q-card");
        saveExamDraft(card ? card.id : null);
        if (window.BIO12_STUDY_PET) {
          const an = window.BIO12_ESSAY_GRADER ? window.BIO12_ESSAY_GRADER.analyze(eid, e.target.value) : null;
          window.BIO12_STUDY_PET.onTyping(ta, eid, an);
        }
      });
    });
    root.querySelectorAll("[data-scroll]").forEach((b) => {
      b.addEventListener("click", () => {
        const targetId = b.dataset.scroll;
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        if (state.tab === "pdfdrill" && state.pdfDrill.phase === "taking") savePdfDrillDraft(targetId);
        else if (state.tab === "exam" && state.exam.phase === "taking") saveExamDraft(targetId);
      });
    });
    const pauseBtn = document.getElementById("examPauseBtn");
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        state.exam.paused = !state.exam.paused;
        saveExamDraft();
        render();
      });
    }
    const submitBtn = document.getElementById("examSubmitBtn");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const ex = state.exam.current;
        const mcDone = ex.mc_ids.filter((id) => state.exam.mcAns[id] !== undefined).length;
        const tfDone = ex.tf_ids.filter((id) => Object.keys(state.exam.tfAns[id] || {}).length === 4).length;
        const saDone = ex.sa_ids.filter((id) => String(state.exam.saAns[id] || "").trim() !== "").length;
        const totalQ = ex.mc_ids.length + ex.tf_ids.length + ex.sa_ids.length;
        const missing = totalQ - (mcDone + tfDone + saDone);
        if (missing > 0) {
          openModal(
            "Xác nhận nộp bài",
            `<p>Bạn vẫn còn <strong>${missing} câu</strong> chưa hoàn thiện hết. Bạn vẫn muốn nộp bài và chấm điểm luôn chứ?</p>`,
            [
              { label: "Kiểm tra lại", cls: "" },
              { label: "Nộp bài ngay", cls: "btn-primary", onClick: gradeAndShowResult },
            ]
          );
        } else {
          gradeAndShowResult();
        }
      });
    }
    const quitBtn = document.getElementById("examQuitBtn");
    if (quitBtn) {
      quitBtn.addEventListener("click", () => {
        openModal(
          "Thoát bài thi?",
          "<p>Bạn có thể <strong>Lưu bản nháp</strong> để lần sau bấm <em>Tiếp tục làm tiếp</em> (không mất câu đã chọn), hoặc xóa bản nháp làm lại từ đầu.</p>",
          [
            { label: "Làm tiếp", cls: "btn-primary" },
            {
              label: "💾 Lưu nháp & Thoát",
              onClick: () => {
                saveExamDraft();
                setAutoSaveActiveSession(null);
                stopExamTimer();
                state.exam.phase = "hub";
                render();
                toast("💾 Đã lưu nháp đề thi — bấm Tiếp tục bất kỳ lúc nào!");
              },
            },
            {
              label: "🗑️ Xóa nháp & Thoát",
              cls: "btn-soft-danger",
              onClick: () => {
                stopExamTimer();
                clearExamDraft();
                state.exam.phase = "hub";
                render();
              },
            },
          ]
        );
      });
    }
    const backHub = document.getElementById("examBackHubBtn");
    if (backHub) {
      backHub.addEventListener("click", () => {
        state.exam.phase = "hub";
        render();
      });
    }
    const drillWrong = document.getElementById("drillWrongBtn");
    if (drillWrong) {
      drillWrong.addEventListener("click", () => {
        state.practice.cat = "all";
        state.practice.type = "all";
        state.practice.onlyTestcross = false;
        state.practice.onlyTrap = false;
        state.practice.onlyWrong = true;
        state.practice.search = "";
        state.practice.idx = 0;
        state.practice.answers = {};
        state.practice.tfSubmitted = {};
        state.practice.saInputs = {};
        state.practice.saSubmitted = {};
        state.practice.pinnedWrong = Object.fromEntries(Object.keys(store.wrong).map((k) => [k, true]));
        setTab("practice");
      });
    }
    root.querySelectorAll("[data-revfilter]").forEach((b) => {
      b.addEventListener("click", () => {
        state.exam.reviewFilter = b.dataset.revfilter;
        render();
      });
    });

    // Practice events
    root.querySelectorAll("[data-psrc]").forEach((b) => {
      b.addEventListener("click", () => {
        state.practice.source = b.dataset.psrc;
        state.practice.cat = "all";
        state.practice.idx = 0;
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-pcat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.practice.cat = b.dataset.pcat;
        state.practice.idx = 0;
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-ptype]").forEach((b) => {
      b.addEventListener("click", () => {
        state.practice.type = b.dataset.ptype;
        state.practice.idx = 0;
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-pmode]").forEach((b) => {
      b.addEventListener("click", () => {
        state.practice.mode = b.dataset.pmode;
        savePracticeDraft();
        render();
      });
    });
    const pTC = document.getElementById("pToggleTC");
    if (pTC) {
      pTC.addEventListener("click", () => {
        state.practice.onlyTestcross = !state.practice.onlyTestcross;
        state.practice.idx = 0;
        render();
      });
    }
    const pTrap = document.getElementById("pToggleTrap");
    if (pTrap) {
      pTrap.addEventListener("click", () => {
        state.practice.onlyTrap = !state.practice.onlyTrap;
        state.practice.idx = 0;
        render();
      });
    }
    const pWrong = document.getElementById("pToggleWrong");
    if (pWrong) {
      pWrong.addEventListener("click", () => {
        state.practice.onlyWrong = !state.practice.onlyWrong;
        state.practice.pinnedWrong = state.practice.onlyWrong
          ? Object.fromEntries(Object.keys(store.wrong).map((k) => [k, true]))
          : {};
        state.practice.idx = 0;
        render();
      });
    }
    const pSearch = document.getElementById("pSearchInput");
    if (pSearch) {
      pSearch.addEventListener("input", (e) => {
        state.practice.search = e.target.value;
        state.practice.idx = 0;
        render();
        const inp = document.getElementById("pSearchInput");
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      });
    }
    const pClear = document.getElementById("pClearFiltersBtn");
    if (pClear) {
      pClear.addEventListener("click", () => {
        state.practice.source = "all";
        state.practice.cat = "all";
        state.practice.type = "all";
        state.practice.onlyTestcross = false;
        state.practice.onlyTrap = false;
        state.practice.onlyWrong = false;
        state.practice.search = "";
        state.practice.idx = 0;
        savePracticeDraft();
        render();
      });
    }
    const pShuf = document.getElementById("pShuffleBtn");
    if (pShuf) {
      pShuf.addEventListener("click", () => {
        state.practice.order = shuffleArr(state.practice.order);
        state.practice.idx = 0;
        savePracticeDraft();
        render();
        toast("🔀 Đã trộn ngẫu nhiên thứ tự câu hỏi!");
      });
    }
    const pReset = document.getElementById("pResetBtn");
    if (pReset) {
      pReset.addEventListener("click", () => {
        state.practice.answers = {};
        state.practice.tfSubmitted = {};
        state.practice.saInputs = {};
        state.practice.saSubmitted = {};
        savePracticeDraft();
        render();
        toast("↺ Đã làm mới đáp án phiên luyện tập!");
      });
    }
    const pPrev = document.getElementById("pPrevBtn");
    if (pPrev) {
      pPrev.addEventListener("click", () => {
        state.practice.idx = Math.max(0, state.practice.idx - 1);
        savePracticeDraft();
        render();
      });
    }
    const pNext = document.getElementById("pNextBtn");
    if (pNext) {
      pNext.addEventListener("click", () => {
        const list = getFilteredPracticeItems();
        state.practice.idx = Math.min(list.length - 1, state.practice.idx + 1);
        savePracticeDraft();
        render();
      });
    }

    root.querySelectorAll("[data-pmc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.pmc;
        const val = Number(b.dataset.val);
        state.practice.answers[id] = val;
        if (state.practice.onlyWrong) state.practice.pinnedWrong[id] = true;
        markProgress(id, val === MC_MAP[id].answer);
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-pmc-retry]").forEach((b) => {
      b.addEventListener("click", () => {
        delete state.practice.answers[b.dataset.pmcRetry];
        savePracticeDraft();
        render();
      });
    });

    root.querySelectorAll("[data-ptf]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.ptf;
        if (!state.practice.answers[id]) state.practice.answers[id] = {};
        state.practice.answers[id][b.dataset.key] = b.dataset.val === "true";
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-ptf-submit]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.ptfSubmit;
        state.practice.tfSubmitted[id] = true;
        if (state.practice.onlyWrong) state.practice.pinnedWrong[id] = true;
        const q = TF_MAP[id];
        const u = state.practice.answers[id] || {};
        const allOk = q.statements.every((st) => u[st.key] === st.answer);
        markProgress(id, allOk);
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-ptf-retry]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.ptfRetry;
        delete state.practice.tfSubmitted[id];
        delete state.practice.answers[id];
        savePracticeDraft();
        render();
      });
    });

    root.querySelectorAll("[data-psa-input]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        state.practice.saInputs[inp.dataset.psaInput] = e.target.value;
        savePracticeDraft();
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const id = inp.dataset.psaInput;
          state.practice.saSubmitted[id] = true;
          if (state.practice.onlyWrong) state.practice.pinnedWrong[id] = true;
          markProgress(id, checkShortAnswer(SA_MAP[id], state.practice.saInputs[id]));
          savePracticeDraft();
          render();
        }
      });
    });
    root.querySelectorAll("[data-psa-submit]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.psaSubmit;
        state.practice.saSubmitted[id] = true;
        if (state.practice.onlyWrong) state.practice.pinnedWrong[id] = true;
        markProgress(id, checkShortAnswer(SA_MAP[id], state.practice.saInputs[id]));
        savePracticeDraft();
        render();
      });
    });
    root.querySelectorAll("[data-psa-retry]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.psaRetry;
        delete state.practice.saSubmitted[id];
        state.practice.saInputs[id] = "";
        savePracticeDraft();
        render();
      });
    });

    // Games & Flashcards
    root.querySelectorAll("[data-gsub]").forEach((b) => {
      b.addEventListener("click", () => {
        state.games.sub = b.dataset.gsub;
        render();
      });
    });
    root.querySelectorAll("[data-fccat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.games.fcCat = b.dataset.fccat;
        state.games.fcIdx = 0;
        state.games.fcFlipped = false;
        render();
      });
    });
    const fcFlip = document.getElementById("fcFlipBox");
    if (fcFlip) {
      fcFlip.addEventListener("click", () => {
        state.games.fcFlipped = !state.games.fcFlipped;
        fcFlip.classList.toggle("flipped", state.games.fcFlipped);
      });
    }
    const fcShuf = document.getElementById("fcShuffleBtn");
    if (fcShuf) {
      fcShuf.addEventListener("click", () => {
        state.games.fcOrder = shuffleArr(state.games.fcOrder);
        state.games.fcIdx = 0;
        state.games.fcFlipped = false;
        render();
        toast("🔀 Đã trộn ngẫu nhiên 24 thẻ Flashcard!");
      });
    }
    const fcPrev = document.getElementById("fcPrevBtn");
    if (fcPrev) {
      fcPrev.addEventListener("click", () => {
        state.games.fcIdx = Math.max(0, state.games.fcIdx - 1);
        state.games.fcFlipped = false;
        render();
      });
    }
    const fcNext = document.getElementById("fcNextBtn");
    if (fcNext) {
      fcNext.addEventListener("click", () => {
        const list = getFilteredFlashcards();
        state.games.fcIdx = Math.min(list.length - 1, state.games.fcIdx + 1);
        state.games.fcFlipped = false;
        render();
      });
    }
    const fcOk = document.getElementById("fcMarkOkBtn");
    if (fcOk) {
      fcOk.addEventListener("click", () => {
        const list = getFilteredFlashcards();
        const cur = list[state.games.fcIdx];
        if (!cur) return;
        store.fcMastered[cur.id] = true;
        saveStore();
        if (state.games.fcIdx < list.length - 1) state.games.fcIdx++;
        state.games.fcFlipped = false;
        render();
        toast("🌱 Tuyệt vời! Đã đánh dấu thuộc thẻ này.");
      });
    }
    const fcLater = document.getElementById("fcMarkLaterBtn");
    if (fcLater) {
      fcLater.addEventListener("click", () => {
        const list = getFilteredFlashcards();
        const cur = list[state.games.fcIdx];
        if (!cur) return;
        delete store.fcMastered[cur.id];
        saveStore();
        if (state.games.fcIdx < list.length - 1) state.games.fcIdx++;
        state.games.fcFlipped = false;
        render();
      });
    }

    // Ratio Game
    root.querySelectorAll("[data-rgpick]").forEach((b) => {
      b.addEventListener("click", () => {
        const rgMap = Object.fromEntries(DB.ratioGame.map((r) => [r.id, r]));
        const list = state.games.rgOrder.map((id) => rgMap[id]).filter(Boolean);
        const cur = list[state.games.rgIdx];
        const pick = Number(b.dataset.rgpick);
        state.games.rgPicked = pick;
        if (pick === cur.answer) {
          state.games.rgScore++;
          state.games.rgStreak++;
          if (state.games.rgScore > store.bestRatioScore) {
            store.bestRatioScore = state.games.rgScore;
            saveStore();
          }
        } else {
          state.games.rgStreak = 0;
        }
        render();
      });
    });
    const rgNext = document.getElementById("rgNextBtn");
    if (rgNext) {
      rgNext.addEventListener("click", () => {
        if (state.games.rgIdx >= state.games.rgOrder.length - 1) {
          state.games.rgDone = true;
        } else {
          state.games.rgIdx++;
          state.games.rgPicked = null;
        }
        render();
      });
    }
    const rgReplay = document.getElementById("rgReplayBtn");
    if (rgReplay) {
      rgReplay.addEventListener("click", () => {
        state.games.rgOrder = shuffleArr(DB.ratioGame.map((r) => r.id));
        state.games.rgIdx = 0;
        state.games.rgPicked = null;
        state.games.rgScore = 0;
        state.games.rgStreak = 0;
        state.games.rgDone = false;
        render();
      });
    }

    // Essay events
    const egRef = window.BIO12_ESSAY_GRADER;
    const petRef = window.BIO12_STUDY_PET;
    const esDebounceTimers = {};
    function pushEssayUndo(id, prevText) {
      if (!state.essay.undoStack[id]) state.essay.undoStack[id] = [];
      const stack = state.essay.undoStack[id];
      if (stack.length && stack[stack.length - 1] === prevText) return;
      stack.push(prevText);
      if (stack.length > 10) stack.shift();
    }

    function bindEssayDashboardEvents() {
      const dashHost = root.querySelector("#essayDashboardHost");
      if (!dashHost) return;
      const hideAllBtn = dashHost.querySelector("#esHideAllSolBtn");
      if (hideAllBtn) {
        hideAllBtn.addEventListener("click", () => {
          state.essay.openSol = {};
          state.essay.hintLevel = {};
          render();
          toast("🎯 Đã ẩn toàn bộ đáp án & gợi ý — bắt đầu tự viết thử sức nào!");
        });
      }
      dashHost.querySelectorAll("[data-scroll]").forEach((b) => {
        b.addEventListener("click", () => {
          const el = document.getElementById(b.dataset.scroll);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }
    bindEssayDashboardEvents();

    function refreshEssayFeedback(id, forceOpen) {
      if (!egRef) return;
      const draftVal = state.essay.drafts[id] || "";
      const pill = root.querySelector(`[data-es-live="${id}"]`);
      if (pill) {
        const tone = egRef.getBadgeTone(id, draftVal);
        pill.className = `eg-live-pill is-${tone}`;
        pill.textContent = egRef.renderLiveBadge(id, draftVal);
      }
      const checklistEl = root.querySelector(`[data-es-checklist="${id}"]`);
      if (checklistEl && egRef.renderLiveChecklistHtml) {
        checklistEl.innerHTML = egRef.renderLiveChecklistHtml(id, draftVal);
      }
      const dashHost = root.querySelector("#essayDashboardHost");
      if (dashHost) {
        dashHost.innerHTML = renderEssayDashboard(DB.essays || []);
        bindEssayDashboardEvents();
      }
      const host = root.querySelector(`[data-es-feedback="${id}"]`);
      if (host && (forceOpen || state.essay.checked[id])) {
        const canUndo = (state.essay.undoStack[id] || []).length > 0;
        host.innerHTML = egRef.renderPanelHtml(id, draftVal, { canUndo });
      }
    }

    function runEssayOptimizeAll(id) {
      if (!egRef) return;
      const ta = root.querySelector(`[data-es-draft="${id}"]`);
      const curText = ta ? ta.value : state.essay.drafts[id] || "";
      const out = egRef.applyOptimizeAll
        ? egRef.applyOptimizeAll(id, curText)
        : (() => {
            const f = egRef.applyAllFixes(id, curText);
            const ins = egRef.insertAllMissingSmart ? egRef.insertAllMissingSmart(id, f.text) : egRef.appendAllMissing(id, f.text);
            return { text: ins.text, fixedCount: f.fixedCount, addedCount: ins.addedCount };
          })();
      if (out.fixedCount > 0 || out.addedCount > 0) pushEssayUndo(id, curText);
      state.essay.drafts[id] = out.text;
      state.essay.checked[id] = true;
      if (ta) ta.value = out.text;
      saveEssayDrafts();
      refreshEssayFeedback(id, true);
      toast(`⚡ Đã sửa ${out.fixedCount} lỗi & chèn ${out.addedCount} ý thiếu! (Bấm Hoàn tác nếu muốn quay lại)`);
      if (petRef) {
        petRef.playFixAnimation(ta, egRef.analyze(id, out.text), {
          onFixAll: () => runEssayFixAll(id),
          onInsertAll: () => runEssayInsertAll(id),
        });
      }
    }

    function runEssayFixAll(id) {
      if (!egRef) return;
      const ta = root.querySelector(`[data-es-draft="${id}"]`);
      const curText = ta ? ta.value : state.essay.drafts[id] || "";
      const out = egRef.applyAllFixes(id, curText);
      if (out.fixedCount > 0) pushEssayUndo(id, curText);
      state.essay.drafts[id] = out.text;
      state.essay.checked[id] = true;
      if (ta) ta.value = out.text;
      saveEssayDrafts();
      refreshEssayFeedback(id, true);
      toast(`🪄 Đã sửa ${out.fixedCount} lỗi câu chữ! (Bấm Hoàn tác nếu muốn quay lại)`);
      if (petRef) {
        petRef.playFixAnimation(ta, egRef.analyze(id, out.text), {
          onFixAll: () => runEssayFixAll(id),
          onInsertAll: () => runEssayInsertAll(id),
        });
      }
    }

    function runEssayInsertAll(id) {
      if (!egRef) return;
      const ta = root.querySelector(`[data-es-draft="${id}"]`);
      const curText = ta ? ta.value : state.essay.drafts[id] || "";
      const out = egRef.insertAllMissingSmart ? egRef.insertAllMissingSmart(id, curText) : egRef.appendAllMissing(id, curText);
      if (out.addedCount > 0) pushEssayUndo(id, curText);
      state.essay.drafts[id] = out.text;
      state.essay.checked[id] = true;
      if (ta) ta.value = out.text;
      saveEssayDrafts();
      refreshEssayFeedback(id, true);
      toast(`🧩 Đã chèn đúng vị trí ${out.addedCount} ý thiếu!`);
      if (petRef) {
        petRef.playFixAnimation(ta, egRef.analyze(id, out.text), {
          onFixAll: () => runEssayFixAll(id),
          onInsertAll: () => runEssayInsertAll(id),
        });
      }
    }

    root.querySelectorAll("[data-es-draft]").forEach((ta) => {
      ta.addEventListener("focus", () => {
        if (petRef) petRef.watchElement(ta, ta.dataset.esDraft);
      });
      ta.addEventListener("blur", () => {
        if (petRef) petRef.stopWatching();
      });
      ta.addEventListener("input", (e) => {
        const id = ta.dataset.esDraft;
        state.essay.drafts[id] = e.target.value;
        saveEssayDrafts();
        if (egRef) {
          clearTimeout(esDebounceTimers[id]);
          esDebounceTimers[id] = setTimeout(() => {
            refreshEssayFeedback(id, false);
            if (petRef) petRef.onTyping(ta, id, egRef.analyze(id, e.target.value));
          }, 220);
        } else if (petRef) {
          petRef.onTyping(ta, id, null);
        }
      });
    });
    root.querySelectorAll("[data-es-check]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esCheck;
        if (!egRef) return;
        const draftVal = String(state.essay.drafts[id] || "").trim();
        state.essay.checked[id] = true;
        refreshEssayFeedback(id, true);
        const ta = root.querySelector(`[data-es-draft="${id}"]`);
        const host = root.querySelector(`[data-es-feedback="${id}"]`);
        if (petRef) {
          petRef.inspectAndReact(ta || host, id, egRef.analyze(id, draftVal), {
            onFixAll: () => runEssayFixAll(id),
            onInsertAll: () => runEssayInsertAll(id),
          });
        }
        if (!draftVal) {
          toast("Hãy gõ vài dòng bài làm của bạn trước rồi bấm kiểm tra nhé!");
        } else if (host) {
          host.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
    function refreshEssayHint(id) {
      if (!egRef) return;
      const lvl = Number(state.essay.hintLevel[id] || 0);
      const max = egRef.getMaxHintLevel(id);
      const btn = root.querySelector(`[data-es-hint="${id}"]`);
      if (btn) btn.textContent = `💡 Gợi ý${lvl ? ` (${lvl}/${max})` : ""}`;
      const box = root.querySelector(`[data-es-hintbox="${id}"]`);
      if (box) box.innerHTML = lvl ? egRef.renderHintBoxHtml(id, lvl) : "";
    }

    root.querySelectorAll("[data-es-hint]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esHint;
        if (!egRef) return;
        const max = egRef.getMaxHintLevel(id) || 3;
        const cur = Number(state.essay.hintLevel[id] || 0);
        const next = cur >= max ? 0 : cur + 1;
        state.essay.hintLevel[id] = next;
        refreshEssayHint(id);
        const ta = root.querySelector(`[data-es-draft="${id}"]`);
        if (next > 0 && petRef) petRef.hintEssay(ta || b, next, max);
      });
    });

    root.querySelectorAll(".eg-hint-host[data-es-hintbox]").forEach((box) => {
      box.addEventListener("click", (e) => {
        if (!egRef) return;
        const id = box.dataset.esHintbox;
        if (e.target.closest("[data-eg-hint-close]")) {
          state.essay.hintLevel[id] = 0;
          refreshEssayHint(id);
          return;
        }
        if (e.target.closest("[data-eg-hint-next]")) {
          const max = egRef.getMaxHintLevel(id) || 3;
          const next = Math.min(max, Number(state.essay.hintLevel[id] || 0) + 1);
          state.essay.hintLevel[id] = next;
          refreshEssayHint(id);
          const ta = root.querySelector(`[data-es-draft="${id}"]`);
          if (petRef) petRef.hintEssay(ta || box, next, max);
          return;
        }
        if (e.target.closest("[data-eg-use-template]")) {
          const tpl = egRef.getBlankTemplate(id);
          if (!tpl) return;
          const ta = root.querySelector(`[data-es-draft="${id}"]`);
          const cur = String(ta ? ta.value : state.essay.drafts[id] || "").trim();
          const next = cur ? `${cur}\n\n${tpl}` : tpl;
          state.essay.drafts[id] = next;
          if (ta) {
            ta.value = next;
            ta.focus();
          }
          saveEssayDrafts();
          refreshEssayFeedback(id, false);
          toast("📋 Đã chép khung điền khuyết — thay chỗ ___ bằng ý đúng nhé!");
        }
      });
    });

    root.querySelectorAll("[data-es-clear]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esClear;
        state.essay.drafts[id] = "";
        state.essay.checked[id] = false;
        saveEssayDrafts();
        const ta = root.querySelector(`[data-es-draft="${id}"]`);
        if (ta) {
          ta.value = "";
          ta.focus();
        }
        const host = root.querySelector(`[data-es-feedback="${id}"]`);
        if (host) host.innerHTML = "";
        refreshEssayFeedback(id, false);
        toast("Đã xóa nháp câu tự luận này.");
      });
    });
    root.querySelectorAll(".eg-host[data-es-feedback]").forEach((host) => {
      host.addEventListener("click", (e) => {
        if (!egRef) return;
        const id = host.dataset.esFeedback;
        const ta = root.querySelector(`[data-es-draft="${id}"]`);
        const curText = ta ? ta.value : state.essay.drafts[id] || "";

        const undoBtn = e.target.closest("[data-eg-undo]");
        if (undoBtn) {
          const stack = state.essay.undoStack[id] || [];
          if (!stack.length) return;
          const prev = stack.pop();
          state.essay.drafts[id] = prev;
          if (ta) ta.value = prev;
          saveEssayDrafts();
          refreshEssayFeedback(id, true);
          toast("↩️ Đã hoàn tác bước vừa rồi!");
          return;
        }
        const fixOneBtn = e.target.closest("[data-eg-fix-idx]");
        if (fixOneBtn) {
          const idx = Number(fixOneBtn.dataset.egFixIdx);
          pushEssayUndo(id, curText);
          const next = egRef.applyFixByIndex(id, curText, idx);
          state.essay.drafts[id] = next;
          if (ta) ta.value = next;
          saveEssayDrafts();
          refreshEssayFeedback(id, true);
          toast("✨ Đã sửa chỗ vừa chọn!");
          if (petRef) {
            petRef.playFixAnimation(ta, egRef.analyze(id, next), {
              onFixAll: () => runEssayFixAll(id),
              onInsertAll: () => runEssayInsertAll(id),
            });
          }
          return;
        }
        const fixRuleBtn = e.target.closest("[data-eg-fix-rule]");
        if (fixRuleBtn) {
          const ruleId = fixRuleBtn.dataset.egFixRule;
          pushEssayUndo(id, curText);
          const out = egRef.applyAllFixesByRule(id, curText, ruleId);
          state.essay.drafts[id] = out.text;
          if (ta) ta.value = out.text;
          saveEssayDrafts();
          refreshEssayFeedback(id, true);
          toast(`✨ Đã sửa ${out.fixedCount} chỗ giống nhau!`);
          if (petRef) {
            petRef.playFixAnimation(ta, egRef.analyze(id, out.text), {
              onFixAll: () => runEssayFixAll(id),
              onInsertAll: () => runEssayInsertAll(id),
            });
          }
          return;
        }
        const optAllBtn = e.target.closest("[data-eg-optimize-all]");
        if (optAllBtn) {
          runEssayOptimizeAll(id);
          return;
        }
        const fixAllBtn = e.target.closest("[data-eg-fix-all]");
        if (fixAllBtn) {
          runEssayFixAll(id);
          return;
        }
        const insPosBtn = e.target.closest("[data-eg-insert-pos]");
        if (insPosBtn) {
          const cid = insPosBtn.dataset.egInsertPos;
          const afterIdx = Number(insPosBtn.dataset.after);
          const mode = insPosBtn.dataset.mode || "after";
          pushEssayUndo(id, curText);
          const next = egRef.insertAtPosition(id, curText, cid, afterIdx, mode);
          state.essay.drafts[id] = next;
          if (ta) ta.value = next;
          saveEssayDrafts();
          refreshEssayFeedback(id, true);
          toast(
            mode === "replace"
              ? `🔄 Đã nâng cấp dòng ${afterIdx + 1} thành câu chuẩn!`
              : "➕ Đã chèn ý đúng ngay vào vị trí đó!"
          );
          if (petRef) {
            petRef.playFixAnimation(ta, egRef.analyze(id, next), {
              onFixAll: () => runEssayFixAll(id),
              onInsertAll: () => runEssayInsertAll(id),
            });
          }
          return;
        }
        const insOneBtn = e.target.closest("[data-eg-insert-crit]");
        if (insOneBtn) {
          const cid = insOneBtn.dataset.egInsertCrit;
          pushEssayUndo(id, curText);
          const next = egRef.appendCriterion(id, curText, cid);
          state.essay.drafts[id] = next;
          if (ta) ta.value = next;
          saveEssayDrafts();
          refreshEssayFeedback(id, true);
          toast("➕ Đã chèn ý chuẩn vào bài nháp của bạn!");
          if (petRef) {
            petRef.playFixAnimation(ta, egRef.analyze(id, next), {
              onFixAll: () => runEssayFixAll(id),
              onInsertAll: () => runEssayInsertAll(id),
            });
          }
          return;
        }
        const insAllBtn = e.target.closest("[data-eg-insert-all]");
        if (insAllBtn) {
          runEssayInsertAll(id);
        }
      });
    });
    root.querySelectorAll("[data-es-toggle]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esToggle;
        state.essay.openSol[id] = !state.essay.openSol[id];
        render();
      });
    });
    root.querySelectorAll("[data-es-master]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esMaster;
        if (store.mastered[id]) {
          delete store.mastered[id];
          toast("Đã bỏ đánh dấu câu tự luận.");
        } else {
          store.mastered[id] = true;
          toast("🌱 Tuyệt vời! Đã đánh dấu thuộc câu tự luận này.");
        }
        saveStore();
        render();
      });
    });

    // Theory traps mask
    const maskBtn = document.getElementById("toggleMaskTrapsBtn");
    if (maskBtn) {
      maskBtn.addEventListener("click", () => {
        state.theory.maskTraps = !state.theory.maskTraps;
        render();
      });
    }
    root.querySelectorAll('[data-peek="1"]').forEach((el) => {
      el.addEventListener("click", () => el.classList.toggle("masked"));
    });

    // PDF Drill Studio events
    const pdfResume = document.getElementById("pdfResumeDraftBtn");
    if (pdfResume) pdfResume.addEventListener("click", resumePdfDrillDraft);
    const pdfDiscard = document.getElementById("pdfDiscardDraftBtn");
    if (pdfDiscard) {
      pdfDiscard.addEventListener("click", () => {
        clearPdfDrillDraft();
        render();
        toast("Đã xóa bản nháp Luyện Đề cương PDF.");
      });
    }
    root.querySelectorAll("[data-pdf-scope]").forEach((b) => {
      b.addEventListener("click", () => {
        state.pdfDrill.scope = b.dataset.pdfScope;
        render();
      });
    });
    root.querySelectorAll("[data-pdf-cat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.pdfDrill.cat = b.dataset.pdfCat;
        render();
      });
    });
    root.querySelectorAll("[data-pdf-min]").forEach((b) => {
      b.addEventListener("click", () => {
        state.pdfDrill.durationMin = Number(b.dataset.pdfMin) || 0;
        state.pdfDrill.customMin = "";
        render();
      });
    });
    const pdfCustomMin = document.getElementById("pdfCustomMin");
    if (pdfCustomMin) {
      pdfCustomMin.addEventListener("input", (e) => {
        state.pdfDrill.customMin = e.target.value;
      });
    }
    const pdfShufTgl = document.getElementById("pdfShuffleToggle");
    if (pdfShufTgl) {
      pdfShufTgl.addEventListener("change", (e) => {
        state.pdfDrill.shuffle = e.target.checked;
        render();
      });
    }
    const pdfSplitTgl = document.getElementById("pdfSplitToggle");
    if (pdfSplitTgl) {
      pdfSplitTgl.addEventListener("change", (e) => {
        state.pdfDrill.splitView = e.target.checked;
      });
    }
    const pdfStartBtn = document.getElementById("pdfStartBtn");
    if (pdfStartBtn) {
      pdfStartBtn.addEventListener("click", () => startPdfDrill());
    }
    const pdfStartWrongBtn = document.getElementById("pdfStartWrongBtn");
    if (pdfStartWrongBtn) {
      pdfStartWrongBtn.addEventListener("click", () => {
        const prevShuf = state.pdfDrill.shuffle;
        state.pdfDrill.shuffle = true;
        const wrongSet = new Set(getPdfWrongIds());
        startPdfDrill(PDF_ITEMS.filter((x) => wrongSet.has(x.id)));
        state.pdfDrill.shuffle = prevShuf;
      });
    }
    const pdfClearAllNotes = document.getElementById("pdfClearAllNotesBtn");
    if (pdfClearAllNotes) {
      pdfClearAllNotes.addEventListener("click", () => {
        store.pdfWrongNotes = {};
        saveStore();
        render();
        toast("Đã xóa sạch sổ tay lỗi sai Đề cương PDF.");
      });
    }
    const syncPdfDoneCounters = () => {
      const text = `${countPdfDrillDone()}/${state.pdfDrill.items.length}`;
      const dc = document.getElementById("pdfDoneCount");
      if (dc) dc.textContent = text;
      const sd = document.getElementById("pdfSidebarDone");
      if (sd) sd.textContent = text;
    };

    const cleanHintPlain = (raw) =>
      String(raw || "")
        .replace(/\*\*/g, "")
        .replace(/`/g, "")
        .replace(/\*/g, "")
        .replace(/\s+/g, " ")
        .trim();

    const clipHint = (text, maxLen = 175) => {
      const s = String(text || "").trim();
      if (s.length <= maxLen) return s;
      const cut = s.slice(0, maxLen);
      const sp = cut.lastIndexOf(" ");
      return `${(sp > 80 ? cut.slice(0, sp) : cut).replace(/[.,;:\s-]+$/, "")}…`;
    };

    const escapeReg = (s) => String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const buildPdfPetHint = (item, kind, pickedVal, tfKey) => {
      if (!item) return "";
      const sgk = SGK_REFS[item.id] || {};
      const stripSpoilerLetters = (s) =>
        s
          .replace(/(?:đáp\s*án|phương\s*án|câu\s*đúng|lựa\s*chọn\s*đúng)\s*(?:đúng\s*)?(?:là\s*)?[:\-–]?\s*[A-D]\b\.?/gi, "")
          .replace(/(?:phải\s*chọn|nên\s*chọn|chọn\s*đáp\s*án)\s*[A-D]\b\.?/gi, "")
          .replace(/^[A-D]\s*[.):]\s*/i, "")
          .replace(/\b(?:đúng|sai)\s+vì\b/gi, "hơi lệch vì")
          .replace(/^[A-Za-zÀ-ỹ\s]{0,6}?(?:→|=>)\s*/g, "")
          .replace(/\s+/g, " ")
          .trim();

      if (kind === "mc") {
        const correctOpt = cleanHintPlain((item.options || [])[item.answer] || "").toLowerCase();
        const wr = item.wrongReasons && item.wrongReasons[pickedVal] ? cleanHintPlain(item.wrongReasons[pickedVal]) : "";
        let core = stripSpoilerLetters(wr);
        if (!core || (correctOpt.length > 10 && core.toLowerCase().includes(correctOpt))) {
          core = stripSpoilerLetters(cleanHintPlain(item.concept || sgk.sgkRule || item.tip || ""));
        }
        if (!core) core = "Thử đọc kĩ lại từ khóa chính trong đề rồi loại trừ nhé!";
        return `Khoan đã ní ơi~ 🤨 ${clipHint(core, 160)} (Thử soi lại phương án khác nha!)`;
      }

      if (kind === "tf") {
        const st = (item.statements || []).find((x) => x.key === tfKey);
        if (!st) return "";
        let core = cleanHintPlain(st.trapNote || "");
        if (core) {
          core = core
            .replace(/^bạn\s+chọn\s+(?:đúng|sai)\s+là\s*/i, "")
            .replace(/^(?:đúng|sai)[.,:\s!–-]+/i, "")
            .replace(/\b(?:phải\s+là|đáp\s+án\s+là|mới\s+đúng)\s+(?:đúng|sai)\b/gi, "cần kiểm tra lại")
            .trim();
        }
        if (!core) {
          core = cleanHintPlain(item.passage || sgk.sgkRule || "Đọc kĩ lại từ khóa khẳng định/phủ định trong ý này nha!")
            .replace(/^(?:đúng|sai)[.,:\s!–-]+/i, "");
        }
        core = core.replace(/\b(?:đúng|sai)\b(?=\s*[.!,;)]|$)/gi, "chưa chuẩn");
        return `Ý ${tfKey}) coi chừng bẫy nha~ 🤨 ${clipHint(core, 160)}`;
      }

      if (kind === "sa") {
        const rawAns = String(item.answer == null ? "" : item.answer).trim();
        let core = cleanHintPlain(item.concept || item.commonMistakes || sgk.sgkRule || item.tip || "");
        if (rawAns) {
          const variants = new Set([rawAns, rawAns.replace(".", ","), rawAns.replace(",", ".")]);
          variants.forEach((v) => {
            if (!v) return;
            const re = new RegExp(`(?<![\\d.,])${escapeReg(v)}(?![\\d.,])`, "g");
            core = core.replace(re, "?");
          });
        }
        core = stripSpoilerLetters(core);
        if (!core) core = "Thử soát lại công thức và đơn vị (phần trăm hay số thập phân) nha!";
        return `Khoan đã ní ơi~ 🤨 Thử kiểm tra lại phép tính nhé: ${clipHint(core, 155)}`;
      }
      return "";
    };

    const recordPdfPetHint = (kind, id, wrongVal, tfKey, anchorId) => {
      if (!state.pdfDrill.petHint || !window.BIO12_STUDY_PET) return;
      if (typeof window.BIO12_STUDY_PET.isHidden === "function" && window.BIO12_STUDY_PET.isHidden()) return;
      if (!state.pdfDrill.petHinted) state.pdfDrill.petHinted = {};
      if (kind === "mc") {
        const prev = state.pdfDrill.petHinted[id] || { type: "mc", count: 0, firstWrongVal: wrongVal, wrongVals: [] };
        prev.count += 1;
        prev.lastWrongVal = wrongVal;
        if (!prev.wrongVals.includes(wrongVal)) prev.wrongVals.push(wrongVal);
        state.pdfDrill.petHinted[id] = prev;
      } else if (kind === "tf") {
        const prev = state.pdfDrill.petHinted[id] || { type: "tf", count: 0, wrongKeys: {} };
        prev.count += 1;
        if (prev.wrongKeys[tfKey] === undefined) prev.wrongKeys[tfKey] = wrongVal;
        state.pdfDrill.petHinted[id] = prev;
      } else if (kind === "sa") {
        const prev = state.pdfDrill.petHinted[id] || { type: "sa", count: 0, firstWrongVal: wrongVal, wrongVals: [] };
        prev.count += 1;
        prev.lastWrongVal = wrongVal;
        if (!prev.wrongVals.includes(wrongVal)) prev.wrongVals.push(wrongVal);
        state.pdfDrill.petHinted[id] = prev;
      }
      savePdfDrillDraft(anchorId || null);
    };

    const pdTogglePet = document.getElementById("pdfTogglePetHintBtn");
    if (pdTogglePet) {
      pdTogglePet.addEventListener("click", () => {
        state.pdfDrill.petHint = !state.pdfDrill.petHint;
        pdTogglePet.classList.toggle("btn-primary", state.pdfDrill.petHint);
        pdTogglePet.textContent = `🐾 Pet gợi ý: ${state.pdfDrill.petHint ? "Bật" : "Tắt"}`;
        toast(
          state.pdfDrill.petHint
            ? "🐾 Đã bật gợi ý nhẹ từ Bé Mèo Matcha (câu nào bị nhắc sẽ tự ghi nhận là đã chọn sai khi nộp bài!)"
            : "Đã tạm tắt gợi ý của Bé Mèo Matcha."
        );
      });
    }

    const pdfSaHintTimers = {};
    root.querySelectorAll("[data-pd-mc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.pdMc;
        const val = Number(b.dataset.val);
        state.pdfDrill.mcAns[id] = val;
        const list = b.closest(".options-list");
        if (list) {
          list.querySelectorAll(`[data-pd-mc="${id}"]`).forEach((btn) => {
            btn.classList.toggle("selected", Number(btn.dataset.val) === val);
          });
        }
        syncPdfDoneCounters();
        const pal = document.getElementById(`pd-pal-${id}`);
        if (pal) pal.classList.add("answered");
        const card = b.closest(".q-card");
        savePdfDrillDraft(card ? card.id : null);
        if (state.pdfDrill.petHint && window.BIO12_STUDY_PET) {
          const item = MC_MAP[id];
          if (item) {
            const key = `mc:${id}`;
            if (val !== item.answer) {
              state.pdfDrill.hadWrong[key] = true;
              recordPdfPetHint("mc", id, val, null, card ? card.id : null);
              window.BIO12_STUDY_PET.hintQuiz(card || b, buildPdfPetHint(item, "mc", val));
            } else if (state.pdfDrill.hadWrong[key]) {
              delete state.pdfDrill.hadWrong[key];
              window.BIO12_STUDY_PET.nodQuiz(card || b);
            }
          }
        }
      });
    });
    root.querySelectorAll("[data-pd-tf]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.pdTf;
        const key = b.dataset.key;
        const val = b.dataset.val === "true";
        if (!state.pdfDrill.tfAns[id]) state.pdfDrill.tfAns[id] = {};
        state.pdfDrill.tfAns[id][key] = val;
        const tg = b.closest(".tf-toggles");
        if (tg) {
          tg.querySelectorAll(`[data-pd-tf="${id}"][data-key="${key}"]`).forEach((btn) => {
            const isT = btn.dataset.val === "true";
            btn.classList.toggle("picked-true", isT && val === true);
            btn.classList.toggle("picked-false", !isT && val === false);
          });
        }
        syncPdfDoneCounters();
        const n = Object.keys(state.pdfDrill.tfAns[id]).length;
        const pal = document.getElementById(`pd-pal-${id}`);
        if (pal) {
          pal.classList.toggle("answered", n === 4);
          pal.classList.toggle("partial", n > 0 && n < 4);
        }
        const card = b.closest(".q-card");
        savePdfDrillDraft(card ? card.id : null);
        if (state.pdfDrill.petHint && window.BIO12_STUDY_PET) {
          const item = TF_MAP[id];
          const stObj = item && (item.statements || []).find((x) => x.key === key);
          if (stObj) {
            const tKey = `tf:${id}:${key}`;
            if (val !== stObj.answer) {
              state.pdfDrill.hadWrong[tKey] = true;
              recordPdfPetHint("tf", id, val, key, card ? card.id : null);
              window.BIO12_STUDY_PET.hintQuiz(card || b, buildPdfPetHint(item, "tf", val, key));
            } else if (state.pdfDrill.hadWrong[tKey]) {
              delete state.pdfDrill.hadWrong[tKey];
              window.BIO12_STUDY_PET.nodQuiz(card || b);
            }
          }
        }
      });
    });
    const evaluatePdfSaHint = (inp) => {
      if (!state.pdfDrill.petHint || !window.BIO12_STUDY_PET) return;
      const id = inp.dataset.pdSa;
      const rawVal = String(inp.value || "").trim();
      if (!rawVal) return;
      const item = SA_MAP[id];
      if (!item) return;
      const card = inp.closest(".q-card");
      const tKey = `sa:${id}`;
      const ok = checkShortAnswer(item, rawVal);
      if (!ok) {
        state.pdfDrill.hadWrong[tKey] = true;
        recordPdfPetHint("sa", id, rawVal, null, card ? card.id : null);
        window.BIO12_STUDY_PET.hintQuiz(card || inp, buildPdfPetHint(item, "sa", rawVal));
      } else if (state.pdfDrill.hadWrong[tKey]) {
        delete state.pdfDrill.hadWrong[tKey];
        window.BIO12_STUDY_PET.nodQuiz(card || inp);
      }
    };
    root.querySelectorAll("[data-pd-sa]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const id = inp.dataset.pdSa;
        state.pdfDrill.saAns[id] = e.target.value;
        syncPdfDoneCounters();
        const pal = document.getElementById(`pd-pal-${id}`);
        if (pal) pal.classList.toggle("answered", String(e.target.value).trim() !== "");
        const card = inp.closest(".q-card");
        savePdfDrillDraft(card ? card.id : null);
        clearTimeout(pdfSaHintTimers[id]);
        pdfSaHintTimers[id] = setTimeout(() => evaluatePdfSaHint(inp), 1100);
      });
      inp.addEventListener("blur", () => {
        const id = inp.dataset.pdSa;
        clearTimeout(pdfSaHintTimers[id]);
        evaluatePdfSaHint(inp);
      });
    });
    const postToNewPdfViewer = (payload) => {
      const fr = document.getElementById("pdfNewViewerFrame");
      if (fr && fr.contentWindow) {
        try { fr.contentWindow.postMessage(payload, "*"); } catch {}
      }
    };
    root.querySelectorAll("[data-pdf-vmode]").forEach((b) => {
      b.addEventListener("click", () => {
        const mode = b.dataset.pdfVmode;
        state.pdfDrill.viewerMode = mode;
        root.querySelectorAll("[data-pdf-vmode]").forEach((x) => {
          x.classList.toggle("active", x.dataset.pdfVmode === mode);
        });
        postToNewPdfViewer({ type: "viewer:mode", mode });
        savePdfDrillDraft();
      });
    });
    root.querySelectorAll("[data-pdf-vsec]").forEach((b) => {
      b.addEventListener("click", () => {
        const sec = b.dataset.pdfVsec;
        if (sec === "sec-sgk" || sec === "sec-qk") {
          state.pdfDrill.viewerMode = "full";
          root.querySelectorAll("[data-pdf-vmode]").forEach((x) => {
            x.classList.toggle("active", x.dataset.pdfVmode === "full");
          });
          postToNewPdfViewer({ type: "viewer:mode", mode: "full" });
        }
        postToNewPdfViewer({ type: "viewer:scrollSec", sec });
      });
    });
    root.querySelectorAll("[data-pdf-sync]").forEach((b) => {
      b.addEventListener("click", () => {
        const qId = b.dataset.pdfSync;
        if (!state.pdfDrill.splitView) {
          state.pdfDrill.splitView = true;
          render();
          const fr = document.getElementById("pdfNewViewerFrame");
          if (fr) {
            fr.addEventListener("load", () => postToNewPdfViewer({ type: "viewer:scroll", qId }), { once: true });
          }
          return;
        }
        postToNewPdfViewer({ type: "viewer:scroll", qId });
      });
    });
    const pdfToggleSplit = document.getElementById("pdfToggleSplitBtn");
    if (pdfToggleSplit) {
      pdfToggleSplit.addEventListener("click", () => {
        state.pdfDrill.splitView = !state.pdfDrill.splitView;
        savePdfDrillDraft();
        render();
      });
    }
    const pdfReshuffle = document.getElementById("pdfReshuffleBtn");
    if (pdfReshuffle) {
      pdfReshuffle.addEventListener("click", shufflePdfDrillCurrent);
    }
    const pdfPause = document.getElementById("pdfPauseBtn");
    if (pdfPause) {
      pdfPause.addEventListener("click", () => {
        state.pdfDrill.paused = !state.pdfDrill.paused;
        savePdfDrillDraft();
        render();
      });
    }
    const pdfSubmit = document.getElementById("pdfSubmitBtn");
    if (pdfSubmit) {
      pdfSubmit.addEventListener("click", () => {
        const missing = state.pdfDrill.items.length - countPdfDrillDone();
        if (missing > 0) {
          openModal(
            "Xác nhận nộp bài Luyện PDF",
            `<p>Bạn vẫn còn <strong>${missing} câu</strong> chưa điền hết đáp án. Bạn muốn nộp bài luôn để xem chấm điểm &amp; lời giải chi tiết chứ?</p>`,
            [
              { label: "Làm tiếp", cls: "" },
              { label: "Nộp bài ngay", cls: "btn-primary", onClick: gradePdfDrill },
            ]
          );
        } else {
          gradePdfDrill();
        }
      });
    }
    ["pdfQuitBtn", "pdfQuitBtnSide"].forEach((btnId) => {
      const qb = document.getElementById(btnId);
      if (qb) {
        qb.addEventListener("click", () => {
          savePdfDrillDraft();
          setAutoSaveActiveSession(null);
          stopPdfDrillTimer();
          state.pdfDrill.phase = "setup";
          render();
          toast("💾 Đã lưu tạm bài làm của bạn — bấm Tiếp tục bất kỳ lúc nào!");
        });
      }
    });
    const pdfBackSetup = document.getElementById("pdfBackSetupBtn");
    if (pdfBackSetup) {
      pdfBackSetup.addEventListener("click", () => {
        state.pdfDrill.phase = "setup";
        render();
      });
    }
    const pdfRetryShuffle = document.getElementById("pdfRetryShuffleBtn");
    if (pdfRetryShuffle) {
      pdfRetryShuffle.addEventListener("click", () => {
        const prevShuf = state.pdfDrill.shuffle;
        state.pdfDrill.shuffle = true;
        startPdfDrill(state.pdfDrill.items);
        state.pdfDrill.shuffle = prevShuf;
      });
    }
    const pdfRetryWrong = document.getElementById("pdfRetryWrongBtn");
    if (pdfRetryWrong) {
      pdfRetryWrong.addEventListener("click", () => {
        const res = state.pdfDrill.lastResult;
        if (!res || !res.wrongIds.length) return;
        const wSet = new Set(res.wrongIds);
        const prevShuf = state.pdfDrill.shuffle;
        state.pdfDrill.shuffle = true;
        startPdfDrill(PDF_ITEMS.filter((x) => wSet.has(x.id)));
        state.pdfDrill.shuffle = prevShuf;
      });
    }
    root.querySelectorAll("[data-pdrev]").forEach((b) => {
      b.addEventListener("click", () => {
        state.pdfDrill.reviewFilter = b.dataset.pdrev;
        render();
      });
    });
    const pdfWrongFirstBtn = document.getElementById("pdfWrongFirstToggle");
    if (pdfWrongFirstBtn) {
      pdfWrongFirstBtn.addEventListener("click", () => {
        state.pdfDrill.wrongFirst = !(state.pdfDrill.wrongFirst !== false);
        render();
      });
    }
    const pdfExpandWrongBtn = document.getElementById("pdfExpandWrongToggle");
    if (pdfExpandWrongBtn) {
      pdfExpandWrongBtn.addEventListener("click", () => {
        state.pdfDrill.expandAllWrong = !(state.pdfDrill.expandAllWrong !== false);
        render();
      });
    }
    root.querySelectorAll("[data-pdjump]").forEach((b) => {
      b.addEventListener("click", () => {
        const targetId = b.dataset.pdjump;
        let card = document.getElementById(`pdf-rev-card-${targetId}`);
        if (!card) {
          state.pdfDrill.reviewFilter = "all";
          render();
          card = document.getElementById(`pdf-rev-card-${targetId}`);
        }
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "start" });
          card.classList.remove("pdf-rev-pulse");
          void card.offsetWidth;
          card.classList.add("pdf-rev-pulse");
          setTimeout(() => card.classList.remove("pdf-rev-pulse"), 1300);
        }
      });
    });
    root.querySelectorAll("[data-pdfnote]").forEach((ta) => {
      ta.addEventListener("input", (e) => {
        const qId = ta.dataset.pdfnote;
        if (!store.pdfWrongNotes) store.pdfWrongNotes = {};
        if (!store.pdfWrongNotes[qId]) store.pdfWrongNotes[qId] = { count: 1, lastWrongAt: Date.now() };
        store.pdfWrongNotes[qId].note = e.target.value;
        saveStore();
      });
    });
    root.querySelectorAll("[data-pdf-clearnote]").forEach((b) => {
      b.addEventListener("click", () => {
        const qId = b.dataset.pdfClearnote;
        if (store.pdfWrongNotes) delete store.pdfWrongNotes[qId];
        delete store.wrong[qId];
        saveStore();
        render();
        toast("🌱 Đã gỡ khỏi Sổ tay lỗi sai!");
      });
    });
    root.querySelectorAll("[data-pdf-drillcat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.pdfDrill.scope = "all";
        state.pdfDrill.cat = b.dataset.pdfDrillcat;
        startPdfDrill();
      });
    });
    root.querySelectorAll("[data-pdf-nav]").forEach((b) => {
      b.addEventListener("click", () => {
        const sub = b.dataset.pdfNavsub;
        if (b.dataset.pdfNav === "lab" && sub) state.labSub = sub;
        setTab(b.dataset.pdfNav);
      });
    });
  }

  // =========================================================================
  // Global Listeners & Init
  // =========================================================================
  document.getElementById("brandBtn").addEventListener("click", () => setTab("lab"));
  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.addEventListener("click", () => setTab(b.dataset.tab));
  });
  document.getElementById("themeToggle").addEventListener("click", () => {
    store.theme = store.theme === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  });
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (state.tab === "practice" && state.practice.mode === "focus") {
      const list = getFilteredPracticeItems();
      const cur = list[state.practice.idx];
      if (!cur) return;
      if (e.key === "ArrowRight" && state.practice.idx < list.length - 1) {
        state.practice.idx++;
        savePracticeDraft();
        render();
      } else if (e.key === "ArrowLeft" && state.practice.idx > 0) {
        state.practice.idx--;
        savePracticeDraft();
        render();
      } else if (cur.type === "mc" && state.practice.answers[cur.id] === undefined) {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = map[e.key.toLowerCase()];
        if (idx !== undefined) {
          state.practice.answers[cur.id] = idx;
          if (state.practice.onlyWrong) state.practice.pinnedWrong[cur.id] = true;
          markProgress(cur.id, idx === cur.data.answer);
          savePracticeDraft();
          render();
        }
      }
    } else if (state.tab === "games" && state.games.sub === "flashcard") {
      const list = getFilteredFlashcards();
      if (e.code === "Space") {
        e.preventDefault();
        state.games.fcFlipped = !state.games.fcFlipped;
        const card = document.getElementById("fcFlipBox");
        if (card) card.classList.toggle("flipped", state.games.fcFlipped);
      } else if (e.key === "ArrowRight" && state.games.fcIdx < list.length - 1) {
        state.games.fcIdx++;
        state.games.fcFlipped = false;
        render();
      } else if (e.key === "ArrowLeft" && state.games.fcIdx > 0) {
        state.games.fcIdx--;
        state.games.fcFlipped = false;
        render();
      }
    }
  });

  const initHash = (window.location.hash || "").replace("#", "").trim();
  if (initHash === "morgan") {
    state.tab = "lab";
    state.labSub = "morgan";
  } else if (initHash === "pdf") {
    state.tab = "practice";
    state.practice.source = "pdf";
  } else if (["lab", "exam", "pdfdrill", "practice", "essay", "games", "theory"].includes(initHash)) {
    state.tab = initHash;
  }

  if (window.self !== window.top) {
    document.documentElement.classList.add("is-embedded");
    window.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "portal:theme" && (d.theme === "dark" || d.theme === "light")) {
        store.theme = d.theme;
        applyTheme();
      } else if (d.type === "portal:bioNavigate") {
        if (d.target === "morgan") {
          state.labSub = "morgan";
          setTab("lab");
        } else if (d.target === "pdf") {
          state.practice.source = "pdf";
          state.practice.cat = "all";
          state.practice.idx = 0;
          setTab("practice");
        } else if (["lab", "exam", "pdfdrill", "practice", "essay", "games", "theory"].includes(d.target)) {
          setTab(d.target);
        }
      } else if (d.type === "portal:pingStats") {
        emitPortalStats();
      }
    });
  }

  const savedAuto = loadAutoSave();
  state.essay.drafts = savedAuto.essayDrafts || {};
  if (savedAuto.practice) {
    const sp = savedAuto.practice;
    if (["all", "mock5", "pdf", "lab"].includes(sp.source)) state.practice.source = sp.source;
    if (sp.cat) state.practice.cat = sp.cat;
    if (["all", "mc", "tf", "sa"].includes(sp.type)) state.practice.type = sp.type;
    if (sp.mode === "list" || sp.mode === "focus") state.practice.mode = sp.mode;
    if (Number.isFinite(Number(sp.idx))) state.practice.idx = Math.max(0, Number(sp.idx));
    if (sp.answers && typeof sp.answers === "object") state.practice.answers = sp.answers;
    if (sp.tfSubmitted && typeof sp.tfSubmitted === "object") state.practice.tfSubmitted = sp.tfSubmitted;
    if (sp.saInputs && typeof sp.saInputs === "object") state.practice.saInputs = sp.saInputs;
    if (sp.saSubmitted && typeof sp.saSubmitted === "object") state.practice.saSubmitted = sp.saSubmitted;
  }

  let autoRestoredTarget = null;
  let autoRestoredKind = null;
  if (!initHash) {
    if (savedAuto.activeSession === "pdfdrill" && resumePdfDrillDraft({ skipRender: true })) {
      autoRestoredKind = "pdfdrill";
      autoRestoredTarget = { anchor: savedAuto.pdfDrill && savedAuto.pdfDrill.lastAnchorId, scrollY: savedAuto.pdfDrill && savedAuto.pdfDrill.scrollY };
    } else if (savedAuto.activeSession === "exam" && resumeExamDraft({ skipRender: true })) {
      autoRestoredKind = "exam";
      autoRestoredTarget = { anchor: savedAuto.exam && savedAuto.exam.lastAnchorId, scrollY: savedAuto.exam && savedAuto.exam.scrollY };
    } else if (["lab", "exam", "pdfdrill", "practice", "essay", "games", "theory"].includes(savedAuto.lastTab)) {
      state.tab = savedAuto.lastTab;
    }
  }

  const flushAllAutoSaves = () => {
    saveExamDraft();
    savePdfDrillDraft();
    saveEssayDrafts();
    if (state.tab === "practice") savePracticeDraft();
  };
  window.addEventListener("beforeunload", flushAllAutoSaves);
  window.addEventListener("pagehide", flushAllAutoSaves);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushAllAutoSaves();
  });

  applyTheme();
  setupMainNavScroll();
  syncNav();
  render();
  if (autoRestoredTarget) {
    restoreScrollTarget(autoRestoredTarget.anchor, autoRestoredTarget.scrollY);
    if (autoRestoredKind === "pdfdrill") {
      toast(`💾 Đã tự động khôi phục bài Luyện PDF (${countPdfDrillDone()}/${state.pdfDrill.items.length} câu)!`);
    } else if (autoRestoredKind === "exam") {
      toast("💾 Đã tự động khôi phục đề thi thử đang làm dở!");
    }
  }
  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: "bio:ready" }, "*"); } catch {}
    emitPortalStats();
  }
})();
