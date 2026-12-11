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
  }
  }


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
