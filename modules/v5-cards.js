/* ==========================================================================
   Hadith Ai.BOT V5 — Interactive Cards & Top Navigation Controller
   Desktop-Only Specular Rim Tracking · GSAP ScrollTrigger Staggered Reveals
   Zero-Overlap RTL Nav Glider · Top-Expanding Mobile Glass Drawer
   ========================================================================== */

(function () {
  "use strict";

  let v5Initialized = false;

  window.initV5CardsAndNav = function initV5CardsAndNav() {
    if (v5Initialized) return;
    v5Initialized = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    /* ----------------------------------------------------------------------
       1. Permanently Remove Legacy Bottom .mobile-dock (iOS Safari Conflict)
       ---------------------------------------------------------------------- */
    const legacyDock = null || document.querySelector(".mobile-dock");
    if (legacyDock) {
      legacyDock.remove();
    }

    /* ----------------------------------------------------------------------
       2. Desktop-Only Pointer-Tracked Specular Rim + Subtle 3D Depth Lift
          (Disabled on touch/coarse pointers for zero mobile thermal load)
       ---------------------------------------------------------------------- */
    const featureCards = Array.from(document.querySelectorAll(".v5-feature-card"));

    if (isFinePointer && !prefersReduced && featureCards.length) {
      featureCards.forEach((card) => {
        let rafId = null;
        let lastX = 0;
        let lastY = 0;

        const applyFrame = () => {
          rafId = null;
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const x = lastX - rect.left;
          const y = lastY - rect.top;
          const nx = (x / rect.width - 0.5) * 2; // -1..1
          const ny = (y / rect.height - 0.5) * 2; // -1..1

          // Gentle luxury museum tilt (max ~3.2deg)
          const rx = (-ny * 3.2).toFixed(2);
          const ry = (nx * 3.6).toFixed(2);

          card.style.setProperty("--mx", `${x.toFixed(1)}px`);
          card.style.setProperty("--my", `${y.toFixed(1)}px`);
          card.style.setProperty("--rx", `${rx}deg`);
          card.style.setProperty("--ry", `${ry}deg`);
          card.style.setProperty("--glow-o", "1");
        };

        card.addEventListener("pointermove", (e) => {
          lastX = e.clientX;
          lastY = e.clientY;
          if (!rafId) rafId = requestAnimationFrame(applyFrame);
        });

        card.addEventListener("pointerleave", () => {
          if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
          card.style.setProperty("--glow-o", "0");
        });
      });
    }

    /* ----------------------------------------------------------------------
       3. GSAP ScrollTrigger Staggered Card Entrance Choreography
       ---------------------------------------------------------------------- */
    if (
      typeof window.gsap !== "undefined" &&
      typeof window.ScrollTrigger !== "undefined" &&
      !prefersReduced &&
      featureCards.length
    ) {
      const gsap = window.gsap;
      gsap.registerPlugin(window.ScrollTrigger);

      gsap.from(featureCards, {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.085,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#v5-bento-grid",
          start: "top 84%",
          once: true,
        },
      });
    }

    /* ----------------------------------------------------------------------
       4. Clean, Bug-Free Top Nav Active Link Glider (Zero Double-Pill)
       ---------------------------------------------------------------------- */
    const navCenter = document.getElementById("nav-pill-center");
    const navGlider = document.getElementById("nav-glider");
    const navLinks = navCenter ? Array.from(navCenter.querySelectorAll("a[data-nav]")) : [];
    const navProgress = document.getElementById("nav-progress");
    const sections = Array.from(document.querySelectorAll("section[data-chapter]"));

    // Reset any legacy inline `left` left over from older scripts so translate3d is sole source of truth
    if (navGlider) {
      navGlider.style.left = "0px";
      navGlider.style.right = "auto";
    }

    function positionGlider(activeLink) {
      if (!navGlider || !navCenter || !activeLink) return;
      const parentRect = navCenter.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      if (!linkRect.width || parentRect.width === 0) {
        navGlider.style.opacity = "0";
        return;
      }

      const offsetX = Math.round(linkRect.left - parentRect.left);
      const width = Math.round(linkRect.width);
      navGlider.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      navGlider.style.width = `${width}px`;
      navGlider.style.opacity = "1";
    }

    /* ----------------------------------------------------------------------
       5. Sleek Top-Expanding Mobile Glass Drawer (Auto-Wired)
       ---------------------------------------------------------------------- */
    const headerBar = document.querySelector(".cinema-header .nav-bar-grid, .nav-shell .nav-bar-grid");
    let menuBtn = document.getElementById("v5-nav-menu-btn");
    let mobileDrawer = document.getElementById("v5-mobile-drawer");

    if (headerBar && !menuBtn) {
      // Group CTA + new compact top menu button cleanly at the end of the top bar
      const ctaEl = headerBar.querySelector(".nav-pill-cta");
      let actionsWrap = headerBar.querySelector(".v5-nav-actions");
      if (!actionsWrap) {
        actionsWrap = document.createElement("div");
        actionsWrap.className = "v5-nav-actions";
        if (ctaEl && ctaEl.parentElement === headerBar) {
          headerBar.insertBefore(actionsWrap, ctaEl);
          actionsWrap.appendChild(ctaEl);
        } else {
          headerBar.appendChild(actionsWrap);
        }
      }

      menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.id = "v5-nav-menu-btn";
      menuBtn.className = "v5-nav-menu-btn";
      menuBtn.setAttribute("aria-label", "فتح قائمة التنقل");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-controls", "v5-mobile-drawer");
      menuBtn.innerHTML =
        '<span class="v5-burger" aria-hidden="true"><span></span><span></span><span></span></span>';
      actionsWrap.appendChild(menuBtn);
    }

    if (!mobileDrawer && navLinks.length) {
      mobileDrawer = document.createElement("nav");
      mobileDrawer.id = "v5-mobile-drawer";
      mobileDrawer.className = "v5-mobile-drawer";
      mobileDrawer.setAttribute("aria-label", "قائمة التنقل السريع");

      navLinks.forEach((link, idx) => {
        const clone = document.createElement("a");
        clone.href = link.getAttribute("href") || "#hero";
        clone.setAttribute("data-nav", link.getAttribute("data-nav") || "");
        if (link.classList.contains("active")) clone.classList.add("active");
        const num = String(idx + 1).padStart(2, "0");
        clone.innerHTML = `<span>${link.textContent.trim()}</span><span class="v5-drawer-num">${num}</span>`;
        mobileDrawer.appendChild(clone);
      });

      const headerEl = document.querySelector(".cinema-header, .nav-shell");
      if (headerEl && headerEl.parentElement) {
        headerEl.parentElement.insertBefore(mobileDrawer, headerEl.nextSibling);
      } else {
        document.body.appendChild(mobileDrawer);
      }
    }

    const drawerLinks = mobileDrawer ? Array.from(mobileDrawer.querySelectorAll("a[data-nav]")) : [];

    function setDrawerOpen(open) {
      if (!menuBtn || !mobileDrawer) return;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "إغلاق قائمة التنقل" : "فتح قائمة التنقل");
      mobileDrawer.classList.toggle("is-open", open);
    }

    if (menuBtn && mobileDrawer) {
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = mobileDrawer.classList.contains("is-open");
        setDrawerOpen(!isOpen);
      });

      drawerLinks.forEach((a) => {
        a.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("click", (e) => {
        if (
          mobileDrawer.classList.contains("is-open") &&
          !mobileDrawer.contains(e.target) &&
          !menuBtn.contains(e.target)
        ) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
          setDrawerOpen(false);
        }
      });
    }

    /* ----------------------------------------------------------------------
       6. Synchronized Scroll Spy & Glider Update (rAF-Throttled)
       ---------------------------------------------------------------------- */
    const navMap = {
      portal: "hero",
      faq: "story",
      founder: "story",
      ecosystem: "story",
      cta: "connect",
    };

    let navTicking = false;
    function syncNavState() {
      navTicking = false;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (navProgress) {
        navProgress.style.transform = `scaleX(${progress})`;
      }

      let currentId = "hero";
      const probe = scrollY + window.innerHeight * 0.34;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= probe) {
          currentId = sections[i].getAttribute("id") || currentId;
        }
      }

      const mappedId = navMap[currentId] || currentId;

      let activeEl = null;
      navLinks.forEach((a) => {
        const isAct = a.getAttribute("data-nav") === mappedId;
        a.classList.toggle("active", isAct);
        if (isAct) activeEl = a;
      });

      drawerLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("data-nav") === mappedId);
      });

      if (activeEl) {
        positionGlider(activeEl);
      }
    }

    const requestSync = () => {
      if (!navTicking) {
        navTicking = true;
        requestAnimationFrame(syncNavState);
      }
    };

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync, { passive: true });

    // Immediate click feedback on desktop nav pills
    navLinks.forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.forEach((el) => el.classList.toggle("active", el === a));
        positionGlider(a);
      });
    });

    // Sync once immediately and again after custom WOFF2 fonts finish loading
    requestSync();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(requestSync).catch(() => {});
    }
  };

  // Auto-init cleanly if DOM is already ready or on DOMContentLoaded
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.initV5CardsAndNav());
  } else {
    window.initV5CardsAndNav();
  }
})();
