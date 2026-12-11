/* ==========================================================================
   Hadith Ai.BOT — 60fps Motion Engine, Three.js 3D Rosette, & Interactions
   Single-RAF Master Loop: Lenis + GSAP ScrollTrigger + Three.js WebGL
   ========================================================================== */

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const isMobile = isTouch || window.innerWidth < 1024;

  /* ------------------------------------------------------------------------
     1. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  /* ------------------------------------------------------------------------
     2. Three.js Procedural 3D Islamic Rosette + Circuit Traces + Nur Dust
     ------------------------------------------------------------------------ */
  function initThreeScene() {
    const canvas = document.getElementById("gl-canvas");
    if (!canvas || typeof THREE === "undefined") return { render: () => {} };

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return { render: () => {} };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Warm sanctuary lighting
    const ambient = new THREE.AmbientLight(0x1f3a2e, 1.4);
    scene.add(ambient);

    const goldKey = new THREE.PointLight(0xfff1c1, 2.8, 25);
    goldKey.position.set(4, 3.5, 5);
    scene.add(goldKey);

    const emeraldRim = new THREE.PointLight(0x1fd66c, 1.8, 22);
    emeraldRim.position.set(-4.5, -3, 4);
    scene.add(emeraldRim);

    // Master rotating geometric sanctuary group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf2c96b,
      metalness: 0.88,
      roughness: 0.24,
      transparent: true,
      opacity: 0.26,
      wireframe: true,
    });

    // Concentric sacred geometry rings (12-fold symmetry echo)
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.025, 12, 72), goldMat);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.015, 10, 64), goldMat);
    ring2.rotation.x = Math.PI / 5;
    const ring3 = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 1), goldMat);
    coreGroup.add(ring1, ring2, ring3);

    // Radiating circuit-trace lines
    const traceMat = new THREE.LineBasicMaterial({
      color: 0xf2c96b,
      transparent: true,
      opacity: 0.18,
    });
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const pts = [
        new THREE.Vector3(Math.cos(angle) * 1.4, Math.sin(angle) * 1.4, 0),
        new THREE.Vector3(Math.cos(angle) * 3.8, Math.sin(angle) * 3.8, (i % 2 ? 0.35 : -0.35)),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      coreGroup.add(new THREE.Line(geo, traceMat));
    }

    // Floating Golden Nur Particles
    const count = isMobile ? 220 : 680;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cGold = new THREE.Color(0xf2c96b);
    const cCream = new THREE.Color(0xfff4cc);
    const cEmerald = new THREE.Color(0x1fd66c);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;

      const pick = Math.random();
      const col = pick < 0.65 ? cGold : pick < 0.88 ? cCream : cEmerald;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    if (!isTouch) {
      window.addEventListener("pointermove", (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
      });
    }

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      canvas.style.opacity = "0";
    });

    // Render one static frame if reduced motion is preferred
    if (prefersReduced) {
      renderer.render(scene, camera);
      return { render: () => {} };
    }

    return {
      render(time, scrollProgress) {
        if (document.hidden) return;
        const t = time * 0.35;
        coreGroup.rotation.z = t * 0.14 + scrollProgress * Math.PI * 1.4;
        coreGroup.rotation.y = Math.sin(t * 0.4) * 0.25 + mouseX + scrollProgress * 1.2;
        coreGroup.rotation.x = Math.cos(t * 0.3) * 0.18 + mouseY;
        const s = 1 + Math.sin(scrollProgress * Math.PI) * 0.35;
        coreGroup.scale.setScalar(s);

        particles.rotation.y = t * 0.06 + scrollProgress * 0.65;
        particles.rotation.x = scrollProgress * 0.25;
        camera.position.z = 7.2 - Math.sin(scrollProgress * Math.PI) * 1.3;

        renderer.render(scene, camera);
      },
    };
  }

  /* ------------------------------------------------------------------------
     3. Lenis Smooth Scroll + GSAP ScrollTrigger + Dynamic Island Nav
     ------------------------------------------------------------------------ */
  const dynamicNav = document.getElementById("dynamic-nav");
  const navProgress = document.getElementById("nav-progress");
  const circuitFill = document.getElementById("circuit-fill");
  const activeChapterLabel = document.getElementById("active-chapter-label");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[data-chapter]");

  let scrollProgress = 0;
  let lastScrollY = 0;

  function updateScrollUI(scrollY) {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (navProgress) navProgress.style.transform = `scaleX(${scrollProgress})`;
    if (circuitFill) circuitFill.style.transform = `scaleY(${scrollProgress})`;
    document.documentElement.style.setProperty("--scroll-angle", `${225 + scrollProgress * 90}deg`);

    // Collapse Dynamic Island pill when scrolling down past hero top
    if (dynamicNav) {
      if (scrollY > 180 && scrollY > lastScrollY) {
        dynamicNav.classList.add("is-compact");
      } else if (scrollY < 140 || scrollY < lastScrollY - 12) {
        dynamicNav.classList.remove("is-compact");
      }
    }
    lastScrollY = scrollY;

    // Active chapter detection
    let current = sections[0];
    const probe = scrollY + window.innerHeight * 0.38;
    sections.forEach((sec) => {
      if (sec.offsetTop <= probe) current = sec;
    });
    if (current) {
      const label = current.getAttribute("data-chapter");
      const id = current.getAttribute("id");
      if (activeChapterLabel && label) activeChapterLabel.textContent = label;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("data-nav") === id));
    }
  }

  const gl = initThreeScene();

  let lenis = null;
  if (!prefersReduced && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });
    lenis.on("scroll", ({ scroll }) => {
      updateScrollUI(scroll);
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.update();
    });
  } else {
    window.addEventListener("scroll", () => updateScrollUI(window.scrollY), { passive: true });
  }

  // Smooth anchor scrolling for all internal links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -76 });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    });
  });

  // GSAP Animations & Master Ticker
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);

    gsap.ticker.add((time) => {
      if (lenis) lenis.raf(time * 1000);
      gl.render(time, scrollProgress);
    });
    gsap.ticker.lagSmoothing(0);

    if (!prefersReduced) {
      // Hero entrance
      gsap.from(".reveal-hero", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Manifesto word-by-word luminance scrub
      const words = gsap.utils.toArray(".manifesto-word");
      if (words.length && typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.create({
          trigger: "#portal-stage",
          start: "top 75%",
          end: "bottom 42%",
          scrub: true,
          onUpdate: (self) => {
            const litCount = Math.floor(self.progress * (words.length + 1));
            words.forEach((w, idx) => w.classList.toggle("is-lit", idx < litCount));
          },
        });

        // Subtle rosette aperture zoom on scroll
        gsap.to("#portal-bg-img", {
          scale: 1.24,
          rotation: 8,
          ease: "none",
          scrollTrigger: {
            trigger: "#portal-stage",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Reveal cards on scroll
      if (typeof ScrollTrigger !== "undefined") {
        gsap.utils.toArray(".reveal-card").forEach((card) => {
          gsap.from(card, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });
        });
      }
    }
  } else {
    // Fallback RAF if GSAP CDN blocked
    function loop(now) {
      gl.render(now * 0.001, scrollProgress);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     4. Cursor-Reactive Liquid Glass Specular Sheen + Magnetic CTAs + 3D Tilt
     ------------------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll(".liquid-glass").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        card.style.setProperty("--glow-o", "1");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--glow-o", "0");
      });
    });

    if (typeof gsap !== "undefined") {
      document.querySelectorAll("[data-magnetic]").forEach((btn) => {
        const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
        btn.addEventListener("pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.22);
        });
        btn.addEventListener("pointerleave", () => {
          xTo(0);
          yTo(0);
        });
      });

      const iphoneStage = document.getElementById("iphone-stage");
      if (iphoneStage) {
        const rx = gsap.quickTo(iphoneStage, "rotateX", { duration: 0.55, ease: "power3.out" });
        const ry = gsap.quickTo(iphoneStage, "rotateY", { duration: 0.55, ease: "power3.out" });
        iphoneStage.addEventListener("pointermove", (e) => {
          const r = iphoneStage.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          rx(-ny * 12);
          ry(nx * 16);
        });
        iphoneStage.addEventListener("pointerleave", () => {
          rx(0);
          ry(0);
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Dual-Mode 3D WhatsApp iPhone Switcher
     ------------------------------------------------------------------------ */
  const modeBtns = document.querySelectorAll("[data-mode]");
  const panelDark = document.getElementById("panel-dark");
  const panelLight = document.getElementById("panel-light");
  const phoneDark = document.getElementById("phone-dark");
  const phoneLight = document.getElementById("phone-light");
  const stageWrap = document.getElementById("iphone-stage-wrap");

  function setShowcaseMode(mode) {
    const isLight = mode === "light";
    modeBtns.forEach((b) => {
      const active = b.getAttribute("data-mode") === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    panelDark?.classList.toggle("is-active", !isLight);
    panelLight?.classList.toggle("is-active", isLight);
    phoneDark?.classList.toggle("is-front", !isLight);
    phoneDark?.classList.toggle("is-back", isLight);
    phoneLight?.classList.toggle("is-front", isLight);
    phoneLight?.classList.toggle("is-back", !isLight);
    stageWrap?.classList.toggle("is-light-mode", isLight);
  }

  modeBtns.forEach((btn) => btn.addEventListener("click", () => setShowcaseMode(btn.dataset.mode)));
  phoneDark?.addEventListener("click", () => setShowcaseMode("dark"));
  phoneLight?.addEventListener("click", () => setShowcaseMode("light"));

  /* ------------------------------------------------------------------------
     6. Interactive Surah Al-Kahf Voice-Note Waveform Player
     ------------------------------------------------------------------------ */
  const waveformEl = document.getElementById("vn-waveform");
  const playBtn = document.getElementById("vn-play-btn");
  const iconPlay = document.getElementById("vn-icon-play");
  const iconPause = document.getElementById("vn-icon-pause");
  const vnTime = document.getElementById("vn-time");

  const barHeights = [26, 44, 62, 38, 78, 92, 54, 68, 86, 48, 74, 96, 60, 42, 84, 72, 50, 90, 66, 40, 76, 94, 58, 82, 46, 70, 88, 52, 64, 80, 44, 58, 36, 48, 30, 24];
  const barEls = [];
  if (waveformEl) {
    barHeights.forEach((h, idx) => {
      const bar = document.createElement("span");
      bar.className = "bar";
      bar.style.height = `${h}%`;
      bar.dataset.index = String(idx);
      waveformEl.appendChild(bar);
      barEls.push(bar);
    });
  }

  let vnPlaying = false;
  let vnProgress = 0; // 0..1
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
        gain.gain.exponentialRampToValueAtTime(0.03, now + i * 0.08 + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.1);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 1.2);
      });
    } catch {
      /* ignore audio block */
    }
  }

  function renderWaveform() {
    const activeIdx = Math.floor(vnProgress * barEls.length);
    barEls.forEach((b, i) => {
      b.classList.toggle("is-played", i <= activeIdx && vnProgress > 0);
      b.classList.toggle("is-current", vnPlaying && i === activeIdx);
    });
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
  waveformEl?.addEventListener("click", (e) => {
    const rect = waveformEl.getBoundingClientRect();
    // RTL: right side is 0%, left side is 100%
    const ratio = (rect.right - e.clientX) / rect.width;
    vnProgress = Math.min(1, Math.max(0, ratio));
    renderWaveform();
  });

  /* ------------------------------------------------------------------------
     7. Interactive 8-Digit / QR Pairing Console
     ------------------------------------------------------------------------ */
  const pairTabs = document.querySelectorAll("[data-pair-tab]");
  const paneCode = document.getElementById("pane-code");
  const paneQr = document.getElementById("pane-qr");
  const pairForm = document.getElementById("pair-form");
  const phoneInput = document.getElementById("phone-input");
  const codeSlots = document.querySelectorAll("#code-slots .code-slot");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  const qrTimerEl = document.getElementById("qr-timer");

  let currentCode = "HAD4-9K2M";

  pairTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.pairTab;
      pairTabs.forEach((t) => {
        const active = t.dataset.pairTab === target;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      paneCode?.classList.toggle("is-active", target === "code");
      paneQr?.classList.toggle("is-active", target === "qr");
    });
  });

  pairForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cleaned = (phoneInput?.value || "").replace(/\D/g, "");
    if (cleaned.length < 7) {
      showToast("يرجى إدخال رقم واتساب صحيح لمعاينة رمز الاقتران");
      phoneInput?.focus();
      return;
    }
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let generated = "";
    for (let i = 0; i < 8; i++) {
      generated += chars[Math.floor(Math.random() * chars.length)];
    }
    currentCode = `${generated.slice(0, 4)}-${generated.slice(4)}`;
    codeSlots.forEach((slot, idx) => {
      setTimeout(() => {
        slot.textContent = generated[idx];
      }, idx * 55);
    });
    showToast("تم تجهيز رمز المعاينة — يمكنك الربط الفعلي عبر لوحة الربط الرسمية");
  });

  copyCodeBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      showToast(`تم نسخ الرمز: ${currentCode}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = currentCode;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`تم نسخ الرمز: ${currentCode}`);
    }
  });

  // Live 60s QR countdown
  let qrSec = 60;
  setInterval(() => {
    qrSec = qrSec <= 1 ? 60 : qrSec - 1;
    if (qrTimerEl) qrTimerEl.textContent = `${qrSec}s`;
  }, 1000);

  /* ------------------------------------------------------------------------
     8. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    const body = item.querySelector(".faq-body");
    btn?.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      if (body) {
        body.style.maxHeight = open ? `${body.scrollHeight + 24}px` : "0px";
      }
    });
  });

  // Initial scroll UI sync
  updateScrollUI(window.scrollY || 0);
})();
