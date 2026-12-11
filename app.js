/* ==========================================================================
   Hadith Ai.BOT v2 — 60fps 3D Motion Engine, iPhone 16 Pro Max Scroll Rise,
   Three.js Golden Rosette Sanctuary & Interactive 4K WhatsApp Experience
   ========================================================================== */

(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const isMobile = isTouch || window.innerWidth < 1024;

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
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  /* ------------------------------------------------------------------------
     2. Three.js 3D Sculpted Golden Rosette + Orbital Rings + Nur Particles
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
    camera.position.set(0, 0, 7.4);

    scene.add(new THREE.AmbientLight(0x1f3a2e, 1.5));
    const goldKey = new THREE.PointLight(0xfff1c1, 3.0, 26);
    goldKey.position.set(4.5, 3.8, 5);
    scene.add(goldKey);

    const emeraldRim = new THREE.PointLight(0x1fd66c, 2.0, 24);
    emeraldRim.position.set(-4.8, -3.2, 4);
    scene.add(emeraldRim);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const goldWire = new THREE.MeshStandardMaterial({
      color: 0xf2c96b,
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.28,
      wireframe: true,
    });

    const emeraldWire = new THREE.MeshStandardMaterial({
      color: 0x1fd66c,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 0.16,
      wireframe: true,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.024, 12, 72), goldWire);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.016, 10, 64), emeraldWire);
    ring2.rotation.x = Math.PI / 4.5;
    const innerGeo = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 1), goldWire);
    const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.01, 8, 84), goldWire);
    outerHalo.rotation.y = Math.PI / 3;
    coreGroup.add(ring1, ring2, innerGeo, outerHalo);

    // 12-fold golden circuit rays
    const traceMat = new THREE.LineBasicMaterial({
      color: 0xf2c96b,
      transparent: true,
      opacity: 0.2,
    });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pts = [
        new THREE.Vector3(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0),
        new THREE.Vector3(Math.cos(a) * 4.1, Math.sin(a) * 4.1, i % 2 ? 0.42 : -0.42),
      ];
      coreGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), traceMat));
    }

    // Floating Golden & Emerald Nur Dust
    const count = isMobile ? 240 : 760;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cGold = new THREE.Color(0xf2c96b);
    const cCream = new THREE.Color(0xfff4cc);
    const cEmerald = new THREE.Color(0x1fd66c);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 19;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 11 - 1.5;

      const pick = Math.random();
      const col = pick < 0.64 ? cGold : pick < 0.87 ? cCream : cEmerald;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: isMobile ? 0.055 : 0.046,
        vertexColors: true,
        transparent: true,
        opacity: 0.76,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    if (!isTouch) {
      window.addEventListener("pointermove", (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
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

    if (prefersReduced) {
      renderer.render(scene, camera);
      return { render: () => {} };
    }

    return {
      render(time, progress) {
        if (document.hidden) return;
        const t = time * 0.35;
        coreGroup.rotation.z = t * 0.14 + progress * Math.PI * 1.65;
        coreGroup.rotation.y = Math.sin(t * 0.42) * 0.28 + mouseX + progress * 1.4;
        coreGroup.rotation.x = Math.cos(t * 0.3) * 0.2 + mouseY;
        const s = 1 + Math.sin(progress * Math.PI) * 0.4;
        coreGroup.scale.setScalar(s);

        outerHalo.rotation.z = -t * 0.22;
        particles.rotation.y = t * 0.06 + progress * 0.72;
        particles.rotation.x = progress * 0.28;
        camera.position.z = 7.4 - Math.sin(progress * Math.PI) * 1.5;

        renderer.render(scene, camera);
      },
    };
  }

  /* ------------------------------------------------------------------------
     3. Lenis Smooth Scroll + GSAP 3D Scroll Choreography + Dynamic Island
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
    document.documentElement.style.setProperty("--scroll-angle", `${225 + scrollProgress * 110}deg`);

    if (dynamicNav) {
      if (scrollY > 180 && scrollY > lastScrollY) {
        dynamicNav.classList.add("is-compact");
      } else if (scrollY < 140 || scrollY < lastScrollY - 12) {
        dynamicNav.classList.remove("is-compact");
      }
    }
    lastScrollY = scrollY;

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

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -78 });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    });
  });

  // GSAP Master Ticker & 3D Scroll Choreography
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
        y: 30,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (typeof ScrollTrigger !== "undefined") {
        // Chapter 2: Manifesto word-by-word golden luminance scrub + portal zoom
        const words = gsap.utils.toArray(".manifesto-word");
        if (words.length) {
          ScrollTrigger.create({
            trigger: "#portal-stage",
            start: "top 78%",
            end: "bottom 42%",
            scrub: true,
            onUpdate: (self) => {
              const litCount = Math.floor(self.progress * (words.length + 1));
              words.forEach((w, idx) => w.classList.toggle("is-lit", idx < litCount));
            },
          });
        }

        gsap.to("#portal-bg-img", {
          scale: 1.28,
          rotation: 10,
          ease: "none",
          scrollTrigger: {
            trigger: "#portal-stage",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Chapter 3: DEEP 3D EMERGENCE OF IPHONE 16 PRO MAX FROM BELOW ON SCROLL
        const phone3d = document.getElementById("iphone16-3d");
        if (phone3d) {
          gsap.fromTo(
            phone3d,
            {
              y: 165,
              z: -240,
              rotateX: 34,
              rotateY: -22,
              scale: 0.78,
              opacity: 0.35,
            },
            {
              y: 0,
              z: 0,
              rotateX: 0,
              rotateY: -5,
              scale: 1,
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "#showcase",
                start: "top 86%",
                end: "center 52%",
                scrub: 1.15,
              },
            }
          );
        }

        // 3D Perspective Card Lift Reveals across chapters
        gsap.utils.toArray(".reveal-3d").forEach((el, idx) => {
          gsap.from(el, {
            y: 44,
            rotateX: 14,
            opacity: 0,
            duration: 0.85,
            delay: (idx % 3) * 0.06,
            ease: "power3.out",
            transformPerspective: 1200,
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
  } else {
    function loop(now) {
      gl.render(now * 0.001, scrollProgress);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     4. Cursor-Reactive Specular Sheen + 3D Card Tilt + Magnetic CTAs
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
      // 3D pointer tilt on .tilt-3d cards
      document.querySelectorAll(".tilt-3d").forEach((el) => {
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.45, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotateY", { duration: 0.45, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          rx(-ny * 8);
          ry(nx * 10);
        });
        el.addEventListener("pointerleave", () => {
          rx(0);
          ry(0);
        });
      });

      // Interactive 3D tilt on iPhone 16 Pro Max
      const phone3d = document.getElementById("iphone16-3d");
      if (phone3d) {
        const rx = gsap.quickTo(phone3d, "rotateX", { duration: 0.55, ease: "power3.out" });
        const ry = gsap.quickTo(phone3d, "rotateY", { duration: 0.55, ease: "power3.out" });
        phone3d.addEventListener("pointermove", (e) => {
          const r = phone3d.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          rx(-ny * 14);
          ry(nx * 18);
        });
        phone3d.addEventListener("pointerleave", () => {
          rx(0);
          ry(-5);
        });
      }

      // Magnetic CTAs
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
    }
  }

  /* ------------------------------------------------------------------------
     5. Dual-Mode 4K Live WhatsApp Switcher (Dark Adhkar <-> Light Surah Al-Kahf)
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
        gain.gain.exponentialRampToValueAtTime(0.028, now + i * 0.08 + 0.12);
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
      if (body) {
        body.style.maxHeight = open ? `${body.scrollHeight + 24}px` : "0px";
      }
    });
  });

  updateScrollUI(window.scrollY || 0);
})();
