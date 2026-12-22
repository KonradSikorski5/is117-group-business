// Shared store state for Version A and Version B.
// Konrad: "What's inside" (S1) and the price summary (S2).
// Safwaan: scent picker, refill toggle, and checkout (S3, S4) plug in through
// window.exitFresh.setScent(name) and window.exitFresh.setRefill(true/false).
import { KIT_CONTENTS, money, orderTotal } from "./pricing.js";

const state = { scent: null, refill: false };

function renderContents() {
  const list = document.querySelector("#kit-contents");
  if (!list) return;
  list.replaceChildren(
    ...KIT_CONTENTS.map((item) => {
      const li = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = item.name;
      li.append(name, document.createTextNode(` · ${item.use}`));
      return li;
    }),
  );
}

function renderSummary() {
  const totals = orderTotal({ refill: state.refill });
  const set = (id, text) => {
    const el = document.querySelector(id);
    if (el) el.textContent = text;
  };
  set("#summary-scent", state.scent ?? "Not chosen yet");
  set("#summary-kit", money(totals.kit));
  set(
    "#summary-refill",
    state.refill ? `+${money(totals.refill)}` : "Not added",
  );
  set("#summary-shipping", money(totals.shipping));
  set("#summary-total", money(totals.total));
}

function update(changes) {
  Object.assign(state, changes);
  renderSummary();
  document.dispatchEvent(
    new CustomEvent("exitfresh:change", { detail: { ...state } }),
  );
}

window.exitFresh = {
  setScent: (scent) => update({ scent }),
  setRefill: (refill) => update({ refill: Boolean(refill) }),
  getState: () => ({ ...state, totals: orderTotal({ refill: state.refill }) }),
};

renderContents();
renderSummary();

// --- Safwaan's Build: Scent Picker (S3), Refill & Persistent Demo Checkout (S4) ---
const ORDER_STORAGE_KEY = "exit_fresh_demo_orders_v1";

const SCENTS = [
  {
    name: "Cedar & Rain",
    strength: "Medium — warm wood & clean rain",
    color: "#7c5a3a",
  },
  {
    name: "Fresh Linen",
    strength: "Light — crisp cotton & subtle air",
    color: "#dbe7f5",
  },
  {
    name: "Citrus Bergamot",
    strength: "Bright — clean peel, fresh lift",
    color: "#f2c14e",
  },
  {
    name: "Unscented",
    strength: "None — no added fragrance",
    color: "#ffffff",
  },
];

