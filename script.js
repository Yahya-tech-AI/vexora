/* =========================================
   VEXORA — GLOBAL JAVASCRIPT
   Splash • Navigation • Reveal • Forms
========================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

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

  const duration = 2200;
  const start = performance.now();

  function updateSplash(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);

    const percentage = Math.round(progress * 100);

    splashProgress.style.width = percentage + "%";

    const messageIndex = Math.min(
      Math.floor(progress * loadingMessages.length),
      loadingMessages.length - 1
    );

    splashText.textContent = loadingMessages[messageIndex];

    if (progress < 1) {
      requestAnimationFrame(updateSplash);
    } else {
      setTimeout(() => {
        splash.classList.add("hide");
        document.body.classList.remove("loading");

        setTimeout(() => {
          splash.remove();
        }, 900);
      }, 300);
    }
  }

  requestAnimationFrame(updateSplash);
}

window.addEventListener("load", startSplash, { once: true });

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = $("#menuButton");
const navigation = $("#navigation");

menuButton?.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

$$(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = $$(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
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

window.addEventListener("scroll", () => {
  if (!header) return;

  header.classList.toggle(
    "scrolled",
    window.scrollY > 40
  );
}, { passive: true });

/* =========================================
   INTEREST FORM
========================================= */

const notifyForm = $("#notifyForm");
const formMessage = $("#formMessage");
const toast = $("#toast");

let toastTimer;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

notifyForm?.addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#email");

  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }

  showToast("THANK YOU FOR YOUR INTEREST.");

  formMessage.textContent =
    "Demo only — connect an email service to receive signups.";

  notifyForm.reset();
});

/* =========================================
   SMOOTH ANCHOR SCROLLING
========================================= */

$$('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = $(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

/* =========================================
   PAGE INITIALIZATION
========================================= */

console.log(
  "%c VEXORA SYSTEM INITIALIZED ",
  "background:#c7f36b;color:#101113;font-weight:bold;padding:10px;"
);

console.log("VX / 001 — COOL STATION X");
console.log("UPGRADE YOUR SETUP. OWN YOUR GAME.");
