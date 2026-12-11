/* ==========================================================================
   Hadith Ai.BOT V5 — iPhone 16 Pro Max Showcase & Real Surah Al-Kahf Audio
   Modular Script: modules/iphone16-audio.js
   Exposes: window.initIphone16Showcase()
   ========================================================================== */

(function () {
  "use strict";

  var PRIMARY_SRC = "https://server10.mp3quran.net/minsh/018.mp3";
  var FALLBACK_SRC =
    "https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/018.mp3";
  var DEFAULT_DURATION_SEC = 36 * 60 + 42; // 36:42 fallback until metadata loads
  var SPEED_STEPS = [1, 1.5, 2];

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    var total = Math.floor(seconds);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return (
      String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0")
    );
  }

  window.initIphone16Showcase = function initIphone16Showcase() {
    var section = document.getElementById("showcase");
    if (!section || section.dataset.iphone16Init === "true") return;
    section.dataset.iphone16Init = "true";

    var deviceEl = document.getElementById("iphone16Device");
    var statusTimeEl = document.getElementById("iosStatusTime");
    var contactStatusEl = document.getElementById("waContactStatus");
    var modeButtons = section.querySelectorAll("[data-wa-mode]");
    var panels = section.querySelectorAll("[data-panel]");

    var audioEl = document.getElementById("kahfAudioEl");
    var playBtn = document.getElementById("kahfPlayBtn");
    var waveformEl = document.getElementById("kahfWaveform");
    var waveformBars = waveformEl
      ? Array.prototype.slice.call(waveformEl.querySelectorAll("span"))
      : [];
    var timeDisplayEl = document.getElementById("kahfTimeDisplay");
    var speedBtn = document.getElementById("kahfSpeedBtn");
    var audioStatusEl = document.getElementById("kahfAudioStatus");
    var listenCueEl = document.getElementById("waListenCue");
    var portalHintBtn = document.getElementById("showcasePortalHintBtn");

    var usingFallback = false;
    var userWantsPlay = false;
    var speedIdx = 0;

    /* ------------------------------------------------------------------
       1. Mode Switching: Light (Surah Al-Kahf) <-> Dark (Morning Adhkar)
       ------------------------------------------------------------------ */
    function setShowcaseMode(mode) {
      var targetMode = mode === "dark" ? "dark" : "light";

      if (deviceEl) {
        deviceEl.setAttribute("data-theme", targetMode);
      }

      if (statusTimeEl) {
        statusTimeEl.textContent = targetMode === "dark" ? "8:00" : "12:16";
      }

      modeButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-wa-mode") === targetMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      panels.forEach(function (panel) {
        var active = panel.getAttribute("data-panel") === targetMode;
        panel.classList.toggle("is-active", active);
        if (active) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    }

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setShowcaseMode(btn.getAttribute("data-wa-mode"));
      });
    });

    /* ------------------------------------------------------------------
       2. Real HTML5 Audio Engine (Sheikh Mohamed Siddiq Al-Minshawi)
       ------------------------------------------------------------------ */
    function getKnownDuration() {
      if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        return audioEl.duration;
      }
      return DEFAULT_DURATION_SEC;
    }

    function updateProgressUI() {
      if (!audioEl) return;
      var duration = getKnownDuration();
      var current = Number.isFinite(audioEl.currentTime)
        ? audioEl.currentTime
        : 0;
      var ratio = duration > 0 ? Math.min(1, Math.max(0, current / duration)) : 0;

      if (timeDisplayEl) {
        timeDisplayEl.textContent =
          formatTime(current) + " / " + formatTime(duration);
      }

      if (waveformEl) {
        waveformEl.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
      }

      if (waveformBars.length > 0) {
        var activeCount = Math.floor(ratio * waveformBars.length);
        for (var i = 0; i < waveformBars.length; i++) {
          waveformBars[i].classList.toggle("is-played", i < activeCount);
          waveformBars[i].classList.toggle(
            "is-current",
            i === activeCount && !audioEl.paused
          );
        }
      }
    }

    function setLoadingState(loading) {
      if (!playBtn) return;
      playBtn.classList.toggle("is-loading", loading);
      if (loading && audioStatusEl) {
        audioStatusEl.textContent = "جارٍ تحميل تلاوة الشيخ المنشاوي...";
      } else if (!loading && audioStatusEl && !audioStatusEl.dataset.isError) {
        audioStatusEl.textContent = "";
      }
    }

    function setPlayingState(playing) {
      if (playBtn) {
        playBtn.classList.toggle("is-playing", playing);
        playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        playBtn.setAttribute(
          "aria-label",
          playing ? "إيقاف تلاوة سورة الكهف مؤقتاً" : "تشغيل تلاوة سورة الكهف"
        );
      }
      if (deviceEl) {
        deviceEl.classList.toggle("is-audio-playing", playing);
      }
      if (contactStatusEl) {
        contactStatusEl.textContent = playing
          ? "جارٍ تشغيل سورة الكهف • المنشاوي"
          : "حساب رسمي • متصل الآن";
      }
      if (playing && listenCueEl) {
        listenCueEl.classList.add("is-hidden");
      }
      updateProgressUI();
    }

    function switchToFallbackAndResume() {
      if (!audioEl || usingFallback) {
        setLoadingState(false);
        setPlayingState(false);
        if (audioStatusEl) {
          audioStatusEl.dataset.isError = "true";
          audioStatusEl.textContent =
            "تعذر تحميل الصوت حالياً — يرجى التحقق من الاتصال والمحاولة مجدداً.";
        }
        return;
      }

      usingFallback = true;
      var fallbackUrl =
        audioEl.getAttribute("data-fallback-src") || FALLBACK_SRC;
      audioEl.src = fallbackUrl;
      audioEl.playbackRate = SPEED_STEPS[speedIdx];
      audioEl.load();

      if (userWantsPlay) {
        setLoadingState(true);
        var retryPromise = audioEl.play();
        if (retryPromise && typeof retryPromise.catch === "function") {
          retryPromise.catch(function () {
            setLoadingState(false);
            setPlayingState(false);
          });
        }
      }
    }

    if (audioEl) {
      var primaryUrl = audioEl.getAttribute("data-primary-src") || PRIMARY_SRC;
      if (!audioEl.getAttribute("src")) {
        audioEl.src = primaryUrl;
      }

      audioEl.addEventListener("loadedmetadata", updateProgressUI);
      audioEl.addEventListener("timeupdate", updateProgressUI);

      audioEl.addEventListener("waiting", function () {
        if (userWantsPlay) setLoadingState(true);
      });

      audioEl.addEventListener("canplay", function () {
        if (audioStatusEl) delete audioStatusEl.dataset.isError;
        setLoadingState(false);
      });

      audioEl.addEventListener("playing", function () {
        if (audioStatusEl) delete audioStatusEl.dataset.isError;
        setLoadingState(false);
        setPlayingState(true);
      });

      audioEl.addEventListener("pause", function () {
        setLoadingState(false);
        setPlayingState(false);
      });

      audioEl.addEventListener("ended", function () {
        userWantsPlay = false;
        setLoadingState(false);
        setPlayingState(false);
        audioEl.currentTime = 0;
        updateProgressUI();
      });

      audioEl.addEventListener("error", function () {
        switchToFallbackAndResume();
      });
    }

    /* Play / Pause Button Click */
    if (playBtn && audioEl) {
      playBtn.addEventListener("click", function () {
        if (audioStatusEl) {
          delete audioStatusEl.dataset.isError;
          audioStatusEl.textContent = "";
        }

        if (audioEl.paused) {
          userWantsPlay = true;
          setLoadingState(true);
          audioEl.playbackRate = SPEED_STEPS[speedIdx];
          var playPromise = audioEl.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function (err) {
              if (!usingFallback && err && err.name !== "AbortError") {
                switchToFallbackAndResume();
              } else {
                setLoadingState(false);
                setPlayingState(false);
              }
            });
          }
        } else {
          userWantsPlay = false;
          audioEl.pause();
        }
      });
    }

    /* Interactive Waveform Scrubbing (Click & Keyboard) */
    function seekByRatio(ratio) {
      if (!audioEl) return;
      var clamped = Math.min(1, Math.max(0, ratio));
      var duration = getKnownDuration();
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        audioEl.currentTime = clamped * audioEl.duration;
      } else if (duration > 0) {
        audioEl.currentTime = clamped * duration;
      }
      updateProgressUI();
    }

    if (waveformEl) {
      waveformEl.addEventListener("click", function (e) {
        var rect = waveformEl.getBoundingClientRect();
        if (!rect.width) return;
        var ratio = (e.clientX - rect.left) / rect.width;
        seekByRatio(ratio);
      });

      waveformEl.addEventListener("keydown", function (e) {
        if (!audioEl) return;
        var duration = getKnownDuration();
        if (!duration) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          seekByRatio((audioEl.currentTime + 15) / duration);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          seekByRatio((audioEl.currentTime - 15) / duration);
        }
      });
    }

    /* Playback Speed Toggle (1x -> 1.5x -> 2x) */
    if (speedBtn && audioEl) {
      speedBtn.addEventListener("click", function () {
        speedIdx = (speedIdx + 1) % SPEED_STEPS.length;
        var nextRate = SPEED_STEPS[speedIdx];
        audioEl.playbackRate = nextRate;
        speedBtn.textContent = nextRate + "x";
      });
    }

    /* Smooth Scroll Portal Hint Button -> #muneer-sanctuary */
    if (portalHintBtn) {
      portalHintBtn.addEventListener("click", function () {
        var selector =
          portalHintBtn.getAttribute("data-scroll-target") ||
          "#muneer-sanctuary";
        var target = document.querySelector(selector);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    /* ------------------------------------------------------------------
       3. Smooth GPU-Composited 3D Scroll Emergence (GSAP ScrollTrigger)
       ------------------------------------------------------------------ */
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      !prefersReducedMotion &&
      deviceEl &&
      typeof window.gsap !== "undefined"
    ) {
      if (typeof window.ScrollTrigger !== "undefined") {
        window.gsap.registerPlugin(window.ScrollTrigger);
      }

      window.gsap.fromTo(
        deviceEl,
        {
          rotateX: 16,
          y: 70,
          opacity: 0.72,
          transformPerspective: 1400,
        },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: "power3.out",
          force3D: true,
          scrollTrigger:
            typeof window.ScrollTrigger !== "undefined"
              ? {
                  trigger: section,
                  start: "top 82%",
                  end: "top 24%",
                  scrub: 0.75,
                }
              : undefined,
        }
      );
    }

    updateProgressUI();
  };
})();
