/* ==========================================================================
   HADITH AI.BOT — V9 SURREAL ISLAMIC DIGITAL JOURNEY CONTROLLER
   - Living GPU-Composited Emerald Ambient Glow Choreography
   - Zero-Conflict Hero Entrance & Velvety Top-Edge Melt
   - Arabic-Safe Word-by-Word Scroll Illumination (#manifesto)
   - Desert Titanium iPhone 16 Pro Max Levitation + Real Al-Minshawi Audio
   - Surreal Emerald-Gold Muneer Portal + Ephemeral 2-Message Groq Chat
   - Zero-Jitter Dual-Column Parallax Monolith Gallery + QR + FAQ
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     UTILITIES (Toast + Format Time)
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-shown'), 2600);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  /* ------------------------------------------------------------------------
     1. ARABIC-SAFE WORD SPLITTER (NEVER SPLITS CHARACTERS / LIGATURES)
     ------------------------------------------------------------------------ */
  function splitElementByArabicWords(container) {
    if (!container || container.dataset.wordsSplit === 'true') {
      return Array.from(container ? container.querySelectorAll('.word-unit') : []);
    }

    const rawText = container.textContent.replace(/\s+/g, ' ').trim();
    container.setAttribute('aria-label', rawText);

    const wordSpans = [];
    function walkAndWrap(node, highlightType) {
      const children = Array.from(node.childNodes);
      children.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.nodeValue;
          if (!text || !text.trim()) return;

          const frag = document.createDocumentFragment();
          const tokens = text.split(/(\s+)/);
          tokens.forEach((token) => {
            if (!token) return;
            if (/^\s+$/.test(token)) {
              frag.appendChild(document.createTextNode(' '));
            } else {
              const span = document.createElement('span');
              span.className = 'word-unit';
              if (highlightType === 'gold') span.classList.add('word-unit--gold');
              if (highlightType === 'emerald') span.classList.add('word-unit--emerald');
              span.setAttribute('aria-hidden', 'true');
              span.textContent = token;
              frag.appendChild(span);
              wordSpans.push(span);
            }
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const nextHL = child.classList.contains('hl-gold')
            ? 'gold'
            : child.classList.contains('hl-emerald')
              ? 'emerald'
              : highlightType;
          walkAndWrap(child, nextHL);
        }
      });
    }

    walkAndWrap(container, null);
    container.dataset.wordsSplit = 'true';
    return wordSpans;
  }

  /* ------------------------------------------------------------------------
     2. GSAP SCROLL CHOREOGRAPHY (GLOW + TOP-EDGE MELT + WORD REVEAL + IPHONE)
     ------------------------------------------------------------------------ */
  function initGsapJourney() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // Fallback: make manifesto words readable if GSAP CDN unavailable
      document.querySelectorAll('.word-unit').forEach((w) => { w.style.opacity = '1'; });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Scroll Progress Bar
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      gsap.to(progressEl, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    }

    // Active Nav Highlight
    document.querySelectorAll('.nav-pill-center a[data-nav]').forEach((link) => {
      const target = document.getElementById(link.dataset.nav);
      if (!target) return;
      ScrollTrigger.create({
        trigger: target,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveNav(link),
        onEnterBack: () => setActiveNav(link),
      });
    });

    function setActiveNav(activeLink) {
      document.querySelectorAll('.nav-pill-center a[data-nav]').forEach((a) => {
        a.classList.toggle('is-active', a === activeLink);
      });
    }

    if (reducedMotion) return;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    // A) Living Moving Deep-Emerald Ambient Glow across chapters
    const abyss = document.querySelector('.emerald-veil--abyss');
    const core = document.querySelector('.emerald-veil--core');
    const gold = document.querySelector('.emerald-veil--gold-breath');
    if (abyss && core && gold) {
      gsap.set(abyss, { xPercent: -50, yPercent: -28, scale: 1.08, force3D: true });
      gsap.set(core, { xPercent: -50, yPercent: -34, scale: 0.92, force3D: true });
      gsap.set(gold, { xPercent: -50, yPercent: -58, scale: 0.85, force3D: true });

      const auraTl = gsap.timeline({
        defaults: { ease: 'sine.inOut', force3D: true },
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.6,
        },
      });

      auraTl
        .to(abyss, { xPercent: -28, yPercent: -54, scale: 1.22 }, 0)
        .to(core, { xPercent: -22, yPercent: -60, scale: 1.14 }, 0)
        .to(gold, { xPercent: -70, yPercent: -40, scale: 0.96 }, 0)
        .to(abyss, { xPercent: -72, yPercent: -44, scale: 1.16 }, 1)
        .to(core, { xPercent: -76, yPercent: -48, scale: 1.24 }, 1)
        .to(gold, { xPercent: -32, yPercent: -58, scale: 1.08 }, 1)
        .to(abyss, { xPercent: -50, yPercent: -52, scale: 1.28 }, 2)
        .to(core, { xPercent: -44, yPercent: -42, scale: 1.06 }, 2)
        .to(gold, { xPercent: -56, yPercent: -56, scale: 1.12 }, 2)
        .to(abyss, { xPercent: -50, yPercent: -24, scale: 1.18 }, 3)
        .to(core, { xPercent: -50, yPercent: -30, scale: 1.16 }, 3)
        .to(gold, { xPercent: -50, yPercent: -38, scale: 1.2 }, 3);
    }

    // B) Zero-Conflict Hero Entrance (Inner ONLY) & Top-Edge Melt (Outer ONLY)
    const heroInner = gsap.utils.toArray('#hero [data-hero-enter]');
    if (heroInner.length) {
      gsap.fromTo(
        heroInner,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.92,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }

    const heroSection = document.getElementById('hero');
    const heroBackdropImg = document.querySelector('.hero-sanctuary-img');
    if (heroSection && heroBackdropImg) {
      gsap.fromTo(
        heroBackdropImg,
        { scale: 1.02, y: 0, opacity: 0.44 },
        {
          scale: 1.2,
          y: 72,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    }

    gsap.utils.toArray('[data-top-exit="hero"]').forEach((wrapper) => {
      const exitY = Number(wrapper.dataset.exitY || -36);
      gsap.fromTo(
        wrapper,
        { opacity: 1, y: 0, scale: 1 },
        {
          opacity: 0,
          y: exitY,
          scale: 0.985,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom 28%',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    // Dignified cinematic entrance for section headers (never prematurely hides text)
    gsap.utils.toArray('[data-reveal-header]').forEach((headerEl) => {
      const children = Array.from(headerEl.children);
      if (!children.length) return;
      gsap.fromTo(
        children,
        { opacity: 0.01, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headerEl,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // C) Word-by-Word Scroll Illumination (#manifesto — Native CSS Sticky + 3D Astrolabe)
    const manifestoSection = document.getElementById('manifesto');
    const manifestoText = document.querySelector('[data-word-reveal="manifesto"]');
    const progressFill = document.querySelector('.manifesto-progress-fill');
    const astrolabeImg = document.querySelector('.manifesto-astrolabe-img');

    if (manifestoSection && manifestoText) {
      const words = splitElementByArabicWords(manifestoText);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: manifestoSection,
          start: 'top 30%',
          end: 'bottom 90%',
          pin: false,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressFill) gsap.set(progressFill, { scaleX: self.progress });
          },
        },
      });

      tl.fromTo(
        words,
        { opacity: 0.18 },
        { opacity: 1, duration: 0.9, stagger: 0.16, ease: 'none' },
        0
      );

      if (astrolabeImg) {
        tl.fromTo(
          astrolabeImg,
          { rotation: -12, scale: 0.92 },
          { rotation: 48, scale: 1.08, duration: Math.max(2, words.length * 0.16), ease: 'none' },
          0
        );
      }

      words.forEach((word, idx) => {
        if (word.classList.contains('word-unit--gold') || word.classList.contains('word-unit--emerald')) {
          tl.to(word, { '--glow-strength': 1, duration: 0.9, ease: 'power1.out' }, idx * 0.16 + 0.12);
        }
      });
    }

    // D) Desert Titanium iPhone 16 Pro Max Two-Layer Levitation
    const deviceStage = document.getElementById('device-stage');
    const scrollRig = document.querySelector('.iphone-scroll-rig');
    const floatIdle = document.querySelector('.iphone-float-idle');
    const shadow = document.querySelector('.iphone-ground-shadow');
    const sheen = document.querySelector('.iphone-specular-sheen');

    if (deviceStage && scrollRig && floatIdle) {
      const idleTl = gsap.timeline({ repeat: -1, yoyo: true });
      idleTl.to(floatIdle, { y: isMobile ? -6 : -10, duration: 3.2, ease: 'sine.inOut' }, 0);
      if (shadow) {
        idleTl.to(shadow, { scaleX: 0.86, opacity: 0.36, duration: 3.2, ease: 'sine.inOut' }, 0);
      }

      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: deviceStage,
          start: 'top 86%',
          end: 'bottom 14%',
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      scrubTl
        .fromTo(
          scrollRig,
          { y: isMobile ? 24 : 44, rotateX: isMobile ? 4 : 9, rotateY: isMobile ? -3 : -8, scale: 0.95 },
          { y: 0, rotateX: 0, rotateY: 0, scale: 1.01, ease: 'none', duration: 0.5 }
        )
        .to(scrollRig, {
          y: isMobile ? -20 : -42,
          rotateX: isMobile ? -3 : -6,
          rotateY: isMobile ? 3 : 6,
          scale: 0.98,
          ease: 'none',
          duration: 0.5,
        });

      if (sheen) {
        scrubTl.fromTo(sheen, { xPercent: -55, opacity: 0.3 }, { xPercent: 75, opacity: 0.82, ease: 'none', duration: 1 }, 0);
      }
    }

    // E) Zero-Jitter Dual-Column Parallax on Monolith Feature Cards (Desktop)
    if (!isMobile) {
      const leadCol = document.querySelector('.monolith-col--lead');
      const offsetCol = document.querySelector('.monolith-col--offset');
      const featuresEl = document.getElementById('features');
      if (leadCol && offsetCol && featuresEl) {
        gsap.fromTo(
          leadCol,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: { trigger: featuresEl, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        );
        gsap.fromTo(
          offsetCol,
          { y: -14 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: { trigger: featuresEl, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        );
      }
    }

    // Gentle reveal for monolith cards, guard, eco cards (guaranteed visible)
    gsap.utils.toArray('.monolith-card, .guard-showcase, .eco-card, .connect-panel').forEach((card) => {
      gsap.fromTo(
        card,
        { y: 24, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    const refreshAll = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAll);
    }
    window.addEventListener('load', refreshAll);
    setTimeout(refreshAll, 500);
  }

  /* ------------------------------------------------------------------------
     3. IPHONE MODE SWITCHER & REAL PLAYABLE AL-MINSHAWI SURAH AL-KAHF AUDIO
     ------------------------------------------------------------------------ */
  function initShowcaseAudio() {
    const screen = document.getElementById('iphone16-screen');
    const panelLight = document.getElementById('wa-panel-light');
    const panelDark = document.getElementById('wa-panel-dark');
    const clock = document.getElementById('ios-clock');

    document.querySelectorAll('.mode-btn[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn[data-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (screen) {
          screen.classList.toggle('theme-light', mode === 'light');
          screen.classList.toggle('theme-dark', mode === 'dark');
        }
        if (panelLight) panelLight.classList.toggle('is-visible', mode === 'light');
        if (panelDark) panelDark.classList.toggle('is-visible', mode === 'dark');
        if (clock) clock.textContent = mode === 'light' ? '4:14' : '8:02';
      });
    });

    // Audio player
    const playBtn = document.getElementById('minshawi-play-btn');
    const iconPlay = document.getElementById('minshawi-icon-play');
    const iconPause = document.getElementById('minshawi-icon-pause');
    const waveWrap = document.getElementById('minshawi-wave');
    const timeLabel = document.getElementById('minshawi-time');
    const speedBtn = document.getElementById('minshawi-speed');
    if (!playBtn || !waveWrap) return;

    const SOURCES = [
      'https://server10.mp3quran.net/minsh/018.mp3',
      'https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/018.mp3',
    ];
    let srcIdx = 0;
    const audio = new Audio();
    audio.preload = 'none';
    audio.src = SOURCES[0];

    const BAR_HEIGHTS = [30, 52, 74, 46, 88, 62, 40, 95, 70, 50, 82, 60, 36, 90, 68, 44, 78, 96, 56, 42, 84, 66, 48, 76, 58, 92, 64, 46, 72, 38];
    const bars = BAR_HEIGHTS.map((h, i) => {
      const bar = document.createElement('span');
      bar.className = 'wa-wave-bar';
      bar.style.height = `${h}%`;
      bar.dataset.idx = String(i);
      waveWrap.appendChild(bar);
      return bar;
    });

    function syncIcons(playing) {
      if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
      if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
    }

    function syncProgress() {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 2202;
      const pct = Math.min(1, audio.currentTime / dur);
      const playedCount = Math.round(pct * bars.length);
      bars.forEach((b, i) => b.classList.toggle('is-played', i < playedCount));
      if (timeLabel) timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(dur)}`;
    }

    audio.addEventListener('timeupdate', syncProgress);
    audio.addEventListener('ended', () => syncIcons(false));
    audio.addEventListener('error', () => {
      if (srcIdx + 1 < SOURCES.length) {
        srcIdx += 1;
        audio.src = SOURCES[srcIdx];
        audio.play().catch(() => {});
      }
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => syncIcons(true)).catch(() => {
          showToast('تعذّر تشغيل التلاوة تلقائياً — حاول مرة أخرى');
        });
      } else {
        audio.pause();
        syncIcons(false);
      }
    });

    waveWrap.addEventListener('click', (e) => {
      const rect = waveWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 2202;
      audio.currentTime = ratio * dur;
      syncProgress();
    });

    const SPEEDS = [1, 1.5, 2];
    let speedIdx = 0;
    if (speedBtn) {
      speedBtn.addEventListener('click', () => {
        speedIdx = (speedIdx + 1) % SPEEDS.length;
        audio.playbackRate = SPEEDS[speedIdx];
        speedBtn.textContent = `${SPEEDS[speedIdx]}x`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. 3D ARCHITECTURAL MUNEER GATE & EPHEMERAL 2-MESSAGE GROQ CHAT
     ------------------------------------------------------------------------ */
  function initMuneerSanctuary() {
    const root = document.getElementById('muneer-sanctuary');
    if (!root) return;

    const portalStage = root.querySelector('.muneer-portal-stage');
    const doorRight = root.querySelector('.muneer-door--right');
    const doorLeft = root.querySelector('.muneer-door--left');
    const archCrown = root.querySelector('.muneer-gate-arch-crown');
    const sealBtn = document.getElementById('muneer-gate-seal-btn');
    const sealStar = root.querySelector('.muneer-seal-star');
    const seamLight = root.querySelector('.muneer-seam-light');
    const rift = root.querySelector('.muneer-horizon-rift');
    const mistEmerald = root.querySelector('.muneer-mist--emerald');
    const mistAmber = root.querySelector('.muneer-mist--amber');
    const tremorStage = root.querySelector('.muneer-tremor-stage');
    const watermark = root.querySelector('.muneer-watermark');
    const header = root.querySelector('.muneer-header');
    const chamber = document.getElementById('muneer-chamber');

    let gateOpened = false;
    let isAnimatingGate = false;

    function playMuneerPortal(fromButton) {
      if (isAnimatingGate) return;
      if (reducedMotion || typeof gsap === 'undefined') {
        if (portalStage) {
          portalStage.classList.add('is-opened');
          portalStage.style.display = 'none';
        }
        gateOpened = true;
        return;
      }

      isAnimatingGate = true;
      gateOpened = true;
      if (portalStage) {
        portalStage.style.display = 'block';
        portalStage.classList.remove('is-opened');
      }

      const targets = [
        doorRight,
        doorLeft,
        archCrown,
        sealBtn,
        sealStar,
        seamLight,
        rift,
        mistEmerald,
        mistAmber,
        tremorStage,
        watermark,
        header,
        chamber,
      ].filter(Boolean);

      gsap.killTweensOf(targets);

      // Reset to sealed 3D Islamic palace gate state
      gsap.set(doorRight, { rotationY: 0, opacity: 1, z: 0 });
      gsap.set(doorLeft, { rotationY: 0, opacity: 1, z: 0 });
      gsap.set(archCrown, { opacity: 0.92, y: 0 });
      gsap.set(sealBtn, { autoAlpha: 1, scale: 1 });
      gsap.set(sealStar, { rotation: 0 });
      gsap.set(seamLight, { opacity: 0, scaleY: 0, scaleX: 1 });
      gsap.set(rift, { opacity: 0, scaleX: 0 });
      gsap.set([mistEmerald, mistAmber], { opacity: 0, scale: 0.72, x: 0 });
      gsap.set(watermark, { autoAlpha: 0, scale: 1.08 });
      gsap.set(header, { autoAlpha: 0, y: 26 });
      gsap.set(chamber, { autoAlpha: 0, y: 34, scale: 0.94 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          isAnimatingGate = false;
          if (portalStage) {
            portalStage.classList.add('is-opened');
            portalStage.style.display = 'none';
          }
          gsap.set(targets, { clearProps: 'willChange' });
          gsap.set(tremorStage, { clearProps: 'transform' });
        },
      });

      // Act I: Rub el Hizb Seal Unlock + Rotation
      tl.to(sealStar, { rotation: 90, duration: 0.42, ease: 'power2.inOut' }, 0)
        .to(
          sealBtn,
          {
            scale: 1.18,
            autoAlpha: 0,
            duration: 0.4,
            ease: 'power2.in',
          },
          0.22
        )
        // Act II: Vertical Molten-Gold Seam Light + Horizontal Rift + WebGL Surge
        .to(
          seamLight,
          {
            opacity: 1,
            scaleY: 1,
            duration: 0.42,
            ease: 'expo.out',
            onStart: () => {
              window.dispatchEvent(new CustomEvent('muneer:gate-open'));
              if (fromButton && navigator.vibrate) navigator.vibrate([12, 20, 12]);
            },
          },
          0.26
        )
        .to(rift, { opacity: 0.85, scaleX: 1, duration: 0.45, ease: 'expo.out' }, 0.32)
        .to(
          tremorStage,
          {
            keyframes: [
              { x: 2.0, y: -1.1, duration: 0.06 },
              { x: -1.6, y: 1.0, duration: 0.07 },
              { x: 0.9, y: -0.5, duration: 0.08 },
              { x: 0, y: 0, duration: 0.09 },
            ],
            ease: 'sine.inOut',
          },
          0.34
        )
        // Act III: 3D Double-Leaf Carved Islamic Doors Swing Open in True Perspective
        .to(
          doorRight,
          {
            rotationY: 106,
            opacity: 0.06,
            duration: 1.25,
            ease: 'power3.inOut',
          },
          0.42
        )
        .to(
          doorLeft,
          {
            rotationY: -106,
            opacity: 0.06,
            duration: 1.25,
            ease: 'power3.inOut',
          },
          0.42
        )
        .to(archCrown, { opacity: 0, y: -18, duration: 0.75, ease: 'power2.inOut' }, 0.65)
        .to(seamLight, { scaleX: 10, opacity: 0, duration: 0.72, ease: 'power2.out' }, 0.52)
        .fromTo(
          mistEmerald,
          { opacity: 0, scale: 0.72, x: 0 },
          { opacity: 0.95, scale: 1.32, x: -70, duration: 1.05, ease: 'power2.out' },
          0.44
        )
        .fromTo(
          mistAmber,
          { opacity: 0, scale: 0.68, x: 0 },
          { opacity: 0.88, scale: 1.26, x: 75, duration: 1.1, ease: 'power2.out' },
          0.48
        )
        .to([mistEmerald, mistAmber, rift], { opacity: 0, duration: 0.55, ease: 'power1.in' }, 1.15)
        // Act IV: Sanctuary Chamber Emerges Forward into Light
        .to(watermark, { autoAlpha: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, 0.68)
        .to(header, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 0.76)
        .to(chamber, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }, 0.92);
    }

    if (sealBtn) {
      sealBtn.addEventListener('click', () => playMuneerPortal(true));
    }

    if (!reducedMotion && typeof gsap !== 'undefined') {
      const triggerOnce = () => {
        if (gateOpened) return;
        playMuneerPortal(false);
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              io.disconnect();
              // Brief dramatic pause so visitor sees the carved 3D gate before it swings open
              setTimeout(triggerOnce, 320);
            }
          },
          { threshold: 0.32 }
        );
        io.observe(root);
      } else {
        triggerOnce();
      }
    } else if (portalStage) {
      portalStage.style.display = 'none';
    }

    const replayBtn = document.getElementById('muneer-replay-btn');
    if (replayBtn) replayBtn.addEventListener('click', () => playMuneerPortal(true));

    const jumpBtn = document.getElementById('portal-jump-btn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        root.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => playMuneerPortal(true), 560);
      });
    }

    // Ephemeral 2-Message Poetic Chat Controller
    const messagesEl = document.getElementById('muneer-messages-stage');
    const dissolveMist = root.querySelector('.muneer-dissolve-mist');
    const sparks = Array.from(root.querySelectorAll('.muneer-spark'));
    const form = document.getElementById('muneer-form');
    const input = document.getElementById('muneer-input');
    const statusLabel = document.getElementById('muneer-status-label');
    const chatHistory = [];
    const MAX_VISIBLE = 2;

    function dissolveOldest(node) {
      if (!node) return;
      if (reducedMotion || typeof gsap === 'undefined') {
        node.remove();
        return;
      }
      const stageRect = messagesEl.parentElement.getBoundingClientRect();
      const msgRect = node.getBoundingClientRect();
      const originTop = msgRect.top - stageRect.top;
      const originLeft = msgRect.left - stageRect.left;

      if (dissolveMist) {
        gsap.set(dissolveMist, {
          visibility: 'visible',
          left: originLeft + msgRect.width * 0.5 - 120,
          top: originTop - 10,
          scale: 0.8,
          opacity: 0,
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          node.remove();
          gsap.set([dissolveMist, ...sparks], { visibility: 'hidden', clearProps: 'transform,opacity' });
        },
      });

      tl.to(node, { y: -26, scale: 0.985, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0);
      if (dissolveMist) {
        tl.to(
          dissolveMist,
          {
            keyframes: [
              { opacity: 0.85, y: -12, scale: 1.08, duration: 0.26 },
              { opacity: 0, y: -34, scale: 1.24, duration: 0.34 },
            ],
            ease: 'sine.out',
          },
          0.06
        );
      }

      sparks.forEach((spark, i) => {
        const startX = originLeft + msgRect.width * (0.14 + i * 0.14);
        const startY = originTop + msgRect.height * 0.5;
        const driftX = (i % 2 === 0 ? 1 : -1) * (8 + i * 3);
        const riseY = -(32 + (i % 3) * 12);

        gsap.set(spark, { visibility: 'visible', left: startX, top: startY, x: 0, y: 0, scale: 0.45, opacity: 0 });
        tl.to(
          spark,
          {
            keyframes: [
              { opacity: 0.9, scale: 1, y: riseY * 0.45, x: driftX * 0.5, duration: 0.24 },
              { opacity: 0, scale: 0.2, y: riseY, x: driftX, duration: 0.4 },
            ],
            ease: 'power1.out',
          },
          0.04 + i * 0.035
        );
      });
    }

    function pushMessage(text, role) {
      if (messagesEl.children.length >= MAX_VISIBLE) {
        dissolveOldest(messagesEl.firstElementChild);
      }
      const article = document.createElement('article');
      article.className = `muneer-msg muneer-msg--${role}`;
      const p = document.createElement('p');
      p.textContent = text;
      article.appendChild(p);
      messagesEl.appendChild(article);

      if (!reducedMotion && typeof gsap !== 'undefined') {
        gsap.fromTo(article, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'transform' });
      }
    }

    function localFallbackReply(q) {
      if (/الصباح|أذكار/.test(q)) {
        return 'أذكارُ الصباحِ حصنٌ للمسلم وطمأنينةٌ لقلبه، ويُرسلها لكَ Hadith Ai.BOT يومياً في تمام الثامنة صباحاً بتوقيت مصر مع فائدةٍ مختصرة من السُّنة النبوية.';
      }
      if (/الجمعة|الكهف/.test(q)) {
        return 'من سنن يوم الجمعة: الاغتسال والتطيّب، التبكير للصلاة، الإكثار من الصلاة على النبي ﷺ، وقراءة سورة الكهف؛ ويمكنك الاستماع إليها كاملةً عبر بوت واتساب الرسمي +966 57 068 2492.';
      }
      return 'أهلاً بكَ في مجلس مُنير؛ هذا مُعينٌ إسلاميٌّ يوميٌّ من منظمة حديث الإسلامية. يمكنك متابعة محادثتك الكاملة مباشرةً عبر واتساب الرسمي (+966 57 068 2492) أو زيارة منصة سراجا منيرا.';
    }

    async function handleSend(rawText) {
      const query = rawText.trim();
      if (!query) return;

      pushMessage(query, 'user');
      chatHistory.push({ role: 'user', content: query });
      if (chamber) chamber.dataset.state = 'thinking';
      if (statusLabel) statusLabel.textContent = 'يتدبّر الإجابة…';

      let reply = '';
      try {
        const res = await fetch('/api/muneer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: chatHistory.slice(-6) }),
        });
        if (!res.ok) throw new Error('API unavailable');
        const data = await res.json();
        reply = data.reply || data.content || localFallbackReply(query);
      } catch (_err) {
        reply = localFallbackReply(query);
      } finally {
        if (chamber) chamber.dataset.state = 'idle';
        if (statusLabel) statusLabel.textContent = 'حاضرٌ للبيان';
      }

      chatHistory.push({ role: 'assistant', content: reply });
      pushMessage(reply, 'bot');
    }

    root.querySelectorAll('.muneer-chip').forEach((chip) => {
      chip.addEventListener('click', () => handleSend(chip.dataset.prompt || chip.textContent));
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value;
        input.value = '';
        handleSend(val);
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. QR CODE, COPY PHONE, & FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const qrContainer = document.getElementById('qr-container');
    if (qrContainer && typeof qrcode === 'function') {
      const qr = qrcode(0, 'M');
      qr.addData('https://wa.me/966570682492');
      qr.make();
      qrContainer.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0 });
    }

    const copyBtn = document.getElementById('copy-phone-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('+966570682492').then(() => {
            showToast('تم نسخ رقم واتساب الرسمي: +966 57 068 2492');
          }).catch(() => {
            showToast('الرقم الرسمي: +966 57 068 2492');
          });
        } else {
          showToast('الرقم الرسمي: +966 57 068 2492');
        }
      });
    }

    document.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const willOpen = !item.classList.contains('is-open');
        document.querySelectorAll('.faq-item').forEach((el) => {
          el.classList.remove('is-open');
          const tr = el.querySelector('.faq-trigger');
          if (tr) tr.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initShowcaseAudio();
    initMuneerSanctuary();
    initUtilities();
    initGsapJourney();
  });
})();
