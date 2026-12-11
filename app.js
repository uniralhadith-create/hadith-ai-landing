/* ==========================================================================
   Hadith Ai.BOT — V7 Principal 3D Motion & GSAP Choreography Controller
   60fps ScrollTrigger | 3D Physics | Live Al-Minshawi Audio | 5-Act Muneer Portal
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isTouch =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  /* --------------------------------------------------------------------------
     1. Toast Notification Helper
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     2. Scroll Progress Hairline & Active Top Navigation (rAF-throttled)
     -------------------------------------------------------------------------- */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-pill-center a[data-nav]'));
  const navSections = navLinks
    .map((link) => ({
      link,
      el: document.getElementById(link.getAttribute('data-nav')),
    }))
    .filter((entry) => Boolean(entry.el));

  let scrollTicking = false;

  function updateScrollUI() {
    scrollTicking = false;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${pct})`;
    }

    if (navSections.length) {
      const probe = window.scrollY + window.innerHeight * 0.36;
      let active = navSections[0];
      for (let i = 0; i < navSections.length; i++) {
        if (navSections[i].el.offsetTop <= probe) {
          active = navSections[i];
        }
      }
      navLinks.forEach((l) => l.classList.toggle('active', l === active.link));
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollUI();

  /* --------------------------------------------------------------------------
     3. iPhone 16 Pro Max Mode Switcher + Real Playable Al-Minshawi Audio
     -------------------------------------------------------------------------- */
  const screenEl = document.getElementById('iphone16-screen');
  const clockEl = document.getElementById('ios-clock');
  const panelLight = document.getElementById('wa-panel-light');
  const panelDark = document.getElementById('wa-panel-dark');
  const modeBtns = Array.from(document.querySelectorAll('.mode-btn[data-mode]'));

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      modeBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (screenEl) {
        screenEl.classList.toggle('theme-light', mode === 'light');
        screenEl.classList.toggle('theme-dark', mode === 'dark');
      }
      if (panelLight) panelLight.classList.toggle('active', mode === 'light');
      if (panelDark) panelDark.classList.toggle('active', mode === 'dark');
      if (clockEl) clockEl.textContent = mode === 'light' ? '4:14' : '12:16';

      const targetPanel = mode === 'light' ? panelLight : panelDark;
      if (targetPanel && window.gsap && !reducedMotion) {
        window.gsap.fromTo(
          targetPanel.children,
          { y: 10, opacity: 0.25 },
          { y: 0, opacity: 1, duration: 0.34, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    });
  });

  // Real Playable Surah Al-Kahf — Sheikh Mohamed Siddiq Al-Minshawi
  const AUDIO_SOURCES = [
    'https://server10.mp3quran.net/minsh/018.mp3',
    'https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/018.mp3',
  ];
  const FALLBACK_DURATION = 2202; // 36:42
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

  const BAR_HEIGHTS = [
    30, 52, 74, 44, 88, 62, 36, 80, 96, 54,
    40, 72, 90, 58, 42, 82, 98, 64, 46, 76,
    86, 50, 38, 68, 92, 60, 44, 78, 52, 36,
  ];
  const barEls = [];

  function fmtTime(sec) {
    if (!sec || !isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function syncPlayState(playing) {
    if (playBtn) {
      playBtn.classList.toggle('is-playing', playing);
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    if (iconPlay) iconPlay.style.display = playing ? 'none' : 'block';
    if (iconPause) iconPause.style.display = playing ? 'block' : 'none';
  }

  function updateWaveProgress() {
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : FALLBACK_DURATION;
    const ratio = dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
    const activeCount = Math.floor(ratio * barEls.length);
    for (let i = 0; i < barEls.length; i++) {
      barEls[i].classList.toggle('played', ratio > 0 && i <= activeCount);
    }
    if (timeEl) {
      timeEl.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
    }
  }

  if (waveEl) {
    waveEl.innerHTML = '';
    BAR_HEIGHTS.forEach((h, idx) => {
      const bar = document.createElement('span');
      bar.className = 'wa-bar';
      bar.style.height = `${h}%`;
      bar.setAttribute('role', 'button');
      bar.setAttribute('tabindex', '0');
      bar.setAttribute('aria-label', `انتقل إلى ${Math.round(((idx + 1) / BAR_HEIGHTS.length) * 100)}%`);

      const seekToBar = () => {
        const ratio = (idx + 0.5) / BAR_HEIGHTS.length;
        if (audio.duration && isFinite(audio.duration)) {
          audio.currentTime = ratio * audio.duration;
          updateWaveProgress();
        } else {
          // Load metadata & seek once ready
          const onReady = () => {
            if (audio.duration && isFinite(audio.duration)) {
              audio.currentTime = ratio * audio.duration;
              updateWaveProgress();
            }
            audio.removeEventListener('loadedmetadata', onReady);
          };
          audio.addEventListener('loadedmetadata', onReady);
          audio.play().then(() => syncPlayState(true)).catch(() => {});
        }
      };

      bar.addEventListener('click', seekToBar);
      bar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          seekToBar();
        }
      });

      waveEl.appendChild(bar);
      barEls.push(bar);
    });
  }

  audio.addEventListener('error', () => {
    if (sourceIndex + 1 < AUDIO_SOURCES.length) {
      sourceIndex += 1;
      audio.src = AUDIO_SOURCES[sourceIndex];
      audio.load();
      audio.play().then(() => syncPlayState(true)).catch(() => syncPlayState(false));
    } else {
      syncPlayState(false);
      showToast('تعذّر تحميل التلاوة حاليًا — تأكد من الاتصال بالإنترنت');
    }
  });

  audio.addEventListener('loadedmetadata', updateWaveProgress);
  audio.addEventListener('timeupdate', updateWaveProgress);
  audio.addEventListener('ended', () => {
    syncPlayState(false);
    updateWaveProgress();
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        if (timeEl && audio.currentTime === 0) {
          timeEl.textContent = 'جاري التحميل...';
        }
        audio
          .play()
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

  /* --------------------------------------------------------------------------
     4. GSAP ScrollTrigger + 3D Physics + 5-Act Surreal Muneer Portal
     -------------------------------------------------------------------------- */
  const horizonLine = document.getElementById('muneer-horizon-line');
  const curtainLeft = document.getElementById('muneer-curtain-left');
  const curtainRight = document.getElementById('muneer-curtain-right');
  const auraDome = document.getElementById('muneer-aura-dome');
  const portalRosette = document.getElementById('muneer-portal-rosette');
  const mistA = document.getElementById('muneer-mist-a');
  const mistB = document.getElementById('muneer-mist-b');
  const mistC = document.getElementById('muneer-mist-c');
  const shakeStage = document.getElementById('muneer-shake-stage');
  const titleGlow = document.getElementById('muneer-title-glow');
  const watermark = document.getElementById('muneer-watermark');
  const chamber = document.getElementById('muneer-chamber');

  const gpuTempLayers = [curtainLeft, curtainRight, mistA, mistB, mistC].filter(Boolean);

  function hidePortalOverlays() {
    gpuTempLayers.forEach((layer) => {
      layer.style.visibility = 'hidden';
      layer.style.opacity = '0';
    });
  }

  if (reducedMotion) {
    hidePortalOverlays();
  }

  let playMuneerPortal = function () {};

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (!reducedMotion) {
      /* 4A. Hero Staggered 3D Entrance on Load */
      const heroStaggers = gsap.utils.toArray('.hero-stagger');
      if (heroStaggers.length) {
        gsap.fromTo(
          heroStaggers,
          {
            y: 36,
            rotateX: -14,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: '50% 0%',
          },
          {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      /* 4B. Hero Surreal Orb Gentle Scroll Parallax */
      const heroOrbs = gsap.utils.toArray('.hero-surreal-orb');
      if (heroOrbs.length) {
        gsap.to(heroOrbs, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      /* 4C. Top-Edge Creative Text Dissolve (.cinema-exit) */
      gsap.utils.toArray('.cinema-exit').forEach((el) => {
        gsap.to(el, {
          opacity: 0.08,
          y: -28,
          scale: 0.955,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 14%',
            end: 'top -14%',
            scrub: 0.45,
          },
        });
      });

      /* 4D. iPhone 16 Pro Max Sculptural 3D Emergence & Floating Badges */
      const phoneEl = document.getElementById('iphone16-device');
      if (phoneEl) {
        gsap.fromTo(
          phoneEl,
          {
            y: 75,
            rotateX: 18,
            rotateY: -14,
            scale: 0.92,
            transformPerspective: 1400,
          },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#showcase',
              start: 'top 86%',
              end: 'center 52%',
              scrub: 0.75,
            },
          }
        );
      }

      const floatBadges = gsap.utils.toArray('.iphone-float-badge');
      if (floatBadges.length) {
        floatBadges.forEach((badge, idx) => {
          const fromY = idx % 2 === 0 ? 30 : -30;
          const toY = idx % 2 === 0 ? -30 : 30;
          gsap.fromTo(
            badge,
            { y: fromY },
            {
              y: toY,
              ease: 'none',
              scrollTrigger: {
                trigger: '#showcase',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        });
      }

      /* 4E. 5-Act Surreal Dimensional Portal & Muneer Sanctuary Choreography */
      let portalPlayed = false;
      let portalTl = null;
      let breatheTween = null;

      playMuneerPortal = function (forceFull) {
        if (portalPlayed && !forceFull) {
          if (titleGlow) {
            gsap.fromTo(
              titleGlow,
              { opacity: 0.35, scale: 1 },
              { opacity: 0.9, scale: 1.02, duration: 0.48, yoyo: true, repeat: 1, ease: 'power2.inOut' }
            );
          }
          return;
        }

        portalPlayed = true;

        if (forceFull && navigator.vibrate) {
          try {
            navigator.vibrate([14, 24, 12]);
          } catch (_) {}
        }

        if (portalTl) {
          portalTl.kill();
          portalTl = null;
        }
        if (breatheTween) {
          breatheTween.kill();
          breatheTween = null;
        }

        // Prepare GPU overlay layers
        gpuTempLayers.forEach((layer) => {
          layer.style.visibility = 'visible';
        });

        portalTl = gsap.timeline({
          onComplete: () => {
            // Hide heavy curtain/mist layers once swept off-screen to keep GPU cool
            gpuTempLayers.forEach((layer) => {
              layer.style.visibility = 'hidden';
            });
            // Settle title glow into a gentle warm breathing aura
            if (titleGlow) {
              breatheTween = gsap.to(titleGlow, {
                opacity: 0.68,
                scale: 1.008,
                duration: 2.6,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut',
              });
            }
          },
        });

        // ACT 1: Silver-Gold Horizon Split Line expands (scaleX: 0 -> 1)
        if (horizonLine) {
          portalTl.fromTo(
            horizonLine,
            { scaleX: 0, opacity: 0.25 },
            { scaleX: 1, opacity: 1, duration: 0.28, ease: 'power3.out' },
            0
          );
        }

        // ACT 2: Real Tactile Tremor ("رجة") — 7 damped keyframes up to ±9px, ±0.7deg
        if (shakeStage) {
          portalTl
            .to(shakeStage, { x: -9, y: 3.5, rotation: -0.7, duration: 0.05, ease: 'none' }, 0.12)
            .to(shakeStage, { x: 8, y: -3.5, rotation: 0.62, duration: 0.05, ease: 'none' })
            .to(shakeStage, { x: -6, y: 2.5, rotation: -0.46, duration: 0.05, ease: 'none' })
            .to(shakeStage, { x: 4.5, y: -2, rotation: 0.32, duration: 0.05, ease: 'none' })
            .to(shakeStage, { x: -2.8, y: 1.2, rotation: -0.18, duration: 0.05, ease: 'none' })
            .to(shakeStage, { x: 1.4, y: -0.6, rotation: 0.08, duration: 0.05, ease: 'none' })
            .to(shakeStage, { x: 0, y: 0, rotation: 0, duration: 0.065, ease: 'power2.out' });
        }

        // ACT 3: Parting Dimensional Curtains + 3 Volumetric Mist Sweeps RTL ("سحب")
        if (curtainLeft) {
          portalTl.fromTo(
            curtainLeft,
            { xPercent: 0, opacity: 0.96 },
            { xPercent: -105, opacity: 0, duration: 0.95, ease: 'expo.inOut' },
            0.22
          );
        }
        if (curtainRight) {
          portalTl.fromTo(
            curtainRight,
            { xPercent: 0, opacity: 0.96 },
            { xPercent: 105, opacity: 0, duration: 0.95, ease: 'expo.inOut' },
            0.22
          );
        }

        if (mistA) {
          portalTl
            .fromTo(mistA, { xPercent: 38, opacity: 0, scale: 0.98 }, { xPercent: -36, opacity: 0.9, duration: 0.72, ease: 'power2.inOut' }, 0.22)
            .to(mistA, { opacity: 0, scale: 1.1, duration: 0.45, ease: 'power2.out' }, 0.92);
        }
        if (mistB) {
          portalTl
            .fromTo(mistB, { xPercent: 48, opacity: 0, scale: 1 }, { xPercent: -42, opacity: 0.84, duration: 0.78, ease: 'power2.inOut' }, 0.3)
            .to(mistB, { opacity: 0, scale: 1.08, duration: 0.45, ease: 'power2.out' }, 1.04);
        }
        if (mistC) {
          portalTl
            .fromTo(mistC, { xPercent: 30, opacity: 0, scale: 0.96 }, { xPercent: -30, opacity: 0.78, duration: 0.74, ease: 'power2.inOut' }, 0.36)
            .to(mistC, { opacity: 0, scale: 1.06, duration: 0.45, ease: 'power2.out' }, 1.08);
        }

        // ACT 4: Surreal Eclipse & Deep Letter Ignition ("وهج غريب + توهج الحروف")
        if (auraDome) {
          portalTl
            .fromTo(auraDome, { scale: 0.68, opacity: 0 }, { scale: 1.06, opacity: 0.96, duration: 0.78, ease: 'expo.out' }, 0.5)
            .to(auraDome, { scale: 1, opacity: 0.7, duration: 0.6, ease: 'power2.out' }, 1.26);
        }
        if (portalRosette) {
          portalTl
            .fromTo(
              portalRosette,
              { scale: 0.72, opacity: 0, rotation: -18 },
              { scale: 1.04, opacity: 0.85, rotation: 0, duration: 0.9, ease: 'expo.out' },
              0.52
            )
            .to(portalRosette, { scale: 1, opacity: 0.52, duration: 0.65, ease: 'power2.out' }, 1.38);
        }
        if (titleGlow) {
          portalTl
            .fromTo(titleGlow, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1.02, duration: 0.55, ease: 'power3.out' }, 0.56)
            .to(titleGlow, { opacity: 0.48, scale: 1, duration: 0.75, ease: 'power2.inOut' }, 1.15);
        }
        if (watermark) {
          portalTl
            .fromTo(watermark, { opacity: 0.05, scale: 0.94 }, { opacity: 0.26, scale: 1.02, duration: 0.7, ease: 'power2.out' }, 0.56)
            .to(watermark, { opacity: 0.12, scale: 1, duration: 0.72, ease: 'power2.out' }, 1.26);
        }

        // ACT 5: Monolith Reveal (#muneer-chamber rises in 3D)
        if (chamber) {
          portalTl.fromTo(
            chamber,
            {
              y: 34,
              rotateX: 10,
              opacity: 0.35,
              transformPerspective: 1200,
              transformOrigin: '50% 100%',
            },
            {
              y: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.82,
              ease: 'power3.out',
              clearProps: 'transform',
            },
            0.78
          );
        }
      };

      const sanctuaryEl = document.getElementById('muneer-sanctuary');
      if (sanctuaryEl) {
        ScrollTrigger.create({
          trigger: sanctuaryEl,
          start: 'top 76%',
          onEnter: () => playMuneerPortal(false),
          onEnterBack: () => playMuneerPortal(false),
        });
      }

      /* 4F. True 3D Perspective Cards (#features-grid) */
      const featureCards = gsap.utils.toArray('#features-grid .editorial-card');
      if (featureCards.length) {
        gsap.from(featureCards, {
          y: 55,
          rotateX: -18,
          scale: 0.92,
          opacity: 0,
          transformPerspective: 1100,
          transformOrigin: '50% 0%',
          stagger: 0.1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#features-grid',
            start: 'top 80%',
            once: true,
          },
        });
      }

      /* 4G. Staggered ScrollTrigger Reveals: Guard, Ecosystem, Connect, FAQ */
      const revealGroups = [
        { selector: '.guard-showcase', y: 42, stagger: 0.1 },
        { selector: '.eco-card', y: 40, stagger: 0.1 },
        { selector: '.connect-panel', y: 38, stagger: 0.08 },
        { selector: '.faq-item', y: 26, stagger: 0.08 },
      ];

      revealGroups.forEach(({ selector, y, stagger }) => {
        const items = gsap.utils.toArray(selector);
        if (!items.length) return;
        const triggerEl = items[0].parentElement || items[0];
        gsap.from(items, {
          y,
          opacity: 0,
          duration: 0.75,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }
  }

  const replayBtn = document.getElementById('muneer-replay-btn');
  if (replayBtn) {
    replayBtn.addEventListener('click', () => playMuneerPortal(true));
  }

  const portalJumpBtn = document.getElementById('portal-jump-btn');
  if (portalJumpBtn) {
    portalJumpBtn.addEventListener('click', () => {
      setTimeout(() => playMuneerPortal(true), 420);
    });
  }

  /* --------------------------------------------------------------------------
     5. Muneer Ephemeral 2-Message AI Chat (POST /api/muneer + Smart Fallback)
     -------------------------------------------------------------------------- */
  const stageEl = document.getElementById('muneer-messages-stage');
  const formEl = document.getElementById('muneer-form');
  const inputEl = document.getElementById('muneer-input');
  const sendBtn = document.getElementById('muneer-send-btn');
  const chipBtns = Array.from(document.querySelectorAll('.muneer-chip[data-prompt]'));

  const MAX_VISIBLE = 2;
  const chatHistory = [];
  let isSending = false;

  function spawnEmberSparks() {
    if (!stageEl || reducedMotion) return;
    const SPARK_COUNT = 7;

    for (let i = 0; i < SPARK_COUNT; i++) {
      const sp = document.createElement('span');
      const isSilver = i % 2 === 1;
      sp.className = isSilver ? 'muneer-spark is-silver' : 'muneer-spark is-gold';
      sp.style.left = `${14 + i * 12 + (Math.random() - 0.5) * 4}%`;
      if (isSilver) {
        sp.style.background = 'radial-gradient(circle, #ffffff 0%, #cbd5e1 60%, transparent 100%)';
        sp.style.boxShadow = '0 0 10px rgba(226, 232, 240, 0.85)';
      } else {
        sp.style.background = 'radial-gradient(circle, #fff5d6 0%, #e6ba5c 62%, transparent 100%)';
        sp.style.boxShadow = '0 0 10px rgba(230, 186, 92, 0.9)';
      }

      stageEl.appendChild(sp);

      if (window.gsap) {
        window.gsap.fromTo(
          sp,
          { opacity: 0.95, y: 0, x: 0, scale: 0.9 + Math.random() * 0.4 },
          {
            opacity: 0,
            y: -(36 + Math.random() * 34),
            x: (Math.random() - 0.5) * 34,
            scale: 0.25,
            duration: 0.62 + Math.random() * 0.22,
            delay: i * 0.025,
            ease: 'power2.out',
            onComplete: () => sp.remove(),
          }
        );
      } else {
        setTimeout(() => sp.remove(), 700);
      }
    }
  }

  function appendEphemeralMessage(role, text) {
    if (!stageEl) return null;

    const activeMsgs = Array.from(
      stageEl.querySelectorAll('.muneer-msg:not(.is-dissolving):not(.muneer-typing)')
    );

    // When message #3 arrives, dissolve oldest message upward with 7 gold+silver embers
    while (activeMsgs.length >= MAX_VISIBLE) {
      const oldest = activeMsgs.shift();
      oldest.classList.add('is-dissolving');
      spawnEmberSparks();
      setTimeout(() => {
        if (oldest.parentNode) oldest.remove();
      }, 700);
    }

    activeMsgs.forEach((m) => m.classList.add('is-older'));

    const node = document.createElement('div');
    node.className = `muneer-msg ${role === 'user' ? 'is-user' : 'is-bot'}`;
    node.textContent = text;
    stageEl.appendChild(node);

    if (window.gsap && !reducedMotion) {
      window.gsap.fromTo(
        node,
        { y: 18, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }
      );
    }
    return node;
  }

  function localFallbackReply(question) {
    const q = (question || '').trim();
    if (/واتساب|رقم|تواصل|ابدا|أبدأ|مراسل/i.test(q)) {
      return 'يمكنك بدء المحادثة مع Hadith Ai.BOT مباشرة عبر واتساب على الرقم +966 57 068 2492، وسيستجيب لك فورًا للتذكيرات والتلاوات والاستفسارات اليومية.';
    }
    if (/تلاو|كهف|منشاوي|كردي|سورة|قرآن|أذكار|اذكار|تذكير/i.test(q)) {
      return 'يرسل البوت تلاوات قرآنية كاملة كرسائل صوتية أصلية بصوت الشيخ محمد صديق المنشاوي أو الشيخ رعد الكردي، كما يضبط لك تذكيرات يومية لأذكار الصباح والمساء ويوم الجمعة بتوقيت بلدك.';
    }
    if (/حماية|أمان|امان|جارد|guard|groq|أخلاق|اخلاق|مفتي|فتوى/i.test(q)) {
      return 'يعتمد البوت على طبقة فحص أخلاقية عبر Groq Guard لحماية المحادثة ومنع الإساءات، مع التأكيد على أنه مساعد معرفي يومي لا يغني عن سؤال العلماء والمفتين المتخصصين.';
    }
    if (/مجموع|جروب|قروب|عائل/i.test(q)) {
      return 'يدعم Hadith Ai.BOT العمل داخل مجموعات واتساب بموافقة المشرفين لنشر التذكيرات الإيمانية وتلاوات الجمعة بأسلوب هادئ ومنظم.';
    }
    return 'Hadith Ai.BOT هو مساعد إسلامي ذكي على واتساب من منظمة حديث الإسلامية التي أسسها طارق صلاح الفارس، وبتطوير تقني من UNIRAL، مع تكامل مباشر مع منصة سراجا منيرا.';
  }

  async function sendToMuneer(text) {
    const clean = (text || '').trim();
    if (!clean || isSending) return;
    isSending = true;
    if (sendBtn) sendBtn.disabled = true;

    appendEphemeralMessage('user', clean);
    chatHistory.push({ role: 'user', content: clean });
    if (chatHistory.length > 10) {
      chatHistory.splice(0, chatHistory.length - 10);
    }

    const typingEl = document.createElement('div');
    typingEl.className = 'muneer-msg is-bot muneer-typing';
    typingEl.setAttribute('aria-label', 'مُنير يكتب...');
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    if (stageEl) stageEl.appendChild(typingEl);

    let replyText = '';
    try {
      const resp = await fetch('/api/muneer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistory }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      replyText = data && data.reply ? String(data.reply).trim() : localFallbackReply(clean);
    } catch (_) {
      replyText = localFallbackReply(clean);
    } finally {
      if (typingEl.parentNode) typingEl.remove();
      appendEphemeralMessage('assistant', replyText);
      chatHistory.push({ role: 'assistant', content: replyText });
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
      if (inputEl) inputEl.focus({ preventScroll: true });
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
      const prompt = chip.getAttribute('data-prompt');
      if (prompt) sendToMuneer(prompt);
    });
  });

  /* --------------------------------------------------------------------------
     6. Desktop 3D Pointer Tilt & Specular Tracking on .editorial-card
     -------------------------------------------------------------------------- */
  if (!isTouch && !reducedMotion) {
    const cards = Array.from(document.querySelectorAll('.editorial-card'));
    cards.forEach((card) => {
      let rafId = 0;
      let latestEvent = null;

      function applyTilt() {
        rafId = 0;
        if (!latestEvent) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const px = latestEvent.clientX - rect.left;
        const py = latestEvent.clientY - rect.top;

        // Normalized -1..1 coordinates
        const nx = Math.max(-1, Math.min(1, (px / rect.width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, (py / rect.height) * 2 - 1));

        const rx = (-ny * 8).toFixed(2); // ±8deg
        const ry = (nx * 10).toFixed(2); // ±10deg

        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
        card.style.setProperty('--mx', `${px.toFixed(1)}px`);
        card.style.setProperty('--my', `${py.toFixed(1)}px`);
      }

      card.addEventListener(
        'pointermove',
        (e) => {
          latestEvent = e;
          if (!rafId) {
            rafId = window.requestAnimationFrame(applyTilt);
          }
        },
        { passive: true }
      );

      card.addEventListener('pointerleave', () => {
        latestEvent = null;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. FAQ Accordion
     -------------------------------------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const body = item.querySelector('.faq-body');
    if (!trigger || !body) return;

    trigger.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : '0px';
    });
  });

  /* --------------------------------------------------------------------------
     8. Copy WhatsApp Number (+966570682492) & Scannable QR Code
     -------------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-phone-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const num = '+966570682492';
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(num)
          .then(() => showToast('تم نسخ رقم البوت: +966 57 068 2492'))
          .catch(() => showToast('رقم البوت: +966 57 068 2492'));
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