function initScentAndCheckout() {
  const slot = document.getElementById("scent-picker");
  const summary = document.querySelector(".summary");
  if (!slot || !summary) return;

  let selectedScent = "";
  let hasRefill = false;

  // 1. Scent choices: a short list so all four fit without scrolling.
  slot.classList.remove("slot");
  slot.innerHTML = `
    <fieldset class="scent-grid">
      <legend class="visually-hidden">Choose a scent</legend>
      ${SCENTS.map(
        (s) => `
        <label class="scent-option">
          <input type="radio" name="ef-scent" value="${s.name}" />
          <span class="scent-dot" style="background:${s.color}" aria-hidden="true"></span>
          <span><strong>${s.name}</strong><small>${s.strength}</small></span>
        </label>`,
      ).join("")}
    </fieldset>
  `;

  // 2. Refill and "Add to cart" sit right under the total, like a normal store's order summary.
  // Vincent's outside test (issue #6): he had to scroll to reach the refill box.
  const buyBox = document.createElement("div");
  buyBox.className = "checkout";
  buyBox.innerHTML = `
    <label class="refill-option">
      <input type="checkbox" id="ef-refill" />
      <span><strong>Add a scent refill</strong> (+${money(orderTotal({ refill: true }).refill)})</span>
    </label>
    <button type="button" id="ef-add-to-cart" class="order-button">Add to cart</button>
    <div id="ef-feedback" role="status" aria-live="polite"></div>
  `;
  summary.querySelector(".note")?.before(buyBox);

  // 3. Saved orders get their own box below the store.
  const history = document.createElement("section");
  history.className = "card orders";
  history.id = "ef-orders";
  history.setAttribute("aria-labelledby", "orders-title");
  history.innerHTML = `
    <div class="orders-head">
      <h2 id="orders-title">Your demo orders (<span id="ef-order-count">0</span>)</h2>
      <button type="button" id="ef-clear-orders" class="text-button">Clear</button>
    </div>
    <p class="note">Saved in this browser. Reload the page and they're still here.</p>
    <ul id="ef-order-list" class="order-list"></ul>
  `;
  document.querySelector("main .grid")?.after(history);

  const refillBox = document.getElementById("ef-refill");
  const addButton = document.getElementById("ef-add-to-cart");
  const feedback = document.getElementById("ef-feedback");
  const orderList = document.getElementById("ef-order-list");
  const orderCount = document.getElementById("ef-order-count");
  const clearBtn = document.getElementById("ef-clear-orders");

  function loadOrders() {
    try {
      return JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function renderOrders() {
    const orders = loadOrders();
    orderCount.textContent = String(orders.length);
    orderList.replaceChildren();

    if (orders.length === 0) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = "No demo orders yet.";
      orderList.append(li);
      return;
    }

    for (const o of orders) {
      const li = document.createElement("li");
      const num = document.createElement("strong");
      num.textContent = o.orderNumber;
      const total = document.createElement("strong");
      total.textContent = o.total;
      li.append(num, ` · ${o.scent} · Refill: ${o.refillLine} · Total `, total);
      orderList.append(li);
    }
  }

  // Side drawer that slides in from the right after an order, like a real store's cart.
  const drawer = document.createElement("dialog");
  drawer.className = "order-drawer";
  drawer.setAttribute("aria-labelledby", "drawer-title");
  drawer.innerHTML = `
    <div class="drawer-head">
      <h2 id="drawer-title">Order placed</h2>
      <button class="drawer-close" type="button" data-drawer-close aria-label="Close">×</button>
    </div>
    <div class="drawer-item">
      <p class="drawer-name">Exit Fresh kit</p>
      <p id="drawer-scent"></p>
      <p id="drawer-refill"></p>
      <p id="drawer-paid"></p>
    </div>
    <dl class="drawer-lines">
      <div><dt>Order number</dt><dd id="drawer-number"></dd></div>
      <div><dt>Demo shipping</dt><dd>$0.00</dd></div>
      <div class="drawer-total"><dt>Total</dt><dd id="drawer-total"></dd></div>
    </dl>
    <p class="drawer-note">Class demo: nothing was charged and nothing ships.</p>
    <a class="order-button drawer-button" href="#ef-orders" data-drawer-close>View your orders</a>
    <button class="text-button drawer-keep" type="button" data-drawer-close>Keep shopping</button>`;
  document.body.append(drawer);
  drawer.querySelectorAll("[data-drawer-close]").forEach((control) => {
    control.addEventListener("click", () => drawer.close());
  });
  drawer.addEventListener("click", (event) => {
    // A click on the dark backdrop (outside the panel) closes the drawer.
    if (event.target === drawer) drawer.close();
  });
  function openDrawer(order) {
    drawer.querySelector("#drawer-scent").textContent = `Scent: ${order.scent}`;
    drawer.querySelector("#drawer-refill").textContent =
      `Refill: ${order.refillLine}`;
    drawer.querySelector("#drawer-paid").textContent =
      `Paid with: ${order.paidWith}`;
    drawer.querySelector("#drawer-number").textContent = order.orderNumber;
    drawer.querySelector("#drawer-total").textContent = order.total;
    drawer.showModal();
  }

  function showError(text) {
    feedback.className = "feedback error";
    feedback.textContent = text;
  }

  // --- Cart (Dec 22, Konrad): one kit per order, saved in this browser until ordered or removed ---
  const CART_STORAGE_KEY = "exit_fresh_cart_v1";

  // Read the saved cart: { scent, refill } or null when empty.
  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || null;
    } catch {
      return null;
    }
  }

  // Save the cart, or remove it when empty.
  function saveCart(cart) {
    if (cart) localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    else localStorage.removeItem(CART_STORAGE_KEY);
  }

  // "Cart (n)" button in the header, on both versions.
  const cartButton = document.createElement("button");
  cartButton.type = "button";
  cartButton.id = "ef-cart-button";
  cartButton.className = "cart-button";
  cartButton.setAttribute("aria-haspopup", "dialog");
  document.querySelector(".site-header")?.append(cartButton);

  // The cart drawer: same right-side panel style as the order confirmation.
  const cartDrawer = document.createElement("dialog");
  cartDrawer.className = "order-drawer";
  cartDrawer.id = "ef-cart";
  cartDrawer.setAttribute("aria-labelledby", "cart-title");
  cartDrawer.innerHTML = `
    <div class="drawer-head">
      <h2 id="cart-title">Your cart</h2>
      <button class="drawer-close" type="button" data-cart-close aria-label="Close cart">×</button>
    </div>
    <div id="ef-cart-body"></div>`;
  document.body.append(cartDrawer);
  const cartBody = cartDrawer.querySelector("#ef-cart-body");
  cartDrawer
    .querySelector("[data-cart-close]")
    .addEventListener("click", () => cartDrawer.close());
  cartDrawer.addEventListener("click", (event) => {
    // A click on the dark backdrop (outside the panel) closes the cart.
    if (event.target === cartDrawer) cartDrawer.close();
  });

  // Draw the cart: the kit line, refill line, remove, totals, email, and the two pay buttons.
  function renderCart() {
    const cart = loadCart();
    cartButton.textContent = `Cart (${cart ? 1 : 0})`;
    cartButton.setAttribute(
      "aria-label",
      `Cart, ${cart ? 1 : 0} ${cart ? "item" : "items"}`,
    );

    if (!cart) {
      cartBody.innerHTML = `
        <p class="cart-empty">Your cart is empty.</p>
        <button class="text-button drawer-keep" type="button" data-cart-close>Keep shopping</button>`;
      cartBody
        .querySelector("[data-cart-close]")
        .addEventListener("click", () => cartDrawer.close());
      return;
    }

    const totals = orderTotal({ refill: cart.refill });
    cartBody.innerHTML = `
      <ul class="cart-lines">
        <li>
          <div class="cart-line"><span class="drawer-name">Exit Fresh kit · ${cart.scent}</span><span>${money(totals.kit)}</span></div>
          ${cart.refill ? `<div class="cart-line"><span>Scent refill</span><span>+${money(totals.refill)}</span></div>` : ""}
          <div class="cart-line cart-qty"><span>Quantity: 1</span>
            <button type="button" id="ef-cart-remove" class="text-button">Remove</button></div>
        </li>
      </ul>
      <dl class="drawer-lines">
        <div><dt>Subtotal</dt><dd>${money(totals.kit + totals.refill)}</dd></div>
        <div><dt>Demo shipping</dt><dd>${money(totals.shipping)}</dd></div>
        <div class="drawer-total"><dt>Total</dt><dd id="ef-cart-total">${money(totals.total)}</dd></div>
      </dl>
      <form id="ef-checkout-form" class="checkout cart-form" novalidate>
        <label for="ef-email" class="field-label">Email (use a fake one)</label>
        <input type="email" id="ef-email" placeholder="driver@example.test" autocomplete="off" required />
        <button type="submit" class="order-button" value="Card (demo)">Checkout</button>
        <button type="submit" class="apple-pay-button" value="Apple Pay (demo)">Apple Pay (demo)</button>
        <p class="drawer-note">Demo only. Real Apple Pay needs an Apple merchant account. Nothing is charged.</p>
        <div id="ef-cart-feedback" role="status" aria-live="polite"></div>
      </form>`;

    // Remove empties the cart and keeps focus inside the drawer.
    cartBody.querySelector("#ef-cart-remove").addEventListener("click", () => {
      saveCart(null);
      renderCart();
      cartDrawer.querySelector("[data-cart-close]").focus();
    });

    // Checkout or Apple Pay (demo): both save the same demo order.
    cartBody
      .querySelector("#ef-checkout-form")
      .addEventListener("submit", (e) => {
        e.preventDefault();
        placeOrder(e.submitter?.value || "Card (demo)");
      });
  }

  // Save the order exactly like before (same key, same fields, EF-##### number).
  function placeOrder(paidWith) {
    const cart = loadCart();
    const emailInput = document.getElementById("ef-email");
    const cartFeedback = document.getElementById("ef-cart-feedback");
    if (!cart) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      cartFeedback.className = "feedback error";
      cartFeedback.textContent = "Enter an email like driver@example.test.";
      emailInput.focus();
      return;
    }

    const totals = orderTotal({ refill: cart.refill });
    const refillLine = cart.refill ? `+${money(totals.refill)}` : "Not added";
    const total = money(totals.total);
    // Order number like a real store: EF-MMDD-12345 (month and day, then 5 random digits).
    const orderNumber = `EF-${String(new Date().getMonth() + 1).padStart(2, "0")}${String(new Date().getDate()).padStart(2, "0")}-${Math.floor(10000 + Math.random() * 90000)}`;

    const orders = loadOrders();
    orders.unshift({ orderNumber, scent: cart.scent, refillLine, total });
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
    renderOrders();

    // Start fresh after an order (Vincent: the choices stayed checked after ordering).
    saveCart(null);
    renderCart();
    slot
      .querySelectorAll('input[name="ef-scent"]')
      .forEach((r) => (r.checked = false));
    refillBox.checked = false;
    selectedScent = "";
    hasRefill = false;
    window.exitFresh.setScent(null);
    window.exitFresh.setRefill(false);

    feedback.className = "feedback ok";
    feedback.textContent = `Order ${orderNumber} placed. Total ${total}. It's saved below, even after a reload.`;
    cartDrawer.close();
    openDrawer({ orderNumber, scent: cart.scent, refillLine, total, paidWith });
  }

  // Remember which button opened a drawer so focus goes back there when it closes.
  let returnFocusTo = null;
  function openCart(opener) {
    returnFocusTo = opener;
    renderCart();
    cartDrawer.showModal();
  }
  drawer.addEventListener("close", () => returnFocusTo?.focus());
  cartDrawer.addEventListener("close", () => {
    if (!drawer.open) returnFocusTo?.focus();
  });

  cartButton.addEventListener("click", () => openCart(cartButton));

  // Add to cart: a scent is required, then the cart slides in from the right.
  addButton.addEventListener("click", () => {
    if (!selectedScent) {
      showError("Pick a scent first (or Unscented).");
      slot.querySelector("input")?.focus();
      return;
    }
    feedback.className = "feedback";
    feedback.textContent = "";
    saveCart({ scent: selectedScent, refill: hasRefill });
    openCart(addButton);
  });

  slot.addEventListener("change", (e) => {
    if (e.target.name !== "ef-scent") return;
    selectedScent = e.target.value;
    window.exitFresh.setScent(selectedScent);
  });

  refillBox.addEventListener("change", () => {
    hasRefill = refillBox.checked;
    window.exitFresh.setRefill(hasRefill);
  });

  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(ORDER_STORAGE_KEY);
    feedback.textContent = "";
    renderOrders();
  });

  renderOrders();
  renderCart();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScentAndCheckout);
} else {
  initScentAndCheckout();
}
