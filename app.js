/* ==========================================================================
   Hadith Ai.BOT — V6 Unified Interactive Controller
   Icy-Cool Zero-WebGL 60fps | Live Minshawi Audio | 5-Act Muneer Portal
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* 1. Toast Helper */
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

  /* 3. Photorealistic iPhone 16 Pro Max Mode Switcher + Real Al-Minshawi Audio */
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

  // Real Playable Surah Al-Kahf — Sheikh Mohamed Siddiq Al-Minshawi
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

  /* 4. GSAP Cinema Choreography: Top Dissolve + iPhone 3D Rise + 5-Act Muneer Portal */
  let playMuneerPortal = function () {};
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (!reducedMotion) {
      // Top-edge creative text dissolve when scrolling past header
      gsap.utils.toArray('.cinema-exit').forEach((el) => {
        gsap.to(el, {
          opacity: 0.08,
          y: -26,
          scale: 0.96,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 14%',
            end: 'top -14%',
            scrub: 0.4,
          },
        });
      });

      // iPhone 16 Pro Max 3D smooth emergence from below
      const phoneEl = document.getElementById('iphone16-device');
      if (phoneEl) {
        gsap.fromTo(
          phoneEl,
          { y: 65, rotateX: 14, rotateY: -6, opacity: 0.65 },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: '#showcase', start: 'top 76%', once: true },
          }
        );
      }

      // 5-Act Muneer Threshold Choreography (Tremor -> Mist -> Radiant Letter Glow -> Chamber)
      const horizonLine = document.getElementById('muneer-horizon-line');
      const auraDome = document.getElementById('muneer-aura-dome');
      const mistA = document.getElementById('muneer-mist-a');
      const mistB = document.getElementById('muneer-mist-b');
      const mistC = document.getElementById('muneer-mist-c');
      const shakeStage = document.getElementById('muneer-shake-stage');
      const titleGlow = document.getElementById('muneer-title-glow');
      const watermark = document.getElementById('muneer-watermark');
      const chamber = document.getElementById('muneer-chamber');

      let portalPlayed = false;
      playMuneerPortal = function (forceFull) {
        if (portalPlayed && !forceFull) {
          gsap.fromTo(titleGlow, { opacity: 0.25 }, { opacity: 0.72, duration: 0.45, yoyo: true, repeat: 1, ease: 'power2.inOut' });
          return;
        }
        portalPlayed = true;
        if (forceFull && navigator.vibrate) {
          try { navigator.vibrate([12, 24, 10]); } catch (_) {}
        }

        const tl = gsap.timeline({
          onComplete: () => {
            [mistA, mistB, mistC].forEach((m) => { if (m) m.style.visibility = 'hidden'; });
          },
        });

        // Reset initial states cleanly
        [mistA, mistB, mistC].forEach((m) => { if (m) m.style.visibility = 'visible'; });

        // Act I: Gold Horizon Split (0 -> 0.16s)
        tl.fromTo(horizonLine, { scaleX: 0, opacity: 0.3 }, { scaleX: 1, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0);

        // Act II: Unmistakable Damped Micro-Tremor ("رجة") (0.12s -> 0.46s)
        tl.to(shakeStage, { x: -7, y: 3, rotation: -0.55, duration: 0.055, ease: 'none' }, 0.12)
          .to(shakeStage, { x: 6, y: -3, rotation: 0.45, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: -4.5, y: 2, rotation: -0.3, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: 3, y: -1.5, rotation: 0.18, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: -1.5, y: 0.8, rotation: -0.08, duration: 0.055, ease: 'none' })
          .to(shakeStage, { x: 0, y: 0, rotation: 0, duration: 0.065, ease: 'power2.out' });

        // Act III: 3 Volumetric Pre-Feathered Mist Layers Sweep RTL ("سحب")
        tl.fromTo(mistA, { xPercent: 34, opacity: 0 }, { xPercent: -34, opacity: 0.88, duration: 0.65, ease: 'power2.inOut' }, 0.2)
          .to(mistA, { opacity: 0, scale: 1.08, duration: 0.45, ease: 'power2.out' }, 0.85)
          .fromTo(mistB, { xPercent: 44, opacity: 0 }, { xPercent: -38, opacity: 0.82, duration: 0.72, ease: 'power2.inOut' }, 0.28)
          .to(mistB, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.96)
          .fromTo(mistC, { xPercent: 28, opacity: 0 }, { xPercent: -28, opacity: 0.75, duration: 0.68, ease: 'power2.inOut' }, 0.34)
          .to(mistC, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.0);

        // Act IV: Deep Radiant Aura + Deep Letter Illumination ("وهج غريب + توهج الحروف")
        tl.fromTo(auraDome, { scale: 0.72, opacity: 0 }, { scale: 1.04, opacity: 0.92, duration: 0.75, ease: 'expo.out' }, 0.48)
          .to(auraDome, { scale: 1, opacity: 0.65, duration: 0.55, ease: 'power2.out' }, 1.2)
          .fromTo(titleGlow, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'power2.out' }, 0.55)
          .to(titleGlow, { opacity: 0.42, duration: 0.75, ease: 'power2.inOut' }, 1.15)
          .fromTo(watermark, { opacity: 0.06, scale: 0.95 }, { opacity: 0.22, scale: 1, duration: 0.7, ease: 'power2.out' }, 0.55)
          .to(watermark, { opacity: 0.11, duration: 0.7, ease: 'power2.out' }, 1.25);

        // Act V: Sanctuary Chamber Materialization
        tl.fromTo(chamber, { y: 26, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out' }, 0.78);
      };

      ScrollTrigger.create({
        trigger: '#muneer-sanctuary',
        start: 'top 74%',
        onEnter: () => playMuneerPortal(false),
        onEnterBack: () => playMuneerPortal(false),
      });

      // Architectural Cards Staggered Entrance
      gsap.from('.editorial-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#features-grid', start: 'top 80%', once: true },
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

  /* 5. Muneer Ephemeral 2-Message AI Chat (Groq openai/gpt-oss-120b via /api/muneer) */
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
    for (let i = 0; i < 5; i++) {
      const sp = document.createElement('span');
      sp.className = 'muneer-spark';
      sp.style.left = `${22 + i * 14}%`;
      stageEl.appendChild(sp);
      if (window.gsap) {
        window.gsap.fromTo(
          sp,
          { opacity: 0.95, y: 0, x: 0, scale: 1 },
          {
            opacity: 0,
            y: -(32 + Math.random() * 26),
            x: (Math.random() - 0.5) * 26,
            scale: 0.3,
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
    const activeMsgs = Array.from(stageEl.querySelectorAll('.muneer-msg:not(.is-dissolving)'));

    // Dissolve oldest message upward into golden mist when exceeding 2 messages
    while (activeMsgs.length >= MAX_VISIBLE) {
      const oldest = activeMsgs.shift();
      oldest.classList.add('is-dissolving');
      spawnGoldSparks();
      setTimeout(() => oldest.remove(), 700);
    }

    // Soften remaining upper message slightly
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

    // Show typing indicator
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

  /* 6. Pointer-Tracked Specular Glow on Architectural Feature Cards (Desktop Only) */
  if (!isTouch) {
    document.querySelectorAll('.editorial-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  /* 7. FAQ Accordion */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const body = item.querySelector('.faq-body');
    if (!trigger || !body) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : '0px';
    });
  });

  /* 8. Copy WhatsApp Number + Real Scannable QR Code */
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
