/* ==========================================================================
   Hadith Ai.BOT v4 — Cinema Editorial Motion Engine
   Gliding Pill Nav · Cinematic Top-Edge Exit Dissolve · Cool-Running 120Hz
   ========================================================================== */

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  /* ------------------------------------------------------------------------
     1. Toast Notification
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     2. Gliding Cinema Pill Navigation + Mobile Dock + Progress Hairline
     ------------------------------------------------------------------------ */
  const navCenter = document.getElementById("nav-pill-center");
  const navGlider = document.getElementById("nav-glider");
  const navLinks = document.querySelectorAll("#nav-pill-center a[data-nav]");
  const dockLinks = document.querySelectorAll("#mobile-dock a[data-nav]");
  const navProgress = document.getElementById("nav-progress");
  const sections = document.querySelectorAll("section[data-chapter]");

  function moveGlider(activeLink) {
    if (!navGlider || !navCenter || !activeLink) return;
    const parentRect = navCenter.getBoundingClientRect();
    const rect = activeLink.getBoundingClientRect();
    if (rect.width === 0) return;
    navGlider.style.left = `${rect.left - parentRect.left}px`;
    navGlider.style.width = `${rect.width}px`;
    navGlider.style.opacity = "1";
  }

  let ticking = false;
  function updateScrollUI() {
    ticking = false;
    const scrollY = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (navProgress) navProgress.style.transform = `scaleX(${progress})`;

    let currentId = "hero";
    const probe = scrollY + window.innerHeight * 0.36;
    sections.forEach((sec) => {
      if (sec.offsetTop <= probe) currentId = sec.getAttribute("id") || currentId;
    });

    // Map intermediate sections cleanly to nav items
    const navMap = { portal: "hero", faq: "story", cta: "connect" };
    const mappedId = navMap[currentId] || currentId;

    let activeNavEl = null;
    navLinks.forEach((a) => {
      const isAct = a.getAttribute("data-nav") === mappedId;
      a.classList.toggle("active", isAct);
      if (isAct) activeNavEl = a;
    });
    dockLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === mappedId));
    if (activeNavEl) moveGlider(activeNavEl);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollUI);

  /* ------------------------------------------------------------------------
     3. GSAP Cinema Choreography:
        - Smooth Hero Entrance
        - Creative Top-Edge Dissolve as Headings Pass Above the Header
        - Manifesto Word-by-Word Reveal
        - 3D iPhone 16 Pro Max Emergence from Below
     ------------------------------------------------------------------------ */
  if (typeof gsap !== "undefined" && !prefersReduced) {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
    }

    gsap.from(".reveal-hero", {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
    });

    if (typeof ScrollTrigger !== "undefined") {
      // Creative Top-Edge Cinematic Exit Dissolve (gentle upward scale-down + fade as text passes header)
      gsap.utils.toArray(".cinema-exit").forEach((block) => {
        gsap.to(block, {
          opacity: 0.08,
          y: -36,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: block,
            start: "top 14%",
            end: "bottom 4%",
            scrub: true,
          },
        });
      });

      // Manifesto word-by-word golden reveal
      const words = gsap.utils.toArray(".manifesto-word");
      if (words.length) {
        ScrollTrigger.create({
          trigger: "#portal-stage",
          start: "top 80%",
          end: "bottom 46%",
          scrub: true,
          onUpdate: (self) => {
            const litCount = Math.floor(self.progress * (words.length + 1));
            words.forEach((w, idx) => w.classList.toggle("is-lit", idx < litCount));
          },
        });
      }

      // 3D Emergence of iPhone 16 Pro Max from below
      const phone3d = document.getElementById("iphone16-3d");
      if (phone3d) {
        gsap.fromTo(
          phone3d,
          { y: 120, rotateX: 26, rotateY: -16, scale: 0.84, opacity: 0.42 },
          {
            y: 0,
            rotateX: 0,
            rotateY: -4,
            scale: 1,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#showcase",
              start: "top 86%",
              end: "center 52%",
              scrub: 0.85,
            },
          }
        );
      }

      // Smooth card reveals
      gsap.utils.toArray(".reveal-3d").forEach((el, idx) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          delay: (idx % 3) * 0.05,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Desktop-Only Specular Light Tracking & Gentle 3D Tilt (Zero Mobile Heat)
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll(".cinema-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        card.style.setProperty("--glow-o", "1");
      });
      card.addEventListener("pointerleave", () => card.style.setProperty("--glow-o", "0"));
    });

    if (typeof gsap !== "undefined") {
      document.querySelectorAll(".tilt-3d").forEach((el) => {
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.4, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotateY", { duration: 0.4, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          rx(-((e.clientY - r.top) / r.height - 0.5) * 6.5);
          ry(((e.clientX - r.left) / r.width - 0.5) * 8.5);
        });
        el.addEventListener("pointerleave", () => { rx(0); ry(0); });
      });

      const phone3d = document.getElementById("iphone16-3d");
      if (phone3d) {
        const rx = gsap.quickTo(phone3d, "rotateX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(phone3d, "rotateY", { duration: 0.5, ease: "power3.out" });
        phone3d.addEventListener("pointermove", (e) => {
          const r = phone3d.getBoundingClientRect();
          rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
          ry(((e.clientX - r.left) / r.width - 0.5) * 16);
        });
        phone3d.addEventListener("pointerleave", () => { rx(0); ry(-4); });
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Dual-Mode 4K Live WhatsApp Switcher
     ------------------------------------------------------------------------ */
  const modeBtns = document.querySelectorAll("[data-mode]");
  const panelDark = document.getElementById("panel-dark");
  const panelLight = document.getElementById("panel-light");
  const waScreenDark = document.getElementById("wa-screen-dark");
  const waScreenLight = document.getElementById("wa-screen-light");
  const phoneStageWrap = document.getElementById("iphone16-stage-wrap");
  const statusBar = document.getElementById("ios-status-bar");
  const screenEl = document.getElementById("iphone16-screen");

  function setShowcaseMode(mode) {
    const isLight = mode === "light";
    modeBtns.forEach((b) => {
      const active = b.getAttribute("data-mode") === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    panelDark?.classList.toggle("is-active", !isLight);
    panelLight?.classList.toggle("is-active", isLight);
    waScreenDark?.classList.toggle("is-active", !isLight);
    waScreenLight?.classList.toggle("is-active", isLight);
    phoneStageWrap?.classList.toggle("is-light-mode", isLight);
    if (screenEl) screenEl.style.background = isLight ? "#f8f5f0" : "#0b141a";
    if (statusBar) statusBar.style.color = isLight ? "#111b21" : "#f7f4ec";
  }

  modeBtns.forEach((btn) => btn.addEventListener("click", () => setShowcaseMode(btn.dataset.mode)));

  /* ------------------------------------------------------------------------
     6. Synchronized Interactive Surah Al-Kahf Voice-Note Waveform Player
     ------------------------------------------------------------------------ */
  const waveformEl = document.getElementById("vn-waveform");
  const phoneBarsEl = document.getElementById("phone-vn-bars");
  const playBtn = document.getElementById("vn-play-btn");
  const phonePlayBtn = document.getElementById("phone-vn-play");
  const iconPlay = document.getElementById("vn-icon-play");
  const iconPause = document.getElementById("vn-icon-pause");
  const vnTime = document.getElementById("vn-time");

  const barHeights = [26, 44, 62, 38, 78, 92, 54, 68, 86, 48, 74, 96, 60, 42, 84, 72, 50, 90, 66, 40, 76, 94, 58, 82, 46, 70, 88, 52, 64, 80, 44, 58, 36, 48, 30, 24];
  const barEls = [];
  const phoneBarEls = [];

  if (waveformEl) {
    barHeights.forEach((h) => {
      const b = document.createElement("span");
      b.className = "bar";
      b.style.height = `${h}%`;
      waveformEl.appendChild(b);
      barEls.push(b);
    });
  }
  if (phoneBarsEl) {
    barHeights.slice(0, 24).forEach((h) => {
      const b = document.createElement("span");
      b.style.height = `${h}%`;
      phoneBarsEl.appendChild(b);
      phoneBarEls.push(b);
    });
  }

  let vnPlaying = false;
  let vnProgress = 0;
  let vnInterval = null;
  let audioCtx = null;

  function playSoftChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      [293.66, 440, 587.33].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.025, now + i * 0.08 + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.1);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 1.2);
      });
    } catch { /* ignore */ }
  }

  function renderWaveform() {
    const activeIdx = Math.floor(vnProgress * barEls.length);
    barEls.forEach((b, i) => {
      b.classList.toggle("is-played", i <= activeIdx && vnProgress > 0);
      b.classList.toggle("is-current", vnPlaying && i === activeIdx);
    });
    const phoneIdx = Math.floor(vnProgress * phoneBarEls.length);
    phoneBarEls.forEach((b, i) => b.classList.toggle("is-lit", i <= phoneIdx && vnProgress > 0));

    const totalSec = 36 * 60 + 42;
    const curSec = Math.floor(vnProgress * totalSec);
    const mm = String(Math.floor(curSec / 60)).padStart(2, "0");
    const ss = String(curSec % 60).padStart(2, "0");
    if (vnTime) vnTime.textContent = `${mm}:${ss} / 36:42`;
    waveformEl?.setAttribute("aria-valuenow", String(Math.round(vnProgress * 100)));
  }

  function toggleVoicePlayer() {
    vnPlaying = !vnPlaying;
    playBtn?.setAttribute("aria-pressed", String(vnPlaying));
    if (iconPlay) iconPlay.style.display = vnPlaying ? "none" : "block";
    if (iconPause) iconPause.style.display = vnPlaying ? "block" : "none";
    if (phonePlayBtn) phonePlayBtn.textContent = vnPlaying ? "❚❚" : "▶";
    waveformEl?.classList.toggle("is-playing", vnPlaying);

    if (vnPlaying) {
      setShowcaseMode("light");
      playSoftChime();
      clearInterval(vnInterval);
      vnInterval = setInterval(() => {
        vnProgress += 0.015;
        if (vnProgress >= 1) {
          vnProgress = 0;
          toggleVoicePlayer();
        }
        renderWaveform();
      }, 180);
    } else {
      clearInterval(vnInterval);
      renderWaveform();
    }
  }

  playBtn?.addEventListener("click", toggleVoicePlayer);
  phonePlayBtn?.addEventListener("click", toggleVoicePlayer);
  waveformEl?.addEventListener("click", (e) => {
    const rect = waveformEl.getBoundingClientRect();
    const ratio = (rect.right - e.clientX) / rect.width;
    vnProgress = Math.min(1, Math.max(0, ratio));
    renderWaveform();
  });

  /* ------------------------------------------------------------------------
     7. Copy Official Bot WhatsApp Number (+966 57 068 2492)
     ------------------------------------------------------------------------ */
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  copyPhoneBtn?.addEventListener("click", async () => {
    const num = "+966570682492";
    try {
      await navigator.clipboard.writeText(num);
      showToast("تم نسخ رقم البوت: +966 57 068 2492");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = num;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("تم نسخ رقم البوت: +966 57 068 2492");
    }
  });

  /* ------------------------------------------------------------------------
     8. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    const body = item.querySelector(".faq-body");
    btn?.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      if (body) body.style.maxHeight = open ? `${body.scrollHeight + 24}px` : "0px";
    });
  });

  // Initial sync after fonts settle
  setTimeout(updateScrollUI, 120);
})();
