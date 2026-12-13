
/* =========================================
   VEXORA — GLOBAL JAVASCRIPT
   Splash • Navigation • Reveal • Cart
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
  headerScrollThreshold: 40,
  cartStorageKey: "nexgrip_cart_v1"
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

  function updateSplash(now) {
    const progress = Math.min(
      (now - start) / CONFIG.splashDuration,
      1
    );

    if (splashProgress) {
      splashProgress.style.width =
        `${Math.round(progress * 100)}%`;
    }

    if (splashText) {
      const index = Math.min(
        Math.floor(progress * loadingMessages.length),
        loadingMessages.length - 1
      );

      splashText.textContent = loadingMessages[index];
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

  setTimeout(() => splash.remove(), 900);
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

document.addEventListener("click", event => {
  if (!navigation || !menuButton) return;

  if (
    !navigation.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeNavigation();
  }
});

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
  if (header) {
    header.classList.toggle(
      "scrolled",
      window.scrollY > CONFIG.headerScrollThreshold
    );
  }

  ticking = false;
}

window.addEventListener("scroll", () => {
  if (ticking) return;

  ticking = true;
  requestAnimationFrame(updateHeader);
}, { passive: true });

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

/* =========================================
   CART SYSTEM
   VX / 001 — COOL STATION X
========================================= */

const CART_STORAGE_KEY = CONFIG.cartStorageKey;

const COOL_STATION_PRODUCT = {
  id: "cool-station-x",
  name: "COOL STATION X",
  code: "VX-001",
  price: null,
  quantity: 1,
  type: "concept"
};

const addCoolStationButton = $("#addCoolStation");

const cartCount = $("#cartCount");
const mobileCartCount = $("#mobileCartCount");

/* Read cart safely */

function getCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) return [];

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("VEXORA: Could not read cart.", error);
    return [];
  }
}

/* Save cart */

function saveCart(cart) {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cart)
    );

    return true;
  } catch (error) {
    console.error("VEXORA: Could not save cart.", error);
    showToast("COULD NOT SAVE CART.");
    return false;
  }
}

/* Calculate total quantity */

function getCartQuantity(cart) {
  return cart.reduce((total, item) => {
    const quantity = Number(item.quantity) || 1;
    return total + Math.max(0, quantity);
  }, 0);
}

/* Update navigation counters */

function updateCartCount() {
  const quantity = getCartQuantity(getCart());

  if (cartCount) {
    cartCount.textContent = quantity;
  }

  if (mobileCartCount) {
    mobileCartCount.textContent = quantity;
  }

  document.documentElement.dataset.cartCount = quantity;
}

/* Add product */

function addCoolStationToCart() {
  const cart = getCart();

  const existingProduct = cart.find(
    item => item.id === COOL_STATION_PRODUCT.id
  );

  if (existingProduct) {
    existingProduct.quantity =
      (Number(existingProduct.quantity) || 1) + 1;
  } else {
    cart.push({ ...COOL_STATION_PRODUCT });
  }

  if (!saveCart(cart)) return;

  updateCartCount();

  showToast("COOL STATION X ADDED TO CART.");

  if (addCoolStationButton) {
    const originalText = "ADD TO CART";

    addCoolStationButton.classList.add("added");

    const buttonText = addCoolStationButton.querySelector(
      "[data-button-text]"
    );

    if (buttonText) {
      buttonText.textContent = "ADDED TO CART";
    } else {
      addCoolStationButton.textContent = "ADDED TO CART";
    }

    addCoolStationButton.setAttribute(
      "aria-label",
      "COOL STATION X added to cart"
    );

    setTimeout(() => {
      if (!addCoolStationButton.isConnected) return;

      addCoolStationButton.classList.remove("added");

      if (buttonText?.isConnected) {
        buttonText.textContent = originalText;
      } else {
        addCoolStationButton.textContent = originalText;
      }

      addCoolStationButton.setAttribute(
        "aria-label",
        "Add COOL STATION X to cart"
      );
    }, 1600);
  }
}

/* Button interaction */

addCoolStationButton?.addEventListener(
  "click",
  addCoolStationToCart
);

/* Sync cart across browser tabs */

window.addEventListener("storage", event => {
  if (event.key === CART_STORAGE_KEY) {
    updateCartCount();
  }
});

/* Initial cart state */

updateCartCount();

/* =========================================
   GLOBAL VEXORA API
========================================= */

window.VEXORA = {
  showToast,
  getCart,
  saveCart,
  updateCartCount,
  addCoolStationToCart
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
      behavior: prefersReducedMotion ? "auto" : "smooth",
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
