/* ==========================================================================
   HADITH AI.BOT — 60FPS 3D SCROLL-SCRUBBED ISLAMIC SANCTUARY VIDEO ENGINE
   - Renders 96 HD WebP frames extracted from Google Flow 3D Islamic Sanctuary
   - Smart Progressive Keyframe-First Preloader (instant first paint, zero lag)
   - Sub-Frame Optical Crossfade Blending for silky 60fps cinema at any scroll speed
   - Ambient Floating Golden Dust Motes + Subtle Pointer Parallax + Gate Light Surge
   - Full Reduced-Motion & DPR Retina Scaling Support
   ========================================================================== */
(function () {
  'use strict';

  const TOTAL_FRAMES = 96;
  const FRAME_PREFIX = '/assets/video/frames/frame_';
  const FRAME_EXT = '.webp';

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function frameUrl(index1Based) {
    return FRAME_PREFIX + String(index1Based).padStart(3, '0') + FRAME_EXT;
  }

  function initSanctuaryVideoScroll() {
    const canvas = document.getElementById('sanctuary-3d-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const frames = new Array(TOTAL_FRAMES);
    const loaded = new Uint8Array(TOTAL_FRAMES);

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    function resize() {
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnKey = '';
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Ambient floating golden dust motes layered subtly over the 3D video
    const moteCount = isMobile ? 28 : 54;
    const motes = Array.from({ length: moteCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 2.1,
      vy: 0.012 + Math.random() * 0.024,
      vx: (Math.random() - 0.5) * 0.008,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.25,
    }));

    // Draw an image with object-fit: cover + subtle pointer parallax offset
    function drawCover(img, alpha, offsetX, offsetY, extraScale) {
      if (!img || !img.naturalWidth) return;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(viewW / iw, viewH / ih) * extraScale;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (viewW - dw) * 0.5 + offsetX;
      const dy = (viewH - dh) * 0.5 + offsetY;

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    // Find nearest loaded frame so scrubbing NEVER shows a blank flash
    function findNearestLoaded(targetIdx) {
      if (loaded[targetIdx]) return targetIdx;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (targetIdx - d >= 0 && loaded[targetIdx - d]) return targetIdx - d;
        if (targetIdx + d < TOTAL_FRAMES && loaded[targetIdx + d]) return targetIdx + d;
      }
      return -1;
    }

    // Progressive loader: Frame 0 immediately, then coarse keyframes, then full 96 frames
    function loadFrame(idx) {
      return new Promise((resolve) => {
        if (frames[idx]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          frames[idx] = img;
          loaded[idx] = 1;
          if (idx === 0) lastDrawnKey = '';
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(idx + 1);
      });
    }

    async function preloadAllFrames() {
      // 1. Instant hero first frame
      await loadFrame(0);
      if (reducedMotion) {
        renderStaticFrame(0);
        return;
      }

      // 2. Coarse keyframes across the entire scroll journey (every 6th frame)
      const priorityIndices = [];
      for (let i = 6; i < TOTAL_FRAMES; i += 6) priorityIndices.push(i);
      priorityIndices.push(TOTAL_FRAMES - 1);

      await Promise.all(priorityIndices.map(loadFrame));

      // 3. Remaining frames in smooth parallel batches of 6
      const remaining = [];
      for (let i = 1; i < TOTAL_FRAMES - 1; i++) {
        if (!loaded[i]) remaining.push(i);
      }

      const BATCH = 6;
      for (let i = 0; i < remaining.length; i += BATCH) {
        await Promise.all(remaining.slice(i, i + BATCH).map(loadFrame));
      }
    }

    function renderStaticFrame(idx) {
      const i = findNearestLoaded(idx);
      if (i < 0) return;
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#030605';
      ctx.fillRect(0, 0, viewW, viewH);
      drawCover(frames[i], 1, 0, 0, 1.02);
    }

    // Scroll + Pointer + Muneer Gate Light Surge state
    let targetScroll = 0;
    let smoothScroll = 0;
    let ptrX = 0;
    let ptrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let gateSurge = 0;
    let lastDrawnKey = '';

    function updateScroll() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    }

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    if (!isMobile) {
      window.addEventListener(
        'pointermove',
        (e) => {
          ptrX = (e.clientX / window.innerWidth - 0.5) * 2;
          ptrY = (e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    window.addEventListener('muneer:gate-open', () => {
      gateSurge = 1.0;
    });

    // Main 60fps render loop
    let lastTime = performance.now();
    let rafId = null;

    function tick(now) {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 7.5);
      smoothPtrX += (ptrX - smoothPtrX) * Math.min(1, dt * 3.8);
      smoothPtrY += (ptrY - smoothPtrY) * Math.min(1, dt * 3.8);
      gateSurge *= Math.pow(0.22, dt);

      const exactFrame = smoothScroll * (TOTAL_FRAMES - 1);
      const idxA = Math.floor(exactFrame);
      const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
      const frac = exactFrame - idxA;

      const resolvedA = findNearestLoaded(idxA);
      const resolvedB = findNearestLoaded(idxB);

      if (resolvedA >= 0) {
        const offsetX = isMobile ? 0 : -smoothPtrX * 14;
        const offsetY = isMobile ? 0 : -smoothPtrY * 9;
        const scale = (isMobile ? 1.02 : 1.045) + gateSurge * 0.025;

        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        drawCover(frames[resolvedA], 1, offsetX, offsetY, scale);

        // Sub-frame optical crossfade between adjacent frames for silky 60fps motion
        if (resolvedB !== resolvedA && resolvedB >= 0 && frac > 0.02) {
          drawCover(frames[resolvedB], frac, offsetX, offsetY, scale);
        }

        // Subtle golden-emerald volumetric flash when Muneer's Gate swings open
        if (gateSurge > 0.015) {
          ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = gateSurge * 0.28;
          const grd = ctx.createRadialGradient(
            viewW * 0.5,
            viewH * 0.5,
            10,
            viewW * 0.5,
            viewH * 0.5,
            Math.max(viewW, viewH) * 0.65
          );
          grd.addColorStop(0, 'rgba(250, 227, 167, 0.9)');
          grd.addColorStop(0.45, 'rgba(16, 185, 129, 0.45)');
          grd.addColorStop(1, 'rgba(3, 6, 5, 0)');
          ctx.fillStyle = grd;
          ctx.fillRect(0, 0, viewW, viewH);
        }

        // Delicate floating golden lantern dust motes
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < moteCount; i++) {
          const m = motes[i];
          m.y -= m.vy * dt;
          m.x += (m.vx + Math.sin(elapsed * 0.7 + m.phase) * 0.004) * dt;
          if (m.y < -0.04) {
            m.y = 1.04;
            m.x = Math.random();
          }
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;

          const twinkle = 0.28 + 0.45 * (0.5 + 0.5 * Math.sin(elapsed * 1.9 + m.phase));
          ctx.globalAlpha = twinkle * (0.72 + gateSurge * 0.4);
          ctx.fillStyle = m.gold ? '#fae3a7' : '#34d399';
          ctx.beginPath();
          ctx.arc(m.x * viewW, m.y * viewH, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
    }

    preloadAllFrames();

    if (!reducedMotion) {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
      });
      rafId = window.requestAnimationFrame(tick);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSanctuaryVideoScroll);
  } else {
    initSanctuaryVideoScroll();
  }
})();
