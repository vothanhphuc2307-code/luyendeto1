/* ==========================================================================
   Sinh học 12 (KNTT) — Cute Animated Chibi Study Pet ("Bé Mèo Matcha")
   Roams the screen, watches you type essays, inspects with a magnifying glass,
   celebrates with hearts when right, pouts & fixes with a magic wand when wrong.
   100% Client-Side SVG + CSS (zero external dependencies)
   Attaches window.BIO12_STUDY_PET
   ========================================================================== */
(function () {
  "use strict";

  const HIDE_KEY = "bio12_study_pet_hidden";

  const IDLE_TIPS = [
    "Meo~ mai thi rồi, cố lên ní ơi! 🌱",
    "Bấm vào ô Tự luận đi, tui qua ngồi coi ní viết nè~ 👀",
    "Đừng sợ câu phả hệ, có tui soi lỗi cho! 💚",
    "Nhớ viết 'allele', 'gene', 'xác suất' cho chuẩn KNTT nha! ✨",
    "Nhấn tui để gãi cằm lấy vía 10 điểm nè~ 🐾",
  ];

  const PET_CLICK_LINES = [
    "Meo~ cố lên ní ơi, mai thi 10đ nhé! 💚",
    "Gãi cằm tui là làm bài đúng liền á~ ✨",
    "Đừng sợ Sinh 12, có tui soi lỗi cho rồi! 🌱",
    "Cưng quá trời~ làm nốt câu Tự luận nào! 🥰",
    "Chúc ní đọc đề phát là thấy đáp án liền! ⭐",
  ];

  const PET_SVG = `
    <svg class="pet-svg" viewBox="0 0 110 104" width="84" height="80" aria-hidden="true">
      <!-- Ground shadow -->
      <ellipse class="pet-shadow" cx="55" cy="94" rx="28" ry="6" fill="rgba(34,48,41,0.16)" />

      <!-- Tail -->
      <g class="pet-tail">
        <path d="M 76 74 Q 98 70 96 52 Q 95 45 90 48 Q 86 52 88 60 Q 88 67 74 68 Z"
              fill="#fffaf0" stroke="#355244" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M 90 48 Q 95 45 96 52 Q 96 56 91 57 Q 87 54 90 48 Z"
              fill="#7fcf9f" stroke="#355244" stroke-width="1.8"/>
      </g>

      <!-- Chubby Body -->
      <g class="pet-body">
        <!-- Back ears -->
        <g class="pet-ears">
          <!-- Left ear -->
          <path d="M 27 42 L 22 18 Q 22 14 27 17 L 43 29 Z"
                fill="#fffaf0" stroke="#355244" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M 28 34 L 26 22 L 37 30 Z" fill="#f7b2ad"/>
          <!-- Matcha ear tip -->
          <path d="M 22 18 Q 22 14 27 17 L 31 20 L 25 26 Z" fill="#7fcf9f"/>

          <!-- Right ear -->
          <path d="M 83 42 L 88 18 Q 88 14 83 17 L 67 29 Z"
                fill="#fffaf0" stroke="#355244" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M 82 34 L 84 22 L 73 30 Z" fill="#f7b2ad"/>
          <!-- Matcha ear tip -->
          <path d="M 88 18 Q 88 14 83 17 L 79 20 L 85 26 Z" fill="#7fcf9f"/>
        </g>

        <!-- Head + torso blob -->
        <path d="M 21 63
                 Q 18 35 55 30
                 Q 92 35 89 63
                 Q 91 88 55 90
                 Q 19 88 21 63 Z"
              fill="#fffaf0" stroke="#355244" stroke-width="2.8" stroke-linejoin="round"/>

        <!-- Matcha head patch -->
        <path d="M 41 32 Q 55 29 69 32 Q 66 43 55 43 Q 44 43 41 32 Z" fill="#9fe0b8" opacity="0.85"/>
        <!-- Soft belly spot -->
        <ellipse cx="55" cy="77" rx="18" ry="9" fill="#e7f7ed"/>

        <!-- Tiny cute paws -->
        <g class="pet-paws">
          <ellipse class="pet-paw-l" cx="40" cy="88" rx="8.5" ry="5.5" fill="#fffaf0" stroke="#355244" stroke-width="2.5"/>
          <ellipse class="pet-paw-r" cx="70" cy="88" rx="8.5" ry="5.5" fill="#fffaf0" stroke="#355244" stroke-width="2.5"/>
        </g>

        <!-- Cute green sprout on top of head -->
        <g class="pet-sprout">
          <path d="M 55 30 Q 55 20 55 15" stroke="#2d8a62" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <path d="M 55 19 Q 41 16 40 9 Q 49 6 55 17 Z" fill="#5fd08c" stroke="#2d8a62" stroke-width="2" stroke-linejoin="round"/>
          <path d="M 55 17 Q 68 12 70 6 Q 61 4 55 15 Z" fill="#7be3a4" stroke="#2d8a62" stroke-width="2" stroke-linejoin="round"/>
        </g>

        <!-- Whiskers -->
        <g stroke="#567565" stroke-width="1.8" stroke-linecap="round" opacity="0.72">
          <line x1="17" y1="59" x2="27" y2="61"/>
          <line x1="16" y1="66" x2="27" y2="65"/>
          <line x1="93" y1="59" x2="83" y2="61"/>
          <line x1="94" y1="66" x2="83" y2="65"/>
        </g>

        <!-- ===== FACE: NORMAL / WALK / WATCHING ===== -->
        <g class="pet-face face-normal">
          <!-- Rosy cheeks -->
          <ellipse cx="33" cy="63" rx="6" ry="3.6" fill="#fda4af" opacity="0.65"/>
          <ellipse cx="77" cy="63" rx="6" ry="3.6" fill="#fda4af" opacity="0.65"/>
          <!-- Eyes -->
          <g class="pet-eye-wrap">
            <ellipse cx="42" cy="56" rx="6.2" ry="6.6" fill="#23342c"/>
            <ellipse cx="68" cy="56" rx="6.2" ry="6.6" fill="#23342c"/>
            <g class="pet-pupils">
              <circle class="pet-pupil-l" cx="44" cy="54" r="2.5" fill="#ffffff"/>
              <circle class="pet-pupil-r" cx="70" cy="54" r="2.5" fill="#ffffff"/>
              <circle cx="40.5" cy="58.5" r="1.2" fill="#ffffff" opacity="0.8"/>
              <circle cx="66.5" cy="58.5" r="1.2" fill="#ffffff" opacity="0.8"/>
            </g>
          </g>
          <!-- Cute cat nose + w mouth -->
          <ellipse cx="55" cy="60.5" rx="2.6" ry="1.9" fill="#e07a5f"/>
          <path d="M 49 64.5 Q 52 67.5 55 63.5 Q 58 67.5 61 64.5" fill="none" stroke="#355244" stroke-width="2.1" stroke-linecap="round"/>
        </g>

        <!-- ===== FACE: HAPPY (celebrating) ===== -->
        <g class="pet-face face-happy">
          <ellipse cx="32" cy="62" rx="7.2" ry="4.2" fill="#fb7185" opacity="0.72"/>
          <ellipse cx="78" cy="62" rx="7.2" ry="4.2" fill="#fb7185" opacity="0.72"/>
          <!-- ^ ^ eyes -->
          <path d="M 35 58 Q 42 49 49 58" fill="none" stroke="#23342c" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 61 58 Q 68 49 75 58" fill="none" stroke="#23342c" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Open joyful mouth -->
          <ellipse cx="55" cy="60" rx="2.5" ry="1.8" fill="#e07a5f"/>
          <path d="M 47.5 64 Q 55 75 62.5 64 Z" fill="#f47280" stroke="#355244" stroke-width="2" stroke-linejoin="round"/>
        </g>

        <!-- ===== FACE: POUT (sulky / angry cute) ===== -->
        <g class="pet-face face-pout">
          <!-- Puffed rosy cheeks -->
          <ellipse cx="32" cy="62" rx="8.4" ry="5.6" fill="#fb7185" opacity="0.75"/>
          <ellipse cx="78" cy="62" rx="8.4" ry="5.6" fill="#fb7185" opacity="0.75"/>
          <!-- Furrowed brows -->
          <path d="M 34 46 L 47 51" stroke="#23342c" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M 76 46 L 63 51" stroke="#23342c" stroke-width="2.8" stroke-linecap="round"/>
          <!-- Sulky eyes -->
          <ellipse cx="42" cy="56.5" rx="5.6" ry="5.4" fill="#23342c"/>
          <ellipse cx="68" cy="56.5" rx="5.6" ry="5.4" fill="#23342c"/>
          <circle cx="43.5" cy="55" r="2" fill="#fff"/>
          <circle cx="69.5" cy="55" r="2" fill="#fff"/>
          <!-- Pout mouth -->
          <ellipse cx="55" cy="60.5" rx="2.3" ry="1.7" fill="#e07a5f"/>
          <path d="M 49 67 Q 55 62.5 61 67" fill="none" stroke="#355244" stroke-width="2.3" stroke-linecap="round"/>
          <!-- Cute anger vein mark -->
          <g class="pet-anger-mark" stroke="#ef4444" stroke-width="2.3" stroke-linecap="round" fill="none">
            <path d="M 79 27 Q 83 31 79 35"/>
            <path d="M 88 27 Q 84 31 88 35"/>
            <path d="M 79 27 Q 83.5 30 88 27"/>
            <path d="M 79 35 Q 83.5 32 88 35"/>
          </g>
        </g>

        <!-- ===== PROP: MAGNIFYING GLASS (inspecting) ===== -->
        <g class="pet-prop-glass">
          <line x1="25" y1="73" x2="12" y2="87" stroke="#6b4f3a" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="33" cy="60" r="14" fill="rgba(167,243,208,0.34)" stroke="#2d8a62" stroke-width="3.6"/>
          <path d="M 25 53 Q 29 49 36 50" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
        </g>

        <!-- ===== PROP: MAGIC WAND (fixing) ===== -->
        <g class="pet-prop-wand">
          <line x1="82" y1="76" x2="100" y2="42" stroke="#9b6bff" stroke-width="4" stroke-linecap="round"/>
          <polygon points="100,32 103,39 110,39.5 104.5,44 106,51 100,47 94,51 95.5,44 90,39.5 97,39"
                   fill="#fde047" stroke="#d97706" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
      </g>
    </svg>
  `;

  let mounted = false;
  let rootEl = null;
  let actorEl = null;
  let svgWrapEl = null;
  let bubbleEl = null;
  let bubbleTextEl = null;
  let bubbleActionsEl = null;
  let particleEl = null;
  let toggleBtn = null;
  let pupilL = null;
  let pupilR = null;

  let hidden = false;
  try {
    hidden = localStorage.getItem(HIDE_KEY) === "1";
  } catch (_) {}

  const st = {
    x: 140,
    y: 500,
    facing: 1,
    state: "idle",
    watchEl: null,
    lastTypingBubbleAt: 0,
    lastBubbleKey: "",
    roamTimer: null,
    stateTimer: null,
    blurTimer: null,
    inspectTimer: null,
    fixTimer: null,
    tipIdx: 0,
    callbacks: null,
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function isMobileViewport() {
    return window.innerWidth <= 640;
  }

  function petHeight() {
    return isMobileViewport() ? 64 : 82;
  }

  function groundY() {
    const vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    if (isMobileViewport()) {
      return Math.max(96, Math.round(vh - petHeight() - 12));
    }
    return Math.max(120, Math.round(vh - 96));
  }

  function petWidth() {
    return isMobileViewport() ? 66 : 86;
  }

  function maxPetX() {
    return Math.max(40, window.innerWidth - petWidth() - 12);
  }

  function updateEdgeClasses() {
    if (!actorEl) return;
    if (isMobileViewport()) {
      const onRight = st.x > window.innerWidth * 0.45;
      actorEl.classList.toggle("near-right", onRight);
      actorEl.classList.toggle("near-left", !onRight);
    } else {
      actorEl.classList.toggle("near-right", st.x > window.innerWidth - 270);
      actorEl.classList.toggle("near-left", st.x < 120);
    }
    actorEl.classList.toggle("near-top", st.y < 160);
    actorEl.classList.toggle("facing-left", st.facing < 0);
  }

  function moveTo(tx, ty, durationMs) {
    if (!actorEl) return;
    const x = clamp(Math.round(tx), 18, maxPetX());
    const y = clamp(Math.round(ty), 92, groundY());
    const dist = Math.hypot(x - st.x, y - st.y);
    if (Math.abs(x - st.x) > 4) {
      st.facing = x >= st.x ? 1 : -1;
    }
    const dur = durationMs != null ? durationMs : clamp(Math.round(dist * 3.1), 320, 1750);
    st.x = x;
    st.y = y;
    actorEl.style.transitionDuration = `${dur}ms`;
    actorEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    updateEdgeClasses();
    return dur;
  }

  function setState(nextState) {
    if (!actorEl) return;
    st.state = nextState;
    actorEl.className = `pet-actor state-${nextState}`;
    if (hidden) actorEl.classList.add("is-hidden");
    updateEdgeClasses();
  }

  function setPupilOffset(dx, dy) {
    if (!pupilL || !pupilR) return;
    const cx = clamp(dx, -2.5, 2.5);
    const cy = clamp(dy, -2.0, 2.0);
    pupilL.setAttribute("cx", String(42 + cx));
    pupilL.setAttribute("cy", String(55.5 + cy));
    pupilR.setAttribute("cx", String(68 + cx));
    pupilR.setAttribute("cy", String(55.5 + cy));
  }

  function spawnParticles(emojis, count) {
    if (!particleEl || hidden) return;
    const n = count || emojis.length;
    for (let i = 0; i < n; i++) {
      const span = document.createElement("span");
      span.className = "pet-particle";
      span.textContent = emojis[i % emojis.length];
      span.style.left = `${14 + Math.random() * 56}px`;
      span.style.top = `${6 + Math.random() * 24}px`;
      span.style.animationDelay = `${i * 80}ms`;
      span.style.setProperty("--pet-dx", `${Math.round((Math.random() - 0.5) * 44)}px`);
      particleEl.appendChild(span);
      setTimeout(() => span.remove(), 1100 + i * 90);
    }
  }

  function showBubble(text, actions, autoHideMs, opts) {
    if (!bubbleEl || !bubbleTextEl || !bubbleActionsEl || hidden) return;
    const dismissible = !!(opts && opts.dismissible);
    const closeBtn = bubbleEl.querySelector(".pet-bubble-close");
    if (closeBtn) closeBtn.hidden = !dismissible;
    bubbleTextEl.textContent = text;
    bubbleActionsEl.innerHTML = "";
    if (Array.isArray(actions) && actions.length) {
      actions.forEach((act) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `pet-bubble-btn ${act.primary ? "is-primary" : ""}`;
        btn.textContent = act.label;
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (typeof act.onClick === "function") act.onClick();
        });
        bubbleActionsEl.appendChild(btn);
      });
    }
    bubbleEl.classList.add("is-open");
    clearTimeout(st.stateTimer);
    if (autoHideMs && autoHideMs > 0) {
      st.stateTimer = setTimeout(() => {
        if (st.state !== "pout") {
          hideBubble();
        }
      }, autoHideMs);
    }
  }

  function hideBubble() {
    if (!bubbleEl) return;
    bubbleEl.classList.remove("is-open");
  }

  function clearActionTimers() {
    clearTimeout(st.inspectTimer);
    clearTimeout(st.fixTimer);
    clearTimeout(st.blurTimer);
    clearTimeout(st.stateTimer);
  }

  function scheduleRoam(delayMs) {
    clearTimeout(st.roamTimer);
    if (hidden) return;
    st.roamTimer = setTimeout(() => {
      if (hidden) return;
      if (st.state !== "idle") {
        scheduleRoam(2800);
        return;
      }
      const leftBound = 104;
      const rightBound = Math.max(leftBound + 40, maxPetX() - 12);
      const nextX = leftBound + Math.random() * (rightBound - leftBound);
      const dur = moveTo(nextX, groundY());
      setState("walk");
      setPupilOffset(st.facing * 1.4, 0);
      setTimeout(() => {
        if (st.state === "walk") {
          setState("idle");
          setPupilOffset(0, 0);
          if (Math.random() < 0.35 && !bubbleEl.classList.contains("is-open")) {
            const tip = IDLE_TIPS[st.tipIdx % IDLE_TIPS.length];
            st.tipIdx++;
            showBubble(tip, null, 4200);
          }
        }
      }, dur + 60);
      scheduleRoam(4800 + Math.random() * 3200);
    }, delayMs || 4200);
  }

  function computeSpotNearElement(el) {
    const pw = petWidth();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // On mobile, dock cleanly at bottom-right safe corner so she never covers
    // textareas, MC options, or action buttons.
    if (isMobileViewport()) {
      return { x: Math.max(96, vw - pw - 10), y: groundY(), facing: -1 };
    }

    if (!el || typeof el.getBoundingClientRect !== "function") {
      return { x: Math.max(120, vw - 180), y: groundY(), facing: -1 };
    }
    const r = el.getBoundingClientRect();

    // Prefer right side of the textarea if room exists; otherwise bottom-right corner safely below
    let tx;
    let ty;
    let facing = -1;
    if (vw - r.right >= pw + 18) {
      tx = r.right + 10;
      ty = clamp(r.bottom - 72, 110, vh - 96);
      facing = -1;
    } else {
      tx = clamp(r.right - pw - 8, 18, maxPetX());
      ty = clamp(r.bottom + 8, 110, vh - 96);
      facing = -1;
    }
    return { x: tx, y: ty, facing };
  }

  function updateToggleLabel() {
    if (!toggleBtn) return;
    toggleBtn.textContent = hidden ? "🐾 Gọi bé Mầm" : "🐾 Ẩn bé";
    toggleBtn.classList.toggle("is-summon", hidden);
  }

  function setHidden(val) {
    hidden = !!val;
    try {
      localStorage.setItem(HIDE_KEY, hidden ? "1" : "0");
    } catch (_) {}
    if (actorEl) actorEl.classList.toggle("is-hidden", hidden);
    updateToggleLabel();
    if (hidden) {
      clearTimeout(st.roamTimer);
      clearActionTimers();
      hideBubble();
    } else {
      setState("happy");
      spawnParticles(["💚", "✨", "🌱"], 3);
      showBubble("Meo~ bé Mầm quay lại coi ní học rồi nè! 💚", null, 3600);
      setTimeout(() => {
        if (st.state === "happy") setState("idle");
      }, 2200);
      scheduleRoam(4200);
    }
  }

  function pulseTextarea(el) {
    if (!el || !el.classList) return;
    el.classList.remove("pet-fixed-glow");
    void el.offsetWidth;
    el.classList.add("pet-fixed-glow");
    setTimeout(() => el.classList.remove("pet-fixed-glow"), 950);
  }

  // ==========================================================================
  // PUBLIC INTERACTIONS
  // ==========================================================================
  function watchElement(el) {
    ensureMounted();
    if (hidden || !el) return;
    clearActionTimers();
    st.watchEl = el;
    const spot = computeSpotNearElement(el);
    moveTo(spot.x, spot.y, 480);
    st.facing = spot.facing;
    setState("watching");
    setPupilOffset(-2.0, -0.4);
    showBubble("Đang chăm chú coi ní viết nè~ 👀", null, 0);
  }

  function onTyping(el, essayId, analysis) {
    ensureMounted();
    if (hidden || !el) return;
    clearTimeout(st.blurTimer);
    st.watchEl = el;

    // Gentle pupil sweep like reading left-to-right
    const len = (el.value || "").length;
    const sweep = ((len % 14) / 14) * 2.4 - 1.2;
    setPupilOffset(-1.2 + sweep * 0.6, -0.5);

    if (st.state !== "watching" && st.state !== "inspecting" && st.state !== "fixing") {
      const spot = computeSpotNearElement(el);
      moveTo(spot.x, spot.y, 380);
      st.facing = spot.facing;
      setState("watching");
    }

    const now = Date.now();
    if (analysis && !analysis.empty && now - st.lastTypingBubbleAt > 3800) {
      if (analysis.factualErrors && analysis.factualErrors.length > 0) {
        const key = `f_${analysis.factualErrors.length}`;
        if (key !== st.lastBubbleKey) {
          st.lastBubbleKey = key;
          st.lastTypingBubbleAt = now;
          showBubble("Ơ khoan... hình như có chỗ hơi sai sai á? 🤨", null, 0);
        }
      } else if (
        analysis.allIssues &&
        analysis.allIssues.length === 0 &&
        analysis.fullCount === analysis.totalCriteria &&
        analysis.totalCriteria > 0
      ) {
        const key = "perfect_typing";
        if (key !== st.lastBubbleKey) {
          st.lastBubbleKey = key;
          st.lastTypingBubbleAt = now;
          showBubble("Ôi viết mượt ghê, bấm kiểm tra coi 10đ không nè! ✨", null, 0);
          spawnParticles(["✨", "💚"], 2);
        }
      } else {
        const key = "writing";
        if (key !== st.lastBubbleKey) {
          st.lastBubbleKey = key;
          st.lastTypingBubbleAt = now;
          showBubble("Cố lên ní ơi, bé vẫn đang nhìn ní viết nè~ 🐾", null, 0);
        }
      }
    }
  }

  function stopWatching() {
    if (!mounted || hidden) return;
    clearTimeout(st.blurTimer);
    st.blurTimer = setTimeout(() => {
      if (st.state === "watching") {
        hideBubble();
        moveTo(clamp(st.x, 120, maxPetX()), groundY(), 680);
        setState("idle");
        setPupilOffset(0, 0);
        st.lastBubbleKey = "";
        scheduleRoam(4800);
      }
    }, 1800);
  }

  function inspectAndReact(anchorEl, essayId, analysis, callbacks) {
    ensureMounted();
    if (hidden) return;
    clearActionTimers();
    st.callbacks = callbacks || null;
    st.watchEl = anchorEl || st.watchEl;

    const spot = computeSpotNearElement(anchorEl);
    moveTo(spot.x, spot.y, 420);
    st.facing = spot.facing;
    setState("inspecting");
    setPupilOffset(-1.6, 0);
    showBubble("Để tui đeo kính lúp soi bài ní nha... 🔍", null, 0);

    st.inspectTimer = setTimeout(() => {
      if (hidden) return;
      if (!analysis || analysis.empty) {
        setState("idle");
        setPupilOffset(0, -0.5);
        showBubble("Ủa chưa gõ chữ nào sao tui chấm được ní ơi~ 😅", null, 4200);
        scheduleRoam(5500);
        return;
      }

      const errCount = (analysis.allIssues || []).length;
      const missCount = (analysis.missingCount || 0) + (analysis.partialCount || 0);

      if (errCount > 0) {
        setState("pout");
        spawnParticles(["💢", "😤"], 2);
        const actions = [];
        if (callbacks && typeof callbacks.onFixAll === "function") {
          actions.push({
            label: "🪄 Để bé sửa lại cho!",
            primary: true,
            onClick: () => callbacks.onFixAll(),
          });
        }
        showBubble(
          `Hứ! Sai ${errCount} chỗ rồi kìa, dỗi á nha 😤💢 Để tui sửa lại cho nè!`,
          actions,
          0
        );
      } else if (missCount > 0) {
        setState("pout");
        spawnParticles(["💭", "😤"], 2);
        const actions = [];
        if (callbacks && typeof callbacks.onInsertAll === "function") {
          actions.push({
            label: `🧩 Chèn nốt ${missCount} ý thiếu`,
            primary: true,
            onClick: () => callbacks.onInsertAll(),
          });
        }
        showBubble(
          `Không sai chính tả nhưng còn thiếu ${missCount} ý ăn điểm á! Dỗi nhẹ 😤`,
          actions,
          0
        );
      } else if (Array.isArray(analysis.examWarnings) && analysis.examWarnings.length > 0) {
        setState("happy");
        spawnParticles(["✨", "💡"], 3);
        showBubble(
          `Gần trọn 10/10 rồi nè! Nhắc nhẹ: ${analysis.examWarnings[0].title} 💡`,
          null,
          6500,
          { dismissible: true }
        );
        st.stateTimer = setTimeout(() => {
          if (st.state === "happy") {
            hideBubble();
            setState("idle");
            scheduleRoam(4800);
          }
        }, 6500);
      } else {
        setState("happy");
        spawnParticles(["💚", "✨", "⭐", "🌸"], 5);
        showBubble(
          "Giỏi xỉu luôn ní ơi!! Chuẩn 10/10 không có nhưng! 🥰✨",
          null,
          6500
        );
        st.stateTimer = setTimeout(() => {
          if (st.state === "happy") {
            hideBubble();
            setState("idle");
            scheduleRoam(4800);
          }
        }, 6500);
      }
    }, 680);
  }

  function playFixAnimation(anchorEl, afterAnalysis, callbacks) {
    ensureMounted();
    if (hidden) return;
    clearActionTimers();
    if (anchorEl) {
      const spot = computeSpotNearElement(anchorEl);
      moveTo(spot.x, spot.y, 320);
      st.facing = spot.facing;
      pulseTextarea(anchorEl);
    }
    setState("fixing");
    spawnParticles(["🪄", "✨", "⭐", "💚"], 5);
    showBubble("Hô biến sửa sạch cho ní nè! 🪄✨", null, 0);

    st.fixTimer = setTimeout(() => {
      if (hidden) return;
      if (!afterAnalysis) {
        setState("happy");
        showBubble("Xong rồi nè! Cưng quá trời~ 💚", null, 3800);
        return;
      }
      const errLeft = (afterAnalysis.allIssues || []).length;
      const missLeft = (afterAnalysis.missingCount || 0) + (afterAnalysis.partialCount || 0);

      if (errLeft === 0 && missLeft === 0) {
        setState("happy");
        spawnParticles(["💚", "✨", "🌸", "⭐", "🎉"], 6);
        showBubble("Sửa xong chuẩn 10/10 rồi nè! Hết dỗi liền, cưng quá trời~ 💚✨", null, 6500);
        st.stateTimer = setTimeout(() => {
          if (st.state === "happy") {
            hideBubble();
            setState("idle");
            scheduleRoam(4800);
          }
        }, 6500);
      } else if (errLeft === 0) {
        setState("happy");
        spawnParticles(["💚", "✨"], 3);
        const actions = [];
        if (callbacks && typeof callbacks.onInsertAll === "function") {
          actions.push({
            label: `🧩 Chèn nốt ${missLeft} ý thiếu`,
            primary: true,
            onClick: () => callbacks.onInsertAll(),
          });
        }
        showBubble(
          `Hết lỗi câu chữ rồi nha! Hết dỗi liền~ Còn thiếu ${missLeft} ý, bấm chèn nốt là 10đ! 🌟`,
          actions,
          0
        );
      } else {
        setState("pout");
        const actions = [];
        if (callbacks && typeof callbacks.onFixAll === "function") {
          actions.push({
            label: "🪄 Sửa nốt lỗi còn lại",
            primary: true,
            onClick: () => callbacks.onFixAll(),
          });
        }
        showBubble(`Vẫn còn ${errLeft} lỗi nhỏ nữa kìa, để bé sửa tiếp nha!`, actions, 0);
      }
    }, 680);
  }

  function hintQuiz(anchorEl, hintText) {
    ensureMounted();
    if (hidden || !hintText) return;
    clearActionTimers();
    const spot = computeSpotNearElement(anchorEl);
    moveTo(spot.x, spot.y, 420);
    st.facing = spot.facing;
    setState("hint");
    setPupilOffset(-1.6, -0.4);
    spawnParticles(["💡", "🤔"], 2);
    showBubble(hintText, null, 9000, { dismissible: true });
    st.stateTimer = setTimeout(() => {
      if (st.state === "hint") {
        hideBubble();
        setState("idle");
        setPupilOffset(0, 0);
        scheduleRoam(5200);
      }
    }, 9000);
  }

  function nodQuiz(anchorEl) {
    ensureMounted();
    if (hidden) return;
    clearActionTimers();
    if (anchorEl) {
      const spot = computeSpotNearElement(anchorEl);
      moveTo(spot.x, spot.y, 380);
      st.facing = spot.facing;
    }
    setState("happy");
    spawnParticles(["✨", "💚"], 2);
    showBubble("Chuẩn hướng hơn rồi đó ní ơi~ 😉✨", null, 2800, { dismissible: false });
    st.stateTimer = setTimeout(() => {
      if (st.state === "happy") {
        hideBubble();
        setState("idle");
        setPupilOffset(0, 0);
        scheduleRoam(5200);
      }
    }, 2800);
  }

  function hintEssay(anchorEl, level, total) {
    ensureMounted();
    if (hidden) return;
    clearActionTimers();
    if (anchorEl) {
      const spot = computeSpotNearElement(anchorEl);
      moveTo(spot.x, spot.y, 380);
      st.facing = spot.facing;
    }
    setState("hint");
    setPupilOffset(-1.5, -0.3);
    spawnParticles(["💡"], 1);
    const msg =
      level >= total
        ? `Mở khung điền khuyết rồi nè (${level}/${total}), bấm chép vào ô rồi tự điền chỗ trống nha! ✍️`
        : `Bé mở gợi ý mức ${level}/${total} rồi nè, ní thử tự viết tiếp nha! 💡`;
    showBubble(msg, null, 4200, { dismissible: true });
    st.stateTimer = setTimeout(() => {
      if (st.state === "hint") {
        hideBubble();
        setState("idle");
        scheduleRoam(5200);
      }
    }, 4200);
  }

  function reactGeneral(type, message) {
    ensureMounted();
    if (hidden) return;
    clearActionTimers();
    if (type === "happy") {
      setState("happy");
      spawnParticles(["💚", "✨", "⭐"], 4);
    } else if (type === "pout") {
      setState("pout");
      spawnParticles(["💢"], 2);
    } else {
      setState("idle");
    }
    if (message) showBubble(message, null, 5200);
    st.stateTimer = setTimeout(() => {
      if (st.state === "happy" || st.state === "pout") {
        hideBubble();
        setState("idle");
        scheduleRoam(4500);
      }
    }, 5200);
  }

  // ==========================================================================
  // MOUNTING
  // ==========================================================================
  function ensureMounted() {
    if (mounted || !document.body) return;
    mounted = true;

    rootEl = document.createElement("div");
    rootEl.id = "bioStudyPetRoot";
    rootEl.className = "pet-layer";
    rootEl.setAttribute("aria-live", "polite");

    actorEl = document.createElement("div");
    actorEl.className = "pet-actor state-idle" + (hidden ? " is-hidden" : "");
    actorEl.innerHTML = `
      <div class="pet-bubble" role="status">
        <button type="button" class="pet-bubble-close" aria-label="Đóng gợi ý" hidden>✕</button>
        <div class="pet-bubble-text"></div>
        <div class="pet-bubble-actions"></div>
      </div>
      <div class="pet-particles" aria-hidden="true"></div>
      <div class="pet-svg-wrap" title="Bé Mèo Matcha — Nhấn để gãi cằm!">
        ${PET_SVG}
      </div>
    `;

    toggleBtn = document.createElement("button");
    toggleBtn.id = "bioPetToggleBtn";
    toggleBtn.type = "button";
    toggleBtn.className = "pet-toggle-pill";
    toggleBtn.addEventListener("click", () => setHidden(!hidden));

    rootEl.appendChild(actorEl);
    rootEl.appendChild(toggleBtn);
    document.body.appendChild(rootEl);

    svgWrapEl = actorEl.querySelector(".pet-svg-wrap");
    bubbleEl = actorEl.querySelector(".pet-bubble");
    bubbleTextEl = actorEl.querySelector(".pet-bubble-text");
    bubbleActionsEl = actorEl.querySelector(".pet-bubble-actions");
    particleEl = actorEl.querySelector(".pet-particles");
    pupilL = actorEl.querySelector(".pet-pupil-l");
    pupilR = actorEl.querySelector(".pet-pupil-r");
    const closeBtn = actorEl.querySelector(".pet-bubble-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        hideBubble();
        if (st.state === "hint") {
          setState("idle");
          scheduleRoam(4800);
        }
      });
    }

    // Click to pet!
    svgWrapEl.addEventListener("click", () => {
      if (hidden) return;
      const prev = st.state;
      setState("happy");
      spawnParticles(["💚", "✨", "🌸"], 4);
      const line = PET_CLICK_LINES[Math.floor(Math.random() * PET_CLICK_LINES.length)];
      showBubble(line, null, 3400);
      clearTimeout(st.stateTimer);
      st.stateTimer = setTimeout(() => {
        if (st.state === "happy") {
          hideBubble();
          setState(prev === "pout" ? "pout" : "idle");
        }
      }, 2800);
    });

    // Initial placement safely at bottom-right
    st.x = clamp(window.innerWidth - 190, 120, maxPetX());
    st.y = groundY();
    actorEl.style.transform = `translate3d(${st.x}px, ${st.y}px, 0)`;
    updateEdgeClasses();
    updateToggleLabel();

    if (!hidden) {
      setTimeout(() => {
        if (!hidden && st.state === "idle") {
          showBubble("Meo~ bé Mầm đây! Bấm vào Tự luận tui soi bài cho nha 🌱", null, 4500);
        }
      }, 900);
      scheduleRoam(5200);
    }

    window.addEventListener("resize", () => {
      if (!mounted) return;
      moveTo(st.x, st.state === "idle" || st.state === "walk" ? groundY() : st.y, 180);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureMounted);
  } else {
    ensureMounted();
  }

  window.BIO12_STUDY_PET = {
    watchElement,
    onTyping,
    stopWatching,
    inspectAndReact,
    playFixAnimation,
    hintQuiz,
    nodQuiz,
    hintEssay,
    reactGeneral,
    setHidden,
    isHidden: () => hidden,
    ensureMounted,
  };
})();
