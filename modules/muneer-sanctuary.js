/* ==========================================================================
   Hadith Ai.BOT v5 — "عتبة النور" (Threshold of Light) & "مُنير" AI Sanctuary
   Self-contained module exposing window.initMuneerSanctuary()
   ========================================================================== */
(function () {
  'use strict';

  const MAX_VISIBLE_MESSAGES = 2;
  const MAX_HISTORY_TURNS = 8; // 8 turns = 16 messages max sent to /api/muneer
  const DISSOLVE_DURATION_MS = 650;
  const API_ENDPOINT = '/api/muneer';

  const WELCOME_MESSAGE =
    'أهلاً بك عند عتبة النور. أنا مُنير، مرشدك الذكي للتعرّف على Hadith Ai.BOT، وتلاواته القرآنية، وتذكيراته اليومية على واتساب. كيف أساعدك اليوم؟';

  /**
   * Graceful local Arabic fallback for offline / file:// / Canvas preview environments
   * where the Vercel serverless /api/muneer endpoint is unavailable.
   * Strictly grounded in verified facts — zero admin dashboard or pairing mentions.
   */
  function getLocalFallbackReply(userText) {
    const q = (userText || '').trim().toLowerCase();

    if (
      q.includes('واتساب') ||
      q.includes('whatsapp') ||
      q.includes('أبدأ') ||
      q.includes('رقم') ||
      q.includes('تواصل')
    ) {
      return 'يمكنك بدء المحادثة مع Hadith Ai.BOT مباشرة على واتساب عبر الرقم +966 57 068 2492 أو الرابط https://wa.me/966570682492. أرسل تحيتك أو سؤالك اليومي ليبدأ معك فوراً دون خطوات معقدة.';
    }

    if (
      q.includes('تلاو') ||
      q.includes('قرآن') ||
      q.includes('تذكير') ||
      q.includes('أذكار') ||
      q.includes('الكهف') ||
      q.includes('الجمعة')
    ) {
      return 'يرسل Hadith Ai.BOT تذكيرات يومية ذكية مثل أذكار الصباح الساعة 8:00 صباحاً بتوقيت مصر مع فوائد نبوية لطيفة وتذكيرات يوم الجمعة. كما يوفّر تلاوات قرآنية كاملة كرسائل صوتية أصلية على واتساب، مثل سورة الكهف بصوت الشيخ محمد صديق المنشاوي والشيخ رعد الكردي.';
    }

    if (
      q.includes('سراج') ||
      q.includes('منظمة') ||
      q.includes('طارق') ||
      q.includes('uniral') ||
      q.includes('من طور') ||
      q.includes('مؤسس')
    ) {
      return 'طوّرت UNIRAL مساعد Hadith Ai.BOT لصالح منظمة حديث الإسلامية التي أسسها طارق صلاح الفارس، وهو مرتبط بمنصة سراجا منيرا (https://www.siraj-munira.com) لتكامل الفائدة الإيمانية والمعرفية.';
    }

    if (
      q.includes('حماية') ||
      q.includes('أمان') ||
      q.includes('guard') ||
      q.includes('فتوى') ||
      q.includes('مفتي') ||
      q.includes('محرك')
    ) {
      return 'يعمل Hadith Ai.BOT بمحرك Hadith Ai-1.5 Flash Pro كمساعد إسلامي يومي، مع طبقة حماية أخلاقية قبل الرد عبر Groq Guard. وهو رفيق معرفي وتذكيري يومي وليس بديلاً عن العلماء والمفتين المؤهلين.';
    }

    if (
      q.includes('ما هو') ||
      q.includes('hadith') ||
      q.includes('حديث') ||
      q.includes('بوت') ||
      q.includes('مزايا')
    ) {
      return 'Hadith Ai.BOT هو مساعد إسلامي ذكي على واتساب، طوّرته UNIRAL لمنظمة حديث الإسلامية (التي أسسها طارق صلاح الفارس) بالتكامل مع سراجا منيرا. يجمع بين التذكيرات اليومية، وتلاوات القرآن كرسائل صوتية أصلية، والإجابة المعرفية اليومية المحمية بـ Groq Guard.';
    }

    return 'Hadith Ai.BOT هو مساعد إسلامي يومي على واتساب طوّرته UNIRAL لمنظمة حديث الإسلامية، ويقدّم تذكيرات الأذكار والجمعة وتلاوات القرآن الصوتية. يمكنك تجربته مباشرة عبر واتساب على الرقم +966 57 068 2492 أو سؤالي عن أي ميزة محددة.';
  }

  /**
   * Safely builds message text with clickable links (WhatsApp / Siraj Munira)
   * using pure DOM nodes (never innerHTML) to prevent XSS.
   */
  function appendSafeFormattedText(container, text) {
    const tokenRegex = /(https?:\/\/[^\s)»]+|\+966\s?57\s?068\s?2492)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      const token = match[0];
      const link = document.createElement('a');
      link.className = 'muneer-inline-link';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      if (token.startsWith('http')) {
        const cleaned = token.replace(/[.,،؛]+$/, '');
        const trailing = token.slice(cleaned.length);
        link.href = cleaned;
        link.textContent = cleaned;
        link.dir = 'ltr';
        container.appendChild(link);
        if (trailing) {
          container.appendChild(document.createTextNode(trailing));
        }
      } else {
        link.href = 'https://wa.me/966570682492';
        link.textContent = token;
        link.dir = 'ltr';
        container.appendChild(link);
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      container.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  window.initMuneerSanctuary = function initMuneerSanctuary() {
    const section = document.getElementById('muneer-sanctuary');
    if (!section || section.dataset.muneerInitialized === 'true') {
      return;
    }
    section.dataset.muneerInitialized = 'true';

    // Core DOM nodes
    const horizonLine = section.querySelector('.muneer-horizon-line');
    const shakeStage = section.querySelector('.muneer-shake-stage');
    const mistLayers = Array.from(section.querySelectorAll('.muneer-mist-layer'));
    const radiantDome = section.querySelector('.muneer-radiant-dome');
    const watermark = section.querySelector('.muneer-watermark');
    const titleWrap = section.querySelector('.muneer-title-wrap');
    const titleGlow = section.querySelector('.muneer-title-glow');
    const chamber = section.querySelector('.muneer-chamber');
    const stage = section.querySelector('#muneer-stage');
    const dissolveFx = section.querySelector('#muneer-dissolve-fx');
    const typingEl = section.querySelector('#muneer-typing');
    const chips = Array.from(section.querySelectorAll('.muneer-chip'));
    const form = section.querySelector('#muneer-form');
    const input = section.querySelector('#muneer-input');
    const sendBtn = section.querySelector('#muneer-send-btn');
    const replayBtn = section.querySelector('#muneer-replay-btn');

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const gsap = window.gsap || null;
    const ScrollTrigger = window.ScrollTrigger || null;
    if (gsap && ScrollTrigger && typeof gsap.registerPlugin === 'function') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // State
    let hasPlayedIntro = false;
    let hasSeededWelcome = false;
    let isBusy = false;
    let activeTimeline = null;
    let dissolveFxTimer = null;
    const history = []; // Full in-memory history (capped at last 8 turns = 16 messages)
    const enqueueBuffer = [];
    let isDrainingQueue = false;

    function pushHistory(role, content) {
      history.push({ role: role, content: content });
      const maxEntries = MAX_HISTORY_TURNS * 2;
      if (history.length > maxEntries) {
        history.splice(0, history.length - maxEntries);
      }
    }

    function createMessageNode(role, text) {
      const article = document.createElement('article');
      article.className =
        'muneer-msg ' +
        (role === 'user' ? 'muneer-msg--user' : 'muneer-msg--assistant') +
        ' muneer-msg--entering';

      const meta = document.createElement('div');
      meta.className = 'muneer-msg-meta';
      meta.textContent = role === 'user' ? 'أنت' : 'مُنير';

      const body = document.createElement('p');
      body.className = 'muneer-msg-text';
      appendSafeFormattedText(body, text);

      article.appendChild(meta);
      article.appendChild(body);
      return article;
    }

    function triggerPooledDissolveFx(targetRect, stageWrapRect) {
      if (!dissolveFx || prefersReducedMotion) return;

      const offsetTop = Math.max(0, targetRect.top - stageWrapRect.top);
      const offsetLeft = Math.max(
        0,
        targetRect.left - stageWrapRect.left + targetRect.width * 0.5 - 130
      );

      dissolveFx.style.top = offsetTop + 'px';
      dissolveFx.style.left = offsetLeft + 'px';
      dissolveFx.classList.remove('is-active');
      // Force reflow once so pooled pure-CSS animations restart cleanly
      void dissolveFx.offsetWidth;
      dissolveFx.classList.add('is-active');

      if (dissolveFxTimer) {
        window.clearTimeout(dissolveFxTimer);
      }
      dissolveFxTimer = window.setTimeout(function () {
        dissolveFx.classList.remove('is-active');
      }, DISSOLVE_DURATION_MS + 140);
    }

    function commitSingleMessage(role, text) {
      return new Promise(function (resolve) {
        if (!stage) {
          resolve();
          return;
        }

        const activeMessages = Array.from(
          stage.querySelectorAll('.muneer-msg:not(.muneer-msg--dissolving)')
        );

        // If stage already has MAX_VISIBLE_MESSAGES (2), dissolve the oldest message upward
        if (activeMessages.length >= MAX_VISIBLE_MESSAGES) {
          const oldest = activeMessages[0];
          const remaining = activeMessages.slice(1);
          const stageRect = stage.getBoundingClientRect();
          const stageWrapRect = stage.parentElement
            ? stage.parentElement.getBoundingClientRect()
            : stageRect;
          const oldestRect = oldest.getBoundingClientRect();

          // Measure remaining messages before layout change (FLIP)
          const beforeTops = remaining.map(function (el) {
            return el.getBoundingClientRect().top;
          });

          if (prefersReducedMotion) {
            oldest.remove();
            const incoming = createMessageNode(role, text);
            stage.appendChild(incoming);
            resolve();
            return;
          }

          // Lock oldest message in place so remaining messages glide up smoothly
          oldest.style.position = 'absolute';
          oldest.style.top = oldestRect.top - stageRect.top + 'px';
          oldest.style.left = oldestRect.left - stageRect.left + 'px';
          oldest.style.width = oldestRect.width + 'px';
          oldest.style.margin = '0';
          oldest.classList.remove('muneer-msg--entering');
          oldest.classList.add('muneer-msg--dissolving');

          // Append incoming message
          const incoming = createMessageNode(role, text);
          stage.appendChild(incoming);

          // FLIP glide for remaining messages
          remaining.forEach(function (el, idx) {
            const afterTop = el.getBoundingClientRect().top;
            const deltaY = beforeTops[idx] - afterTop;
            if (Math.abs(deltaY) > 0.5) {
              el.style.transition = 'none';
              el.style.transform = 'translate3d(0, ' + deltaY + 'px, 0)';
              void el.offsetHeight;
              el.style.transition = '';
              el.style.transform = 'translate3d(0, 0, 0)';
            }
          });

          // Trigger pooled golden mist puff + 5 gold sparks
          triggerPooledDissolveFx(oldestRect, stageWrapRect);

          window.setTimeout(function () {
            if (oldest.parentNode) {
              oldest.parentNode.removeChild(oldest);
            }
            resolve();
          }, DISSOLVE_DURATION_MS);
        } else {
          const incoming = createMessageNode(role, text);
          stage.appendChild(incoming);
          window.setTimeout(resolve, 180);
        }
      });
    }

    function enqueueMessage(role, text, recordInHistory) {
      if (recordInHistory !== false) {
        pushHistory(role, text);
      }
      enqueueBuffer.push({ role: role, text: text });
      if (!isDrainingQueue) {
        drainQueue();
      }
    }

    async function drainQueue() {
      isDrainingQueue = true;
      while (enqueueBuffer.length > 0) {
        const next = enqueueBuffer.shift();
        await commitSingleMessage(next.role, next.text);
      }
      isDrainingQueue = false;
    }

    function seedWelcomeIfNeeded() {
      if (hasSeededWelcome) return;
      hasSeededWelcome = true;
      enqueueMessage('assistant', WELCOME_MESSAGE, false);
    }

    function revealStaticReducedMotion() {
      hasPlayedIntro = true;
      if (horizonLine) {
        horizonLine.style.opacity = '1';
        horizonLine.style.transform = 'scaleX(1)';
      }
      if (radiantDome) {
        radiantDome.style.opacity = '0.88';
        radiantDome.style.transform = 'translate3d(-50%, 0, 0) scale(1)';
      }
      if (watermark) {
        watermark.style.opacity = '0.09';
        watermark.style.transform = 'translate3d(-50%, 0, 0) scale(1)';
      }
      if (titleGlow) {
        titleGlow.style.opacity = '0.45';
      }
      if (chamber) {
        chamber.style.opacity = '1';
        chamber.style.transform = 'none';
      }
      chips.forEach(function (chip) {
        chip.classList.add('is-visible');
      });
      seedWelcomeIfNeeded();
    }

    /**
     * Full 2,150ms 5-Act Cinema Sequence ("عتبة النور")
     * Act I   (0–120ms):     Horizon gold hairline expands (scaleX: 0 -> 1)
     * Act II  (120–400ms):   5-step damped micro-tremor ("رجة") on .muneer-shake-stage
     * Act III (240–1340ms):  3 staggered pre-feathered mist layers sweep RTL, peak 0.78, then hide (0% GPU)
     * Act IV  (580–1680ms):  Radiant dome blooms + RTL light-wave mask ignites .muneer-title-glow + watermark pulses
     * Act V   (1250–2150ms): Liquid Glass sanctuary rises, welcome message enters, 3 starter chips appear
     */
    function playFiveActSequence(isReplay) {
      if (prefersReducedMotion) {
        revealStaticReducedMotion();
        return;
      }

      if (!gsap) {
        // Fallback without GSAP
        revealStaticReducedMotion();
        return;
      }

      if (activeTimeline) {
        activeTimeline.kill();
        activeTimeline = null;
      }

      hasPlayedIntro = true;

      // Reset initial visual states cleanly
      gsap.set(horizonLine, { scaleX: 0, opacity: 0 });
      gsap.set(shakeStage, { x: 0, y: 0 });
      gsap.set(radiantDome, { opacity: 0, scale: 0.88 });
      gsap.set(watermark, { opacity: 0, scale: 0.96 });
      gsap.set(titleGlow, { opacity: 0 });
      if (titleWrap) {
        titleWrap.style.setProperty('--muneer-wave-pos', '120%');
      }
      gsap.set(chamber, { opacity: 0, y: 34 });
      chips.forEach(function (chip) {
        chip.classList.remove('is-visible');
      });
      gsap.set(chips, { opacity: 0, y: 12 });

      mistLayers.forEach(function (layer, index) {
        const startX = index === 1 ? -14 : 18 + index * 6;
        gsap.set(layer, {
          visibility: 'visible',
          willChange: 'transform, opacity',
          opacity: 0,
          xPercent: startX,
          yPercent: 0
        });
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: function () {
          // Ensure GPU idles at 0% once mist layers complete
          mistLayers.forEach(function (layer) {
            layer.style.visibility = 'hidden';
            layer.style.willChange = 'auto';
          });
          if (shakeStage) {
            gsap.set(shakeStage, { clearProps: 'transform' });
          }
          activeTimeline = null;
        }
      });

      activeTimeline = tl;

      // Act I (0 – 120ms): Horizon gold hairline expands
      tl.to(
        horizonLine,
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.12,
          ease: 'power2.out'
        },
        0
      );

      // Act II (120 – 400ms): Tactile 5-step damped micro-tremor on .muneer-shake-stage
      tl.to(shakeStage, { x: -3.2, y: 1.8, duration: 0.056, ease: 'sine.inOut' }, 0.12)
        .to(shakeStage, { x: 2.6, y: -1.4, duration: 0.056, ease: 'sine.inOut' }, 0.176)
        .to(shakeStage, { x: -1.8, y: 0.9, duration: 0.056, ease: 'sine.inOut' }, 0.232)
        .to(shakeStage, { x: 1.0, y: -0.5, duration: 0.056, ease: 'sine.inOut' }, 0.288)
        .to(shakeStage, { x: 0, y: 0, duration: 0.056, ease: 'power2.out' }, 0.344);

      // Act III (240 – 1340ms): 3 staggered pre-feathered mist layers sweep RTL, peak 0.78, then part & hide
      mistLayers.forEach(function (layer, index) {
        const startAt = 0.24 + index * 0.09;
        const peakX = index === 1 ? 2 : -4;
        const exitX = index === 1 ? 26 : -32 - index * 5;

        tl.to(
          layer,
          {
            opacity: 0.78,
            xPercent: peakX,
            duration: 0.42,
            ease: 'sine.out'
          },
          startAt
        ).to(
          layer,
          {
            opacity: 0,
            xPercent: exitX,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete: function () {
              layer.style.visibility = 'hidden';
              layer.style.willChange = 'auto';
            }
          },
          startAt + 0.42
        );
      });

      // Act IV (580 – 1680ms): Radiant dome blooms + RTL light-wave mask sweep + watermark soft pulse
      tl.to(
        radiantDome,
        {
          opacity: 1,
          scale: 1,
          duration: 1.05,
          ease: 'power2.out'
        },
        0.58
      );

      // RTL light-wave sweep across .muneer-title-glow (mask-position: 120% -> -20%)
      const waveProxy = { pos: 120 };
      tl.to(
        titleGlow,
        {
          opacity: 0.96,
          duration: 0.38,
          ease: 'power2.out'
        },
        0.62
      )
        .to(
          waveProxy,
          {
            pos: -20,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: function () {
              if (titleWrap) {
                titleWrap.style.setProperty('--muneer-wave-pos', waveProxy.pos.toFixed(1) + '%');
              }
            }
          },
          0.62
        )
        .to(
          titleGlow,
          {
            opacity: 0.42,
            duration: 0.32,
            ease: 'sine.out'
          },
          1.36
        );

      // Watermark 'Rawaj_Outline' soft pulse
      tl.to(
        watermark,
        {
          opacity: 0.16,
          scale: 1.02,
          duration: 0.56,
          ease: 'sine.out'
        },
        0.64
      ).to(
        watermark,
        {
          opacity: 0.085,
          scale: 1,
          duration: 0.48,
          ease: 'sine.inOut'
        },
        1.2
      );

      // Act V (1250 – 2150ms): Liquid Glass sanctuary rises, welcome enters, 3 quick-ask pills appear
      tl.to(
        chamber,
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          ease: 'power3.out'
        },
        1.25
      )
        .add(function () {
          if (!isReplay) {
            seedWelcomeIfNeeded();
          }
        }, 1.48)
        .to(
          chips,
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.09,
            ease: 'power2.out',
            onComplete: function () {
              chips.forEach(function (chip) {
                chip.classList.add('is-visible');
                gsap.set(chip, { clearProps: 'transform,opacity' });
              });
            }
          },
          1.55
        );
    }

    /**
     * Gentle 650ms warm glow/sheen on subsequent scroll re-entries (no tremor, no mist)
     */
    function playGentleReentrySheen() {
      if (prefersReducedMotion || !gsap || activeTimeline) return;

      const waveProxy = { pos: 115 };
      const sheenTl = gsap.timeline({ defaults: { force3D: true } });

      sheenTl
        .to(radiantDome, { opacity: 1, duration: 0.32, ease: 'sine.out' }, 0)
        .to(titleGlow, { opacity: 0.82, duration: 0.24, ease: 'sine.out' }, 0)
        .to(
          waveProxy,
          {
            pos: -15,
            duration: 0.65,
            ease: 'power1.inOut',
            onUpdate: function () {
              if (titleWrap) {
                titleWrap.style.setProperty('--muneer-wave-pos', waveProxy.pos.toFixed(1) + '%');
              }
            }
          },
          0
        )
        .to(titleGlow, { opacity: 0.42, duration: 0.28, ease: 'sine.out' }, 0.37)
        .to(radiantDome, { opacity: 0.9, duration: 0.33, ease: 'sine.inOut' }, 0.32);
    }

    // ScrollTrigger initialization (start: 'top 72%', NO pin: true scroll-jacking)
    if (prefersReducedMotion) {
      revealStaticReducedMotion();
    } else if (gsap && ScrollTrigger) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        onEnter: function () {
          if (!hasPlayedIntro) {
            playFiveActSequence(false);
          } else {
            playGentleReentrySheen();
          }
        },
        onEnterBack: function () {
          if (hasPlayedIntro) {
            playGentleReentrySheen();
          }
        }
      });
    } else if (typeof window.IntersectionObserver === 'function') {
      const observer = new window.IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (!hasPlayedIntro) {
                playFiveActSequence(false);
              } else {
                playGentleReentrySheen();
              }
            }
          });
        },
        { threshold: 0.22 }
      );
      observer.observe(section);
    } else {
      revealStaticReducedMotion();
    }

    // Replay button ("إعادة العبور")
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        playFiveActSequence(true);
      });
    }

    // Typing & busy state helpers
    function setBusy(busy) {
      isBusy = busy;
      if (sendBtn) sendBtn.disabled = busy;
      if (input) input.disabled = busy;
      chips.forEach(function (chip) {
        chip.disabled = busy;
      });
      if (typingEl) {
        typingEl.hidden = !busy;
      }
    }

    // Request Muneer API with graceful local fallback for offline / Canvas previews
    async function requestMuneerReply(userMessage) {
      const payloadMessages = history.slice(-(MAX_HISTORY_TURNS * 2));
      const isFileProtocol = window.location && window.location.protocol === 'file:';

      if (isFileProtocol) {
        await new Promise(function (r) {
          window.setTimeout(r, 520);
        });
        return getLocalFallbackReply(userMessage);
      }

      const controller =
        typeof window.AbortController === 'function' ? new window.AbortController() : null;
      const timeoutId = controller
        ? window.setTimeout(function () {
            controller.abort();
          }, 18000)
        : null;

      try {
        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: payloadMessages }),
          signal: controller ? controller.signal : undefined
        });

        if (timeoutId) window.clearTimeout(timeoutId);

        if (!response.ok) {
          // If serverless endpoint isn't mounted (e.g. local static server / Canvas preview), fall back gracefully
          if (response.status === 404 || response.status === 405 || response.status === 501) {
            return getLocalFallbackReply(userMessage);
          }
          const errData = await response.json().catch(function () {
            return {};
          });
          if (errData && typeof errData.reply === 'string' && errData.reply.trim()) {
            return errData.reply.trim();
          }
          return getLocalFallbackReply(userMessage);
        }

        const data = await response.json();
        if (data && typeof data.reply === 'string' && data.reply.trim()) {
          return data.reply.trim();
        }
        return getLocalFallbackReply(userMessage);
      } catch (_err) {
        if (timeoutId) window.clearTimeout(timeoutId);
        // Never break Canvas preview or offline sessions with ugly network errors
        return getLocalFallbackReply(userMessage);
      }
    }

    async function handleSend(rawText) {
      const text = (rawText || '').trim();
      if (!text || isBusy) return;

      if (input) {
        input.value = '';
      }

      enqueueMessage('user', text, true);
      setBusy(true);

      try {
        const reply = await requestMuneerReply(text);
        setBusy(false);
        enqueueMessage('assistant', reply, true);
      } catch (_err) {
        setBusy(false);
        enqueueMessage(
          'assistant',
          'عذراً، واجهتُ تعثراً عابراً في الاتصال. يمكنك إعادة المحاولة الآن أو التواصل مباشرة مع Hadith Ai.BOT على واتساب عبر الرقم +966 57 068 2492.',
          false
        );
      } finally {
        if (input) {
          input.focus();
        }
      }
    }

    // Form submit
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        handleSend(input ? input.value : '');
      });
    }

    // 3 Quick-ask starter chips
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const prompt = chip.getAttribute('data-muneer-prompt') || chip.textContent || '';
        handleSend(prompt);
      });
    });
  };
})();
