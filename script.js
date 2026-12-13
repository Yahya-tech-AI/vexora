
/* =========================================
   VEXORA — GLOBAL JAVASCRIPT
   Splash • Navigation • Reveal • Interactions
   VX / 001 — COOL STATION X
========================================= */

"use strict";

/* =========================================
   DOM UTILITIES
========================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

/* =========================================
   GLOBAL SETTINGS
========================================= */

const CONFIG = {
  splashDuration: 2200,
  toastDuration: 3000,
  revealThreshold: 0.12,
  headerScrollThreshold: 40
};

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* =========================================
   SPLASH SCREEN
========================================= */

const splash = $("#splash");
const splashProgress = $("#splashProgress");
const splashText = $("#splashText");

const loadingMessages = [
  "INITIALIZING EXPERIENCE...",
  "LOADING VEXORA SYSTEMS...",
  "PREPARING HARDWARE CONCEPT...",
  "ESTABLISHING CONNECTION...",
  "WELCOME TO VEXORA."
];

document.body.classList.add("loading");

function startSplash() {
  if (!splash) {
    document.body.classList.remove("loading");
    return;
  }

  if (prefersReducedMotion) {
    finishSplash();
    return;
  }

  const start = performance.now();
  const duration = CONFIG.splashDuration;

  function updateSplash(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);

    const percentage = Math.round(progress * 100);

    if (splashProgress) {
      splashProgress.style.width = `${percentage}%`;
    }

    if (splashText) {
      const messageIndex = Math.min(
        Math.floor(progress * loadingMessages.length),
        loadingMessages.length - 1
      );

      splashText.textContent =
        loadingMessages[messageIndex];
    }

    if (progress < 1) {
      requestAnimationFrame(updateSplash);
    } else {
      setTimeout(finishSplash, 300);
    }
  }

  requestAnimationFrame(updateSplash);
}

function finishSplash() {
  if (!splash) {
    document.body.classList.remove("loading");
    return;
  }

  splash.classList.add("hide");
  document.body.classList.remove("loading");

  setTimeout(() => {
    splash.remove();
  }, 900);
}

window.addEventListener("load", startSplash, {
  once: true
});

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = $("#menuButton");
const navigation = $("#navigation");

function closeNavigation() {
  if (!navigation) return;

  navigation.classList.remove("open");

  menuButton?.setAttribute("aria-expanded", "false");
}

function toggleNavigation() {
  if (!navigation) return;

  const isOpen = navigation.classList.toggle("open");

  menuButton?.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
}

menuButton?.addEventListener("click", toggleNavigation);

$$(".navigation a").forEach(link => {
  link.addEventListener("click", closeNavigation);
});

/* Close menu when clicking outside */

document.addEventListener("click", event => {
  if (!navigation || !menuButton) return;

  const clickedInsideNavigation =
    navigation.contains(event.target);

  const clickedMenuButton =
    menuButton.contains(event.target);

  if (
    !clickedInsideNavigation &&
    !clickedMenuButton
  ) {
    closeNavigation();
  }
});

/* Close menu with Escape */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = $$(".reveal");

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion
) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");

        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: CONFIG.revealThreshold,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

/* =========================================
   HEADER SCROLL EFFECT
========================================= */

const header = $("#header");

let ticking = false;

function updateHeader() {
  if (!header) return;

  header.classList.toggle(
    "scrolled",
    window.scrollY > CONFIG.headerScrollThreshold
  );

  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;

    ticking = true;

    requestAnimationFrame(updateHeader);
  },
  { passive: true }
);

/* Initial header state */

updateHeader();

/* =========================================
   TOAST NOTIFICATIONS
========================================= */

const toast = $("#toast");

let toastTimer = null;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, CONFIG.toastDuration);
}

/* Optional global access for other scripts */

window.VEXORA = {
  showToast
};

/* =========================================
   SMOOTH ANCHOR SCROLLING
========================================= */

$$('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const href = link.getAttribute("href");

    if (!href || href === "#") return;

    const target = $(href);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: prefersReducedMotion
        ? "auto"
        : "smooth",
      block: "start"
    });

    closeNavigation();
  });
});

/* =========================================
   RESPONSIVE NAVIGATION RESET
========================================= */

const mobileBreakpoint = window.matchMedia(
  "(min-width: 621px)"
);

mobileBreakpoint.addEventListener?.("change", event => {
  if (event.matches) {
    closeNavigation();
  }
});

/* =========================================
   IMAGE LOADING ENHANCEMENT
========================================= */

$$("img").forEach(img => {
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add("loaded");
    return;
  }

  img.addEventListener("load", () => {
    img.classList.add("loaded");
  }, { once: true });
});

/* =========================================
   PAGE INITIALIZATION
========================================= */

document.documentElement.classList.add("js-enabled");

console.log(
  "%c VEXORA SYSTEM INITIALIZED ",
  "background:#c7f36b;color:#101113;font-weight:bold;padding:10px;"
);

console.log(
  "%c VX / 001 — COOL STATION X ",
  "color:#c7f36b;font-weight:bold;"
);

console.log(
  "%c UPGRADE YOUR SETUP. OWN YOUR GAME. ",
  "color:#92979b;"
);
