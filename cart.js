
/* =========================================
   VEXORA — CART ENGINE
========================================= */

"use strict";

const CART_KEY = "nexgrip_cart_v1";

const $ = (selector, root = document) =>
  root.querySelector(selector);

const cartItemsElement = $("#cartItems");
const itemCountElement = $("#itemCount");
const headerCountElement = $("#headerCount");
const summaryCountElement = $("#summaryCount");
const subtotalElement = $("#subtotal");
const totalElement = $("#total");
const checkoutButton = $("#checkoutButton");
const toast = $("#toast");

function readCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let cart = readCart();

function saveCart() {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cart)
  );
}

function money(value) {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2
  }).format(value);
}

function getItemName(item) {
  return item.name || item.title || "VEXORA PRODUCT";
}

function getItemPrice(item) {
  const price = Number(item.price ?? 0);

  return Number.isFinite(price) && price >= 0
    ? price
    : 0;
}

function getItemQuantity(item) {
  const quantity = Number(item.quantity ?? 1);

  return Number.isFinite(quantity)
    ? Math.max(1, Math.floor(quantity))
    : 1;
}

function getItemId(item) {
  return String(item.id ?? item.name ?? item.title ?? "");
}

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function renderCart() {
  const totalItems = cart.reduce(
    (sum, item) => sum + getItemQuantity(item),
    0
  );

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + getItemPrice(item) * getItemQuantity(item),
    0
  );

  itemCountElement.textContent =
    `${String(totalItems).padStart(2, "0")} ITEMS`;

  headerCountElement.textContent =
    String(totalItems).padStart(2, "0");

  summaryCountElement.textContent =
    String(totalItems).padStart(2, "0");

  subtotalElement.textContent = money(subtotal);
  totalElement.textContent = money(subtotal);

  checkoutButton.disabled = true;

  if (cart.length === 0) {
    cartItemsElement.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">∅</div>

        <span class="eyebrow">NOTHING SELECTED</span>

        <h2>YOUR CART<br>IS EMPTY.</h2>

        <p>
          Your next-level setup starts with the right hardware.
          Explore the VEXORA collection.
        </p>

        <a href="index.html#product" class="primary-button">
          EXPLORE PRODUCT <span>↗</span>
        </a>

        <span class="empty-code">SYSTEM / CART / 000</span>
      </div>
    `;

    return;
  }

  cartItemsElement.innerHTML = cart.map(item => {
    const id = getItemId(item);
    const name = getItemName(item);
    const price = getItemPrice(item);
    const quantity = getItemQuantity(item);

    return `
      <article class="cart-item">

        <div class="cart-item-image">
          VX
        </div>

        <div class="cart-item-info">
          <p>VEXORA / HARDWARE</p>
          <h3>${escapeHTML(name)}</h3>

          <div class="quantity-control">
            <button
              type="button"
              data-action="decrease"
              data-id="${escapeHTML(id)}"
              aria-label="Decrease quantity"
            >−</button>

            <span>${quantity}</span>

            <button
              type="button"
              data-action="increase"
              data-id="${escapeHTML(id)}"
              aria-label="Increase quantity"
            >+</button>
          </div>

          <button
            class="remove-item"
            type="button"
            data-action="remove"
            data-id="${escapeHTML(id)}"
          >
            REMOVE ITEM
          </button>
        </div>

        <div class="cart-item-price">
          ${money(price * quantity)}
        </div>

      </article>
    `;
  }).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function updateQuantity(id, change) {
  const item = cart.find(
    product => getItemId(product) === id
  );

  if (!item) return;

  const next = getItemQuantity(item) + change;

  if (next <= 0) {
    cart = cart.filter(
      product => getItemId(product) !== id
    );
  } else {
    item.quantity = next;
  }

  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(
    item => getItemId(item) !== id
  );

  saveCart();
  renderCart();

  showToast("ITEM REMOVED.");
}

cartItemsElement.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "increase") {
    updateQuantity(id, 1);
  }

  if (action === "decrease") {
    updateQuantity(id, -1);
  }

  if (action === "remove") {
    removeItem(id);
  }
});

/* Checkout intentionally disabled:
   VEXORA products are currently concepts. */

checkoutButton.addEventListener("click", () => {
  showToast("PURCHASES ARE NOT AVAILABLE.");
});

/* Keep multiple tabs synchronized */

window.addEventListener("storage", event => {
  if (event.key !== CART_KEY) return;

  cart = readCart();
  renderCart();
});

/* INITIALIZE */

renderCart();

console.log("VEXORA CART SYSTEM INITIALIZED.");
