/* ==========================================================================
   Hadith Ai.BOT — V8 Silky-Smooth Surreal Scroll & Interactive Engine
   Zero-Jitter | Zero-WebGL | Scrubbed Eclipse & Dual-Column Parallax
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia && window.matchMedia('(min-width: 821px)').matches;

  /* 1. Toast */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* 2. Scroll Progress & Active Top Nav */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-pill-center a[data-nav]'));
  const navSections = navLinks
    .map((a) => ({ link: a, el: document.getElementById(a.getAttribute('data-nav')) }))
    .filter((item) => item.el);

  function onScrollUpdate() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;

    const probe = window.scrollY + window.innerHeight * 0.36;
    let active = navSections[0];
    for (const s of navSections) {
      if (s.el.offsetTop <= probe) active = s;
    }
    if (active) {
      navLinks.forEach((l) => l.classList.toggle('active', l === active.link));
    }
  }
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* 3. iPhone 16 Pro Max Mode Switcher + Real Al-Minshawi Audio */
  const screenEl = document.getElementById('iphone16-screen');
  const clockEl = document.getElementById('ios-clock');
  const panelLight = document.getElementById('wa-panel-light');
  const panelDark = document.getElementById('wa-panel-dark');
  const modeBtns = document.querySelectorAll('.mode-btn[data-mode]');

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      modeBtns.forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      if (screenEl) {
        screenEl.classList.toggle('theme-light', mode === 'light');
        screenEl.classList.toggle('theme-dark', mode === 'dark');
      }
      if (panelLight) panelLight.classList.toggle('active', mode === 'light');
      if (panelDark) panelDark.classList.toggle('active', mode === 'dark');
      if (clockEl) clockEl.textContent = mode === 'light' ? '4:14' : '12:16';
    });
  });

  const AUDIO_SOURCES = [
    'https://server10.mp3quran.net/minsh/018.mp3',
    'https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/018.mp3',
  ];
  let sourceIndex = 0;
  const audio = new Audio();
  audio.preload = 'none';
  audio.src = AUDIO_SOURCES[0];

  const playBtn = document.getElementById('minshawi-play-btn');
  const iconPlay = document.getElementById('minshawi-icon-play');
  const iconPause = document.getElementById('minshawi-icon-pause');
  const timeEl = document.getElementById('minshawi-time');
  const speedBtn = document.getElementById('minshawi-speed');
  const waveEl = document.getElementById('minshawi-wave');

  const BAR_HEIGHTS = [30, 52, 74, 44, 88, 62, 36, 80, 96, 54, 40, 72, 90, 58, 42, 82, 98, 64, 46, 76, 86, 50, 38, 68, 92, 60, 44, 78, 52, 36];
  const barEls = [];
  if (waveEl) {
    BAR_HEIGHTS.forEach((h, idx) => {
      const b = document.createElement('span');
      b.className = 'wa-bar';
      b.style.height = `${h}%`;
      b.addEventListener('click', () => {
        if (audio.duration && isFinite(audio.duration)) {
          audio.currentTime = (idx / BAR_HEIGHTS.length) * audio.duration;
        }
      });
      waveEl.appendChild(b);
      barEls.push(b);
    });
  }

  function fmtTime(sec) {
    if (!sec || !isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function syncPlayState(playing) {
    if (playBtn) playBtn.classList.toggle('is-playing', playing);
    if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
    if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
  }

  audio.addEventListener('error', () => {
    if (sourceIndex + 1 < AUDIO_SOURCES.length) {
      sourceIndex += 1;
      audio.src = AUDIO_SOURCES[sourceIndex];
      audio.load();
      audio.play().catch(() => {});
    } else {
      syncPlayState(false);
      showToast('تعذّر تحميل التلاوة حاليًا — تأكد من الاتصال بالإنترنت');
    }
  });

  audio.addEventListener('timeupdate', () => {
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : 2202;
    const ratio = Math.min(1, audio.currentTime / dur);
    const activeCount = Math.floor(ratio * barEls.length);
    barEls.forEach((b, i) => b.classList.toggle('played', i <= activeCount));
    if (timeEl) timeEl.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
  });

  audio.addEventListener('ended', () => syncPlayState(false));

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        if (timeEl && audio.currentTime === 0) timeEl.textContent = 'جاري التحميل...';
        audio.play()
          .then(() => syncPlayState(true))
          .catch(() => {
            syncPlayState(false);
            showToast('اضغط مرة أخرى لتشغيل التلاوة');
          });
      } else {
        audio.pause();
        syncPlayState(false);
      }
    });
  }

  const SPEEDS = [1, 1.5, 2];
  let speedIdx = 0;
  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      audio.playbackRate = SPEEDS[speedIdx];
      speedBtn.textContent = `${SPEEDS[speedIdx]}x`;
    });
  }

  /* 4. Surreal Scrubbed GSAP Choreography (Zero Jitter!) */
  let playMuneerPortal = function () {};
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (!reducedMotion) {
      // Hero Staggered Silk Entrance
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      });

      // Surreal Celestial Eclipse Arc Scrubbed Expansion on Scroll
      const eclipseArc = document.getElementById('hero-eclipse-arc');
      if (eclipseArc) {
        gsap.to(eclipseArc, {
          scale: 1.18,
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // Top-edge creative text dissolve when scrolling past header
      gsap.utils.toArray('.cinema-exit').forEach((el) => {
        gsap.to(el, {
          opacity: 0.08,
          y: -24,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 14%',
            end: 'top -14%',
            scrub: 0.45,
          },
        });
      });

      // iPhone 16 Pro Max Smooth Scrubbed Levitation (Zero Jitter)
      const phoneEl = document.getElementById('iphone16-device');
      if (phoneEl) {
        gsap.fromTo(
          phoneEl,
          { y: 56, scale: 0.94 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '#showcase',
              start: 'top 85%',
              end: 'center center',
              scrub: 0.85,
            },
          }
        );
      }

      // Surreal Rift Portal & Muneer Sanctuary Choreography
      const riftLine = document.getElementById('muneer-rift-line');
      const veilL = document.getElementById('muneer-veil-left');
      const veilR = document.getElementById('muneer-veil-right');
      const mistA = document.getElementById('muneer-mist-a');
      const mistB = document.getElementById('muneer-mist-b');
      const haloOrb = document.getElementById('muneer-halo-orb');
      const shakeStage = document.getElementById('muneer-shake-stage');
      const titleGlow = document.getElementById('muneer-title-glow');
      const watermark = document.getElementById('muneer-watermark');
      const chamber = document.getElementById('muneer-chamber');

      let portalPlayed = false;
      playMuneerPortal = function (forceFull) {
        if (portalPlayed && !forceFull) {
          gsap.fromTo(titleGlow, { opacity: 0.25 }, { opacity: 0.78, duration: 0.5, yoyo: true, repeat: 1, ease: 'power2.inOut' });
          return;
        }
        portalPlayed = true;
        if (forceFull && navigator.vibrate) {
          try { navigator.vibrate([12, 20, 10]); } catch (_) {}
        }

        [veilL, veilR, mistA, mistB].forEach((el) => { if (el) el.style.visibility = 'visible'; });

        const tl = gsap.timeline({
          onComplete: () => {
            [veilL, veilR, mistA, mistB].forEach((el) => { if (el) el.style.visibility = 'hidden'; });
          },
        });

        // 1. Silver-Gold Light Slit Splits Horizon
        tl.fromTo(riftLine, { scaleX: 0, opacity: 0.3 }, { scaleX: 1, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0);

        // 2. Refined Damped Micro-Tremor
        tl.to(shakeStage, { x: -5, y: 2, duration: 0.055, ease: 'none' }, 0.14)
          .to(shakeStage, { x: 4.5, y: -2, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: -3, y: 1.5, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: 2, y: -1, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: 0, y: 0, duration: 0.07, ease: 'power2.out' });

        // 3. Parting Silk Veils + Volumetric Mist Clouds
        tl.fromTo(veilL, { xPercent: 0, opacity: 0.92 }, { xPercent: -102, opacity: 0, duration: 1.05, ease: 'power3.inOut' }, 0.18)
          .fromTo(veilR, { xPercent: 0, opacity: 0.92 }, { xPercent: 102, opacity: 0, duration: 1.05, ease: 'power3.inOut' }, 0.18)
          .fromTo(mistA, { xPercent: 32, opacity: 0 }, { xPercent: -32, opacity: 0.85, duration: 0.65, ease: 'power2.inOut' }, 0.22)
          .to(mistA, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.86)
          .fromTo(mistB, { xPercent: 40, opacity: 0 }, { xPercent: -36, opacity: 0.78, duration: 0.72, ease: 'power2.inOut' }, 0.3)
          .to(mistB, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.96);

        // 4. Surreal Lunar-Gold Halo & Deep Letter Radiance
        tl.fromTo(haloOrb, { scale: 0.76, opacity: 0 }, { scale: 1.04, opacity: 0.95, duration: 0.8, ease: 'expo.out' }, 0.44)
          .to(haloOrb, { scale: 1, opacity: 0.72, duration: 0.6, ease: 'power2.out' }, 1.2)
          .fromTo(titleGlow, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.52)
          .to(titleGlow, { opacity: 0.42, duration: 0.8, ease: 'power2.inOut' }, 1.1)
          .fromTo(watermark, { opacity: 0.05, scale: 0.96 }, { opacity: 0.2, scale: 1, duration: 0.75, ease: 'power2.out' }, 0.52)
          .to(watermark, { opacity: 0.1, duration: 0.7, ease: 'power2.out' }, 1.25);

        // 5. Sanctuary Chamber Rise
        tl.fromTo(chamber, { y: 28, opacity: 0.45 }, { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }, 0.72);
      };

      ScrollTrigger.create({
        trigger: '#muneer-sanctuary',
        start: 'top 74%',
        onEnter: () => playMuneerPortal(false),
        onEnterBack: () => playMuneerPortal(false),
      });

      // Zero-Jitter Surreal Floating Monolith Gallery (Dual-Column Scrubbed Parallax on Desktop)
      if (isDesktop) {
        const colLeft = document.getElementById('gallery-col-left');
        const colRight = document.getElementById('gallery-col-right');
        if (colLeft && colRight) {
          gsap.to(colLeft, {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: '#features-gallery',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
          gsap.to(colRight, {
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: '#features-gallery',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
      }

      gsap.utils.toArray('.monolith-card').forEach((card) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        });
      });

      gsap.utils.toArray('.guard-showcase, .eco-card, .connect-panel').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    }
  }

  const replayBtn = document.getElementById('muneer-replay-btn');
  if (replayBtn) replayBtn.addEventListener('click', () => playMuneerPortal(true));

  const portalJumpBtn = document.getElementById('portal-jump-btn');
  if (portalJumpBtn) {
    portalJumpBtn.addEventListener('click', () => {
      setTimeout(() => playMuneerPortal(true), 420);
    });
  }

  /* 5. Muneer Ephemeral 2-Message AI Chat */
  const stageEl = document.getElementById('muneer-messages-stage');
  const formEl = document.getElementById('muneer-form');
  const inputEl = document.getElementById('muneer-input');
  const sendBtn = document.getElementById('muneer-send-btn');
  const chipBtns = document.querySelectorAll('.muneer-chip[data-prompt]');

  const MAX_VISIBLE = 2;
  const chatHistory = [];
  let isSending = false;

  function spawnGoldSparks() {
    if (!stageEl || reducedMotion) return;
    for (let i = 0; i < 6; i++) {
      const sp = document.createElement('span');
      sp.className = 'muneer-spark';
      sp.style.left = `${18 + i * 13}%`;
      stageEl.appendChild(sp);
      if (window.gsap) {
        window.gsap.fromTo(
          sp,
          { opacity: 0.95, y: 0, x: 0, scale: 1 },
          {
            opacity: 0,
            y: -(30 + Math.random() * 26),
            x: (Math.random() - 0.5) * 24,
            scale: 0.25,
            duration: 0.65,
            ease: 'power2.out',
            onComplete: () => sp.remove(),
          }
        );
      } else {
        setTimeout(() => sp.remove(), 650);
      }
    }
  }

  function appendEphemeralMessage(role, text) {
    if (!stageEl) return null;
    const activeMsgs = Array.from(stageEl.querySelectorAll('.muneer-msg:not(.is-dissolving):not(.muneer-typing)'));

    while (activeMsgs.length >= MAX_VISIBLE) {
      const oldest = activeMsgs.shift();
      oldest.classList.add('is-dissolving');
      spawnGoldSparks();
      setTimeout(() => oldest.remove(), 700);
    }

    activeMsgs.forEach((m) => m.classList.add('is-older'));

    const node = document.createElement('div');
    node.className = `muneer-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
    node.textContent = text;
    stageEl.appendChild(node);

    if (window.gsap && !reducedMotion) {
      window.gsap.fromTo(node, { y: 16, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.38, ease: 'power3.out' });
    }
    return node;
  }

  function localFallbackReply(question) {
    if (/واتساب|رقم|تواصل|ابدا|أبدأ/i.test(question)) {
      return 'يمكنك بدء المحادثة مع Hadith Ai.BOT مباشرة عبر واتساب على الرقم +966 57 068 2492، وسيستجيب لك فورًا للتذكيرات والتلاوات.';
    }
    if (/تلاو|كهف|منشاوي|أذكار|تذكير/i.test(question)) {
      return 'يرسل البوت تلاوات قرآنية كاملة كرسائل صوتية أصلية بصوت الشيخ محمد صديق المنشاوي والشيخ رعد الكردي، مع تذكيرات يومية لأذكار الصباح والجمعة.';
    }
    return 'Hadith Ai.BOT هو مساعد إسلامي ذكي على واتساب طوّرته مبادرة UNIRAL لمنظمة حديث الإسلامية التي أسسها طارق صلاح الفارس، وهو متكامل مع منصة سراجا منيرا.';
  }

  async function sendToMuneer(text) {
    const clean = (text || '').trim();
    if (!clean || isSending) return;
    isSending = true;
    if (sendBtn) sendBtn.disabled = true;

    appendEphemeralMessage('user', clean);
    chatHistory.push({ role: 'user', content: clean });
    if (chatHistory.length > 10) chatHistory.splice(0, chatHistory.length - 10);

    const typingEl = document.createElement('div');
    typingEl.className = 'muneer-msg is-bot muneer-typing';
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    if (stageEl) stageEl.appendChild(typingEl);

    let replyText = '';
    try {
      const resp = await fetch('/api/muneer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistory }),
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      replyText = (data && data.reply) ? String(data.reply).trim() : localFallbackReply(clean);
    } catch (_) {
      replyText = localFallbackReply(clean);
    } finally {
      typingEl.remove();
      appendEphemeralMessage('assistant', replyText);
      chatHistory.push({ role: 'assistant', content: replyText });
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
    }
  }

  if (formEl && inputEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      sendToMuneer(val);
    });
  }

  chipBtns.forEach((chip) => {
    chip.addEventListener('click', () => {
      const p = chip.getAttribute('data-prompt');
      if (p) sendToMuneer(p);
    });
  });

  /* 6. FAQ Accordion, Copy Phone & QR Code */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const body = item.querySelector('.faq-body');
    if (!trigger || !body) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : '0px';
    });
  });

  const copyBtn = document.getElementById('copy-phone-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const num = '+966570682492';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(num).then(() => showToast('تم نسخ رقم البوت: +966 57 068 2492'));
      } else {
        showToast('رقم البوت: +966 57 068 2492');
      }
    });
  }

  const qrContainer = document.getElementById('qr-container');
  if (qrContainer && typeof window.qrcode === 'function') {
    const qr = window.qrcode(0, 'M');
    qr.addData('https://wa.me/966570682492');
    qr.make();
    qrContainer.innerHTML = qr.createImgTag(5, 4);
  }
})();
