/* ==========================================================================
   Sử 12 (KNTT) — Bài 6: Cách Mạng Tháng Tám 1945 — Interactive Study App
   Zero external dependencies • Works 100% offline via file:///
   ========================================================================== */
(function () {
  'use strict';

  const LESSONS = {
    ck1: {
      key: 'ck1',
      storage: 'su12_ck1_kntt_v1',
      db: window.SU12_CK1,
      hasVideo: false,
      hasPdf: false,
      isCk1: true,
      durationMin: 45,
      mcPoints: 0.25,
      tfScale: [0, 0.1, 0.25, 0.5, 1.0],
      maxObjScore: 7.0,
      brandTitle: 'Cuối HK1 • Bài 1–6 (Ma trận Sở ĐN)',
      brandSub: 'Chuẩn KH 7209 • 20 TN (5đ) + 2 Đ/S (2đ) + Tự luận (3đ)',
    },
    bai6: {
      key: 'bai6',
      storage: 'su12_bai6_kntt_v1',
      db: window.SU12_B6,
      hasVideo: true,
      hasPdf: true,
      isCk1: false,
      durationMin: 15,
      mcPoints: 0.5,
      tfScale: [0, 0.2, 0.5, 1.0, 2.0],
      maxObjScore: 10.0,
      brandTitle: 'Bài 6 • Cách Mạng Tháng Tám 1945',
      brandSub: 'SGK Kết nối tri thức • Ôn kiểm tra 15 phút',
    },
    bai8: {
      key: 'bai8',
      storage: 'su12_bai8_kntt_v1',
      db: window.SU12_B8,
      hasVideo: true,
      hasPdf: false,
      isCk1: false,
      durationMin: 15,
      mcPoints: 0.5,
      tfScale: [0, 0.2, 0.5, 1.0, 2.0],
      maxObjScore: 10.0,
      brandTitle: 'Bài 8 • Kháng Chiến Chống Mỹ (1954–1975)',
      brandSub: 'SGK Kết nối tri thức • Ôn kiểm tra 15 phút',
    },
  };
  let activeLessonKey = (function () {
    const hash = (window.location.hash || '').replace('#', '').trim();
    if (hash && LESSONS[hash] && LESSONS[hash].db) return hash;
    try {
      const saved = localStorage.getItem('su12_active_lesson');
      if (saved && LESSONS[saved] && LESSONS[saved].db) return saved;
    } catch (_) {}
    return 'bai6';
  })();

  let DB = LESSONS[activeLessonKey].db;
  if (!DB) {
    document.getElementById('mainContent').innerHTML =
      '<div class="container"><div class="card" style="padding:24px;">Không tải được dữ liệu <code>data.js</code>. Vui lòng kiểm tra lại thư mục.</div></div>';
    return;
  }

  const LETTERS = ['A', 'B', 'C', 'D'];
  let STORAGE_KEY = LESSONS[activeLessonKey].storage;
  let CAT_MAP = {};
  let MC_MAP = {};
  let TF_MAP = {};
  let ALL_ITEMS = [];

  function rebuildIndexes() {
    CAT_MAP = Object.fromEntries(DB.categories.map((c) => [c.id, c]));
    MC_MAP = Object.fromEntries(DB.mc.map((q) => [q.id, q]));
    TF_MAP = Object.fromEntries(DB.tf.map((t) => [t.id, t]));
    ALL_ITEMS = [
      ...DB.mc.map((q, i) => ({ ...q, kind: 'mc', bankNum: i + 1 })),
      ...DB.tf.map((t, i) => ({ ...t, kind: 'tf', bankNum: i + 1 })),
    ];
  }
  rebuildIndexes();

  // =========================================================================
  // Persistent User State
  // =========================================================================
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('empty');
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || localStorage.getItem('su12_theme') || 'light',
        mastered: parsed.mastered || {},
        wrong: parsed.wrong || {},
        fcMastered: parsed.fcMastered || {},
        history: Array.isArray(parsed.history) ? parsed.history : [],
        bestMatchSec: typeof parsed.bestMatchSec === 'number' ? parsed.bestMatchSec : null,
      };
    } catch (_) {
      return {
        theme: localStorage.getItem('su12_theme') || 'light',
        mastered: {},
        wrong: {},
        fcMastered: {},
        history: [],
        bestMatchSec: null,
      };
    }
  }

  let store = loadStore();
  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      localStorage.setItem('su12_theme', store.theme);
    } catch (_) {}
    emitPortalStats();
  }

  function emitPortalStats() {
    if (window.self === window.top) return;
    function snap(key, db) {
      let m = 0, fc = 0;
      try {
        const raw = JSON.parse(localStorage.getItem(key) || 'null');
        if (raw) {
          m = Object.keys(raw.mastered || {}).length;
          fc = Object.keys(raw.fcMastered || {}).length;
        }
      } catch (_) {}
      const total = db ? db.mc.length + db.tf.length : 0;
      const fcTotal = db ? db.flashcards.length : 0;
      return { mastered: m, total, fc, fcTotal };
    }
    try {
      window.parent.postMessage({
        type: 'su:stats',
        suCk1: snap('su12_ck1_kntt_v1', window.SU12_CK1),
        su6: snap('su12_bai6_kntt_v1', window.SU12_B6),
        su8: snap('su12_bai8_kntt_v1', window.SU12_B8),
      }, '*');
    } catch (_) {}
  }

  // =========================================================================
  // Runtime UI State
  // =========================================================================
  const ui = {
    tab: 'exam', // 'exam' | 'practice' | 'games' | 'theory' | 'stats'
    shuffleExam: false,

    // Active exam session
    examSession: null, // { examId, name, code, mcItems[], tfItems[], answersMc:{}, answersTf:{}, flags:{}, remainingSec, totalSec, paused, submitted, reviewFilter:'all', timerId }

    // Practice state
    practice: {
      cat: 'all',
      kind: 'all', // 'all' | 'mc' | 'tf'
      onlyTrap: false,
      onlyWrong: false,
      query: '',
      mode: 'focus', // 'focus' | 'list'
      order: ALL_ITEMS.map((it) => it.id),
      focusIdx: 0,
      answersMc: {}, // qid -> chosen index
      checkedMc: {}, // qid -> true (after clicking Kiểm tra)
      answersTf: {}, // tid -> { a:bool, ... }
      checkedTf: {}, // tid -> true
    },

    // Games state
    games: {
      sub: 'flashcard', // 'flashcard' | 'match' | 'chrono'
      fcCat: 'all',
      fcOrder: DB.flashcards.map((f) => f.id),
      fcIdx: 0,
      fcFlipped: false,

      // Match game
      matchRound: 0,
      matchPairs: [],
      matchLeft: [],
      matchRight: [],
      matchSelLeft: null,
      matchSelRight: null,
      matchMatchedIds: {},
      matchWrongPair: null,
      matchMistakes: 0,
      matchElapsed: 0,
      matchTimerId: null,
      matchDone: false,

      // Chrono sort
      chronoItems: [], // 5 timeline items with correctRank
      chronoPool: [],
      chronoPicked: [],
      chronoChecked: false,
    },

    // Theory state
    theory: {
      activeTlIdx: 4, // Default highlight 15/8
      hideTraps: false,
      revealedTraps: {},
    },

    // Essay Trainer & Auto-Grader state (Cuối HK1 • 4 câu Tự luận Đề cương 12A5)
    essay: {
      activeId: 'es-1',
      graded: {},    // essayId -> analysis result
      showHint: {},  // essayId -> bool
      showModel: {}, // essayId -> bool
    },
  };

  const ESSAY_DRAFTS_KEY = 'su12_ck1_essay_drafts_v1';
  function loadEssayDrafts() {
    try {
      return JSON.parse(localStorage.getItem(ESSAY_DRAFTS_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }
  let essayDrafts = loadEssayDrafts();
  function saveEssayDrafts() {
    try {
      localStorage.setItem(ESSAY_DRAFTS_KEY, JSON.stringify(essayDrafts));
    } catch (_) {}
  }

  // =========================================================================
  // Helpers
  // =========================================================================
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normText(s) {
    return String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function tfScoreFromRight(rightCount) {
    const scale = (LESSONS[activeLessonKey] && LESSONS[activeLessonKey].tfScale) || [0, 0.2, 0.5, 1.0, 2.0];
    return scale[rightCount] || 0;
  }

  function toast(msg) {
    const box = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function openModal(title, bodyHtml, buttons) {
    const backdrop = document.getElementById('modalBackdrop');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    const foot = document.getElementById('modalFooter');
    foot.innerHTML = '';
    buttons.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn ${b.cls || ''}`;
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        closeModal();
        if (b.onClick) b.onClick();
      });
      foot.appendChild(btn);
    });
    backdrop.hidden = false;
  }

  function closeModal() {
    document.getElementById('modalBackdrop').hidden = true;
  }

  function stopAllTimers() {
    if (ui.examSession && ui.examSession.timerId) {
      clearInterval(ui.examSession.timerId);
      ui.examSession.timerId = null;
    }
    if (ui.games.matchTimerId) {
      clearInterval(ui.games.matchTimerId);
      ui.games.matchTimerId = null;
    }
  }

  // =========================================================================
  // Theme & Global Navigation
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
  }

  function setTab(nextTab) {
    if (ui.examSession && !ui.examSession.submitted && nextTab !== 'exam') {
      openModal(
        `Đang làm bài thi thử ${LESSONS[activeLessonKey].durationMin} phút`,
        '<p>Bạn đang làm dở <strong>' + esc(ui.examSession.name) + '</strong>. Nếu rời sang mục khác, đồng hồ sẽ tạm dừng và bài thi vẫn được giữ lại để bạn quay về làm tiếp.</p>',
        [
          { label: 'Ở lại làm tiếp', cls: 'btn-primary' },
          {
            label: 'Tạm dừng & chuyển mục',
            onClick: () => {
              ui.examSession.paused = true;
              if (ui.examSession.timerId) {
                clearInterval(ui.examSession.timerId);
                ui.examSession.timerId = null;
              }
              ui.tab = nextTab;
              syncNavAndRender();
            },
          },
        ]
      );
      return;
    }
    if (ui.games.matchTimerId && nextTab !== 'games') {
      clearInterval(ui.games.matchTimerId);
      ui.games.matchTimerId = null;
    }
    ui.tab = nextTab;
    syncNavAndRender();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchLesson(nextKey) {
    if (!LESSONS[nextKey] || !LESSONS[nextKey].db || nextKey === activeLessonKey) return;
    stopAllTimers();
    activeLessonKey = nextKey;
    try { localStorage.setItem('su12_active_lesson', nextKey); } catch (_) {}
    DB = LESSONS[nextKey].db;
    STORAGE_KEY = LESSONS[nextKey].storage;
    rebuildIndexes();
    store = loadStore();
    ui.examSession = null;
    if (ui.tab === 'video' && !LESSONS[nextKey].hasVideo) ui.tab = 'exam';
    if (ui.tab === 'essay' && !(Array.isArray(DB.essays) && DB.essays.length)) ui.tab = 'exam';
    ui.practice = {
      cat: 'all', kind: 'all', onlyTrap: false, onlyWrong: false, query: '', mode: 'focus',
      order: ALL_ITEMS.map((it) => it.id), focusIdx: 0, answersMc: {}, checkedMc: {}, answersTf: {}, checkedTf: {},
    };
    ui.games = {
      sub: 'flashcard', fcCat: 'all', fcOrder: DB.flashcards.map((f) => f.id), fcIdx: 0, fcFlipped: false,
      matchRound: 0, matchPairs: [], matchLeft: [], matchRight: [], matchSelLeft: null, matchSelRight: null,
      matchMatchedIds: {}, matchWrongPair: null, matchMistakes: 0, matchElapsed: 0, matchTimerId: null, matchDone: false,
      chronoItems: [], chronoPool: [], chronoPicked: [], chronoChecked: false,
    };
    ui.theory = { activeTlIdx: 0, hideTraps: false, revealedTraps: {} };
    syncNavAndRender();
    toast(`Đã chuyển sang ${LESSONS[nextKey].brandTitle}!`);
  }

  function syncNavAndRender() {
    const cfg = LESSONS[activeLessonKey];
    document.querySelectorAll('.lesson-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lesson === activeLessonKey);
    });
    const bt = document.getElementById('brandTitle');
    if (bt) bt.textContent = cfg.brandTitle;
    const bs = document.getElementById('brandSub');
    if (bs && cfg.brandSub) bs.textContent = cfg.brandSub;
    const examNavLbl = document.querySelector('.nav-tab[data-tab="exam"] span');
    if (examNavLbl) examNavLbl.textContent = cfg.isCk1 ? 'Thi thử 45p' : 'Thi thử 15p';
    const fl = document.getElementById('footerLessonInfo');
    if (fl) fl.textContent = `Lịch sử 12 • Bộ sách Kết nối tri thức với cuộc sống • ${DB.meta.title || DB.meta.lesson_title}`;
    const pdfBtn = document.getElementById('pdfLinkBtn');
    if (pdfBtn) pdfBtn.style.display = cfg.hasPdf ? '' : 'none';
    const vidNav = document.querySelector('.nav-tab[data-tab="video"]');
    if (vidNav) vidNav.style.display = cfg.hasVideo ? '' : 'none';
    const hasEssays = Array.isArray(DB.essays) && DB.essays.length > 0;
    const essayNav = document.querySelector('.nav-tab[data-tab="essay"]');
    if (essayNav) essayNav.style.display = hasEssays ? '' : 'none';
    const essayCnt = document.getElementById('navCountEssay');
    if (essayCnt && hasEssays) essayCnt.textContent = String(DB.essays.length);

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === ui.tab);
    });
    document.getElementById('navCountPractice').textContent = String(ALL_ITEMS.length);
    render();
  }

  // =========================================================================
  // EXAM LOGIC
  // =========================================================================
  function prepareMcItem(q, doShuffle) {
    if (!doShuffle) {
      return { ...q, options: q.options.slice(), answer: q.answer };
    }
    const pairs = q.options.map((text, idx) => ({ text, isAns: idx === q.answer }));
    const sh = shuffleArr(pairs);
    return {
      ...q,
      options: sh.map((p) => p.text),
      answer: sh.findIndex((p) => p.isAns),
    };
  }

  function startCuratedExam(examId) {
    stopAllTimers();
    const ex = DB.exams.find((e) => e.id === examId);
    if (!ex) return;
    const doShuf = ui.shuffleExam;
    let mcList = ex.mc_ids.map((id) => prepareMcItem(MC_MAP[id], doShuf));
    let tfList = ex.tf_ids.map((id) => ({ ...TF_MAP[id] }));
    if (doShuf) {
      mcList = shuffleArr(mcList);
      tfList = shuffleArr(tfList);
    }
    const essayList = Array.isArray(ex.essay_ids) && Array.isArray(DB.essays)
      ? ex.essay_ids.map((id) => DB.essays.find((es) => es.id === id)).filter(Boolean)
      : [];
    launchExamSession({
      examId: ex.id,
      code: ex.code,
      name: ex.name,
      durationSec: ex.duration_min * 60,
      mcItems: mcList,
      tfItems: tfList,
      essayItems: essayList,
    });
  }

  function startRandomExam() {
    stopAllTimers();
    const cfg = LESSONS[activeLessonKey];
    if (cfg.isCk1) {
      // Exact KH 7209 matrix: 8 MC (CĐ1: bai1-3), 7 MC (CĐ2: bai4-5), 5 MC (CĐ3: bai6)
      // + 1 TF (CĐ1), 1 TF (CĐ2) + 2 essays (1 Thông hiểu 2đ + 1 Vận dụng 1đ)
      const cd1Cats = ['bai1', 'bai2', 'bai3'];
      const cd2Cats = ['bai4', 'bai5'];
      const pick = (pool, k) => shuffleArr(pool).slice(0, k);
      const mcPicked = [
        ...pick(DB.mc.filter((q) => cd1Cats.includes(q.cat)), 8),
        ...pick(DB.mc.filter((q) => cd2Cats.includes(q.cat)), 7),
        ...pick(DB.mc.filter((q) => q.cat === 'bai6'), 5),
      ];
      const mcList = shuffleArr(mcPicked).map((q) => prepareMcItem(q, true));
      const tfList = [
        ...pick(DB.tf.filter((t) => cd1Cats.includes(t.cat)), 1),
        ...pick(DB.tf.filter((t) => cd2Cats.includes(t.cat)), 1),
      ].map((t) => ({ ...t }));
      const hieu = pick((DB.essays || []).filter((e) => e.points >= 2), 1);
      const vd = pick((DB.essays || []).filter((e) => e.points < 2), 1);
      launchExamSession({
        examId: 'random-ck1-' + Date.now(),
        code: 'ĐỀ NGẪU NHIÊN 7209',
        name: 'Đề Ngẫu Nhiên 45 Phút (Chuẩn Ma Trận Sở ĐN)',
        durationSec: 45 * 60,
        mcItems: mcList,
        tfItems: tfList,
        essayItems: [...hieu, ...vd],
      });
      return;
    }
    // Pick balanced 3 questions per category (4 * 3 = 12 MC) + 2 random TF
    const pickedMc = [];
    DB.categories.forEach((cat) => {
      const pool = shuffleArr(DB.mc.filter((q) => q.cat === cat.id));
      pickedMc.push(...pool.slice(0, 3));
    });
    const mcList = shuffleArr(pickedMc).map((q) => prepareMcItem(q, true));
    const tfList = shuffleArr(DB.tf).slice(0, 2).map((t) => ({ ...t }));
    launchExamSession({
      examId: 'random-' + Date.now(),
      code: 'ĐỀ NGẪU NHIÊN',
      name: 'Đề Ngẫu Nhiên 15 Phút (Cân bằng 4 mảng)',
      durationSec: 15 * 60,
      mcItems: mcList,
      tfItems: tfList,
      essayItems: [],
    });
  }

  function launchExamSession({ examId, code, name, durationSec, mcItems, tfItems, essayItems }) {
    ui.examSession = {
      examId,
      code,
      name,
      mcItems,
      tfItems,
      essayItems: essayItems || [],
      answersMc: {},
      answersTf: {},
      flags: {},
      totalSec: durationSec,
      remainingSec: durationSec,
      paused: false,
      submitted: false,
      reviewFilter: 'all',
      result: null,
      timerId: null,
    };
    ui.tab = 'exam';
    startExamTimer();
    syncNavAndRender();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function startExamTimer() {
    const ses = ui.examSession;
    if (!ses || ses.submitted || ses.paused) return;
    if (ses.timerId) clearInterval(ses.timerId);
    ses.timerId = setInterval(() => {
      if (!ui.examSession || ui.examSession.submitted || ui.examSession.paused) return;
      ui.examSession.remainingSec -= 1;
      const el = document.getElementById('examTimerDisplay');
      if (el) {
        el.textContent = formatTime(ui.examSession.remainingSec);
        const pill = document.getElementById('examTimerPill');
        if (pill) {
          pill.classList.toggle('warn', ui.examSession.remainingSec <= 180 && ui.examSession.remainingSec > 60);
          pill.classList.toggle('danger', ui.examSession.remainingSec <= 60);
        }
      }
      if (ui.examSession.remainingSec <= 0) {
        clearInterval(ui.examSession.timerId);
        ui.examSession.timerId = null;
        toast(`Hết ${LESSONS[activeLessonKey].durationMin} phút! Hệ thống tự động nộp bài và chấm điểm.`);
        finalizeExam();
      }
    }, 1000);
  }

  function countExamAnswered(ses) {
    let mcDone = 0;
    ses.mcItems.forEach((q) => {
      if (typeof ses.answersMc[q.id] === 'number') mcDone++;
    });
    let tfDone = 0;
    ses.tfItems.forEach((t) => {
      const ans = ses.answersTf[t.id] || {};
      if (t.statements.every((s) => typeof ans[s.key] === 'boolean')) tfDone++;
    });
    return { mcDone, tfDone, totalDone: mcDone + tfDone, total: ses.mcItems.length + ses.tfItems.length };
  }

  function requestSubmitExam() {
    const ses = ui.examSession;
    if (!ses || ses.submitted) return;
    const prog = countExamAnswered(ses);
    const missing = prog.total - prog.totalDone;
    const msg =
      missing > 0
        ? `<p>Bạn còn <strong>${missing} câu chưa làm đủ</strong> (đã xong ${prog.totalDone}/${prog.total} câu). Bạn vẫn muốn nộp bài ngay chứ?</p>`
        : `<p>Bạn đã hoàn thành đủ <strong>${prog.total}/${prog.total} câu</strong>! Xác nhận nộp bài để chấm điểm chuẩn Bộ GD&amp;ĐT?</p>`;
    openModal('Xác nhận nộp bài', msg, [
      { label: 'Kiểm tra lại', cls: '' },
      { label: 'Nộp bài & Chấm điểm', cls: 'btn-primary', onClick: () => finalizeExam() },
    ]);
  }

  function finalizeExam() {
    const ses = ui.examSession;
    if (!ses || ses.submitted) return;
    if (ses.timerId) {
      clearInterval(ses.timerId);
      ses.timerId = null;
    }
    ses.submitted = true;
    ses.paused = false;

    let mcRight = 0;
    const wrongIds = [];
    const catStats = {};
    DB.categories.forEach((c) => {
      catStats[c.id] = { right: 0, total: 0 };
    });

    ses.mcItems.forEach((q) => {
      catStats[q.cat].total += 1;
      const picked = ses.answersMc[q.id];
      if (picked === q.answer) {
        mcRight++;
        catStats[q.cat].right += 1;
        store.mastered[q.id] = true;
        delete store.wrong[q.id];
      } else {
        wrongIds.push(q.id);
        store.wrong[q.id] = true;
      }
    });

    let tfScore = 0;
    let tfRightItems = 0;
    ses.tfItems.forEach((t) => {
      const ans = ses.answersTf[t.id] || {};
      let subRight = 0;
      t.statements.forEach((s) => {
        catStats[t.cat].total += 1;
        if (ans[s.key] === s.answer) {
          subRight++;
          tfRightItems++;
          catStats[t.cat].right += 1;
        }
      });
      tfScore += tfScoreFromRight(subRight);
      if (subRight === 4) {
        store.mastered[t.id] = true;
        delete store.wrong[t.id];
      } else {
        wrongIds.push(t.id);
        store.wrong[t.id] = true;
      }
    });

    const cfg = LESSONS[activeLessonKey];
    const mcScore = Math.round(mcRight * cfg.mcPoints * 100) / 100;
    const totalScore = Math.round((mcScore + tfScore) * 100) / 100;
    const elapsedSec = ses.totalSec - Math.max(0, ses.remainingSec);

    ses.result = {
      mcRight,
      mcTotal: ses.mcItems.length,
      mcScore,
      tfRightItems,
      tfTotalItems: ses.tfItems.length * 4,
      tfScore: Math.round(tfScore * 100) / 100,
      totalScore,
      maxObjScore: cfg.maxObjScore,
      elapsedSec,
      wrongIds,
      catStats,
    };

    const now = new Date();
    const dateStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} • ${now.getDate()}/${now.getMonth() + 1}`;
    store.history.unshift({
      examId: ses.examId,
      code: ses.code,
      name: ses.name,
      score: totalScore,
      maxScore: cfg.maxObjScore,
      mcRight,
      mcTotal: ses.mcItems.length,
      tfRightItems,
      tfTotalItems: ses.tfItems.length * 4,
      elapsedSec,
      dateStr,
    });
    if (store.history.length > 30) store.history.length = 30;
    saveStore();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function drillWrongIds(ids) {
    if (!ids.length) {
      toast('Tuyệt vời! Bạn không có câu sai nào để làm lại.');
      return;
    }
    ids.forEach((id) => {
      store.wrong[id] = true;
      delete ui.practice.answersMc[id];
      delete ui.practice.checkedMc[id];
      delete ui.practice.answersTf[id];
      delete ui.practice.checkedTf[id];
    });
    saveStore();
    ui.examSession = null;
    ui.practice.cat = 'all';
    ui.practice.kind = 'all';
    ui.practice.onlyTrap = false;
    ui.practice.onlyWrong = true;
    ui.practice.query = '';
    ui.practice.mode = 'focus';
    ui.practice.focusIdx = 0;
    ui.tab = 'practice';
    syncNavAndRender();
    toast(`Đã lọc ${ids.length} câu cần làm lại!`);
  }

  // =========================================================================
  // RENDER: TAB 1 — EXAM HUB / ACTIVE EXAM / RESULT
  // =========================================================================
  function renderExamTab() {
    if (!ui.examSession) return renderExamHub();
    return renderActiveExam(ui.examSession);
  }

  function renderExamHub() {
    const cfg = LESSONS[activeLessonKey];
    const masteredCount = Object.keys(store.mastered).length;
    const wrongCount = Object.keys(store.wrong).length;
    const bestScore = store.history.length ? Math.max(...store.history.map((h) => h.score)) : null;

    const examCards = DB.exams
      .map((ex) => {
        const past = store.history.filter((h) => h.examId === ex.id);
        const best = past.length ? Math.max(...past.map((h) => h.score)) : null;
        return `
          <article class="card exam-card">
            <div>
              <div class="exam-card-top">
                <span class="badge badge-red">${esc(ex.code)}</span>
                <span class="badge ${ex.badge.includes('PDF') || ex.badge.includes('7209') ? 'badge-gold' : 'badge-info'}">${esc(ex.badge)}</span>
              </div>
              <h3 class="exam-card-title">${esc(ex.name)}</h3>
              <p class="exam-card-desc">${esc(ex.subtitle)}</p>
            </div>
            <div>
              <div class="exam-meta-row" style="margin-bottom:12px;">
                <span class="exam-meta-pill">⏱ ${ex.duration_min} phút</span>
                ${cfg.isCk1
                  ? '<span class="exam-meta-pill">20 TN (5đ)</span><span class="exam-meta-pill">2 Đ/S (2đ)</span><span class="exam-meta-pill">2 TL (3đ)</span>'
                  : '<span class="exam-meta-pill">12 Trắc nghiệm (6đ)</span><span class="exam-meta-pill">2 Đúng/Sai (4đ)</span>'
                }
              </div>
              <div class="exam-card-foot">
                <span class="exam-best">${best !== null ? `Cao nhất: <strong>${best.toFixed(2).replace(/\.00$/, '.0')}/${cfg.maxObjScore}</strong> (${past.length} lần)` : 'Chưa thi thử'}</span>
                <button class="btn btn-primary btn-sm" data-start-exam="${ex.id}" type="button">Bắt đầu thi →</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const recentHtml = store.history.length
      ? `
        <div class="card" style="padding:18px 20px; margin-top:20px;">
          <div class="section-header-row" style="margin-bottom:10px;">
            <div>
              <h3 class="section-title" style="font-size:16px;">Lịch sử làm đề gần đây</h3>
            </div>
            <button class="btn btn-sm" id="goStatsBtn" type="button">Xem phân tích chi tiết →</button>
          </div>
          <div style="overflow-x:auto;">
            <table class="history-table">
              <thead><tr><th>Đề thi</th><th>Điểm</th><th>Phần I (TN)</th><th>Phần II (Đ/S)</th><th>Thời gian</th><th>Lúc</th></tr></thead>
              <tbody>
                ${store.history
                  .slice(0, 5)
                  .map(
                    (h) => {
                    const maxS = h.maxScore || cfg.maxObjScore;
                    const pctS = h.score / maxS;
                    return `
                  <tr>
                    <td><strong>${esc(h.code)}</strong> — ${esc(h.name)}</td>
                    <td><span class="badge ${pctS >= 0.85 ? 'badge-green' : pctS >= 0.65 ? 'badge-gold' : 'badge-red'}">${h.score.toFixed(2)} / ${maxS}</span></td>
                    <td>${h.mcRight}/${h.mcTotal || (cfg.isCk1 ? 20 : 12)} câu</td>
                    <td>${h.tfRightItems}/${h.tfTotalItems || 8} ý</td>
                    <td>${formatTime(h.elapsedSec)}</td>
                    <td style="color:var(--text-muted)">${esc(h.dateStr)}</td>
                  </tr>
                `;
                  }
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `
      : '';

    return `
      <div class="container">
        <section class="hero-banner">
          <div>
            <div class="hero-kicker">${cfg.isCk1 ? 'LỊCH SỬ 12 • SỞ GD&amp;ĐT ĐỒNG NAI (KH 7209) • ĐỀ CƯƠNG 12A5' : 'LỊCH SỬ 12 • KẾT NỐI TRI THỨC • CHỦ ĐỀ 3'}</div>
            <h1 class="hero-title">${esc(DB.meta.lesson_title)}</h1>
            <p class="hero-desc">${cfg.isCk1
              ? `Trọn bộ ôn thi Cuối HK1 đúng chuẩn <strong>Ma trận KH 7209 (45 phút)</strong>: 20 câu TN (5,0đ) + 2 câu Đúng/Sai (2,0đ) + 2 câu Tự luận Bài 6 (3,0đ). Kho <strong>${ALL_ITEMS.length} câu</strong> giải thích kỹ + 4 câu Tự luận chuẩn đề cương 12A5!`
              : `Trọn bộ ôn kiểm tra 15 phút chuẩn form Bộ GD&amp;ĐT (12 Trắc nghiệm + 2 Đúng/Sai). Làm đề bấm giờ thực chiến, luyện kho ${ALL_ITEMS.length} câu giải thích siêu kỹ, lật Flashcard &amp; cày game mốc thời gian!`
            }</p>
            <div class="hero-cta-row">
              ${cfg.hasVideo ? `<button class="hero-btn-white" id="heroQuickVideo" type="button">${activeLessonKey === 'bai8' ? '🎬 Xem Video 3D Hoạt Hình (EZ Sử)' : '🎬 Xem Video Mô Phỏng (EZ Sử)'}</button>` : ''}
              <button class="${cfg.hasVideo ? 'hero-btn-ghost' : 'hero-btn-white'}" id="heroQuickExam" type="button">⚡ Làm ngay Đề 01 (${cfg.durationMin}p)</button>
              <button class="hero-btn-ghost" id="heroQuickTheory" type="button">${cfg.isCk1 ? `✍️ Luyện 4 Tự luận (Chấm lỗi)` : `📖 ${DB.traps.length} Bẫy Kinh Điển`}</button>
              ${wrongCount > 0 ? `<button class="hero-btn-ghost" id="heroDrillWrong" type="button">❌ Xử lại ${wrongCount} câu sai</button>` : ''}
            </div>
          </div>
          <div class="hero-stats-grid">
            <div class="hero-stat">
              <div class="hero-stat-val">${bestScore !== null ? bestScore.toFixed(2).replace(/\.00$/, '.0') : '—'}<span style="font-size:13px;font-weight:600;opacity:0.8"> /${cfg.maxObjScore}</span></div>
              <div class="hero-stat-lbl">${cfg.isCk1 ? 'Điểm TN cao nhất (thang 7)' : 'Điểm 15 phút cao nhất'}</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">${masteredCount}<span style="font-size:13px;font-weight:600;opacity:0.8"> /${ALL_ITEMS.length}</span></div>
              <div class="hero-stat-lbl">Câu đã nắm chắc</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">${Object.keys(store.fcMastered).length}<span style="font-size:13px;font-weight:600;opacity:0.8"> /${DB.flashcards.length}</span></div>
              <div class="hero-stat-lbl">Flashcard đã thuộc</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">${wrongCount}</div>
              <div class="hero-stat-lbl">Câu từng sai cần ôn</div>
            </div>
          </div>
        </section>

        <div class="section-header-row">
          <div>
            <h2 class="section-title">Chọn Đề Thi Thử ${cfg.durationMin} Phút</h2>
            <p class="section-sub">${cfg.isCk1
              ? '10 đề chuẩn trường bám sát Ma trận Sở GD&ĐT Đồng Nai (KH 7209): 8 CĐ1 + 7 CĐ2 + 5 CĐ3 = 20 TN, 2 Đ/S (CĐ1 & CĐ2) + 2 Tự luận Bài 6.'
              : (cfg.hasPdf ? 'Đề 01 & Đề 02 trùng khớp 100% với file PDF để bạn vừa in giấy vừa chấm tự động trên máy.' : '3 bộ đề bám sát từng giai đoạn 1954–1975 + Đề ngẫu nhiên trộn từ toàn bộ kho câu hỏi Bài 8.')
            }</p>
          </div>
          <label class="toggle-label">
            <input type="checkbox" id="shuffleExamToggle" ${ui.shuffleExam ? 'checked' : ''} />
            <span>Trộn câu &amp; đảo đáp án A–D</span>
          </label>
        </div>

        <div class="exam-grid">
          ${examCards}
          <article class="card exam-card" style="background:linear-gradient(155deg, var(--surface) 0%, var(--gold-soft) 100%); border-color:var(--gold-border);">
            <div>
              <div class="exam-card-top">
                <span class="badge badge-gold">ĐỀ NGẪU NHIÊN</span>
                <span class="badge badge-green">Vô hạn đề mới</span>
              </div>
              <h3 class="exam-card-title">${cfg.isCk1 ? 'Đề Trộn Ngẫu Nhiên 45 Phút (KH 7209)' : 'Đề Trộn Ngẫu Nhiên 15 Phút'}</h3>
              <p class="exam-card-desc">${cfg.isCk1
                ? `Tự động rút đúng khung Sở ĐN (8 CĐ1 + 7 CĐ2 + 5 CĐ3 = 20 TN, 1 Đ/S CĐ1 + 1 Đ/S CĐ2, kèm 2 Tự luận Bài 6) từ kho ${ALL_ITEMS.length} câu, tự đảo đáp án A–D.`
                : `Tự động rút 12 câu Trắc nghiệm cân bằng đều 4 mảng kiến thức + 2 câu Đúng/Sai từ kho ${ALL_ITEMS.length} câu, tự đảo đáp án A–D chống học vẹt.`
              }</p>
            </div>
            <div>
              <div class="exam-meta-row" style="margin-bottom:12px;">
                <span class="exam-meta-pill">⏱ ${cfg.durationMin} phút</span>
                <span class="exam-meta-pill">${cfg.isCk1 ? 'Đúng tỉ lệ 8–7–5' : '3 câu/chủ đề'}</span>
                <span class="exam-meta-pill">Đảo A–D tự động</span>
              </div>
              <div class="exam-card-foot">
                <span class="exam-best">Luyện phản xạ thật trước giờ thi</span>
                <button class="btn btn-gold btn-sm" id="startRandomExamBtn" type="button">Tạo đề mới →</button>
              </div>
            </div>
          </article>
        </div>

        ${recentHtml}
      </div>
    `;
  }

  // =========================================================================
  // ERROR DIAGNOSIS HELPERS ("Chọn -> Kiểm tra -> Chỉ rõ lỗi sai")
  // =========================================================================
  function explainWrongChoice(q, pickedIdx) {
    if (pickedIdx === undefined || pickedIdx === null || pickedIdx < 0 || !q.options[pickedIdx]) {
      return 'Bạn chưa chọn đáp án cho câu này — hãy xem kỹ đáp án chuẩn và mẹo nhớ bên dưới.';
    }
    if (q.wrongReasons && q.wrongReasons[pickedIdx]) return q.wrongReasons[pickedIdx];

    const qLow = q.question.toLowerCase();
    const pickText = q.options[pickedIdx];
    const pickLow = pickText.toLowerCase();
    const ansText = q.options[q.answer] || '';
    const ansLow = ansText.toLowerCase();

    // 1. Negation / exclusion question trap
    if (/(không phải|không đúng|ngoại trừ|không thuộc|không có|chưa đúng)/.test(qLow)) {
      return 'Bẫy câu hỏi phủ định! Đề yêu cầu chọn ý KHÔNG ĐÚNG / NGOẠI TRỪ, còn phương án bạn chọn lại là một nhận định ĐÚNG chuẩn SGK KNTT nên phải loại bỏ.';
    }

    // 2. Date / year mismatch
    const dateRe = /(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}|\b19\d\d\b|\b20\d\d\b)/g;
    const pDates = pickText.match(dateRe) || [];
    const aDates = ansText.match(dateRe) || [];
    if (pDates.length && aDates.length && pDates[0] !== aDates[0]) {
      return `Nhầm mốc thời gian! Phương án bạn chọn gắn với mốc "${pDates[0]}", không khớp sự kiện đề hỏi — mốc chuẩn phải là "${aDates[0]}".`;
    }

    // 3. Classic History 12 HK1 conceptual traps
    if (pickLow.includes('liên minh quân sự') && !ansLow.includes('liên minh quân sự')) {
      return 'Sai bản chất tổ chức! ASEAN và Liên hợp quốc là tổ chức hợp tác khu vực/quốc tế vì hòa bình và phát triển, KHÔNG phải liên minh quân sự.';
    }
    if ((pickLow.includes('liên bang') || pickLow.includes('siêu quốc gia')) && !ansLow.includes('liên bang') && !ansLow.includes('siêu quốc gia')) {
      return 'Sai bản chất Cộng đồng ASEAN! Đây là liên kết chặt chẽ giữa các quốc gia độc lập, có chủ quyền — KHÔNG phải nhà nước liên bang hay siêu quốc gia.';
    }
    if (pickLow.includes('đơn cực') && !ansLow.includes('đơn cực') && !qLow.includes('tham vọng')) {
      return 'Bẫy trật tự thế giới! Sau Chiến tranh lạnh thế giới phát triển theo xu thế ĐA CỰC (nhiều trung tâm quyền lực), Mỹ không thể áp đặt trật tự đơn cực tuyệt đối.';
    }
    if (pickLow.includes('hội quốc liên') && !ansLow.includes('hội quốc liên')) {
      return 'Nhầm tổ chức tiền thân! Hội Quốc liên (1920) là tiền thân kém hiệu quả trước CTTG2, không phải tổ chức/vai trò đề đang hỏi.';
    }
    if (pickLow.includes('đại hội đồng') && /(hòa bình|an ninh|phủ quyết|nghị quyết ràng buộc)/.test(qLow) && ansLow.includes('bảo an')) {
      return 'Nhầm cơ quan LHQ! Cơ quan chính giữ hòa bình, an ninh quốc tế và có quyền phủ quyết là HỘI ĐỒNG BẢO AN, không phải Đại hội đồng.';
    }
    if (pickLow.includes('thực dân pháp') && /(tháng 8|tổng khởi nghĩa|1945)/.test(qLow) && ansLow.includes('nhật')) {
      return 'Bẫy kẻ thù tháng 8/1945! Pháp đã bị Nhật đảo chính lật đổ từ đêm 9/3/1945; tháng 8/1945 ta giành chính quyền trực tiếp từ tay PHÁT XÍT NHẬT và tay sai thân Nhật.';
    }
    if (pickLow.includes('tự động') && !ansLow.includes('tự động')) {
      return 'Nhầm diễn biến! Chính quyền không tự động được trao trả — nhân dân ta phải chủ động chớp thời cơ vùng lên giành chính quyền.';
    }

    return 'Phương án bạn chọn chưa khớp đúng yêu cầu/mốc sự kiện mà đề hỏi. Hãy đối chiếu với đáp án chuẩn và từ khóa chốt bên dưới để tránh lặp lại lỗi này.';
  }

  function renderMcDiagnosis(q, pickedIdx, opts) {
    const o = opts || {};
    const isBlank = pickedIdx === undefined || pickedIdx === null;
    const isCorrect = !isBlank && pickedIdx === q.answer;
    const ptsText = o.isExam && o.ptsLabel ? ` (+${o.ptsLabel} điểm)` : '';
    const tipText = q.tip || 'Ghi nhớ từ khóa chính trong câu giải thích chuẩn SGK để tránh bị lừa khi đổi cách hỏi.';

    if (isCorrect) {
      return `
        <div class="exp-box">
          <div class="exp-title ok">✓ Chính xác! Đáp án ${LETTERS[q.answer]}${ptsText}</div>
          <div class="exp-right-block">
            <strong>✅ Giải thích chuẩn SGK KNTT:</strong> ${esc(q.explanation)}
          </div>
          <div class="exp-tip">💡 Mẹo nhớ nhanh: ${esc(tipText)}</div>
        </div>
      `;
    }

    const header = isBlank
      ? `✗ Bạn bỏ trống câu này`
      : `✗ Chưa đúng — Bạn đã chọn ${LETTERS[pickedIdx]}`;

    return `
      <div class="exp-box is-wrong">
        <div class="exp-title bad">${header}</div>
        <div class="exp-wrong-block">
          <strong>❌ Lỗi sai &amp; Tại sao sai:</strong>
          ${!isBlank ? `<div class="exp-picked-line">Bạn chọn: <em>${LETTERS[pickedIdx]}. ${esc(q.options[pickedIdx])}</em></div>` : ''}
          <div>${esc(explainWrongChoice(q, pickedIdx))}</div>
        </div>
        <div class="exp-right-block">
          <strong>✅ Đáp án đúng (${LETTERS[q.answer]}):</strong> <em>${esc(q.options[q.answer])}</em>
          <div style="margin-top:4px;">${esc(q.explanation)}</div>
        </div>
        <div class="exp-tip">💡 Mẹo nhớ nhanh: ${esc(tipText)}</div>
      </div>
    `;
  }

  function renderActiveExam(ses) {
    const cfg = LESSONS[activeLessonKey];
    const prog = countExamAnswered(ses);
    const isSub = ses.submitted;
    const timerCls = ses.remainingSec <= 60 ? 'danger' : ses.remainingSec <= 180 ? 'warn' : '';
    const mcPtsLbl = String(cfg.mcPoints).replace('.', ',');

    // Result Banner if submitted
    let resultBannerHtml = '';
    if (isSub && ses.result) {
      const r = ses.result;
      const maxS = r.maxObjScore || cfg.maxObjScore;
      const ratio = r.totalScore / maxS;
      const pct = Math.min(100, Math.round(ratio * 100));
      let verdict = `Cần ôn thêm lý thuyết & ${DB.traps.length} bẫy kinh điển nhé!`;
      if (ratio >= 0.92) verdict = 'Đỉnh nóc kịch trần! Vào thi cứ thế mà hốt trọn điểm!';
      else if (ratio >= 0.80) verdict = 'Quá chắc tay rồi! Soi kỹ lại 1–2 câu sai là chuẩn bài 9–10!';
      else if (ratio >= 0.65) verdict = 'Khá ổn rồi đó! Xem kỹ giải thích câu bẫy để bật điểm cao hơn!';

      const catBarsHtml = DB.categories
        .map((c) => {
          const st = r.catStats[c.id];
          const p = st.total ? Math.round((st.right / st.total) * 100) : 0;
          return `
            <div>
              <div class="cat-bar-top">
                <span>${esc(c.short)}</span>
                <span style="color:${p >= 80 ? 'var(--success)' : p >= 50 ? 'var(--gold)' : 'var(--danger)'}">${st.right}/${st.total} (${p}%)</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${p}%; background:${c.color}"></div></div>
            </div>
          `;
        })
        .join('');

      resultBannerHtml = `
        <div class="card result-hero">
          <div class="score-circle" style="--pct:${pct}">
            <div class="score-circle-inner">
              <div class="score-num">${r.totalScore.toFixed(2).replace(/\.00$/, '.0')}</div>
              <div class="score-max">${cfg.isCk1 ? 'trên 7,0 điểm TN' : 'trên 10 điểm'}</div>
            </div>
          </div>
          <div style="width:100%">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge badge-green">${cfg.isCk1 ? 'CHẤM CHUẨN MA TRẬN KH 7209' : 'ĐÃ CHẤM ĐIỂM CHUẨN BỘ GD&amp;ĐT'}</span>
              <span class="badge badge-neutral">Thời gian làm: ${formatTime(r.elapsedSec)}</span>
              ${cfg.isCk1 ? '<span class="badge badge-gold">+ 3,0đ Tự luận ở bên dưới = 10,0đ</span>' : ''}
            </div>
            <h2 style="margin:0 0 4px 0;font-size:20px;">${esc(verdict)}</h2>
            <div class="result-breakdown">
              <div class="rb-box"><div class="rb-val">${r.mcRight} / ${r.mcTotal || ses.mcItems.length} câu</div><div class="rb-lbl">Phần I • +${r.mcScore.toFixed(2).replace(/\.00$/, '.0')} điểm</div></div>
              <div class="rb-box"><div class="rb-val">${r.tfRightItems} / ${r.tfTotalItems} ý</div><div class="rb-lbl">Phần II • +${r.tfScore.toFixed(2).replace(/\.00$/, '.0')} điểm</div></div>
              <div class="rb-box"><div class="rb-val" style="color:${r.wrongIds.length ? 'var(--danger)' : 'var(--success)'}">${r.wrongIds.length} câu</div><div class="rb-lbl">Câu sai / chưa trọn điểm</div></div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${r.wrongIds.length > 0 ? `<button class="btn btn-soft-danger btn-sm" id="drillExamWrongBtn" type="button">🔥 Làm lại ${r.wrongIds.length} câu sai ngay</button>` : ''}
              <button class="btn btn-primary btn-sm" id="retakeExamBtn" type="button">↻ Thi lại đề này</button>
              <button class="btn btn-sm" id="exitExamBtn" type="button">← Chọn đề khác</button>
              <button class="btn btn-sm" id="toggleReviewWrongBtn" type="button">${ses.reviewFilter === 'wrong' ? 'Hiện tất cả câu hỏi' : 'Chỉ lọc các câu sai'}</button>
            </div>
            <div class="cat-bars">${catBarsHtml}</div>
          </div>
        </div>
      `;
    }

    // Build MC cards
    const mcCardsHtml = ses.mcItems
      .map((q, idx) => {
        const picked = ses.answersMc[q.id];
        const isCorrect = isSub && picked === q.answer;
        if (isSub && ses.reviewFilter === 'wrong' && isCorrect) return '';
        const cat = CAT_MAP[q.cat];
        const optsHtml = q.options
          .map((opt, oi) => {
            let cls = '';
            if (!isSub && picked === oi) cls = 'selected';
            else if (isSub) {
              if (oi === q.answer) cls = 'correct';
              else if (picked === oi && oi !== q.answer) cls = 'wrong';
            }
            return `
              <button class="opt-btn ${cls}" type="button" data-exam-mc="${q.id}" data-opt="${oi}" ${isSub ? 'disabled' : ''}>
                <span class="opt-key">${LETTERS[oi]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          })
          .join('');

        const expHtml = isSub
          ? renderMcDiagnosis(q, picked, { isExam: true, ptsLabel: mcPtsLbl })
          : '';

        return `
          <article class="card q-card" id="ex-mc-${idx + 1}">
            <div class="q-card-head">
              <div class="q-badges">
                <span class="badge badge-red">Câu ${idx + 1}</span>
                <span class="badge badge-neutral">${esc(cat.short)}</span>
                ${isSub && q.trap ? '<span class="badge badge-gold">⚠ Câu bẫy</span>' : ''}
              </div>
              ${!isSub ? `<button class="flag-btn ${ses.flags[q.id] ? 'active' : ''}" data-flag="${q.id}" type="button">${ses.flags[q.id] ? '⚑ Đã đánh dấu' : '⚐ Đánh dấu'}</button>` : ''}
            </div>
            <p class="q-stem">${esc(q.question)}</p>
            <div class="options-list">${optsHtml}</div>
            ${expHtml}
          </article>
        `;
      })
      .join('');

    // Build TF cards
    const tfCardsHtml = ses.tfItems
      .map((t, idx) => {
        const ans = ses.answersTf[t.id] || {};
        const subRight = t.statements.filter((s) => ans[s.key] === s.answer).length;
        if (isSub && ses.reviewFilter === 'wrong' && subRight === 4) return '';
        const pts = tfScoreFromRight(subRight);

        const stmtsHtml = t.statements
          .map((s) => {
            const val = ans[s.key];
            const ok = isSub && val === s.answer;
            const bad = isSub && val !== s.answer;
            return `
              <div class="tf-row ${ok ? 'ok' : bad ? 'bad' : ''}">
                <div class="tf-row-main">
                  <div class="tf-stmt"><strong>${s.key})</strong> ${esc(s.text)}</div>
                  <div class="tf-toggles">
                    <button class="tf-pill ${!isSub && val === true ? 'picked-true' : ''} ${isSub && s.answer === true ? 'reveal-ok' : isSub && val === true && !s.answer ? 'reveal-bad' : ''}"
                            type="button" data-exam-tf="${t.id}" data-key="${s.key}" data-val="true" ${isSub ? 'disabled' : ''}>Đúng</button>
                    <button class="tf-pill ${!isSub && val === false ? 'picked-false' : ''} ${isSub && s.answer === false ? 'reveal-ok' : isSub && val === false && s.answer ? 'reveal-bad' : ''}"
                            type="button" data-exam-tf="${t.id}" data-key="${s.key}" data-val="false" ${isSub ? 'disabled' : ''}>Sai</button>
                  </div>
                </div>
                ${isSub ? `<div class="tf-row-exp"><strong>${ok ? '✓ Đúng' : '✗ Sai'} (Đáp án: ${s.answer ? 'ĐÚNG' : 'SAI'}):</strong> ${esc(s.explanation)}</div>` : ''}
              </div>
            `;
          })
          .join('');

        return `
          <article class="card q-card" id="ex-tf-${idx + 1}">
            <div class="q-card-head">
              <div class="q-badges">
                <span class="badge badge-info">Phần II • Câu ${idx + 1}</span>
                <span class="badge badge-neutral">${esc(t.title)}</span>
                ${isSub ? `<span class="badge ${subRight === 4 ? 'badge-green' : 'badge-gold'}">Đúng ${subRight}/4 ý (+${pts.toFixed(2).replace(/\.00$/, '.0')}đ)</span>` : ''}
              </div>
              ${!isSub ? `<button class="flag-btn ${ses.flags[t.id] ? 'active' : ''}" data-flag="${t.id}" type="button">${ses.flags[t.id] ? '⚑ Đã đánh dấu' : '⚐ Đánh dấu'}</button>` : ''}
            </div>
            <p class="q-stem">Đọc đoạn tư liệu sau và chọn <strong>Đúng</strong> hoặc <strong>Sai</strong> cho từng nhận định a), b), c), d):</p>
            <div class="passage-box">
              <div>${esc(t.passage)}</div>
              <div class="passage-src">(${esc(t.source)})</div>
            </div>
            <div class="tf-list">${stmtsHtml}</div>
          </article>
        `;
      })
      .join('');

    // Palette buttons
    const mcPal = ses.mcItems
      .map((q, idx) => {
        const picked = ses.answersMc[q.id];
        let cls = '';
        if (isSub) cls = picked === q.answer ? 'correct' : 'wrong';
        else if (typeof picked === 'number') cls = 'answered';
        if (!isSub && ses.flags[q.id]) cls += ' flagged';
        return `<button class="pal-btn ${cls}" type="button" data-jump="ex-mc-${idx + 1}">${idx + 1}</button>`;
      })
      .join('');

    const tfPal = ses.tfItems
      .map((t, idx) => {
        const ans = ses.answersTf[t.id] || {};
        const cnt = Object.keys(ans).length;
        const subRight = t.statements.filter((s) => ans[s.key] === s.answer).length;
        let cls = '';
        if (isSub) cls = subRight === 4 ? 'correct' : subRight > 0 ? 'partial' : 'wrong';
        else if (cnt === 4) cls = 'answered';
        else if (cnt > 0) cls = 'partial';
        if (!isSub && ses.flags[t.id]) cls += ' flagged';
        return `<button class="pal-btn ${cls}" type="button" data-jump="ex-tf-${idx + 1}">ĐS${idx + 1}</button>`;
      })
      .join('');

    return `
      <div class="container">
        <div class="exam-sticky-bar">
          <div class="exam-bar-left">
            <span class="badge badge-red">${esc(ses.code)}</span>
            <span class="exam-bar-title">${esc(ses.name)}</span>
            <span class="exam-progress-pill">${isSub ? 'Đã nộp bài' : `Đã làm ${prog.totalDone}/${prog.total} câu`}</span>
          </div>
          <div class="exam-bar-right">
            ${
              !isSub
                ? `
              <div class="timer-pill ${timerCls}" id="examTimerPill">
                <span>⏱</span>
                <span id="examTimerDisplay">${formatTime(ses.remainingSec)}</span>
              </div>
              <button class="btn btn-sm" id="pauseExamBtn" type="button">${ses.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}</button>
              <button class="btn btn-primary btn-sm" id="submitExamBtn" type="button">Nộp bài</button>
              <button class="btn btn-sm" id="cancelExamBtn" type="button" title="Thoát đề thi">✕</button>
            `
                : `
              <button class="btn btn-sm" id="exitExamBtnTop" type="button">← Về danh sách đề</button>
            `
            }
          </div>
        </div>

        ${resultBannerHtml}

        <div class="exam-workspace">
          <div>
            <div class="part-divider">
              <h3>PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (${(ses.mcItems.length * cfg.mcPoints).toFixed(1).replace('.', ',')} điểm)</h3>
              <p>${ses.mcItems.length} câu × ${mcPtsLbl} điểm/câu — Chọn một phương án đúng nhất cho mỗi câu hỏi.</p>
            </div>
            ${mcCardsHtml || '<div class="card" style="padding:18px;margin-bottom:14px;color:var(--success);font-weight:700;">🎉 Không có câu sai nào ở Phần I!</div>'}

            <div class="part-divider" style="margin-top:20px;">
              <h3>PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (${(ses.tfItems.length * cfg.tfScale[4]).toFixed(1).replace('.', ',')} điểm)</h3>
              <p>${cfg.isCk1
                ? '2 câu × 1,0 điểm/câu — Thang điểm chuẩn Bộ GD&amp;ĐT: 1 ý 0,1đ • 2 ý 0,25đ • 3 ý 0,5đ • 4 ý 1,0đ.'
                : '2 câu × 2,0 điểm/câu — Thang điểm chuẩn Bộ GD&amp;ĐT: 1 ý 0,2đ • 2 ý 0,5đ • 3 ý 1,0đ • 4 ý 2,0đ.'
              }</p>
            </div>
            ${tfCardsHtml || `<div class="card" style="padding:18px;margin-bottom:14px;color:var(--success);font-weight:700;">🎉 Đạt trọn ${(ses.tfItems.length * cfg.tfScale[4]).toFixed(1)} điểm Phần II!</div>`}

            ${ses.essayItems && ses.essayItems.length ? `
              <div class="part-divider" style="margin-top:20px;">
                <h3>PHẦN III. TỰ LUẬN BÀI 6 — CÁCH MẠNG THÁNG TÁM 1945 (3,0 điểm)</h3>
                <p>Bám sát 100% Đề cương 12A5 • ${isSub ? 'Mở đáp án mẫu bên dưới để tự đối chiếu từng ý ăn điểm!' : 'Nên tự gạch ý ra giấy nháp trước khi bấm xem gợi ý đáp án.'}</p>
              </div>
              ${ses.essayItems.map((es, eidx) => `
                <article class="card q-card" style="margin-bottom:12px;">
                  <div class="q-card-head">
                    <div class="q-badges">
                      <span class="badge badge-gold">Tự luận • Câu ${eidx + 1} (${es.points.toFixed(1).replace('.', ',')}đ)</span>
                      <span class="badge badge-neutral">${esc(es.level)} • Đề cương Câu ${es.num}</span>
                    </div>
                  </div>
                  <p class="q-stem">${esc(es.question)}</p>
                  <details ${isSub ? 'open' : ''} style="margin-top:8px;border:1px solid var(--border);border-radius:12px;padding:10px 14px;background:var(--surface-alt);">
                    <summary style="cursor:pointer;font-weight:700;color:var(--primary);">${isSub ? '✓ Barem đáp án chuẩn Đề cương 12A5' : '👁 Nhấn để mở barem chấm (khuyến nghị mở sau khi nộp bài)'}</summary>
                    <ul style="margin:8px 0 6px 18px;line-height:1.6;">
                      ${es.outline.map((line) => `<li>${esc(line)}</li>`).join('')}
                    </ul>
                    <div class="exp-tip" style="margin-top:6px;">💡 Mẹo ăn trọn điểm: ${esc(es.tips)}</div>
                  </details>
                </article>
              `).join('')}
            ` : ''}
          </div>

          <aside class="card exam-sidebar">
            <div class="palette-title">
              <span>Bảng câu hỏi</span>
              <span style="font-size:12px;color:var(--text-muted)">${prog.totalDone}/${prog.total}</span>
            </div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Phần I • Trắc nghiệm</div>
            <div class="palette-grid">${mcPal}</div>
            <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">Phần II • Đúng / Sai</div>
            <div class="palette-grid" style="grid-template-columns:repeat(2,1fr);">${tfPal}</div>
            <div class="palette-legend">
              ${
                !isSub
                  ? `
                <span><i class="leg-dot" style="background:var(--primary)"></i>Đã làm</span>
                <span><i class="leg-dot" style="background:var(--surface-alt);border:1px solid var(--border-strong)"></i>Chưa làm</span>
                <span><i class="leg-dot" style="background:#f59e0b;border-radius:50%"></i>Đánh dấu</span>
              `
                  : `
                <span><i class="leg-dot" style="background:var(--success)"></i>Đúng trọn</span>
                <span><i class="leg-dot" style="background:var(--danger)"></i>Sai</span>
              `
              }
            </div>
            ${!isSub ? `<button class="btn btn-primary" id="submitExamSideBtn" type="button" style="width:100%;margin-top:12px;">Nộp bài ngay</button>` : ''}
          </aside>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB 2 — PRACTICE & FULL 60-QUESTION BANK
  // =========================================================================
  function getFilteredPracticeItems() {
    const p = ui.practice;
    const qNorm = normText(p.query.trim());
    const mapById = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, it]));
    const ordered = p.order.map((id) => mapById[id]).filter(Boolean);
    return ordered.filter((it) => {
      if (p.cat !== 'all' && it.cat !== p.cat) return false;
      if (p.kind !== 'all' && it.kind !== p.kind) return false;
      if (p.onlyTrap && !(it.kind === 'mc' && it.trap)) return false;
      if (p.onlyWrong && !store.wrong[it.id] && !p.checkedMc[it.id] && !p.checkedTf[it.id]) return false;
      if (qNorm) {
        const hay =
          it.kind === 'mc'
            ? normText(it.question + ' ' + it.options.join(' ') + ' ' + it.explanation)
            : normText(it.title + ' ' + it.passage + ' ' + it.statements.map((s) => s.text).join(' '));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function renderPracticeCard(it, displayIdx) {
    const p = ui.practice;
    const cat = CAT_MAP[it.cat];
    if (it.kind === 'mc') {
      const picked = p.answersMc[it.id];
      const hasPicked = typeof picked === 'number';
      const checked = !!p.checkedMc[it.id];

      const optsHtml = it.options
        .map((opt, oi) => {
          let cls = '';
          if (!checked && picked === oi) cls = 'selected';
          else if (checked) {
            if (oi === it.answer) cls = 'correct';
            else if (picked === oi) cls = 'wrong';
          }
          return `
            <button class="opt-btn ${cls}" type="button" data-prac-mc="${it.id}" data-opt="${oi}" ${checked ? 'disabled' : ''}>
              <span class="opt-key">${LETTERS[oi]}</span>
              <span>${esc(opt)}</span>
            </button>
          `;
        })
        .join('');

      const footerHtml = !checked
        ? `
          <div class="prac-check-bar">
            <span class="prac-check-hint">${hasPicked ? `Đã chọn phương án <strong>${LETTERS[picked]}</strong> — bấm <strong>Kiểm tra</strong> để xem giải thích &amp; mẹo nhớ!` : 'Chọn A, B, C hoặc D rồi bấm Kiểm tra (có thể đổi ý trước khi bấm)'}</span>
            <button class="btn btn-primary btn-sm" data-prac-check-mc="${it.id}" type="button" ${hasPicked ? '' : 'disabled'}>✓ Kiểm tra đáp án</button>
          </div>
        `
        : `
          ${renderMcDiagnosis(it, picked, { isExam: false })}
          <div class="exp-actions">
            <button class="btn btn-sm" data-prac-reset="${it.id}" type="button">↻ Làm lại câu này</button>
            ${p.mode === 'focus' ? `<button class="btn btn-primary btn-sm" data-prac-go-next="1" type="button">Câu tiếp theo →</button>` : ''}
          </div>
        `;

      return `
        <article class="card q-card">
          <div class="q-card-head">
            <div class="q-badges">
              <span class="badge badge-red">Câu ${displayIdx}</span>
              <span class="badge badge-neutral">${esc(cat.short)}</span>
              <span class="badge badge-info">${it.level === 'NB' ? 'Nhận biết' : it.level === 'TH' ? 'Thông hiểu' : 'Vận dụng'}</span>
              ${it.trap ? '<span class="badge badge-gold">⚠ Câu dễ bẫy</span>' : ''}
              ${store.wrong[it.id] ? '<span class="badge badge-red">Từng sai</span>' : store.mastered[it.id] ? '<span class="badge badge-green">✓ Đã nắm</span>' : ''}
            </div>
            ${checked ? `<button class="btn btn-sm" data-prac-reset="${it.id}" type="button">↻ Làm lại</button>` : ''}
          </div>
          <p class="q-stem">${esc(it.question)}</p>
          <div class="options-list">${optsHtml}</div>
          ${footerHtml}
        </article>
      `;
    } else {
      const ans = p.answersTf[it.id] || {};
      const checked = !!p.checkedTf[it.id];
      const filledCount = Object.keys(ans).length;
      const rightCount = it.statements.filter((s) => ans[s.key] === s.answer).length;
      const wrongKeys = it.statements.filter((s) => ans[s.key] !== s.answer).map((s) => `${s.key})`);
      const ptsFmt = tfScoreFromRight(rightCount).toFixed(2).replace(/\.00$/, '.0');

      const stmtsHtml = it.statements
        .map((s) => {
          const val = ans[s.key];
          const ok = checked && val === s.answer;
          const bad = checked && val !== s.answer;
          return `
            <div class="tf-row ${ok ? 'ok' : bad ? 'bad' : ''}">
              <div class="tf-row-main">
                <div class="tf-stmt"><strong>${s.key})</strong> ${esc(s.text)}</div>
                <div class="tf-toggles">
                  <button class="tf-pill ${!checked && val === true ? 'picked-true' : ''} ${checked && s.answer === true ? 'reveal-ok' : checked && val === true && !s.answer ? 'reveal-bad' : ''}"
                          type="button" data-prac-tf="${it.id}" data-key="${s.key}" data-val="true" ${checked ? 'disabled' : ''}>Đúng</button>
                  <button class="tf-pill ${!checked && val === false ? 'picked-false' : ''} ${checked && s.answer === false ? 'reveal-ok' : checked && val === false && s.answer ? 'reveal-bad' : ''}"
                          type="button" data-prac-tf="${it.id}" data-key="${s.key}" data-val="false" ${checked ? 'disabled' : ''}>Sai</button>
                </div>
              </div>
              ${checked ? `<div class="tf-row-exp"><strong>${ok ? '✓ Đúng' : '✗ Sai'} (Chuẩn: ${s.answer ? 'ĐÚNG' : 'SAI'}):</strong> ${esc(s.explanation)}</div>` : ''}
            </div>
          `;
        })
        .join('');

      const tfBottomHtml = !checked
        ? `
          <div class="prac-check-bar">
            <span class="prac-check-hint">${filledCount < 4 ? `Đã chọn <strong>${filledCount}/4</strong> ý — chọn đủ cả 4 ý a, b, c, d rồi bấm Kiểm tra!` : 'Đã chọn đủ 4/4 ý — bấm <strong>Kiểm tra đáp án</strong> để xem chỗ sai &amp; giải thích!'}</span>
            <button class="btn btn-primary btn-sm" data-prac-check-tf="${it.id}" type="button" ${filledCount < 4 ? 'disabled' : ''}>✓ Kiểm tra đáp án (${filledCount}/4)</button>
          </div>
        `
        : `
          <div class="tf-summary-box ${rightCount === 4 ? 'is-ok' : 'is-bad'}">
            <div style="font-weight:800;margin-bottom:4px;">
              ${rightCount === 4
                ? `✓ Trọn vẹn 4/4 ý đúng (+${ptsFmt}đ)! Đã đánh dấu nắm chắc.`
                : `✗ Bạn sai ${wrongKeys.length} ý: <strong>${wrongKeys.join(', ')}</strong> (Đúng ${rightCount}/4 ý • +${ptsFmt}đ)`
              }
            </div>
            <div style="font-size:13.2px;">
              ${rightCount === 4
                ? 'Tuyệt vời! Bạn đã hiểu chuẩn tư liệu SGK KNTT của câu này.'
                : 'Đọc kỹ khung giải thích màu đỏ ở từng ý sai bên trên — câu này đã tự lưu vào mục <strong>Câu sai</strong> để ôn lại trước giờ thi!'
              }
            </div>
            <div class="exp-actions" style="margin-top:8px;">
              <button class="btn btn-sm" data-prac-reset-tf="${it.id}" type="button">↻ Làm lại câu này</button>
              ${p.mode === 'focus' ? `<button class="btn btn-primary btn-sm" data-prac-go-next="1" type="button">Câu tiếp theo →</button>` : ''}
            </div>
          </div>
        `;

      return `
        <article class="card q-card">
          <div class="q-card-head">
            <div class="q-badges">
              <span class="badge badge-info">Đúng / Sai #${it.bankNum}</span>
              <span class="badge badge-neutral">${esc(cat.short)}</span>
              ${checked ? `<span class="badge ${rightCount === 4 ? 'badge-green' : 'badge-gold'}">Đúng ${rightCount}/4 ý (+${ptsFmt}đ)</span>` : ''}
            </div>
            <div style="display:flex;gap:6px;">
              ${!checked ? `<button class="btn btn-primary btn-sm" data-prac-check-tf="${it.id}" type="button" ${filledCount < 4 ? 'disabled' : ''}>✓ Kiểm tra (${filledCount}/4)</button>` : `<button class="btn btn-sm" data-prac-reset-tf="${it.id}" type="button">↻ Làm lại</button>`}
            </div>
          </div>
          <p class="q-stem">${esc(it.title)} — Đọc đoạn tư liệu và chọn Đúng / Sai:</p>
          <div class="passage-box">
            <div>${esc(it.passage)}</div>
            <div class="passage-src">(${esc(it.source)})</div>
          </div>
          <div class="tf-list">${stmtsHtml}</div>
          ${tfBottomHtml}
        </article>
      `;
    }
  }

  function renderPracticeTab() {
    const p = ui.practice;
    const items = getFilteredPracticeItems();
    if (p.focusIdx >= items.length) p.focusIdx = Math.max(0, items.length - 1);
    const wrongCount = Object.keys(store.wrong).length;
    const trapCount = DB.mc.filter((q) => q.trap).length;

    let bodyHtml = '';
    if (!items.length) {
      bodyHtml = `
        <div class="card" style="padding:32px;text-align:center;">
          <p style="font-size:16px;font-weight:700;margin:0 0 8px 0;">Không tìm thấy câu hỏi nào khớp bộ lọc!</p>
          <button class="btn btn-primary btn-sm" id="clearFiltersBtn" type="button">Xóa bộ lọc</button>
        </div>
      `;
    } else if (p.mode === 'focus') {
      const cur = items[p.focusIdx];
      bodyHtml = `
        <div class="focus-nav-bar">
          <button class="btn btn-sm" id="pracPrevBtn" type="button" ${p.focusIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
          <span class="focus-counter">Câu ${p.focusIdx + 1} / ${items.length} <span style="font-weight:500;font-size:12.5px;color:var(--text-muted)">(Phím tắt: 1–4 chọn, Enter kiểm tra/tiếp, ← / → chuyển câu)</span></span>
          <button class="btn btn-primary btn-sm" id="pracNextBtn" type="button" ${p.focusIdx >= items.length - 1 ? 'disabled' : ''}>Câu tiếp →</button>
        </div>
        ${renderPracticeCard(cur, p.focusIdx + 1)}
      `;
    } else {
      bodyHtml = items.map((it, i) => renderPracticeCard(it, i + 1)).join('');
    }

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">Luyện Tập Chấm Tức Thì &amp; Kho ${ALL_ITEMS.length} Câu (${DB.mc.length + DB.tf.length * 4} ý hỏi)</h2>
            <p class="section-sub">${DB.mc.length} câu Trắc nghiệm 4 lựa chọn + ${DB.tf.length} câu Tư liệu Đúng/Sai (${DB.tf.length * 4} ý nhỏ) bám sát 100% SGK KNTT.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm ${p.mode === 'focus' ? 'btn-primary' : ''}" data-prac-mode="focus" type="button">Từng câu</button>
            <button class="btn btn-sm ${p.mode === 'list' ? 'btn-primary' : ''}" data-prac-mode="list" type="button">Danh sách</button>
            <button class="btn btn-sm" id="pracShuffleBtn" type="button">🔀 Trộn thứ tự</button>
          </div>
        </div>

        <div class="card filter-panel">
          <div class="filter-row">
            <button class="chip ${p.cat === 'all' ? 'active' : ''}" data-f-cat="all" type="button">Tất cả (${ALL_ITEMS.length})</button>
            ${DB.categories
              .map(
                (c) =>
                  `<button class="chip ${p.cat === c.id ? 'active' : ''}" data-f-cat="${c.id}" type="button">${esc(c.label)}</button>`
              )
              .join('')}
          </div>
          <div class="filter-row">
            <button class="chip ${p.kind === 'all' && !p.onlyTrap && !p.onlyWrong ? 'active' : ''}" data-f-kind="all" type="button">Mọi dạng</button>
            <button class="chip ${p.kind === 'mc' ? 'active' : ''}" data-f-kind="mc" type="button">Trắc nghiệm (${DB.mc.length})</button>
            <button class="chip ${p.kind === 'tf' ? 'active' : ''}" data-f-kind="tf" type="button">Đúng / Sai (${DB.tf.length})</button>
            <button class="chip ${p.onlyTrap ? 'active' : ''}" id="filterTrapBtn" type="button">⚠ Chỉ câu bẫy (${trapCount})</button>
            <button class="chip ${p.onlyWrong ? 'active' : ''}" id="filterWrongBtn" type="button">❌ Câu từng sai (${wrongCount})</button>
            <input class="search-input" id="pracSearchInput" type="search" value="${esc(p.query)}" placeholder="Tìm từ khóa (vd: 18/8, Bảo Đại, Quân lệnh, Đồng Nai...)" />
          </div>
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB 3 — FLASHCARD & TIMELINE MINIGAMES
  // =========================================================================
  function initMatchGame(roundIdx) {
    if (ui.games.matchTimerId) {
      clearInterval(ui.games.matchTimerId);
      ui.games.matchTimerId = null;
    }
    const g = ui.games;
    g.matchRound = roundIdx;
    // Slice 6 pairs from the 12 milestones (Round even: 0..5, odd: 6..11, random >1: random 6)
    let source;
    if (roundIdx % 3 === 0) source = DB.timeline.slice(6, 12); // Most tested Aug 18 -> Sep 2!
    else if (roundIdx % 3 === 1) source = DB.timeline.slice(0, 6); // Mar 9 -> Aug 17
    else source = shuffleArr(DB.timeline).slice(0, 6);

    const pairs = source.map((m, i) => ({ id: 'm-' + i, date: m.date, event: m.short }));
    g.matchPairs = pairs;
    g.matchLeft = shuffleArr(pairs);
    g.matchRight = shuffleArr(pairs);
    g.matchSelLeft = null;
    g.matchSelRight = null;
    g.matchMatchedIds = {};
    g.matchWrongPair = null;
    g.matchMistakes = 0;
    g.matchElapsed = 0;
    g.matchDone = false;

    g.matchTimerId = setInterval(() => {
      if (ui.tab !== 'games' || ui.games.sub !== 'match' || ui.games.matchDone) return;
      ui.games.matchElapsed += 1;
      const el = document.getElementById('matchTimerVal');
      if (el) el.textContent = formatTime(ui.games.matchElapsed);
    }, 1000);
  }

  function initChronoGame() {
    // Pick 5 distinct chronological milestones from DB.timeline
    const idxs = shuffleArr(DB.timeline.map((_, i) => i))
      .slice(0, 5)
      .sort((a, b) => a - b);
    const selected = idxs.map((origIdx, rank) => ({
      id: 'c-' + origIdx,
      rank,
      date: DB.timeline[origIdx].date,
      short: DB.timeline[origIdx].short,
    }));
    ui.games.chronoItems = selected;
    ui.games.chronoPool = shuffleArr(selected);
    ui.games.chronoPicked = [];
    ui.games.chronoChecked = false;
  }

  function renderGamesTab() {
    const g = ui.games;
    let content = '';

    if (g.sub === 'flashcard') {
      const fcById = Object.fromEntries(DB.flashcards.map((f) => [f.id, f]));
      const list = g.fcOrder
        .map((id) => fcById[id])
        .filter((f) => f && (g.fcCat === 'all' || f.cat === g.fcCat));
      if (g.fcIdx >= list.length) g.fcIdx = 0;
      const card = list[g.fcIdx];
      const masteredInList = list.filter((f) => store.fcMastered[f.id]).length;
      const cat = card ? CAT_MAP[card.cat] : null;

      content = `
        <div class="fc-stage">
          <div class="filter-row" style="justify-content:center;margin-bottom:12px;">
            <button class="chip ${g.fcCat === 'all' ? 'active' : ''}" data-fc-cat="all" type="button">Tất cả (${DB.flashcards.length})</button>
            ${DB.categories.map((c) => `<button class="chip ${g.fcCat === c.id ? 'active' : ''}" data-fc-cat="${c.id}" type="button">${esc(c.short)}</button>`).join('')}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;font-weight:700;color:var(--text-secondary);">
            <span>Thẻ ${g.fcIdx + 1} / ${list.length}</span>
            <span style="color:var(--success)">Đã thuộc: ${masteredInList} / ${list.length} thẻ</span>
          </div>
          <div class="bar-track" style="margin-top:6px;">
            <div class="bar-fill" style="width:${Math.round((masteredInList / Math.max(1, list.length)) * 100)}%;background:var(--success);"></div>
          </div>

          <div class="fc-card-wrap">
            <div class="fc-card ${g.fcFlipped ? 'flipped' : ''}" id="fcFlipBox">
              <div class="fc-face fc-front">
                <div style="display:flex;gap:8px;align-items:center;">
                  <span class="badge badge-red">${esc(cat.short)}</span>
                  ${store.fcMastered[card.id] ? '<span class="badge badge-green">✓ Đã thuộc</span>' : '<span class="badge badge-neutral">Chưa thuộc</span>'}
                </div>
                <div class="fc-q">${esc(card.front)}</div>
                <div class="fc-hint">Nhấn vào thẻ hoặc phím <strong>Space</strong> để lật đáp án</div>
              </div>
              <div class="fc-face fc-back">
                <span class="badge badge-gold">ĐÁP ÁN CHUẨN SGK KNTT</span>
                <div class="fc-a">${esc(card.back)}</div>
                <div class="fc-hint">Đánh giá mức độ ghi nhớ của bạn bên dưới ↓</div>
              </div>
            </div>
          </div>

          <div class="fc-controls">
            <button class="btn btn-sm" id="fcPrevBtn" type="button">← Trước</button>
            <button class="btn btn-soft-danger btn-sm" id="fcNeedReviewBtn" type="button">↻ Chưa thuộc (ôn tiếp)</button>
            <button class="btn btn-success btn-sm" id="fcMasterBtn" type="button">✓ Đã thuộc thẻ này</button>
            <button class="btn btn-sm" id="fcNextBtn" type="button">Tiếp →</button>
            <button class="btn btn-sm" id="fcShuffleBtn" type="button">🔀 Trộn thẻ</button>
          </div>
        </div>
      `;
    } else if (g.sub === 'match') {
      if (!g.matchPairs.length) initMatchGame(0);
      const matchedCount = Object.keys(g.matchMatchedIds).length;
      const roundLabel =
        g.matchRound % 3 === 0
          ? (activeLessonKey === 'bai8' ? 'Bộ 1: Giai đoạn 1972 → Đại thắng Xuân 1975' : 'Bộ 1: Cao trào Tổng khởi nghĩa (18/8 → 2/9)')
          : g.matchRound % 3 === 1
          ? (activeLessonKey === 'bai8' ? 'Bộ 2: Giơ-ne-vơ, Đồng khởi & 1961–1972' : 'Bộ 2: Chuẩn bị & Tân Trào (9/3 → 17/8)')
          : 'Bộ 3: Trộn ngẫu nhiên 6 mốc';

      content = `
        <div class="card" style="padding:20px;">
          <div class="section-header-row" style="margin-bottom:8px;">
            <div>
              <h3 style="margin:0;font-size:17px;">⚡ Ghép Cặp Mốc Thời Gian Siêu Tốc</h3>
              <p class="section-sub">${esc(roundLabel)} — Chọn 1 mốc bên trái rồi chọn sự kiện tương ứng bên phải.</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge badge-info">⏱ <span id="matchTimerVal">${formatTime(g.matchElapsed)}</span></span>
              <span class="badge badge-green">Khớp: ${matchedCount}/6</span>
              <span class="badge badge-red">Lỗi: ${g.matchMistakes}</span>
              ${store.bestMatchSec !== null ? `<span class="badge badge-gold">🏆 Kỷ lục: ${store.bestMatchSec}s</span>` : ''}
              <button class="btn btn-primary btn-sm" id="matchNewRoundBtn" type="button">↻ Đổi bộ mốc mới</button>
            </div>
          </div>

          ${
            g.matchDone
              ? `
            <div style="padding:18px;border-radius:12px;background:var(--success-soft);border:1px solid var(--success-border);text-align:center;margin:10px 0;">
              <h3 style="margin:0 0 6px 0;color:var(--success);">🎉 Xuất sắc! Bạn ghép xong 6/6 mốc trong ${g.matchElapsed} giây (${g.matchMistakes} lỗi)!</h3>
              <button class="btn btn-success btn-sm" id="matchNextSetBtn" type="button">Chơi tiếp bộ mốc kế tiếp →</button>
            </div>
          `
              : ''
          }

          <div class="match-board">
            <div class="match-col">
              <div class="match-col-hdr">Mốc thời gian</div>
              ${g.matchLeft
                .map((p) => {
                  const isM = !!g.matchMatchedIds[p.id];
                  const isSel = g.matchSelLeft === p.id;
                  const isBad = g.matchWrongPair && g.matchWrongPair.l === p.id;
                  return `<button class="match-tile ${isM ? 'matched' : isSel ? 'selected' : ''} ${isBad ? 'shake' : ''}" type="button" data-match-l="${p.id}" ${isM ? 'disabled' : ''}>📅 ${esc(p.date)}</button>`;
                })
                .join('')}
            </div>
            <div class="match-col">
              <div class="match-col-hdr">Sự kiện lịch sử tương ứng</div>
              ${g.matchRight
                .map((p) => {
                  const isM = !!g.matchMatchedIds[p.id];
                  const isSel = g.matchSelRight === p.id;
                  const isBad = g.matchWrongPair && g.matchWrongPair.r === p.id;
                  return `<button class="match-tile ${isM ? 'matched' : isSel ? 'selected' : ''} ${isBad ? 'shake' : ''}" type="button" data-match-r="${p.id}" ${isM ? 'disabled' : ''}>${esc(p.event)}</button>`;
                })
                .join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      if (!g.chronoItems.length) initChronoGame();
      const pickedSet = new Set(g.chronoPicked.map((x) => x.id));
      const slotsHtml = [0, 1, 2, 3, 4]
        .map((i) => {
          const item = g.chronoPicked[i];
          const ok = g.chronoChecked && item && item.rank === i;
          const bad = g.chronoChecked && item && item.rank !== i;
          return `
            <div class="chrono-slot ${item ? 'filled' : ''} ${ok ? 'ok' : bad ? 'bad' : ''}">
              <span class="chrono-num">${i + 1}</span>
              ${
                item
                  ? `<div style="flex:1;font-weight:600;font-size:14px;">${esc(item.short)} ${g.chronoChecked ? `<span class="badge ${ok ? 'badge-green' : 'badge-red'}" style="margin-left:6px;">${esc(item.date)}</span>` : ''}</div>
                     ${!g.chronoChecked ? `<button class="btn btn-sm" data-chrono-remove="${item.id}" type="button">Bỏ</button>` : ''}`
                  : `<span style="color:var(--text-muted);font-size:13.5px;">Chọn sự kiện thứ ${i + 1} từ cột bên trái...</span>`
              }
            </div>
          `;
        })
        .join('');

      const rightCount = g.chronoChecked ? g.chronoPicked.filter((x, i) => x.rank === i).length : 0;

      content = `
        <div class="card" style="padding:20px;">
          <div class="section-header-row">
            <div>
              <h3 style="margin:0;font-size:17px;">🧭 Xếp Thứ Tự Lịch Sử (Từ Sớm → Muộn)</h3>
              <p class="section-sub">Nhấn lần lượt 5 sự kiện theo đúng trình tự thời gian từ sớm nhất đến muộn nhất.</p>
            </div>
            <div style="display:flex;gap:8px;">
              ${!g.chronoChecked ? `<button class="btn btn-primary btn-sm" id="chronoCheckBtn" type="button" ${g.chronoPicked.length < 5 ? 'disabled' : ''}>Kiểm tra thứ tự (${g.chronoPicked.length}/5)</button>` : ''}
              <button class="btn btn-sm" id="chronoNewBtn" type="button">↻ Bộ 5 sự kiện mới</button>
            </div>
          </div>

          ${
            g.chronoChecked
              ? `<div style="padding:12px 16px;border-radius:10px;margin-bottom:12px;background:${rightCount === 5 ? 'var(--success-soft)' : 'var(--gold-soft)'};border:1px solid ${rightCount === 5 ? 'var(--success-border)' : 'var(--gold-border)'};font-weight:700;">
                  ${rightCount === 5 ? '🎉 Đúng tuyệt đối 5/5 vị trí! Bạn đã thuộc làu mạch diễn biến!' : `Bạn xếp đúng ${rightCount}/5 vị trí. Thứ tự chuẩn: ${g.chronoItems.map((x) => `${x.date} (${x.short})`).join(' → ')}`}
                </div>`
              : ''
          }

          <div class="chrono-grid">
            <div>
              <div class="match-col-hdr" style="margin-bottom:8px;">5 sự kiện đang bị xáo trộn</div>
              <div class="match-col">
                ${g.chronoPool
                  .map((item) => {
                    const used = pickedSet.has(item.id);
                    return `<button class="match-tile ${used ? 'matched' : ''}" type="button" data-chrono-pick="${item.id}" ${used || g.chronoChecked ? 'disabled' : ''}>${esc(item.short)}</button>`;
                  })
                  .join('')}
              </div>
            </div>
            <div>
              <div class="match-col-hdr" style="margin-bottom:8px;">Trình tự của bạn (Sớm → Muộn)</div>
              ${slotsHtml}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">Flashcard Lật Thẻ &amp; Game Học Nhanh Mốc Thời Gian</h2>
            <p class="section-sub">Ghi nhớ sạch toàn bộ mốc sự kiện và từ khóa ăn điểm chỉ trong 5 phút!</p>
          </div>
        </div>
        <div class="subtabs">
          <button class="subtab-btn ${g.sub === 'flashcard' ? 'active' : ''}" data-game-sub="flashcard" type="button">🃏 Flashcard (${DB.flashcards.length} thẻ)</button>
          <button class="subtab-btn ${g.sub === 'match' ? 'active' : ''}" data-game-sub="match" type="button">⚡ Ghép Cặp Mốc Thời Gian</button>
          <button class="subtab-btn ${g.sub === 'chrono' ? 'active' : ''}" data-game-sub="chrono" type="button">🧭 Xếp Thứ Tự Lịch Sử</button>
        </div>
        ${content}
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB 4 — THEORY, INTERACTIVE TIMELINE, 10 TRAPS & SOURCES
  // =========================================================================
  function renderTheoryTab() {
    const t = ui.theory;
    const activeTl = DB.timeline[t.activeTlIdx] || DB.timeline[0];

    const tlNodes = DB.timeline
      .map(
        (m, i) => `
      <button class="tl-node ${i === t.activeTlIdx ? 'active' : ''}" type="button" data-tl-idx="${i}">
        <div class="tl-date">${esc(m.date)}</div>
        <div class="tl-short">${esc(m.short)}</div>
      </button>
    `
      )
      .join('');

    const theoryHtml = DB.theory
      .map(
        (sec) => `
      <section class="card theory-card">
        <div class="theory-card-hdr">
          <span class="theory-num">${esc(sec.num)}</span>
          <div>
            <h3 style="margin:0;font-size:17.5px;">${esc(sec.title)}</h3>
            <p class="section-sub">${esc(sec.subtitle)}</p>
          </div>
        </div>
        ${sec.blocks
          .map(
            (b) => `
          <div class="theory-sub">
            <h4>${esc(b.heading)}</h4>
            <ul>${b.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
          </div>
        `
          )
          .join('')}
      </section>
    `
      )
      .join('');

    const trapsHtml = DB.traps
      .map((tr) => {
        const masked = t.hideTraps && !t.revealedTraps[tr.num];
        return `
          <article class="card trap-card">
            <div class="trap-title"><span class="badge badge-gold">Bẫy ${tr.num}</span> ${esc(tr.title)}</div>
            <div class="trap-wrong"><strong>✗ Dễ dính bẫy:</strong> ${esc(tr.wrong)}</div>
            <div class="trap-right ${masked ? 'masked' : ''}" data-reveal-trap="${tr.num}" title="${masked ? 'Nhấn để mở đáp án chuẩn SGK' : ''}">
              <strong>✓ Chuẩn SGK KNTT:</strong> ${esc(tr.right)}
            </div>
            <div class="trap-why ${masked ? 'masked' : ''}" data-reveal-trap="${tr.num}" style="${masked ? 'filter:blur(6px);user-select:none;cursor:pointer;' : ''}">${esc(tr.why)}</div>
          </article>
        `;
      })
      .join('');

    const sourcesHtml = DB.sources
      .map(
        (s) => `
      <article class="card" style="padding:18px 20px;margin-bottom:12px;">
        <div style="font-weight:800;color:var(--info);margin-bottom:4px;">${esc(s.title)} <span style="font-weight:500;color:var(--text-muted);font-size:13px;">— ${esc(s.meta)}</span></div>
        <div class="passage-box" style="margin:8px 0;">${esc(s.quote)}</div>
        <div style="font-size:13.8px;"><strong>Trọng tâm ra đề Đúng/Sai:</strong> ${esc(s.takeaway)}</div>
      </article>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">Trục Thời Gian Tương Tác (${DB.timeline.length} Mốc Sống Còn)</h2>
            <p class="section-sub">Nhấn vào từng mốc ngày để xem diễn biến chi tiết &amp; cảnh báo bẫy đi kèm.</p>
          </div>
        </div>

        <div class="timeline-strip">${tlNodes}</div>

        <div class="card tl-detail-card">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="badge badge-red">${esc(activeTl.date)}</span>
            <span class="badge badge-gold">${esc(activeTl.tag)}</span>
            <strong style="font-size:16.5px;">${esc(activeTl.short)}</strong>
          </div>
          <p style="margin:0 0 10px 0;">${esc(activeTl.detail)}</p>
          <div class="exp-tip" style="margin-top:0;">⚠ Cảnh báo bẫy mốc này: ${esc(activeTl.trap)}</div>
        </div>

        <div class="section-header-row" style="margin-top:26px;">
          <div>
            <h2 class="section-title">⚠ ${DB.traps.length} Bẫy Kinh Điển Cần Tránh</h2>
            <p class="section-sub">Bật chế độ che đáp án để tự nhẩm lại trước khi nhấn mở kiểm tra trí nhớ!</p>
          </div>
          <label class="toggle-label">
            <input type="checkbox" id="hideTrapsToggle" ${t.hideTraps ? 'checked' : ''} />
            <span>Che đáp án chuẩn SGK để tự ôn</span>
          </label>
        </div>
        <div class="traps-grid">${trapsHtml}</div>

        ${Array.isArray(DB.essays) && DB.essays.length ? `
          <h2 class="section-title" style="margin:24px 0 12px 0;">✍️ 4 Câu Tự Luận Trọng Tâm Đề Cương 12A5 (3,0 điểm — Bài 6)</h2>
          <div style="display:grid;gap:12px;margin-bottom:18px;">
            ${DB.essays.map((es) => `
              <article class="card" style="padding:16px 20px;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                  <span class="badge badge-red">Tự luận • Câu ${es.num}</span>
                  <span class="badge badge-gold">${esc(es.level)} • ${es.points.toFixed(1).replace('.', ',')} điểm</span>
                </div>
                <h3 style="margin:0 0 8px 0;font-size:15.5px;">${esc(es.question)}</h3>
                <ul style="margin:0 0 8px 18px;line-height:1.6;">
                  ${es.outline.map((line) => `<li>${esc(line)}</li>`).join('')}
                </ul>
                <div class="exp-tip" style="margin-top:0;">💡 Mẹo nhớ &amp; ăn trọn điểm: ${esc(es.tips)}</div>
              </article>
            `).join('')}
          </div>
        ` : ''}

        <h2 class="section-title" style="margin:24px 0 12px 0;">📖 Lý Thuyết Trọng Tâm — ${esc(DB.meta.lesson_title)}</h2>
        ${theoryHtml}

        <h2 class="section-title" style="margin:24px 0 12px 0;">📜 ${DB.sources.length} Đoạn Tư Liệu Vàng Hay Ra Phần Đúng / Sai</h2>
        ${sourcesHtml}
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB ESSAY — INTERACTIVE AUTO-GRADER & MEMORIZATION STUDIO
  // =========================================================================
  function renderEssayTab() {
    const essays = Array.isArray(DB.essays) ? DB.essays : [];
    const G = window.SU12_ESSAY_GRADER;
    if (!essays.length || !G) {
      return '<div class="container"><div class="card" style="padding:24px;">Chưa có dữ liệu Tự luận cho mục này.</div></div>';
    }
    const active = essays.find((e) => e.id === ui.essay.activeId) || essays[0];
    ui.essay.activeId = active.id;

    const draft = essayDrafts[active.id] || '';
    const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    const res = ui.essay.graded[active.id] || null;
    const showHint = !!ui.essay.showHint[active.id];
    const showModel = !!ui.essay.showModel[active.id];

    const tabsHtml = essays
      .map((es) => {
        const g = ui.essay.graded[es.id];
        const hasDraft = !!(essayDrafts[es.id] && essayDrafts[es.id].trim());
        const badge = g
          ? `<span class="badge ${g.score >= g.maxPoints * 0.9 && g.criticalCount === 0 ? 'badge-green' : g.criticalCount > 0 ? 'badge-red' : 'badge-gold'}">${g.score.toFixed(2).replace(/\.00$/, '.0').replace('.', ',')}/${es.points.toFixed(1).replace('.', ',')}đ</span>`
          : hasDraft
            ? '<span class="badge badge-info">Có nháp</span>'
            : `<span class="badge badge-neutral">${es.points.toFixed(1).replace('.', ',')}đ</span>`;
        return `
          <button class="essay-pill ${es.id === active.id ? 'active' : ''}" type="button" data-es-pick="${es.id}">
            <span>Câu ${es.num} • ${esc(es.level)}</span>
            ${badge}
          </button>
        `;
      })
      .join('');

    let gradingHtml = '';
    if (res) {
      const pct = Math.min(100, Math.round((res.score / res.maxPoints) * 100));
      const fixableErrs = res.errors.filter((e) => e.fix !== null).length;
      const missingOrPartial = res.criteriaResults.filter((c) => c.status !== 'full').length;
      const scoreFmt = res.score.toFixed(2).replace(/\.00$/, '.0').replace('.', ',');
      const maxFmt = res.maxPoints.toFixed(1).replace('.', ',');

      const linesHtml = res.lineAnalysis
        .filter((ln) => !ln.isEmpty)
        .map((ln) => {
          let lineContent = esc(ln.text);
          if (ln.errors.length) {
            const relErrs = ln.errors.slice().sort((a, b) => a.start - b.start);
            let out = '';
            let pos = 0;
            relErrs.forEach((er) => {
              const rs = Math.max(0, er.start - ln.start);
              const re = Math.min(ln.text.length, er.end - ln.start);
              if (rs < pos) return;
              out += esc(ln.text.slice(pos, rs));
              const cls = er.severity === 'error' ? 'is-err' : 'is-warn';
              const fixTxt = er.fix ? ` → ${esc(er.fix)} ✅` : '';
              out += `<mark class="essay-hl ${cls}">${esc(ln.text.slice(rs, re))}<span class="essay-hl-tag">${fixTxt}</span></mark>`;
              pos = re;
            });
            out += esc(ln.text.slice(pos));
            lineContent = out;
          }

          const errNotes = ln.errors
            .map(
              (er) =>
                `<div class="essay-err-note ${er.severity === 'error' ? 'is-err' : 'is-warn'}">
                  <strong>${er.severity === 'error' ? '🔴' : '🟠'} ${esc(er.title)}</strong> ${esc(er.note).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}
                </div>`
            )
            .join('');

          const okTags = ln.matchedIds.length
            ? `<span class="badge badge-green">✓ Chạm ${ln.matchedIds.length} ý ăn điểm</span>`
            : '';

          return `
            <div class="essay-line-card ${ln.errors.length ? 'has-err' : ''}">
              <div class="essay-line-head">
                <span class="essay-line-num">Dòng ${ln.index + 1}</span>
                ${ln.errors.length ? `<span class="badge badge-red">${ln.errors.length} lỗi cần sửa</span>` : okTags}
              </div>
              <div class="essay-line-body">${lineContent}</div>
              ${errNotes}
            </div>
          `;
        })
        .join('');

      const slotsHtml = res.insertionSlots.length
        ? `
          <div class="essay-slots-wrap">
            <div style="font-weight:800;font-size:13px;margin-bottom:6px;">📌 Gợi ý chèn các ý còn thiếu / chưa đủ để đạt trọn ${maxFmt} điểm:</div>
            ${res.insertionSlots
              .map(
                (sl) => `
              <div class="essay-insert-slot">
                <div class="essay-slot-head">
                  <span class="badge ${sl.status === 'partial' ? 'badge-gold' : 'badge-red'}">${sl.status === 'partial' ? 'Còn sơ sài' : 'Còn thiếu'}</span>
                  <span style="font-weight:700;font-size:13px;">${esc(sl.title)}</span>
                </div>
                <div class="essay-slot-text">${esc(sl.modelLine)}</div>
                <button class="btn btn-sm btn-primary" type="button" data-es-insert="${sl.criterionId}">+ Chèn ý này vào bài</button>
              </div>
            `
              )
              .join('')}
          </div>
        `
        : '';

      const rubricHtml = res.criteriaResults
        .map((cr) => {
          const icon = cr.status === 'full' ? '✓' : cr.status === 'partial' ? '⚠' : '✗';
          const cls = cr.status === 'full' ? 'is-full' : cr.status === 'partial' ? 'is-part' : 'is-miss';
          const earnFmt = cr.earned.toFixed(2).replace(/\.00$/, '.0').replace('.', ',');
          const ptFmt = cr.points.toFixed(2).replace(/\.00$/, '.0').replace('.', ',');
          return `
            <div class="essay-rubric-row ${cls}">
              <div class="essay-rubric-main">
                <div style="font-weight:700;font-size:13.8px;">${icon} ${esc(cr.title)}</div>
                <div style="font-size:12.6px;color:var(--text-secondary);margin-top:2px;">💡 ${esc(cr.hint)}</div>
              </div>
              <div class="essay-rubric-right">
                <span class="badge ${cr.status === 'full' ? 'badge-green' : cr.status === 'partial' ? 'badge-gold' : 'badge-red'}">${earnFmt}/${ptFmt}đ</span>
                ${cr.status !== 'full' ? `<button class="btn btn-sm" type="button" data-es-insert="${cr.id}">+ Chèn</button>` : ''}
              </div>
            </div>
          `;
        })
        .join('');

      gradingHtml = `
        <div class="card essay-score-card">
          <div class="essay-score-top">
            <div>
              <span class="badge ${res.score >= res.maxPoints * 0.85 && res.criticalCount === 0 ? 'badge-green' : res.criticalCount > 0 ? 'badge-red' : 'badge-gold'}" style="font-size:13px;padding:5px 11px;">
                ${scoreFmt} / ${maxFmt} điểm ước tính (${res.score10.toFixed(1).replace('.', ',')}/10)
              </span>
              <span class="essay-verdict">${esc(res.verdict)}</span>
            </div>
            <div class="essay-counts">
              <span style="color:var(--success)">✓ ${res.fullCount} đủ ý</span>
              <span style="color:var(--gold)">⚠ ${res.partialCount} sơ sài</span>
              <span style="color:var(--danger)">✗ ${res.missingCount} thiếu</span>
              ${res.errors.length ? `<span style="color:var(--danger)">🔴 ${res.errors.length} lỗi câu chữ</span>` : ''}
            </div>
          </div>
          <div class="bar-track" style="height:10px;margin:10px 0 12px 0;">
            <div class="bar-fill" style="width:${pct}%;background:${pct >= 85 && res.criticalCount === 0 ? 'var(--success)' : pct >= 55 ? 'var(--gold)' : 'var(--danger)'}"></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            ${fixableErrs > 0 ? `<button class="btn btn-primary btn-sm" type="button" id="esFixAllBtn">🔧 Sửa tất cả ${fixableErrs} lỗi câu chữ</button>` : ''}
            ${res.missingCount > 0 ? `<button class="btn btn-gold btn-sm" type="button" id="esInsertAllBtn">🧩 Bổ sung tất cả ${res.missingCount} ý thiếu</button>` : ''}
            ${missingOrPartial === 0 && res.errors.length === 0 ? '<span class="badge badge-green">🎉 Không phát hiện lỗi kiến thức hay thiếu ý nào!</span>' : ''}
          </div>

          ${linesHtml ? `<h4 class="essay-subhead">📝 Soi trực tiếp từng dòng &amp; vị trí chèn ý đúng</h4><div class="essay-lines-wrap">${linesHtml}</div>` : ''}
          ${slotsHtml}
          <h4 class="essay-subhead" style="margin-top:16px;">📋 Bảng chấm từng ý ăn điểm (${res.fullCount}/${res.totalCriteria} ý đủ)</h4>
          <div class="essay-rubric-list">${rubricHtml}</div>
        </div>
      `;
    }

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">✍️ Luyện 4 Câu Tự Luận Bài 6 (Chấm Ý Tự Động &amp; Sửa Lỗi)</h2>
            <p class="section-sub">Tự gõ lại bằng lời của bạn — máy tự nhận diện ý đủ/thiếu, bắt lỗi năm tháng &amp; thuật ngữ lịch sử, cho chèn ý đúng vị trí để học thuộc siêu nhanh!</p>
          </div>
        </div>

        <div class="essay-tabs">${tabsHtml}</div>

        <div class="card q-card" style="padding:20px;">
          <div class="q-card-head">
            <div class="q-badges">
              <span class="badge badge-red">Tự luận • Câu ${active.num}</span>
              <span class="badge badge-gold">${esc(active.level)} • ${active.points.toFixed(1).replace('.', ',')} điểm</span>
              <span class="badge badge-neutral" id="esAutosaveBadge">💾 Tự lưu nháp • ${words} từ</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button class="btn btn-sm" type="button" id="esHintToggleBtn">${showHint ? 'Ẩn gợi ý' : '💡 Gợi ý từ khóa'}</button>
              <button class="btn btn-sm" type="button" id="esModelToggleBtn">${showModel ? 'Ẩn đáp án mẫu' : '📖 Đáp án mẫu Đề cương'}</button>
            </div>
          </div>
          <p class="q-stem" style="font-size:16px;font-weight:700;">${esc(active.question)}</p>

          ${showHint ? `<div class="exp-tip" style="margin:0 0 12px 0;">🔑 Công thức nhớ nhanh (chưa lộ đáp án): <strong>${esc(G.getKeywordHint(active.id))}</strong></div>` : ''}
          ${showModel ? `
            <div class="essay-model-box">
              <div style="font-weight:800;margin-bottom:4px;color:var(--success);">📖 Đáp án chuẩn Đề cương 12A5 (${active.points.toFixed(1).replace('.', ',')} điểm):</div>
              <ul style="margin:4px 0 6px 18px;line-height:1.6;">
                ${active.outline.map((l) => `<li>${esc(l)}</li>`).join('')}
              </ul>
              <div style="font-size:12.8px;color:var(--text-secondary);">💡 ${esc(active.tips)}</div>
            </div>
          ` : ''}

          <textarea id="esDraftInput" class="essay-textarea" rows="7" placeholder="Gõ câu trả lời của bạn tại đây (có thể gạch từng dòng, gõ tắt ko/dc/cmt8 máy vẫn hiểu để chấm ý, rồi cảnh báo khi đi thi viết giấy)...">${esc(draft)}</textarea>

          <div class="essay-action-bar">
            <button class="btn btn-primary" type="button" id="esGradeBtn">🔍 Kiểm tra &amp; Sửa lỗi câu chữ</button>
            <button class="btn btn-gold" type="button" id="esFillMissingBtn">✨ Chèn ý còn thiếu</button>
            <button class="btn btn-soft-danger" type="button" id="esClearBtn">🗑 Xóa nháp</button>
          </div>
        </div>

        ${gradingHtml}
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB 5 — STATS & WRONG BANK
  // =========================================================================
  function renderStatsTab() {
    const cfg = LESSONS[activeLessonKey];
    const masteredCount = Object.keys(store.mastered).length;
    const wrongIds = Object.keys(store.wrong);
    const pct = Math.round((masteredCount / ALL_ITEMS.length) * 100);

    const catBars = DB.categories
      .map((c) => {
        const items = ALL_ITEMS.filter((it) => it.cat === c.id);
        const done = items.filter((it) => store.mastered[it.id]).length;
        const p = Math.round((done / items.length) * 100);
        return `
          <div>
            <div class="cat-bar-top">
              <span>${esc(c.label)}</span>
              <span>${done}/${items.length} (${p}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${p}%;background:${c.color}"></div></div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">Tiến Độ Ôn Thi &amp; Kho Câu Hay Sai</h2>
            <p class="section-sub">Dữ liệu lưu tự động trên trình duyệt của bạn.</p>
          </div>
          <button class="btn btn-soft-danger btn-sm" id="resetAllProgressBtn" type="button">Xóa toàn bộ tiến độ</button>
        </div>

        <div class="card result-hero">
          <div class="score-circle" style="--pct:${pct}">
            <div class="score-circle-inner">
              <div class="score-num">${pct}%</div>
              <div class="score-max">đã nắm chắc</div>
            </div>
          </div>
          <div style="width:100%">
            <h3 style="margin:0 0 8px 0;">Mức độ sẵn sàng ${cfg.isCk1 ? 'thi Cuối HK1 (45 phút)' : 'kiểm tra 15 phút ngày mai'}</h3>
            <div class="result-breakdown">
              <div class="rb-box"><div class="rb-val">${masteredCount} / ${ALL_ITEMS.length}</div><div class="rb-lbl">Câu đã làm đúng</div></div>
              <div class="rb-box"><div class="rb-val" style="color:var(--danger)">${wrongIds.length} câu</div><div class="rb-lbl">Câu từng làm sai</div></div>
              <div class="rb-box"><div class="rb-val">${store.history.length} lượt</div><div class="rb-lbl">Số đề ${cfg.durationMin} phút đã thi</div></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${wrongIds.length > 0 ? `<button class="btn btn-primary btn-sm" id="statsDrillWrongBtn" type="button">🔥 Xử gọn ${wrongIds.length} câu từng sai ngay</button>` : '<span class="badge badge-green">✓ Hiện không có câu sai tồn đọng!</span>'}
            </div>
            <div class="cat-bars">${catBars}</div>
          </div>
        </div>

        <div class="card" style="padding:20px;">
          <h3 style="margin:0 0 12px 0;font-size:16.5px;">Toàn bộ lịch sử thi thử ${cfg.durationMin} phút (${store.history.length})</h3>
          ${
            store.history.length
              ? `
            <div style="overflow-x:auto;">
              <table class="history-table">
                <thead><tr><th>#</th><th>Đề thi</th><th>Điểm</th><th>Phần I</th><th>Phần II</th><th>Thời gian</th><th>Thời điểm</th></tr></thead>
                <tbody>
                  ${store.history
                    .map((h, idx) => {
                      const maxS = h.maxScore || cfg.maxObjScore;
                      const pctS = h.score / maxS;
                      return `
                    <tr>
                      <td>${idx + 1}</td>
                      <td><strong>${esc(h.code)}</strong> — ${esc(h.name)}</td>
                      <td><span class="badge ${pctS >= 0.85 ? 'badge-green' : pctS >= 0.65 ? 'badge-gold' : 'badge-red'}">${h.score.toFixed(2)} / ${maxS}</span></td>
                      <td>${h.mcRight}/${h.mcTotal || (cfg.isCk1 ? 20 : 12)}</td>
                      <td>${h.tfRightItems}/${h.tfTotalItems || 8} ý</td>
                      <td>${formatTime(h.elapsedSec)}</td>
                      <td style="color:var(--text-muted)">${esc(h.dateStr)}</td>
                    </tr>
                  `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          `
              : `<p style="color:var(--text-muted);margin:0;">Bạn chưa hoàn thành bài thi thử ${cfg.durationMin} phút nào. Chuyển sang mục <strong>Thi thử ${cfg.durationMin}p</strong> để bắt đầu nhé!</p>`
          }
        </div>
      </div>
    `;
  }

  // =========================================================================
  // RENDER: TAB VIDEO — EZ SỬ DOCUMENTARY / 3D CARTOON CINEMA PLAYER
  // =========================================================================
  function getActiveVideoInfo() {
    if (activeLessonKey === 'bai8') {
      const base = window.SU12_B8_VIDEO || {
        file: 'Video_3D_Hoat_Hinh_EZ_Su_Bai_8_Khang_Chien_Chong_My_1954_1975.mp4',
        duration: 0,
        resolution: 'HD 720p • 30fps • 3D',
        chapters: [],
      };
      return {
        ...base,
        title: '🎞️ Phim Tư Liệu Lịch Sử × Bản Đồ Chiến Dịch — Bài 8 (1954–1975)',
        subtitle: '23 ảnh tư liệu lịch sử thật • Bản đồ chiến dịch 2D (có Hoàng Sa & Trường Sa) • 100% giọng nam chuẩn studio • 12 chương trọng tâm ôn thi TN THPT!',
        resBadge: base.resolution || 'HD 720p • 30fps • Tư Liệu',
      };
    }
    const base = window.SU12_B6_VIDEO || {
      file: 'Video_Mo_Phong_EZ_Su_Bai_6_Cach_Mang_Thang_Tam_1945.mp4',
      duration: 0,
      chapters: [],
    };
    return {
      ...base,
      title: '🎬 Video Mô Phỏng Thực Tế — Phong Cách EZ Sử',
      subtitle: 'Tư liệu ảnh lịch sử 1945 chân thật • Bản đồ Việt Nam 15 ngày động • Giọng đọc truyền cảm • Nhạc giao hưởng & Phụ đề đánh dấu từ khóa vàng.',
      resBadge: 'HD 720p',
    };
  }

  function renderVideoTab() {
    const vInfo = getActiveVideoInfo();
    const chapsHtml = vInfo.chapters
      .map(
        (ch, idx) => `
      <button class="chapter-item ${idx === 0 ? 'active' : ''}" type="button" data-vid-seek="${ch.time}" data-chap-idx="${idx}">
        <span class="chap-ts">${formatTime(ch.time)}</span>
        <div>
          <div class="chap-lbl">${esc(ch.label)}</div>
          <div class="chap-dt">${esc(ch.date)} • ${esc(ch.headline)}</div>
        </div>
      </button>
    `
      )
      .join('');

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">${esc(vInfo.title)}</h2>
            <p class="section-sub">${esc(vInfo.subtitle)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-sm" href="${esc(vInfo.file)}" download>⬇ Tải video MP4</a>
            <button class="btn btn-primary btn-sm" id="videoGoExamBtn" type="button">⚡ Xem xong → Làm Đề 01</button>
          </div>
        </div>

        <div class="video-layout">
          <div class="card video-stage">
            <video id="ezVideoPlayer" class="video-el" controls playsinline preload="metadata" src="${esc(vInfo.file)}">
              Trình duyệt không hỗ trợ phát video MP4 trực tiếp. Hãy mở file <strong>${esc(vInfo.file)}</strong> trong thư mục.
            </video>
            <div class="video-bar">
              <div>
                <span class="badge badge-gold">${esc(vInfo.resBadge)} • ${formatTime(vInfo.duration)}</span>
                <span style="font-size:13px;color:#d6d3d1;margin-left:8px;">Mẹo: xem 1 lần ở 1.0x rồi xem lướt lại ở 1.25x trước khi ngủ!</span>
              </div>
              <div class="speed-group">
                <span style="font-size:12px;color:#a8a29e;">Tốc độ:</span>
                <button class="speed-btn" data-vid-speed="0.85" type="button">0.85x</button>
                <button class="speed-btn active" data-vid-speed="1" type="button">1.0x</button>
                <button class="speed-btn" data-vid-speed="1.25" type="button">1.25x</button>
                <button class="speed-btn" data-vid-speed="1.5" type="button">1.5x</button>
              </div>
            </div>
          </div>

          <aside class="card chapter-panel">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h3 style="margin:0;font-size:15.5px;">Mục lục từng phân cảnh (${vInfo.chapters.length})</h3>
              <span class="badge badge-red">Nhấn để tua</span>
            </div>
            <div class="chapter-list" id="videoChapterList">${chapsHtml}</div>
          </aside>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Master Render & Event Binding
  // =========================================================================
  function render() {
    const main = document.getElementById('mainContent');
    if (ui.tab === 'exam') main.innerHTML = renderExamTab();
    else if (ui.tab === 'video') main.innerHTML = renderVideoTab();
    else if (ui.tab === 'practice') main.innerHTML = renderPracticeTab();
    else if (ui.tab === 'essay') main.innerHTML = renderEssayTab();
    else if (ui.tab === 'games') main.innerHTML = renderGamesTab();
    else if (ui.tab === 'theory') main.innerHTML = renderTheoryTab();
    else if (ui.tab === 'stats') main.innerHTML = renderStatsTab();
    bindViewEvents();
  }

  function bindViewEvents() {
    const main = document.getElementById('mainContent');

    // Exam Hub
    main.querySelectorAll('[data-start-exam]').forEach((btn) =>
      btn.addEventListener('click', () => startCuratedExam(btn.dataset.startExam))
    );
    const randBtn = main.querySelector('#startRandomExamBtn');
    if (randBtn) randBtn.addEventListener('click', startRandomExam);
    const heroVideo = main.querySelector('#heroQuickVideo');
    if (heroVideo) heroVideo.addEventListener('click', () => setTab('video'));
    const heroQuick = main.querySelector('#heroQuickExam');
    if (heroQuick) heroQuick.addEventListener('click', () => startCuratedExam(DB.exams[0].id));

    // Video Tab Events
    if (ui.tab === 'video') {
      const vid = main.querySelector('#ezVideoPlayer');
      const vInfo = getActiveVideoInfo();
      const goEx = main.querySelector('#videoGoExamBtn');
      if (goEx) goEx.addEventListener('click', () => startCuratedExam(DB.exams[0].id));
      main.querySelectorAll('[data-vid-seek]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!vid) return;
          vid.currentTime = Number(btn.dataset.vidSeek);
          vid.play().catch(() => {});
        });
      });
      main.querySelectorAll('[data-vid-speed]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!vid) return;
          vid.playbackRate = Number(btn.dataset.vidSpeed);
          main.querySelectorAll('[data-vid-speed]').forEach((b) => b.classList.toggle('active', b === btn));
        });
      });
      if (vid && vInfo.chapters.length) {
        vid.addEventListener('timeupdate', () => {
          const cur = vid.currentTime;
          let activeIdx = 0;
          for (let i = 0; i < vInfo.chapters.length; i++) {
            if (cur >= vInfo.chapters[i].time - 0.25) activeIdx = i;
          }
          main.querySelectorAll('.chapter-item').forEach((el) => {
            el.classList.toggle('active', Number(el.dataset.chapIdx) === activeIdx);
          });
        });
      }
    }
    const heroTheory = main.querySelector('#heroQuickTheory');
    if (heroTheory) {
      heroTheory.addEventListener('click', () =>
        setTab(LESSONS[activeLessonKey].isCk1 ? 'essay' : 'theory')
      );
    }
    const heroWrong = main.querySelector('#heroDrillWrong');
    if (heroWrong) heroWrong.addEventListener('click', () => drillWrongIds(Object.keys(store.wrong)));
    const goStats = main.querySelector('#goStatsBtn');
    if (goStats) goStats.addEventListener('click', () => setTab('stats'));
    const shufToggle = main.querySelector('#shuffleExamToggle');
    if (shufToggle) {
      shufToggle.addEventListener('change', (e) => {
        ui.shuffleExam = e.target.checked;
      });
    }

    // Active Exam Events
    if (ui.tab === 'exam' && ui.examSession) {
      const ses = ui.examSession;
      main.querySelectorAll('[data-exam-mc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (ses.submitted) return;
          ses.answersMc[btn.dataset.examMc] = Number(btn.dataset.opt);
          render();
        });
      });
      main.querySelectorAll('[data-exam-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (ses.submitted) return;
          const tid = btn.dataset.examTf;
          ses.answersTf[tid] = ses.answersTf[tid] || {};
          ses.answersTf[tid][btn.dataset.key] = btn.dataset.val === 'true';
          render();
        });
      });
      main.querySelectorAll('[data-flag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.flag;
          ses.flags[id] = !ses.flags[id];
          render();
        });
      });
      main.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = document.getElementById(btn.dataset.jump);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      const pauseBtn = main.querySelector('#pauseExamBtn');
      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          ses.paused = !ses.paused;
          if (ses.paused && ses.timerId) {
            clearInterval(ses.timerId);
            ses.timerId = null;
            toast('Đã tạm dừng đồng hồ.');
          } else {
            startExamTimer();
            toast('Tiếp tục đếm giờ!');
          }
          render();
        });
      }
      ['#submitExamBtn', '#submitExamSideBtn'].forEach((sel) => {
        const b = main.querySelector(sel);
        if (b) b.addEventListener('click', requestSubmitExam);
      });
      const cancelBtn = main.querySelector('#cancelExamBtn');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          openModal('Thoát bài thi?', '<p>Bạn có chắc muốn hủy bài thi thử hiện tại để quay về chọn đề khác?</p>', [
            { label: 'Tiếp tục làm bài', cls: 'btn-primary' },
            {
              label: 'Thoát đề',
              cls: 'btn-soft-danger',
              onClick: () => {
                stopAllTimers();
                ui.examSession = null;
                render();
              },
            },
          ]);
        });
      }
      ['#exitExamBtn', '#exitExamBtnTop'].forEach((sel) => {
        const b = main.querySelector(sel);
        if (b) {
          b.addEventListener('click', () => {
            ui.examSession = null;
            render();
          });
        }
      });
      const retake = main.querySelector('#retakeExamBtn');
      if (retake) {
        retake.addEventListener('click', () => {
          if (ses.examId.startsWith('random-')) startRandomExam();
          else startCuratedExam(ses.examId);
        });
      }
      const toggleRev = main.querySelector('#toggleReviewWrongBtn');
      if (toggleRev) {
        toggleRev.addEventListener('click', () => {
          ses.reviewFilter = ses.reviewFilter === 'wrong' ? 'all' : 'wrong';
          render();
        });
      }
      const drillBtn = main.querySelector('#drillExamWrongBtn');
      if (drillBtn && ses.result) {
        drillBtn.addEventListener('click', () => drillWrongIds(ses.result.wrongIds));
      }
    }

    // Practice Tab Events
    if (ui.tab === 'practice') {
      const p = ui.practice;
      main.querySelectorAll('[data-prac-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          p.mode = b.dataset.pracMode;
          render();
        })
      );
      main.querySelectorAll('[data-f-cat]').forEach((b) =>
        b.addEventListener('click', () => {
          p.cat = b.dataset.fCat;
          p.focusIdx = 0;
          render();
        })
      );
      main.querySelectorAll('[data-f-kind]').forEach((b) =>
        b.addEventListener('click', () => {
          p.kind = b.dataset.fKind;
          if (p.kind === 'all') {
            p.onlyTrap = false;
            p.onlyWrong = false;
          }
          p.focusIdx = 0;
          render();
        })
      );
      const fTrap = main.querySelector('#filterTrapBtn');
      if (fTrap) {
        fTrap.addEventListener('click', () => {
          p.onlyTrap = !p.onlyTrap;
          if (p.onlyTrap) p.kind = 'mc';
          p.focusIdx = 0;
          render();
        });
      }
      const fWrong = main.querySelector('#filterWrongBtn');
      if (fWrong) {
        fWrong.addEventListener('click', () => {
          p.onlyWrong = !p.onlyWrong;
          p.focusIdx = 0;
          render();
        });
      }
      const searchIn = main.querySelector('#pracSearchInput');
      if (searchIn) {
        searchIn.addEventListener('input', (e) => {
          p.query = e.target.value;
          p.focusIdx = 0;
          render();
          const refreshed = document.getElementById('pracSearchInput');
          if (refreshed) {
            refreshed.focus();
            refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
          }
        });
      }
      const shufBtn = main.querySelector('#pracShuffleBtn');
      if (shufBtn) {
        shufBtn.addEventListener('click', () => {
          p.order = shuffleArr(p.order);
          p.focusIdx = 0;
          toast(`Đã trộn thứ tự kho ${ALL_ITEMS.length} câu!`);
          render();
        });
      }
      const clearBtn = main.querySelector('#clearFiltersBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          p.cat = 'all';
          p.kind = 'all';
          p.onlyTrap = false;
          p.onlyWrong = false;
          p.query = '';
          p.focusIdx = 0;
          render();
        });
      }
      const prevBtn = main.querySelector('#pracPrevBtn');
      if (prevBtn) prevBtn.addEventListener('click', () => { p.focusIdx = Math.max(0, p.focusIdx - 1); render(); });
      const nextBtn = main.querySelector('#pracNextBtn');
      if (nextBtn) nextBtn.addEventListener('click', () => { p.focusIdx += 1; render(); });

      main.querySelectorAll('[data-prac-mc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qid = btn.dataset.pracMc;
          if (p.checkedMc[qid]) return;
          p.answersMc[qid] = Number(btn.dataset.opt);
          render();
        });
      });
      main.querySelectorAll('[data-prac-check-mc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qid = btn.dataset.pracCheckMc;
          const picked = p.answersMc[qid];
          if (typeof picked !== 'number') return;
          p.checkedMc[qid] = true;
          const q = MC_MAP[qid];
          if (picked === q.answer) {
            store.mastered[qid] = true;
            delete store.wrong[qid];
          } else {
            store.wrong[qid] = true;
          }
          saveStore();
          render();
        });
      });
      main.querySelectorAll('[data-prac-go-next]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nxt = document.getElementById('pracNextBtn');
          if (nxt && !nxt.disabled) nxt.click();
          else toast('Đã tới câu cuối cùng trong bộ lọc!');
        });
      });
      main.querySelectorAll('[data-prac-reset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qid = btn.dataset.pracReset;
          delete p.answersMc[qid];
          delete p.checkedMc[qid];
          render();
        });
      });
      main.querySelectorAll('[data-prac-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.pracTf;
          p.answersTf[tid] = p.answersTf[tid] || {};
          p.answersTf[tid][btn.dataset.key] = btn.dataset.val === 'true';
          render();
        });
      });
      main.querySelectorAll('[data-prac-check-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.pracCheckTf;
          p.checkedTf[tid] = true;
          const t = TF_MAP[tid];
          const ans = p.answersTf[tid] || {};
          const right = t.statements.filter((s) => ans[s.key] === s.answer).length;
          if (right === 4) {
            store.mastered[tid] = true;
            delete store.wrong[tid];
          } else {
            store.wrong[tid] = true;
          }
          saveStore();
          render();
        });
      });
      main.querySelectorAll('[data-prac-reset-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tid = btn.dataset.pracResetTf;
          delete p.answersTf[tid];
          delete p.checkedTf[tid];
          render();
        });
      });
    }

    // Games Tab Events
    if (ui.tab === 'games') {
      const g = ui.games;
      main.querySelectorAll('[data-game-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (g.matchTimerId && btn.dataset.gameSub !== 'match') {
            clearInterval(g.matchTimerId);
            g.matchTimerId = null;
          }
          g.sub = btn.dataset.gameSub;
          if (g.sub === 'match' && (!g.matchPairs.length || g.matchDone)) initMatchGame(g.matchRound);
          if (g.sub === 'chrono' && !g.chronoItems.length) initChronoGame();
          render();
        });
      });

      // Flashcards
      main.querySelectorAll('[data-fc-cat]').forEach((b) =>
        b.addEventListener('click', () => {
          g.fcCat = b.dataset.fcCat;
          g.fcIdx = 0;
          g.fcFlipped = false;
          render();
        })
      );
      const flipBox = main.querySelector('#fcFlipBox');
      if (flipBox) {
        flipBox.addEventListener('click', () => {
          g.fcFlipped = !g.fcFlipped;
          flipBox.classList.toggle('flipped', g.fcFlipped);
        });
      }
      const fcList = g.fcOrder
        .map((id) => DB.flashcards.find((f) => f.id === id))
        .filter((f) => f && (g.fcCat === 'all' || f.cat === g.fcCat));
      const curFc = fcList[g.fcIdx];

      const fcPrev = main.querySelector('#fcPrevBtn');
      if (fcPrev) fcPrev.addEventListener('click', () => { g.fcIdx = (g.fcIdx - 1 + fcList.length) % fcList.length; g.fcFlipped = false; render(); });
      const fcNext = main.querySelector('#fcNextBtn');
      if (fcNext) fcNext.addEventListener('click', () => { g.fcIdx = (g.fcIdx + 1) % fcList.length; g.fcFlipped = false; render(); });
      const fcMaster = main.querySelector('#fcMasterBtn');
      if (fcMaster && curFc) {
        fcMaster.addEventListener('click', () => {
          store.fcMastered[curFc.id] = true;
          saveStore();
          g.fcIdx = (g.fcIdx + 1) % fcList.length;
          g.fcFlipped = false;
          toast('✓ Đã đánh dấu thuộc thẻ!');
          render();
        });
      }
      const fcReview = main.querySelector('#fcNeedReviewBtn');
      if (fcReview && curFc) {
        fcReview.addEventListener('click', () => {
          delete store.fcMastered[curFc.id];
          saveStore();
          g.fcIdx = (g.fcIdx + 1) % fcList.length;
          g.fcFlipped = false;
          render();
        });
      }
      const fcShuf = main.querySelector('#fcShuffleBtn');
      if (fcShuf) {
        fcShuf.addEventListener('click', () => {
          g.fcOrder = shuffleArr(g.fcOrder);
          g.fcIdx = 0;
          g.fcFlipped = false;
          toast(`Đã trộn ${DB.flashcards.length} thẻ Flashcard!`);
          render();
        });
      }

      // Match Game
      const checkMatch = () => {
        if (!g.matchSelLeft || !g.matchSelRight) return;
        if (g.matchSelLeft === g.matchSelRight) {
          g.matchMatchedIds[g.matchSelLeft] = true;
          g.matchSelLeft = null;
          g.matchSelRight = null;
          if (Object.keys(g.matchMatchedIds).length === g.matchPairs.length) {
            g.matchDone = true;
            if (g.matchTimerId) {
              clearInterval(g.matchTimerId);
              g.matchTimerId = null;
            }
            if (store.bestMatchSec === null || g.matchElapsed < store.bestMatchSec) {
              store.bestMatchSec = g.matchElapsed;
              saveStore();
              toast(`🏆 Kỷ lục mới: ${g.matchElapsed} giây!`);
            }
          }
          render();
        } else {
          g.matchMistakes += 1;
          g.matchWrongPair = { l: g.matchSelLeft, r: g.matchSelRight };
          g.matchSelLeft = null;
          g.matchSelRight = null;
          render();
          setTimeout(() => {
            g.matchWrongPair = null;
            if (ui.tab === 'games' && ui.games.sub === 'match') render();
          }, 420);
        }
      };

      main.querySelectorAll('[data-match-l]').forEach((b) =>
        b.addEventListener('click', () => {
          g.matchSelLeft = b.dataset.matchL;
          if (g.matchSelRight) checkMatch();
          else render();
        })
      );
      main.querySelectorAll('[data-match-r]').forEach((b) =>
        b.addEventListener('click', () => {
          g.matchSelRight = b.dataset.matchR;
          if (g.matchSelLeft) checkMatch();
          else render();
        })
      );
      ['#matchNewRoundBtn', '#matchNextSetBtn'].forEach((sel) => {
        const b = main.querySelector(sel);
        if (b) {
          b.addEventListener('click', () => {
            initMatchGame(g.matchRound + 1);
            render();
          });
        }
      });

      // Chrono Game
      main.querySelectorAll('[data-chrono-pick]').forEach((b) =>
        b.addEventListener('click', () => {
          const item = g.chronoPool.find((x) => x.id === b.dataset.chronoPick);
          if (item && g.chronoPicked.length < 5) {
            g.chronoPicked.push(item);
            render();
          }
        })
      );
      main.querySelectorAll('[data-chrono-remove]').forEach((b) =>
        b.addEventListener('click', () => {
          g.chronoPicked = g.chronoPicked.filter((x) => x.id !== b.dataset.chronoRemove);
          render();
        })
      );
      const chCheck = main.querySelector('#chronoCheckBtn');
      if (chCheck) {
        chCheck.addEventListener('click', () => {
          g.chronoChecked = true;
          render();
        });
      }
      const chNew = main.querySelector('#chronoNewBtn');
      if (chNew) {
        chNew.addEventListener('click', () => {
          initChronoGame();
          render();
        });
      }
    }

    // Theory Tab Events
    if (ui.tab === 'theory') {
      main.querySelectorAll('[data-tl-idx]').forEach((b) =>
        b.addEventListener('click', () => {
          ui.theory.activeTlIdx = Number(b.dataset.tlIdx);
          render();
        })
      );
      const hideToggle = main.querySelector('#hideTrapsToggle');
      if (hideToggle) {
        hideToggle.addEventListener('change', (e) => {
          ui.theory.hideTraps = e.target.checked;
          ui.theory.revealedTraps = {};
          render();
        });
      }
      main.querySelectorAll('[data-reveal-trap]').forEach((el) => {
        el.addEventListener('click', () => {
          if (!ui.theory.hideTraps) return;
          ui.theory.revealedTraps[el.dataset.revealTrap] = true;
          render();
        });
      });
    }

    // Essay Trainer Events
    if (ui.tab === 'essay') {
      const G = window.SU12_ESSAY_GRADER;
      const eid = ui.essay.activeId;
      main.querySelectorAll('[data-es-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ui.essay.activeId = btn.dataset.esPick;
          render();
        });
      });
      const ta = main.querySelector('#esDraftInput');
      if (ta) {
        ta.addEventListener('input', () => {
          essayDrafts[eid] = ta.value;
          saveEssayDrafts();
          const b = document.getElementById('esAutosaveBadge');
          if (b) {
            const wc = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
            b.textContent = `💾 Tự lưu nháp • ${wc} từ`;
          }
        });
      }
      const hintBtn = main.querySelector('#esHintToggleBtn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          ui.essay.showHint[eid] = !ui.essay.showHint[eid];
          render();
        });
      }
      const modelBtn = main.querySelector('#esModelToggleBtn');
      if (modelBtn) {
        modelBtn.addEventListener('click', () => {
          ui.essay.showModel[eid] = !ui.essay.showModel[eid];
          render();
        });
      }
      const gradeBtn = main.querySelector('#esGradeBtn');
      if (gradeBtn && G) {
        gradeBtn.addEventListener('click', () => {
          const text = essayDrafts[eid] || '';
          if (!text.trim()) {
            toast('Hãy gõ ít nhất 1 ý trước khi bấm Kiểm tra nhé!');
            return;
          }
          ui.essay.graded[eid] = G.analyze(eid, text);
          render();
        });
      }
      const fillBtn = main.querySelector('#esFillMissingBtn');
      if (fillBtn && G) {
        fillBtn.addEventListener('click', () => {
          essayDrafts[eid] = G.insertAllMissing(eid, essayDrafts[eid] || '');
          saveEssayDrafts();
          ui.essay.graded[eid] = G.analyze(eid, essayDrafts[eid]);
          toast('Đã chèn các ý còn thiếu vào bài nháp!');
          render();
        });
      }
      const clearBtn = main.querySelector('#esClearBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          essayDrafts[eid] = '';
          delete ui.essay.graded[eid];
          saveEssayDrafts();
          toast('Đã xóa nháp — tự viết lại từ đầu nhé!');
          render();
        });
      }
      const fixAllBtn = main.querySelector('#esFixAllBtn');
      if (fixAllBtn && G) {
        fixAllBtn.addEventListener('click', () => {
          essayDrafts[eid] = G.applyAllFixes(eid, essayDrafts[eid] || '');
          saveEssayDrafts();
          ui.essay.graded[eid] = G.analyze(eid, essayDrafts[eid]);
          toast('Đã sửa toàn bộ lỗi câu chữ phát hiện được!');
          render();
        });
      }
      const insAllBtn = main.querySelector('#esInsertAllBtn');
      if (insAllBtn && G) {
        insAllBtn.addEventListener('click', () => {
          essayDrafts[eid] = G.insertAllMissing(eid, essayDrafts[eid] || '');
          saveEssayDrafts();
          ui.essay.graded[eid] = G.analyze(eid, essayDrafts[eid]);
          toast('Đã bổ sung toàn bộ ý thiếu!');
          render();
        });
      }
      main.querySelectorAll('[data-es-insert]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!G) return;
          essayDrafts[eid] = G.insertIdea(eid, essayDrafts[eid] || '', btn.dataset.esInsert);
          saveEssayDrafts();
          ui.essay.graded[eid] = G.analyze(eid, essayDrafts[eid]);
          toast('Đã chèn ý chuẩn vào bài nháp!');
          render();
        });
      });
    }

    // Stats Tab Events
    if (ui.tab === 'stats') {
      const drill = main.querySelector('#statsDrillWrongBtn');
      if (drill) drill.addEventListener('click', () => drillWrongIds(Object.keys(store.wrong)));
      const reset = main.querySelector('#resetAllProgressBtn');
      if (reset) {
        reset.addEventListener('click', () => {
          openModal(
            'Xóa toàn bộ tiến độ?',
            '<p>Hành động này sẽ xóa lịch sử thi thử, danh sách câu đã nắm chắc, câu hay sai và thẻ Flashcard đã thuộc.</p>',
            [
              { label: 'Hủy' },
              {
                label: 'Xóa sạch',
                cls: 'btn-soft-danger',
                onClick: () => {
                  store.mastered = {};
                  store.wrong = {};
                  store.fcMastered = {};
                  store.history = [];
                  store.bestMatchSec = null;
                  saveStore();
                  toast('Đã đặt lại toàn bộ tiến độ.');
                  render();
                },
              },
            ]
          );
        });
      }
    }
  }

  // =========================================================================
  // Keyboard Shortcuts (Focus Practice & Flashcards)
  // =========================================================================
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (!document.getElementById('modalBackdrop').hidden) {
      if (e.key === 'Escape') closeModal();
      return;
    }

    if (ui.tab === 'games' && ui.games.sub === 'flashcard') {
      if (e.code === 'Space') {
        e.preventDefault();
        ui.games.fcFlipped = !ui.games.fcFlipped;
        const box = document.getElementById('fcFlipBox');
        if (box) box.classList.toggle('flipped', ui.games.fcFlipped);
      } else if (e.key === 'ArrowRight') {
        const b = document.getElementById('fcNextBtn');
        if (b) b.click();
      } else if (e.key === 'ArrowLeft') {
        const b = document.getElementById('fcPrevBtn');
        if (b) b.click();
      }
    } else if (ui.tab === 'practice' && ui.practice.mode === 'focus') {
      if (e.key === 'ArrowRight') {
        const b = document.getElementById('pracNextBtn');
        if (b && !b.disabled) b.click();
      } else if (e.key === 'ArrowLeft') {
        const b = document.getElementById('pracPrevBtn');
        if (b && !b.disabled) b.click();
      } else if (e.key === 'Enter') {
        const chkBtn = document.querySelector('[data-prac-check-mc]:not(:disabled), [data-prac-check-tf]:not(:disabled)');
        if (chkBtn) {
          e.preventDefault();
          chkBtn.click();
        } else {
          const nxt = document.getElementById('pracNextBtn');
          if (nxt && !nxt.disabled) {
            e.preventDefault();
            nxt.click();
          }
        }
      } else if (['1', '2', '3', '4', 'a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(e.key)) {
        const idxMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = idxMap[e.key.toLowerCase()];
        const btn = document.querySelector(`[data-prac-mc][data-opt="${idx}"]:not(:disabled)`);
        if (btn) btn.click();
      }
    }
  });

  // =========================================================================
  // Boot
  // =========================================================================
  applyTheme();
  document.getElementById('themeToggle').addEventListener('click', () => {
    store.theme = store.theme === 'light' ? 'dark' : 'light';
    saveStore();
    applyTheme();
  });
  document.getElementById('brandBtn').addEventListener('click', () => setTab('exam'));
  document.querySelectorAll('.lesson-pill').forEach((btn) =>
    btn.addEventListener('click', () => switchLesson(btn.dataset.lesson))
  );
  document.querySelectorAll('.nav-tab').forEach((btn) =>
    btn.addEventListener('click', () => setTab(btn.dataset.tab))
  );
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modalBackdrop') closeModal();
  });

  if (window.self !== window.top) {
    document.documentElement.classList.add('is-embedded');
    window.addEventListener('message', (ev) => {
      const d = ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'portal:theme' && (d.theme === 'dark' || d.theme === 'light')) {
        store.theme = d.theme;
        applyTheme();
      } else if (d.type === 'portal:suNavigate') {
        if (d.lesson && d.lesson !== activeLessonKey) switchLesson(d.lesson);
        if (d.tab) setTab(d.tab);
      } else if (d.type === 'portal:pingStats') {
        emitPortalStats();
      }
    });
  }

  syncNavAndRender();
  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: 'su:ready' }, '*'); } catch (_) {}
    emitPortalStats();
  }
})();
