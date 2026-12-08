/* ==========================================================================
   Tin Học 12 (ICT) — Tổ 1 • Interactive Study App Controller
   ========================================================================== */
(function () {
  "use strict";

  const DB = window.TIN12_CK1;
  if (!DB) {
    document.getElementById("mainContent").innerHTML =
      '<div class="container"><div class="card" style="padding:28px"><h2>Lỗi nạp dữ liệu</h2><p>Không tìm thấy <code>data.js</code>.</p></div></div>';
    return;
  }

  const STORAGE_KEY = "tin12_ck1_v1";
  const OPT_LETTERS = ["A", "B", "C", "D"];
  const TF_POINTS = [0, 0.25, 0.5, 0.75, 1.0]; // Phần II chuẩn Đề cương Tin học 12

  const CAT_MAP = Object.fromEntries(DB.categories.map((c) => [c.id, c]));
  const MC_MAP = Object.fromEntries(DB.mc.map((q) => [q.id, q]));
  const TF_MAP = Object.fromEntries(DB.tf.map((q) => [q.id, q]));
  const ES_MAP = Object.fromEntries(DB.essays.map((e) => [e.id, e]));

  const ALL_ITEMS = [
    ...DB.mc.map((q) => ({ type: "mc", id: q.id, cat: q.cat, data: q })),
    ...DB.tf.map((q) => ({ type: "tf", id: q.id, cat: q.cat, data: q }))
  ];
  const TOTAL_ITEMS_WITH_ESSAY = ALL_ITEMS.length + DB.essays.length;

  function loadStore() {
    const def = { theme: "light", mastered: {}, wrong: {}, fcMastered: {}, history: [] };
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!p) return def;
      return {
        theme: p.theme === "dark" ? "dark" : "light",
        mastered: p.mastered || {},
        wrong: p.wrong || {},
        fcMastered: p.fcMastered || {},
        history: Array.isArray(p.history) ? p.history : []
      };
    } catch {
      return def;
    }
  }

  const store = loadStore();
  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
    emitPortalStats();
  }

  function emitPortalStats() {
    if (window.self === window.top) return;
    try {
      window.parent.postMessage({
        type: "tin:stats",
        tin: {
          mastered: Object.keys(store.mastered || {}).length,
          total: TOTAL_ITEMS_WITH_ESSAY,
          fc: Object.keys(store.fcMastered || {}).length,
          fcTotal: DB.flashcards.length
        }
      }, "*");
    } catch {}
  }

  const state = {
    tab: "outline",
    practice: {
      cat: "all",
      type: "all",
      onlyTrap: false,
      onlyWrong: false,
      search: "",
      mode: "focus",
      idx: 0,
      order: ALL_ITEMS.map((x) => x.id),
      answers: {},
      tfSubmitted: {},
      pinnedWrong: {}
    },
    essay: {
      typeFilter: "all",
      codeDrafts: Object.fromEntries(DB.essays.map((e) => [e.id, e.isHtmlLab ? (e.starterCode || "") : ""])),
      renderedHtml: Object.fromEntries(DB.essays.map((e) => [e.id, e.isHtmlLab ? (e.starterCode || "") : ""])),
      openSol: {}
    },
    flashcard: {
      cat: "all",
      idx: 0,
      flipped: false,
      order: DB.flashcards.map((f) => f.id)
    },
    exam: {
      phase: "hub",
      current: null,
      mcAns: {},
      tfAns: {},
      esDrafts: {},
      esChecks: {},
      remainSec: 45 * 60,
      paused: false,
      shuffle: false,
      reviewFilter: "all",
      lastResult: null,
      timerId: null
    }
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtText(s) {
    return esc(s).replace(/\n/g, "<br/>");
  }

  function normVi(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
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
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function catBadge(catId) {
    const c = CAT_MAP[catId];
    if (!c) return "";
    return `<span class="badge badge-neutral" style="border-color:${c.color}44;color:${c.color}">${c.emoji} ${esc(c.short)}</span>`;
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
        document.getElementById("modalBackdrop").hidden = true;
        if (b.onClick) b.onClick();
      });
      foot.appendChild(btn);
    });
    document.getElementById("modalBackdrop").hidden = false;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", store.theme);
  }

  function setTab(nextTab) {
    if (state.tab === "exam" && state.exam.phase === "taking" && nextTab !== "exam") {
      openModal(
        "Đang làm bài thi thử 45 phút",
        "<p>Bạn đang làm dở bài kiểm tra. Chuyển tab sẽ <strong>tạm dừng đồng hồ</strong> và giữ nguyên bài làm.</p>",
        [
          { label: "Ở lại làm tiếp", cls: "btn-primary" },
          {
            label: "Tạm dừng & chuyển tab",
            onClick: () => {
              state.exam.paused = true;
              state.tab = nextTab;
              syncNav();
              render();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        ]
      );
      return;
    }
    state.tab = nextTab;
    syncNav();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncNav() {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === state.tab);
    });
    const cp = document.getElementById("navCountPractice");
    const ce = document.getElementById("navCountEssay");
    const cf = document.getElementById("navCountFc");
    if (cp) cp.textContent = String(ALL_ITEMS.length);
    if (ce) ce.textContent = String(DB.essays.length);
    if (cf) cf.textContent = String(DB.flashcards.length);
  }

  function render() {
    const root = document.getElementById("mainContent");
    if (state.tab === "outline") root.innerHTML = renderOutlineView();
    else if (state.tab === "exam") root.innerHTML = renderExamView();
    else if (state.tab === "practice") root.innerHTML = renderPracticeView();
    else if (state.tab === "essay") root.innerHTML = renderEssayView();
    else if (state.tab === "flashcard") root.innerHTML = renderFlashcardView();
    bindViewEvents();
  }

  // =========================================================================
  // TAB 1: OUTLINE & HTML CHEATSHEET
  // =========================================================================
  function renderOutlineView() {
    const o = DB.outline;
    const masteredCnt = Object.keys(store.mastered).length;
    return `
      <div class="container">
        <section class="hero-tin">
          <span class="badge badge-blue">✨ Tổ 1 • THPT Nguyễn Hữu Cảnh (Đồng Nai) • Công văn 7991</span>
          <h1>Đề Cương Ôn Tập Cuối HK1 • Tin Học 12 (ICT)</h1>
          <p style="margin:0;color:var(--text-secondary)">
            Phạm vi giới hạn từ <strong>Bài 1 đến Bài 12 (SGK Kết nối tri thức)</strong> • Thời gian kiểm tra: <strong>45 phút</strong> (40% Nhận biết – 30% Thông hiểu – 30% Vận dụng). Tiến độ của bạn: <strong>${masteredCnt}/${TOTAL_ITEMS_WITH_ESSAY} câu đã nắm</strong>.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-sm" data-goto="exam">⚡ Làm Đề Thi Thử 45p</button>
            <button type="button" class="btn btn-sm" data-goto="practice">🎯 Luyện ${ALL_ITEMS.length} Câu TN &amp; Đúng/Sai</button>
            <button type="button" class="btn btn-lavender btn-sm" data-goto="essay">✍️ Luyện Tự Luận &amp; Chạy Code HTML</button>
            <a class="btn btn-sm" href="De_Cuong_On_Tap_Cuoi_HK1_Tin_Hoc_12_ICT.pdf" target="_blank" rel="noopener">📄 Mở PDF Đề Cương In Giấy</a>
          </div>
        </section>

        <div class="card" style="padding:18px;margin-bottom:18px">
          <h2 style="margin:0 0 10px 0;font-size:18px">I. Cấu Trúc Đề Kiểm Tra &amp; Thang Điểm</h2>
          <div class="table-scroll">
            <table class="std-table">
              <thead><tr><th>Phần thi</th><th>Dạng thức câu hỏi</th><th>Số lượng</th><th>Điểm số</th><th>Mức độ trọng tâm</th></tr></thead>
              <tbody>
                ${o.matrix.map((r) => `
                  <tr>
                    <td><strong>${esc(r.part)}</strong></td>
                    <td>${esc(r.type)}</td>
                    <td>${esc(r.count)}</td>
                    <td><strong>${esc(r.score)}</strong></td>
                    <td>${esc(r.focus)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="exp-tip" style="margin-top:10px">📌 <strong>Quy ước Phần II (Đúng/Sai):</strong> ${esc(o.tfRule)}</div>
        </div>

        <h2 style="margin:0 0 10px 0;font-size:19px">II. Nội Dung Kiến Thức Trọng Tâm (Bài 1 – Bài 12)</h2>
        <div class="topic-grid">
          ${o.topics.map((t) => `
            <article class="card topic-card">
              <div style="margin-bottom:8px">${catBadge(t.cat)}</div>
              <h3 style="margin:0 0 8px 0;font-size:16.5px">${esc(t.title)}</h3>
              ${t.levels.map((l) => `
                <div class="level-item">
                  <strong style="color:var(--primary)">${esc(l.lv)}:</strong> ${esc(l.text)}
                </div>
              `).join("")}
            </article>
          `).join("")}
        </div>

        <div class="card" style="padding:18px;margin-bottom:18px">
          <h2 style="margin:0 0 10px 0;font-size:18px">III. Bảng Tổng Hợp Thẻ &amp; Thuộc Tính HTML Trọng Tâm</h2>
          <div class="table-scroll">
            <table class="std-table">
              <thead><tr><th style="width:18%">Nhóm chức năng</th><th style="width:32%">Thẻ / Thuộc tính HTML</th><th>Công dụng &amp; Lưu ý khi làm bài</th></tr></thead>
              <tbody>
                ${o.htmlTable.map((row) => `
                  <tr>
                    <td><strong>${esc(row.group)}</strong></td>
                    <td><code>${esc(row.tags)}</code></td>
                    <td>${esc(row.note)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="topic-grid">
          <div class="card topic-card">
            <h3 style="margin:0 0 10px 0;font-size:17px">IV. Định Hướng Phần III – Tự Luận (3,0 điểm)</h3>
            ${o.essayGuides.map((g) => `
              <div class="level-item">
                <strong>${esc(g.name)}</strong><br/>
                <span style="color:var(--text-secondary)">${esc(g.desc)}</span>
              </div>
            `).join("")}
          </div>
          <div class="card topic-card">
            <h3 style="margin:0 0 10px 0;font-size:17px">V. Lưu Ý Vàng Khi Làm Bài 45 Phút</h3>
            ${o.tips.map((tp) => `<div class="level-item">⚠ ${esc(tp)}</div>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 2: MOCK EXAM (45 MIN — 12 TN + 4 TF + 3 ESSAY SELF-CHECK)
  // =========================================================================
  function renderExamView() {
    if (state.exam.phase === "taking") return renderExamTaking();
    if (state.exam.phase === "result") return renderExamResult();
    return renderExamHub();
  }

  function renderExamHub() {
    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">⚡ Thi Thử 45 Phút — Chuẩn Ma Trận Công Văn 7991</h2>
            <p class="section-sub">12 Trắc nghiệm (3,0đ) + 4 Đúng/Sai (4,0đ) + 3 câu Tự luận thực hành/tình huống (3,0đ) = 10,0 điểm.</p>
          </div>
          <label class="chip" style="display:inline-flex;align-items:center;gap:7px;cursor:pointer">
            <input type="checkbox" id="examShuffleToggle" ${state.exam.shuffle ? "checked" : ""} />
            <span>Trộn thứ tự câu &amp; đáp án</span>
          </label>
        </div>

        <div class="exam-grid">
          ${DB.exams.map((ex) => `
            <div class="card exam-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
                  <span class="badge badge-blue">${esc(ex.code)}</span>
                  <span class="badge badge-amber">${esc(ex.badge)}</span>
                </div>
                <h3 style="margin:0 0 6px 0;font-size:17.5px">${esc(ex.name)}</h3>
                <p style="margin:0;color:var(--text-secondary);font-size:13.5px">${esc(ex.subtitle)}</p>
              </div>
              <div class="exam-card-foot">
                <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">⏱ 45p • 12 TN + 4 Đ/S + 3 TL</span>
                <button type="button" class="btn btn-primary btn-sm" data-start-exam="${ex.id}">Bắt đầu làm →</button>
              </div>
            </div>
          `).join("")}

          <div class="card exam-card" style="background:linear-gradient(145deg, var(--surface) 0%, var(--lavender-soft) 100%);border-color:var(--lavender-border)">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
                <span class="badge badge-lavender">🎲 ĐỀ NGẪU NHIÊN</span>
                <span class="badge badge-green">Đủ Bài 1–12</span>
              </div>
              <h3 style="margin:0 0 6px 0;font-size:17.5px">Sinh Đề Ngẫu Nhiên Chuẩn Đề Cương</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:13.5px">
                Bốc ngẫu nhiên 12 TN phủ đủ 4 chủ đề + 4 câu Đúng/Sai + 3 câu Tự luận (1 viết HTML, 1 sửa lỗi, 1 tình huống)!
              </p>
            </div>
            <div class="exam-card-foot">
              <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">⏱ 45p • Thang 10,0đ</span>
              <button type="button" class="btn btn-lavender btn-sm" data-start-exam="__random__">Tạo đề mới 🎲</button>
            </div>
          </div>
        </div>

        ${store.history.length ? `
          <div class="card" style="padding:18px">
            <div class="section-header-row" style="margin-bottom:10px">
              <h3 style="margin:0;font-size:16.5px">📜 Lịch Sử Làm Đề Gần Đây</h3>
              <button type="button" class="btn btn-sm btn-soft-danger" id="clearHistoryBtn">Xóa lịch sử</button>
            </div>
            <div class="table-scroll">
              <table class="std-table">
                <thead><tr><th>Đề thi</th><th>Tổng điểm</th><th>Phần I (TN)</th><th>Phần II (Đ/S)</th><th>Phần III (TL)</th><th>Thời gian</th></tr></thead>
                <tbody>
                  ${store.history.slice(0, 10).map((h) => `
                    <tr>
                      <td><strong>${esc(h.examName)}</strong></td>
                      <td><span class="badge ${h.score >= 8 ? "badge-green" : h.score >= 6.5 ? "badge-amber" : "badge-danger"}">${h.score.toFixed(2)} / 10</span></td>
                      <td>${h.mcCorrect}/12 (${(h.mcCorrect * 0.25).toFixed(2)}đ)</td>
                      <td>${h.tfScore.toFixed(2)}/4,0đ</td>
                      <td>${(h.esScore || 0).toFixed(2)}/3,0đ</td>
                      <td>${fmtTime(h.durationSec)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function startExam(examId) {
    let spec;
    if (examId === "__random__") {
      const mcIds = [
        ...shuffleArr(DB.mc.filter((q) => q.cat === "cd1")).slice(0, 3),
        ...shuffleArr(DB.mc.filter((q) => q.cat === "cd2")).slice(0, 3),
        ...shuffleArr(DB.mc.filter((q) => q.cat === "cd3")).slice(0, 2),
        ...shuffleArr(DB.mc.filter((q) => q.cat === "cd4")).slice(0, 4)
      ].map((q) => q.id);
      const tfIds = shuffleArr(DB.tf).slice(0, 4).map((q) => q.id);
      const esIds = [
        shuffleArr(DB.essays.filter((e) => e.typeTag.includes("Dạng 1")))[0].id,
        shuffleArr(DB.essays.filter((e) => e.typeTag.includes("Dạng 2")))[0].id,
        shuffleArr(DB.essays.filter((e) => e.typeTag.includes("Dạng 3")))[0].id
      ];
      spec = {
        id: "random-" + Date.now(),
        code: "ĐỀ NGẪU NHIÊN",
        name: "Đề Ngẫu Nhiên • Tin Học 12 ICT (Bài 1–12)",
        duration_min: 45,
        mc_ids: state.exam.shuffle ? shuffleArr(mcIds) : mcIds,
        tf_ids: tfIds,
        essay_ids: esIds
      };
    } else {
      const base = DB.exams.find((e) => e.id === examId);
      if (!base) return;
      spec = {
        ...base,
        mc_ids: state.exam.shuffle ? shuffleArr(base.mc_ids) : base.mc_ids.slice(),
        tf_ids: state.exam.shuffle ? shuffleArr(base.tf_ids) : base.tf_ids.slice(),
        essay_ids: base.essay_ids.slice()
      };
    }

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
    state.exam.esDrafts = {};
    state.exam.esChecks = {};
    spec.essay_ids.forEach((id) => {
      const e = ES_MAP[id];
      state.exam.esDrafts[id] = e && e.isHtmlLab ? (e.starterCode || "") : "";
    });
    state.exam.remainSec = spec.duration_min * 60;
    state.exam.paused = false;
    state.exam.reviewFilter = "all";
    state.exam.lastResult = null;
    startExamTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startExamTimer() {
    stopExamTimer();
    state.exam.timerId = setInterval(() => {
      if (state.exam.phase !== "taking" || state.exam.paused) return;
      state.exam.remainSec -= 1;
      const el = document.getElementById("examTimerDisplay");
      if (el) {
        el.textContent = `⏱ ${fmtTime(state.exam.remainSec)}`;
        el.className = `timer-pill ${state.exam.remainSec <= 60 ? "danger" : state.exam.remainSec <= 300 ? "warn" : ""}`;
      }
      if (state.exam.remainSec <= 0) {
        stopExamTimer();
        toast("⏰ Hết giờ! Hệ thống chấm phần trắc nghiệm cho bạn.");
        gradeAndShowResult();
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (state.exam.timerId) { clearInterval(state.exam.timerId); state.exam.timerId = null; }
  }

  function renderExamTaking() {
    const ex = state.exam.current;
    const mcDone = ex.mc_ids.filter((id) => state.exam.mcAns[id] !== undefined).length;
    const tfDone = ex.tf_ids.filter((id) => Object.keys(state.exam.tfAns[id] || {}).length === 4).length;
    const esDone = ex.essay_ids.filter((id) => String(state.exam.esDrafts[id] || "").trim().length > 10).length;
    return `
      <div class="container">
        <div class="exam-sticky-bar">
          <div>
            <strong style="font-size:15px">${esc(ex.name)}</strong>
            <div style="font-size:12.5px;color:var(--text-muted)">Đã làm: <strong>${mcDone}/12 TN • ${tfDone}/4 Đ/S • ${esDone}/${ex.essay_ids.length} Tự luận</strong></div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span id="examTimerDisplay" class="timer-pill ${state.exam.remainSec <= 60 ? "danger" : state.exam.remainSec <= 300 ? "warn" : ""}">⏱ ${fmtTime(state.exam.remainSec)}</span>
            <button type="button" class="btn btn-sm" id="examPauseBtn">${state.exam.paused ? "▶ Tiếp tục" : "⏸ Tạm dừng"}</button>
            <button type="button" class="btn btn-primary btn-sm" id="examSubmitBtn">Nộp bài &amp; Chấm điểm</button>
          </div>
        </div>

        <div class="exam-workspace">
          <div>
            <div class="part-divider">
              <h3>PHẦN I • TRẮC NGHIỆM NHIỀU LỰA CHỌN (12 câu × 0,25đ = 3,0 điểm)</h3>
              <p>Chọn 1 phương án đúng nhất cho mỗi câu hỏi.</p>
            </div>
            ${ex.mc_ids.map((id, idx) => {
              const q = MC_MAP[id];
              const order = ex.optOrders[id] || [0, 1, 2, 3];
              const picked = state.exam.mcAns[id];
              return `
                <div class="card q-card" id="ex-mc-${idx}">
                  <div class="q-card-head">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                      <span class="badge badge-blue">Câu ${idx + 1}</span>
                      ${catBadge(q.cat)}
                    </div>
                    <span class="badge badge-neutral">${esc(q.level)}</span>
                  </div>
                  <p class="q-stem">${fmtText(q.question)}</p>
                  <div class="options-list">
                    ${order.map((origIdx, pos) => `
                      <button type="button" class="opt-btn ${picked === origIdx ? "selected" : ""}" data-ex-mc="${id}" data-val="${origIdx}">
                        <span class="opt-key">${OPT_LETTERS[pos]}</span>
                        <span>${fmtText(q.options[origIdx])}</span>
                      </button>
                    `).join("")}
                  </div>
                </div>`;
            }).join("")}

            <div class="part-divider" style="margin-top:20px">
              <h3>PHẦN II • TRẮC NGHIỆM ĐÚNG / SAI (4 câu × 1,0đ = 4,0 điểm)</h3>
              <p>Đúng 1 ý: 0,25đ • 2 ý: 0,50đ • 3 ý: 0,75đ • 4 ý: 1,00đ (theo đúng đề cương trường).</p>
            </div>
            ${ex.tf_ids.map((id, idx) => {
              const q = TF_MAP[id];
              const ansMap = state.exam.tfAns[id] || {};
              return `
                <div class="card q-card" id="ex-tf-${idx}">
                  <div class="q-card-head">
                    <span class="badge badge-lavender">Câu Đ/S ${idx + 1}</span>
                    ${catBadge(q.cat)}
                  </div>
                  <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
                  <div class="passage-box">${fmtText(q.passage)}</div>
                  <div class="tf-list">
                    ${q.statements.map((st) => {
                      const v = ansMap[st.key];
                      return `
                        <div class="tf-row">
                          <div class="tf-row-main">
                            <div><strong>${st.key})</strong> ${fmtText(st.text)}</div>
                            <div class="tf-toggles">
                              <button type="button" class="tf-pill ${v === true ? "picked-true" : ""}" data-ex-tf="${id}" data-key="${st.key}" data-val="true">Đúng</button>
                              <button type="button" class="tf-pill ${v === false ? "picked-false" : ""}" data-ex-tf="${id}" data-key="${st.key}" data-val="false">Sai</button>
                            </div>
                          </div>
                        </div>`;
                    }).join("")}
                  </div>
                </div>`;
            }).join("")}

            <div class="part-divider" style="margin-top:20px">
              <h3>PHẦN III • TỰ LUẬN (3 câu = 3,0 điểm)</h3>
              <p>Viết trực tiếp mã nguồn HTML hoặc lời giải tình huống của bạn (sau khi nộp sẽ có đáp án mẫu &amp; thang chấm 3,0đ).</p>
            </div>
            ${ex.essay_ids.map((id, idx) => {
              const e = ES_MAP[id];
              const draft = state.exam.esDrafts[id] || "";
              return `
                <div class="card q-card" id="ex-es-${idx}">
                  <div class="q-card-head">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                      <span class="badge badge-amber">Tự luận ${idx + 1} (1,0đ)</span>
                      <span class="badge badge-neutral">${esc(e.typeTag)}</span>
                    </div>
                  </div>
                  <h4 style="margin:0 0 6px 0">${esc(e.title)}</h4>
                  <p class="q-stem">${fmtText(e.question)}</p>
                  <textarea class="${e.isHtmlLab ? "code-editor" : "essay-textarea"}" style="min-height:140px" placeholder="Nhập bài làm / mã nguồn HTML của bạn..." data-ex-es="${id}">${esc(draft)}</textarea>
                </div>`;
            }).join("")}
          </div>

          <aside class="card exam-sidebar">
            <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--primary)">Phần I — TN (12)</div>
            <div class="palette-grid">
              ${ex.mc_ids.map((id, i) => `<button type="button" class="pal-btn ${state.exam.mcAns[id] !== undefined ? "answered" : ""}" data-scroll="ex-mc-${i}">${i + 1}</button>`).join("")}
            </div>
            <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--lavender)">Phần II — Đúng/Sai (4)</div>
            <div class="palette-grid" style="grid-template-columns:repeat(2,1fr)">
              ${ex.tf_ids.map((id, i) => {
                const n = Object.keys(state.exam.tfAns[id] || {}).length;
                return `<button type="button" class="pal-btn ${n === 4 ? "answered" : n > 0 ? "partial" : ""}" data-scroll="ex-tf-${i}">Đ/S ${i + 1} (${n}/4)</button>`;
              }).join("")}
            </div>
            <div style="font-weight:800;font-size:13px;margin-bottom:7px;color:var(--amber)">Phần III — Tự luận (${ex.essay_ids.length})</div>
            <div class="palette-grid" style="grid-template-columns:repeat(3,1fr)">
              ${ex.essay_ids.map((id, i) => `<button type="button" class="pal-btn ${String(state.exam.esDrafts[id] || "").trim().length > 10 ? "answered" : ""}" data-scroll="ex-es-${i}">TL${i + 1}</button>`).join("")}
            </div>
            <button type="button" class="btn btn-soft-danger btn-sm" style="width:100%;margin-top:6px" id="examQuitBtn">Thoát về danh sách đề</button>
          </aside>
        </div>
      </div>
    `;
  }

  function computeEssaySelfScore(ex) {
    let earned = 0;
    ex.essay_ids.forEach((id) => {
      const e = ES_MAP[id];
      const checks = state.exam.esChecks[id] || {};
      const cnt = e.rubric.filter((_, i) => checks[i]).length;
      if (e.rubric.length) earned += (cnt / e.rubric.length) * 1.0;
    });
    return Math.round(earned * 100) / 100;
  }

  function gradeAndShowResult() {
    stopExamTimer();
    const ex = state.exam.current;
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
      const u = state.exam.tfAns[id] || {};
      let rightCnt = 0;
      q.statements.forEach((st) => { if (u[st.key] === st.answer) rightCnt++; });
      const pts = TF_POINTS[rightCnt];
      tfScore += pts;
      tfDetails[id] = { rightCnt, pts };
      if (rightCnt !== 4) wrongIds.push(id);
      markProgress(id, rightCnt === 4);
    });

    const mcScore = mcCorrect * 0.25;
    const esScore = computeEssaySelfScore(ex);
    const totalScore = Math.round((mcScore + tfScore + esScore) * 100) / 100;
    const usedSec = Math.max(1, ex.duration_min * 60 - state.exam.remainSec);

    state.exam.lastResult = { totalScore, mcCorrect, mcScore, tfScore, tfDetails, esScore, usedSec, wrongIds };

    store.history.unshift({
      examName: ex.name,
      score: totalScore,
      mcCorrect,
      tfScore,
      esScore,
      durationSec: usedSec,
      at: Date.now()
    });
    if (store.history.length > 20) store.history.length = 20;
    saveStore();

    state.exam.phase = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamResult() {
    const ex = state.exam.current;
    const res = state.exam.lastResult;
    const esScore = computeEssaySelfScore(ex);
    const liveTotal = Math.round((res.mcScore + res.tfScore + esScore) * 100) / 100;
    const pct = Math.round(liveTotal * 10);

    return `
      <div class="container">
        <div class="card result-hero">
          <div class="score-circle" style="--pct:${pct}">
            <div class="score-circle-inner">
              <div class="score-num">${liveTotal.toFixed(2)}</div>
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:700">/ 10 điểm</div>
            </div>
          </div>
          <div>
            <span class="badge badge-blue">${esc(ex.code)} • ${fmtTime(res.usedSec)}</span>
            <h2 style="margin:7px 0 4px 0">Điểm Trắc nghiệm: ${(res.mcScore + res.tfScore).toFixed(2)} / 7,00đ + Tự luận tự chấm: ${esScore.toFixed(2)} / 3,00đ</h2>
            <div class="result-breakdown">
              <div class="rb-box">
                <div class="rb-val" style="color:var(--primary)">${res.mcCorrect}/12 (${res.mcScore.toFixed(2)}đ)</div>
                <div class="rb-lbl">Phần I • Trắc nghiệm</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--lavender)">${res.tfScore.toFixed(2)} / 4,00đ</div>
                <div class="rb-lbl">Phần II • Đúng/Sai</div>
              </div>
              <div class="rb-box">
                <div class="rb-val" style="color:var(--amber)">${esScore.toFixed(2)} / 3,00đ</div>
                <div class="rb-lbl">Phần III • Tự luận (Tích chấm bên dưới)</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button type="button" class="btn btn-primary btn-sm" id="examBackHubBtn">← Chọn đề khác</button>
              <button type="button" class="btn btn-sm" data-start-exam="${ex.id.startsWith("random-") ? "__random__" : ex.id}">🔄 Làm lại đề này</button>
              ${res.wrongIds.length ? `<button type="button" class="btn btn-lavender btn-sm" id="drillWrongBtn">🎯 Ôn lại ${res.wrongIds.length} câu sai</button>` : ""}
            </div>
          </div>
        </div>

        <h3 class="section-title" style="margin-bottom:10px">✍️ Đối Chiếu &amp; Tích Thang Điểm Phần III (Tự Luận — 3,0 điểm)</h3>
        ${ex.essay_ids.map((id, idx) => {
          const e = ES_MAP[id];
          const draft = state.exam.esDrafts[id] || "";
          const checks = state.exam.esChecks[id] || {};
          return `
            <div class="card essay-card">
              <div class="q-card-head">
                <span class="badge badge-amber">Tự luận ${idx + 1} (1,0đ)</span>
                <span class="badge badge-neutral">${esc(e.typeTag)}</span>
              </div>
              <h4 style="margin:0 0 6px 0">${esc(e.title)}</h4>
              <p class="q-stem">${fmtText(e.question)}</p>
              ${e.isHtmlLab ? `
                <div class="html-lab-grid">
                  <div>
                    <div style="font-weight:700;font-size:12.5px;margin-bottom:4px">Bài làm của bạn:</div>
                    <pre class="code-editor" style="margin:0;white-space:pre-wrap">${esc(draft || "(Bỏ trống)")}</pre>
                  </div>
                  <div class="preview-box">
                    <div class="preview-bar">🖥 Hiển thị HTML từ bài làm của bạn</div>
                    <iframe class="preview-frame" sandbox="" srcdoc="${esc(draft)}"></iframe>
                  </div>
                </div>
              ` : `<div class="passage-box"><strong>Bài làm của bạn:</strong><br/>${fmtText(draft || "(Bỏ trống)")}</div>`}
              <div class="essay-rubric">
                <strong>✅ Tự chấm theo ba-rem (mỗi ý đạt cộng điểm tự động lên bảng tổng):</strong>
                <div style="display:flex;flex-direction:column;gap:5px;margin-top:6px">
                  ${e.rubric.map((r, ri) => `
                    <label style="display:flex;align-items:flex-start;gap:7px;cursor:pointer">
                      <input type="checkbox" data-es-check="${id}" data-ridx="${ri}" ${checks[ri] ? "checked" : ""} />
                      <span>${esc(r)}</span>
                    </label>
                  `).join("")}
                </div>
              </div>
              <div class="essay-solution">
                <strong>✨ Đáp án mẫu chuẩn:</strong>
                ${e.isHtmlLab ? `<pre>${esc(e.modelAnswer)}</pre>` : `<p style="margin:6px 0 0 0">${fmtText(e.modelAnswer)}</p>`}
              </div>
            </div>
          `;
        }).join("")}

        <div class="section-header-row" style="margin-top:22px">
          <h3 class="section-title">🔎 Chấm Chi Tiết Phần I &amp; II</h3>
          <div style="display:flex;gap:8px">
            <button type="button" class="chip ${state.exam.reviewFilter === "all" ? "active" : ""}" data-revfilter="all">Tất cả (16 câu)</button>
            <button type="button" class="chip ${state.exam.reviewFilter === "wrong" ? "active" : ""}" data-revfilter="wrong">Chỉ câu sai (${res.wrongIds.length})</button>
          </div>
        </div>

        ${ex.mc_ids.map((id, idx) => {
          const q = MC_MAP[id];
          const picked = state.exam.mcAns[id];
          const ok = picked === q.answer;
          if (state.exam.reviewFilter === "wrong" && ok) return "";
          const order = ex.optOrders[id] || [0, 1, 2, 3];
          return `
            <div class="card q-card">
              <div class="q-card-head">
                <span class="badge ${ok ? "badge-green" : "badge-danger"}">Câu ${idx + 1} • ${ok ? "Đúng (+0,25đ)" : "Sai"}</span>
                ${catBadge(q.cat)}
              </div>
              <p class="q-stem">${fmtText(q.question)}</p>
              <div class="options-list">
                ${order.map((origIdx, pos) => {
                  const cls = origIdx === q.answer ? "correct" : origIdx === picked && !ok ? "wrong" : "";
                  return `<div class="opt-btn ${cls}" style="cursor:default"><span class="opt-key">${OPT_LETTERS[pos]}</span><span>${fmtText(q.options[origIdx])}</span></div>`;
                }).join("")}
              </div>
              <div class="exp-box ${ok ? "" : "is-wrong"}">
                <strong>Giải thích:</strong> ${fmtText(q.explanation)}
                ${q.tip ? `<div class="exp-tip">💡 ${fmtText(q.tip)}</div>` : ""}
              </div>
            </div>`;
        }).join("")}

        ${ex.tf_ids.map((id, idx) => {
          const q = TF_MAP[id];
          const det = res.tfDetails[id];
          if (state.exam.reviewFilter === "wrong" && det.rightCnt === 4) return "";
          const userMap = state.exam.tfAns[id] || {};
          return `
            <div class="card q-card">
              <div class="q-card-head">
                <span class="badge ${det.rightCnt === 4 ? "badge-green" : "badge-danger"}">Câu Đ/S ${idx + 1} • Đúng ${det.rightCnt}/4 ý (+${det.pts.toFixed(2)}đ)</span>
                ${catBadge(q.cat)}
              </div>
              <div class="passage-box">${fmtText(q.passage)}</div>
              <div class="tf-list">
                ${q.statements.map((st) => {
                  const u = userMap[st.key];
                  const ok = u === st.answer;
                  return `
                    <div class="tf-row ${ok ? "ok" : "bad"}">
                      <div class="tf-row-main">
                        <div><strong>${st.key})</strong> ${fmtText(st.text)}</div>
                        <span class="badge ${ok ? "badge-green" : "badge-danger"}">Đáp án: ${st.answer ? "ĐÚNG" : "SAI"} ${u === undefined ? "(Bỏ trống)" : ok ? "✓" : "✗"}</span>
                      </div>
                      <div class="tf-row-exp">${fmtText(st.explanation)}</div>
                    </div>`;
                }).join("")}
              </div>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  // =========================================================================
  // TAB 3: PRACTICE BANK (48 TN + 8 ĐÚNG/SAI)
  // =========================================================================
  function getFilteredPractice() {
    const p = state.practice;
    const map = Object.fromEntries(ALL_ITEMS.map((x) => [x.id, x]));
    const qNorm = normVi(p.search.trim());
    return p.order.map((id) => map[id]).filter((it) => {
      if (!it) return false;
      if (p.cat !== "all" && it.cat !== p.cat) return false;
      if (p.type !== "all" && it.type !== p.type) return false;
      if (p.onlyTrap && !it.data.trap) return false;
      if (p.onlyWrong && !store.wrong[it.id] && !p.pinnedWrong[it.id]) return false;
      if (qNorm) {
        const hay = normVi((it.data.question || "") + " " + (it.data.title || "") + " " + (it.data.passage || "") + " " + (it.data.explanation || ""));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function renderPracticeView() {
    const p = state.practice;
    const list = getFilteredPractice();
    if (p.idx >= list.length) p.idx = Math.max(0, list.length - 1);

    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">🎯 Luyện Tập Trắc Nghiệm &amp; Đúng/Sai (${ALL_ITEMS.length} Câu)</h2>
            <p class="section-sub">Phủ trọn 4 chủ đề Bài 1–12 theo ma trận Công văn 7991.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm ${p.mode === "focus" ? "btn-primary" : ""}" data-pmode="focus">🃏 Từng câu</button>
            <button type="button" class="btn btn-sm ${p.mode === "list" ? "btn-primary" : ""}" data-pmode="list">📃 Danh sách</button>
            <button type="button" class="btn btn-sm" id="pShuffleBtn">🔀 Trộn</button>
            <button type="button" class="btn btn-sm" id="pResetBtn">↺ Làm mới</button>
          </div>
        </div>

        <div class="card filter-panel">
          <div class="filter-row">
            <button type="button" class="chip ${p.cat === "all" ? "active" : ""}" data-pcat="all">Tất cả 4 chủ đề</button>
            ${DB.categories.map((c) => `<button type="button" class="chip ${p.cat === c.id ? "active" : ""}" data-pcat="${c.id}">${c.emoji} ${esc(c.short)}</button>`).join("")}
          </div>
          <div class="filter-row">
            <button type="button" class="chip ${p.type === "all" ? "active" : ""}" data-ptype="all">Mọi dạng (${ALL_ITEMS.length})</button>
            <button type="button" class="chip ${p.type === "mc" ? "active" : ""}" data-ptype="mc">Trắc nghiệm (${DB.mc.length})</button>
            <button type="button" class="chip ${p.type === "tf" ? "active" : ""}" data-ptype="tf">Đúng/Sai (${DB.tf.length})</button>
            <button type="button" class="chip ${p.onlyTrap ? "active" : ""}" id="pToggleTrap">⚠ Chỉ câu bẫy</button>
            <button type="button" class="chip ${p.onlyWrong ? "active" : ""}" id="pToggleWrong">❌ Từng sai (${Object.keys(store.wrong).length})</button>
          </div>
          <div class="filter-row">
            <input class="search-input" id="pSearchInput" type="search" placeholder="🔍 Tìm nhanh (vd: Switch, Router, TCP, colspan, controls, radio...)" value="${esc(p.search)}" />
            <span class="badge badge-blue">Đang hiện: ${list.length} câu</span>
          </div>
        </div>

        ${list.length === 0
          ? `<div class="card" style="padding:30px;text-align:center"><h3>Không có câu nào khớp bộ lọc</h3><button type="button" class="btn btn-primary btn-sm" id="pClearFiltersBtn">Hiện lại tất cả</button></div>`
          : p.mode === "focus"
          ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <button type="button" class="btn btn-sm" id="pPrevBtn" ${p.idx === 0 ? "disabled" : ""}>← Câu trước</button>
              <span style="font-weight:800;color:var(--text-secondary)">Câu ${p.idx + 1} / ${list.length}</span>
              <button type="button" class="btn btn-sm btn-primary" id="pNextBtn" ${p.idx >= list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
            </div>
            ${renderPracticeCard(list[p.idx], p.idx + 1)}
            <p style="text-align:center;font-size:12.2px;color:var(--text-muted);margin-top:6px">⌨️ Mẹo nhanh: Nhấn phím <strong>1–4</strong> (hoặc A–D) chọn đáp án, <strong>← / →</strong> chuyển câu!</p>`
          : list.map((it, i) => renderPracticeCard(it, i + 1)).join("")}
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
              <span class="badge badge-blue">TN #${num}</span>
              ${catBadge(q.cat)}
              ${q.trap ? '<span class="badge badge-danger">⚠ Hay bẫy</span>' : ""}
            </div>
            <span class="badge badge-neutral">${esc(q.level)}</span>
          </div>
          <p class="q-stem">${fmtText(q.question)}</p>
          <div class="options-list">
            ${q.options.map((opt, idx) => {
              let cls = "";
              if (answered) cls = idx === q.answer ? "correct" : idx === picked ? "wrong" : "";
              return `<button type="button" class="opt-btn ${cls}" ${answered ? "disabled" : ""} data-pmc="${it.id}" data-val="${idx}"><span class="opt-key">${OPT_LETTERS[idx]}</span><span>${fmtText(opt)}</span></button>`;
            }).join("")}
          </div>
          ${answered ? `<div class="exp-box ${ok ? "" : "is-wrong"}"><strong>${ok ? "✨ Chuẩn xác!" : "❌ Chưa đúng!"}</strong> ${fmtText(q.explanation)}${q.tip ? `<div class="exp-tip">💡 ${fmtText(q.tip)}</div>` : ""}</div>` : ""}
        </div>`;
    }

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
          ${!submitted ? `<button type="button" class="btn btn-primary btn-sm" data-ptf-submit="${it.id}">Chấm 4 ý</button>` : `<button type="button" class="btn btn-sm" data-ptf-retry="${it.id}">Làm lại câu này</button>`}
        </div>
        <h4 style="margin:0 0 8px 0">${esc(q.title)}</h4>
        <div class="passage-box">${fmtText(q.passage)}</div>
        <div class="tf-list">
          ${q.statements.map((st) => {
            const v = ansMap[st.key];
            const ok = submitted && v === st.answer;
            return `
              <div class="tf-row ${submitted ? (ok ? "ok" : "bad") : ""}">
                <div class="tf-row-main">
                  <div><strong>${st.key})</strong> ${fmtText(st.text)}</div>
                  <div class="tf-toggles">
                    <button type="button" class="tf-pill ${submitted ? (st.answer ? "reveal-ok" : v === true ? "reveal-bad" : "") : v === true ? "picked-true" : ""}" ${submitted ? "disabled" : ""} data-ptf="${it.id}" data-key="${st.key}" data-val="true">Đúng</button>
                    <button type="button" class="tf-pill ${submitted ? (!st.answer ? "reveal-ok" : v === false ? "reveal-bad" : "") : v === false ? "picked-false" : ""}" ${submitted ? "disabled" : ""} data-ptf="${it.id}" data-key="${st.key}" data-val="false">Sai</button>
                  </div>
                </div>
                ${submitted ? `<div class="tf-row-exp">${fmtText(st.explanation)}</div>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>`;
  }

  // =========================================================================
  // TAB 4: ESSAY & SAFE LIVE HTML SANDBOX (9 CÂU TỰ LUẬN)
  // =========================================================================
  function renderEssayView() {
    const f = state.essay.typeFilter;
    const list = DB.essays.filter((e) => f === "all" || e.typeTag.includes(f));
    return `
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">✍️ Tự Luận &amp; Thực Hành Viết / Sửa Mã HTML (${DB.essays.length} Câu)</h2>
            <p class="section-sub">Bao phủ trọn 3 dạng Phần III (3,0đ): gõ HTML chạy thử xem kết quả ngay trong trình duyệt!</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="chip ${f === "all" ? "active" : ""}" data-estype="all">Tất cả (9)</button>
            <button type="button" class="chip ${f === "Dạng 1" ? "active" : ""}" data-estype="Dạng 1">Dạng 1 • Viết HTML (3)</button>
            <button type="button" class="chip ${f === "Dạng 2" ? "active" : ""}" data-estype="Dạng 2">Dạng 2 • Sửa lỗi HTML (3)</button>
            <button type="button" class="chip ${f === "Dạng 3" ? "active" : ""}" data-estype="Dạng 3">Dạng 3 • Tình huống (3)</button>
          </div>
        </div>

        ${list.map((es) => {
          const isOpen = !!state.essay.openSol[es.id];
          const isDone = !!store.mastered[es.id];
          const code = state.essay.codeDrafts[es.id] || "";
          const rendered = state.essay.renderedHtml[es.id] || "";
          return `
            <article class="card essay-card">
              <div class="q-card-head">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span class="badge badge-blue">${esc(es.code)}</span>
                  <span class="badge badge-amber">${esc(es.typeTag)}</span>
                  ${catBadge(es.cat)}
                  ${isDone ? '<span class="badge badge-green">✓ Đã thuộc</span>' : ""}
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="btn btn-sm ${isOpen ? "btn-primary" : ""}" data-es-toggle="${es.id}">${isOpen ? "🙈 Ẩn đáp án" : "👁 Xem đáp án chuẩn"}</button>
                  <button type="button" class="btn btn-sm ${isDone ? "btn-primary" : ""}" data-es-master="${es.id}">${isDone ? "✓ Đã nắm" : "Đánh dấu thuộc"}</button>
                </div>
              </div>
              <h3 style="margin:6px 0 8px 0;font-size:17px">${esc(es.title)}</h3>
              <p class="q-stem">${fmtText(es.question)}</p>

              ${es.isHtmlLab ? `
                <div class="html-lab-grid">
                  <div>
                    <textarea class="code-editor" data-es-code="${es.id}" spellcheck="false">${esc(code)}</textarea>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px">
                      <button type="button" class="btn btn-primary btn-sm" data-es-run="${es.id}">▶ Chạy thử code</button>
                      <button type="button" class="btn btn-sm" data-es-reset="${es.id}">↺ Đề ban đầu</button>
                      <button type="button" class="btn btn-lavender btn-sm" data-es-fill="${es.id}">✨ Nạp code đáp án</button>
                    </div>
                  </div>
                  <div class="preview-box">
                    <div class="preview-bar">🖥 Kết quả hiển thị trình duyệt</div>
                    <iframe class="preview-frame" sandbox="" srcdoc="${esc(rendered)}"></iframe>
                  </div>
                </div>
              ` : `<textarea class="essay-textarea" placeholder="Gõ dàn ý trả lời tình huống của bạn..." data-es-code="${es.id}">${esc(code)}</textarea>`}

              ${isOpen ? `
                <div class="essay-rubric">
                  <strong>📌 Ba-rem ý chính ăn trọn điểm:</strong>
                  <ul>${es.rubric.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
                </div>
                <div class="essay-solution">
                  <strong>✨ Đáp án mẫu chuẩn xác:</strong>
                  ${es.isHtmlLab ? `<pre>${esc(es.modelAnswer)}</pre>` : `<p style="margin:6px 0 0 0">${fmtText(es.modelAnswer)}</p>`}
                </div>
              ` : ""}
            </article>`;
        }).join("")}
      </div>
    `;
  }

  // =========================================================================
  // TAB 5: FLASHCARDS (24 THẺ)
  // =========================================================================
  function getFilteredFlashcards() {
    const fcMap = Object.fromEntries(DB.flashcards.map((f) => [f.id, f]));
    return state.flashcard.order
      .map((id) => fcMap[id])
      .filter((f) => f && (state.flashcard.cat === "all" || f.cat === state.flashcard.cat));
  }

  function renderFlashcardView() {
    const f = state.flashcard;
    const list = getFilteredFlashcards();
    if (f.idx >= list.length) f.idx = 0;
    const cur = list[f.idx];
    const doneCnt = Object.keys(store.fcMastered).length;
    return `
      <div class="container">
        <div class="fc-stage">
          <div class="section-header-row">
            <div>
              <h2 class="section-title">🃏 Flashcards Ghi Nhớ Nhanh (${DB.flashcards.length} Thẻ)</h2>
              <p class="section-sub">Đã thuộc: <strong>${doneCnt}/${DB.flashcards.length} thẻ</strong> • Nhấp thẻ hoặc bấm Phím Cách (Space) để lật!</p>
            </div>
            <button type="button" class="btn btn-sm" id="fcShuffleBtn">🔀 Trộn thẻ</button>
          </div>
          <div class="filter-row" style="margin-bottom:12px">
            <button type="button" class="chip ${f.cat === "all" ? "active" : ""}" data-fccat="all">Tất cả (${DB.flashcards.length})</button>
            ${DB.categories.map((c) => `<button type="button" class="chip ${f.cat === c.id ? "active" : ""}" data-fccat="${c.id}">${c.emoji} ${esc(c.short)}</button>`).join("")}
          </div>
          ${cur ? `
            <div class="fc-card-wrap">
              <div class="fc-card ${f.flipped ? "flipped" : ""}" id="fcFlipBox">
                <div class="fc-face">
                  <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
                    ${catBadge(cur.cat)}
                    <span class="badge badge-neutral">Thẻ ${f.idx + 1}/${list.length}</span>
                  </div>
                  <div class="fc-q">${fmtText(cur.front)}</div>
                  <span style="font-size:12.5px;color:var(--text-muted)">👆 Bấm để lật xem đáp án</span>
                </div>
                <div class="fc-face fc-back">
                  <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
                    <span class="badge badge-green">Đáp án chuẩn</span>
                    <span class="badge badge-neutral">${store.fcMastered[cur.id] ? "✓ Đã thuộc" : "Đang ôn"}</span>
                  </div>
                  <div class="fc-a">${fmtText(cur.back)}</div>
                  <span style="font-size:12.5px;color:var(--text-muted)">👆 Bấm để úp lại</span>
                </div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
              <button type="button" class="btn btn-sm" id="fcPrevBtn" ${f.idx === 0 ? "disabled" : ""}>← Thẻ trước</button>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn btn-sm" id="fcMarkLaterBtn">🔁 Ôn lại sau</button>
                <button type="button" class="btn btn-primary btn-sm" id="fcMarkOkBtn">✓ Đã thuộc thẻ này</button>
              </div>
              <button type="button" class="btn btn-sm" id="fcNextBtn" ${f.idx >= list.length - 1 ? "disabled" : ""}>Thẻ tiếp →</button>
            </div>` : ""}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // BIND EVENTS
  // =========================================================================
  function bindViewEvents() {
    const root = document.getElementById("mainContent");

    root.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => setTab(el.dataset.goto));
    });

    // Exam events
    const shufT = document.getElementById("examShuffleToggle");
    if (shufT) shufT.addEventListener("change", (e) => { state.exam.shuffle = e.target.checked; });
    root.querySelectorAll("[data-start-exam]").forEach((b) => {
      b.addEventListener("click", () => startExam(b.dataset.startExam));
    });
    const clrHist = document.getElementById("clearHistoryBtn");
    if (clrHist) {
      clrHist.addEventListener("click", () => {
        store.history = [];
        saveStore();
        render();
        toast("Đã xóa lịch sử điểm thi!");
      });
    }
    const pauseBtn = document.getElementById("examPauseBtn");
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        state.exam.paused = !state.exam.paused;
        render();
      });
    }
    const submitBtn = document.getElementById("examSubmitBtn");
    if (submitBtn) submitBtn.addEventListener("click", gradeAndShowResult);
    const quitBtn = document.getElementById("examQuitBtn");
    if (quitBtn) {
      quitBtn.addEventListener("click", () => {
        stopExamTimer();
        state.exam.phase = "hub";
        render();
      });
    }
    root.querySelectorAll("[data-scroll]").forEach((b) => {
      b.addEventListener("click", () => {
        const t = document.getElementById(b.dataset.scroll);
        if (t) t.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    root.querySelectorAll("[data-ex-mc]").forEach((b) => {
      b.addEventListener("click", () => {
        state.exam.mcAns[b.dataset.exMc] = Number(b.dataset.val);
        render();
      });
    });
    root.querySelectorAll("[data-ex-tf]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.exTf;
        if (!state.exam.tfAns[id]) state.exam.tfAns[id] = {};
        state.exam.tfAns[id][b.dataset.key] = b.dataset.val === "true";
        render();
      });
    });
    root.querySelectorAll("[data-ex-es]").forEach((ta) => {
      ta.addEventListener("input", (e) => { state.exam.esDrafts[ta.dataset.exEs] = e.target.value; });
    });
    root.querySelectorAll("[data-es-check]").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const id = cb.dataset.esCheck;
        if (!state.exam.esChecks[id]) state.exam.esChecks[id] = {};
        state.exam.esChecks[id][cb.dataset.ridx] = e.target.checked;
        if (store.history.length && state.exam.lastResult) {
          const esScore = computeEssaySelfScore(state.exam.current);
          const tot = Math.round((state.exam.lastResult.mcScore + state.exam.lastResult.tfScore + esScore) * 100) / 100;
          state.exam.lastResult.esScore = esScore;
          state.exam.lastResult.totalScore = tot;
          store.history[0].esScore = esScore;
          store.history[0].score = tot;
          saveStore();
        }
        render();
      });
    });
    const backHub = document.getElementById("examBackHubBtn");
    if (backHub) {
      backHub.addEventListener("click", () => { state.exam.phase = "hub"; render(); });
    }
    const drillBtn = document.getElementById("drillWrongBtn");
    if (drillBtn) {
      drillBtn.addEventListener("click", () => {
        state.practice.cat = "all";
        state.practice.type = "all";
        state.practice.onlyWrong = true;
        state.practice.pinnedWrong = Object.fromEntries(Object.keys(store.wrong).map((k) => [k, true]));
        state.practice.idx = 0;
        setTab("practice");
      });
    }
    root.querySelectorAll("[data-revfilter]").forEach((b) => {
      b.addEventListener("click", () => { state.exam.reviewFilter = b.dataset.revfilter; render(); });
    });

    // Practice events
    root.querySelectorAll("[data-pcat]").forEach((b) => {
      b.addEventListener("click", () => { state.practice.cat = b.dataset.pcat; state.practice.idx = 0; render(); });
    });
    root.querySelectorAll("[data-ptype]").forEach((b) => {
      b.addEventListener("click", () => { state.practice.type = b.dataset.ptype; state.practice.idx = 0; render(); });
    });
    root.querySelectorAll("[data-pmode]").forEach((b) => {
      b.addEventListener("click", () => { state.practice.mode = b.dataset.pmode; render(); });
    });
    const pTrap = document.getElementById("pToggleTrap");
    if (pTrap) pTrap.addEventListener("click", () => { state.practice.onlyTrap = !state.practice.onlyTrap; state.practice.idx = 0; render(); });
    const pWrong = document.getElementById("pToggleWrong");
    if (pWrong) {
      pWrong.addEventListener("click", () => {
        state.practice.onlyWrong = !state.practice.onlyWrong;
        state.practice.pinnedWrong = state.practice.onlyWrong ? Object.fromEntries(Object.keys(store.wrong).map((k) => [k, true])) : {};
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
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
    }
    const pClear = document.getElementById("pClearFiltersBtn");
    if (pClear) {
      pClear.addEventListener("click", () => {
        state.practice.cat = "all"; state.practice.type = "all";
        state.practice.onlyTrap = false; state.practice.onlyWrong = false; state.practice.search = ""; state.practice.idx = 0;
        render();
      });
    }
    const pShuf = document.getElementById("pShuffleBtn");
    if (pShuf) pShuf.addEventListener("click", () => { state.practice.order = shuffleArr(state.practice.order); state.practice.idx = 0; render(); toast("🔀 Đã trộn câu hỏi!"); });
    const pReset = document.getElementById("pResetBtn");
    if (pReset) pReset.addEventListener("click", () => { state.practice.answers = {}; state.practice.tfSubmitted = {}; render(); toast("↺ Đã làm mới phiên luyện!"); });
    const pPrev = document.getElementById("pPrevBtn");
    if (pPrev) pPrev.addEventListener("click", () => { state.practice.idx = Math.max(0, state.practice.idx - 1); render(); });
    const pNext = document.getElementById("pNextBtn");
    if (pNext) pNext.addEventListener("click", () => { const l = getFilteredPractice(); state.practice.idx = Math.min(l.length - 1, state.practice.idx + 1); render(); });

    root.querySelectorAll("[data-pmc]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.pmc;
        const val = Number(b.dataset.val);
        state.practice.answers[id] = val;
        if (state.practice.onlyWrong) state.practice.pinnedWrong[id] = true;
        markProgress(id, val === MC_MAP[id].answer);
        render();
      });
    });
    root.querySelectorAll("[data-ptf]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.ptf;
        if (!state.practice.answers[id]) state.practice.answers[id] = {};
        state.practice.answers[id][b.dataset.key] = b.dataset.val === "true";
        render();
      });
    });
    root.querySelectorAll("[data-ptf-submit]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.ptfSubmit;
        state.practice.tfSubmitted[id] = true;
        const q = TF_MAP[id];
        const u = state.practice.answers[id] || {};
        markProgress(id, q.statements.every((st) => u[st.key] === st.answer));
        render();
      });
    });
    root.querySelectorAll("[data-ptf-retry]").forEach((b) => {
      b.addEventListener("click", () => {
        delete state.practice.tfSubmitted[b.dataset.ptfRetry];
        delete state.practice.answers[b.dataset.ptfRetry];
        render();
      });
    });

    // Essay & Live HTML events
    root.querySelectorAll("[data-estype]").forEach((b) => {
      b.addEventListener("click", () => { state.essay.typeFilter = b.dataset.estype; render(); });
    });
    root.querySelectorAll("[data-es-code]").forEach((ta) => {
      ta.addEventListener("input", (e) => { state.essay.codeDrafts[ta.dataset.esCode] = e.target.value; });
    });
    root.querySelectorAll("[data-es-run]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esRun;
        state.essay.renderedHtml[id] = state.essay.codeDrafts[id] || "";
        render();
        toast("▶ Đã chạy thử mã HTML!");
      });
    });
    root.querySelectorAll("[data-es-reset]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esReset;
        const init = ES_MAP[id].starterCode || "";
        state.essay.codeDrafts[id] = init;
        state.essay.renderedHtml[id] = init;
        render();
      });
    });
    root.querySelectorAll("[data-es-fill]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.esFill;
        const ans = ES_MAP[id].modelAnswer || "";
        state.essay.codeDrafts[id] = ans;
        state.essay.renderedHtml[id] = ans;
        render();
        toast("✨ Đã nạp code đáp án & chạy thử!");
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
        if (store.mastered[id]) delete store.mastered[id];
        else { store.mastered[id] = true; toast("💻 Đã đánh dấu thuộc câu tự luận!"); }
        saveStore();
        render();
      });
    });

    // Flashcard events
    root.querySelectorAll("[data-fccat]").forEach((b) => {
      b.addEventListener("click", () => { state.flashcard.cat = b.dataset.fccat; state.flashcard.idx = 0; state.flashcard.flipped = false; render(); });
    });
    const fcFlip = document.getElementById("fcFlipBox");
    if (fcFlip) fcFlip.addEventListener("click", () => { state.flashcard.flipped = !state.flashcard.flipped; fcFlip.classList.toggle("flipped", state.flashcard.flipped); });
    const fcShuf = document.getElementById("fcShuffleBtn");
    if (fcShuf) fcShuf.addEventListener("click", () => { state.flashcard.order = shuffleArr(state.flashcard.order); state.flashcard.idx = 0; state.flashcard.flipped = false; render(); toast("🔀 Đã trộn 24 thẻ!"); });
    const fcPrev = document.getElementById("fcPrevBtn");
    if (fcPrev) fcPrev.addEventListener("click", () => { state.flashcard.idx = Math.max(0, state.flashcard.idx - 1); state.flashcard.flipped = false; render(); });
    const fcNext = document.getElementById("fcNextBtn");
    if (fcNext) fcNext.addEventListener("click", () => { const l = getFilteredFlashcards(); state.flashcard.idx = Math.min(l.length - 1, state.flashcard.idx + 1); state.flashcard.flipped = false; render(); });
    const fcOk = document.getElementById("fcMarkOkBtn");
    if (fcOk) fcOk.addEventListener("click", () => {
      const l = getFilteredFlashcards(); const c = l[state.flashcard.idx]; if (!c) return;
      store.fcMastered[c.id] = true; saveStore();
      if (state.flashcard.idx < l.length - 1) state.flashcard.idx++;
      state.flashcard.flipped = false; render(); toast("✨ Đã đánh dấu thuộc thẻ!");
    });
    const fcLater = document.getElementById("fcMarkLaterBtn");
    if (fcLater) fcLater.addEventListener("click", () => {
      const l = getFilteredFlashcards(); const c = l[state.flashcard.idx]; if (!c) return;
      delete store.fcMastered[c.id]; saveStore();
      if (state.flashcard.idx < l.length - 1) state.flashcard.idx++;
      state.flashcard.flipped = false; render();
    });
  }

  // Global Listeners
  document.getElementById("brandBtn").addEventListener("click", () => setTab("outline"));
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.tab)));
  document.getElementById("themeToggle").addEventListener("click", () => {
    store.theme = store.theme === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  });
  document.getElementById("modalCloseBtn").addEventListener("click", () => { document.getElementById("modalBackdrop").hidden = true; });
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") document.getElementById("modalBackdrop").hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (state.tab === "practice" && state.practice.mode === "focus") {
      const list = getFilteredPractice();
      const cur = list[state.practice.idx];
      if (!cur) return;
      if (e.key === "ArrowRight" && state.practice.idx < list.length - 1) { state.practice.idx++; render(); }
      else if (e.key === "ArrowLeft" && state.practice.idx > 0) { state.practice.idx--; render(); }
      else if (cur.type === "mc" && state.practice.answers[cur.id] === undefined) {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = map[e.key.toLowerCase()];
        if (idx !== undefined) {
          state.practice.answers[cur.id] = idx;
          markProgress(cur.id, idx === cur.data.answer);
          render();
        }
      }
    } else if (state.tab === "flashcard") {
      const list = getFilteredFlashcards();
      if (e.code === "Space") {
        e.preventDefault();
        state.flashcard.flipped = !state.flashcard.flipped;
        const box = document.getElementById("fcFlipBox");
        if (box) box.classList.toggle("flipped", state.flashcard.flipped);
      } else if (e.key === "ArrowRight" && state.flashcard.idx < list.length - 1) {
        state.flashcard.idx++; state.flashcard.flipped = false; render();
      } else if (e.key === "ArrowLeft" && state.flashcard.idx > 0) {
        state.flashcard.idx--; state.flashcard.flipped = false; render();
      }
    }
  });

  const initHash = (window.location.hash || "").replace("#", "").trim();
  if (["outline", "exam", "practice", "essay", "flashcard"].includes(initHash)) state.tab = initHash;

  if (window.self !== window.top) {
    document.documentElement.classList.add("is-embedded");
    window.addEventListener("message", (ev) => {
      const d = ev.data;
      if (!d || typeof d !== "object") return;
      if (d.type === "portal:theme" && (d.theme === "dark" || d.theme === "light")) {
        store.theme = d.theme;
        applyTheme();
      } else if (d.type === "portal:tinNavigate") {
        if (["outline", "exam", "practice", "essay", "flashcard"].includes(d.target)) setTab(d.target);
      } else if (d.type === "portal:pingStats") {
        emitPortalStats();
      }
    });
  }

  applyTheme();
  syncNav();
  render();
  if (window.self !== window.top) {
    try { window.parent.postMessage({ type: "tin:ready" }, "*"); } catch {}
    emitPortalStats();
  }
})();
