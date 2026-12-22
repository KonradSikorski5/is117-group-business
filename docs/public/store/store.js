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
  set("#summary-refill", state.refill ? `+${money(totals.refill)}` : "Not added");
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
  { name: "Cedar & Rain", strength: "Medium — warm wood & clean rain", color: "#7c5a3a" },
  { name: "Fresh Linen", strength: "Light — crisp cotton & subtle air", color: "#dbe7f5" },
  { name: "Citrus Bergamot", strength: "Bright — clean peel, fresh lift", color: "#f2c14e" },
  { name: "Unscented", strength: "None — zero fragrance odor neutralizer", color: "#ffffff" },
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

  // 2. Checkout sits right under the total, like a normal store's order summary.
  // Vincent's outside test (issue #6): he had to scroll to reach the refill box and email.
  const checkout = document.createElement("form");
  checkout.id = "ef-checkout-form";
  checkout.className = "checkout";
  checkout.noValidate = true;
  checkout.innerHTML = `
    <label class="refill-option">
      <input type="checkbox" id="ef-refill" />
      <span><strong>Add a scent refill</strong> (+${money(orderTotal({ refill: true }).refill)})</span>
    </label>
    <label for="ef-email" class="field-label">Email (use a fake one)</label>
    <input type="email" id="ef-email" placeholder="driver@example.test" autocomplete="off" required />
    <button type="submit" class="order-button">Place demo order</button>
    <div id="ef-feedback" role="status" aria-live="polite"></div>
  `;
  summary.querySelector(".note")?.before(checkout);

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
  const emailInput = document.getElementById("ef-email");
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
    drawer.querySelector("#drawer-refill").textContent = `Refill: ${order.refillLine}`;
    drawer.querySelector("#drawer-number").textContent = order.orderNumber;
    drawer.querySelector("#drawer-total").textContent = order.total;
    drawer.showModal();
  }

  function showError(text) {
    feedback.className = "feedback error";
    feedback.textContent = text;
  }

  slot.addEventListener("change", (e) => {
    if (e.target.name !== "ef-scent") return;
    selectedScent = e.target.value;
    window.exitFresh.setScent(selectedScent);
  });

  refillBox.addEventListener("change", () => {
    hasRefill = refillBox.checked;
    window.exitFresh.setRefill(hasRefill);
  });

  checkout.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!selectedScent) {
      showError("Pick a scent first (or Unscented).");
      slot.querySelector("input")?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("Enter an email like driver@example.test.");
      emailInput.focus();
      return;
    }

    const refillLine = document.getElementById("summary-refill").textContent.trim();
    const total = document.getElementById("summary-total").textContent.trim();
    const orderNumber = `EF-${Math.floor(10000 + Math.random() * 90000)}`;

    const orders = loadOrders();
    orders.unshift({ orderNumber, scent: selectedScent, refillLine, total });
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
    renderOrders();

    // Start fresh after an order (Vincent: the choices stayed checked after ordering).
    slot.querySelectorAll('input[name="ef-scent"]').forEach((r) => (r.checked = false));
    refillBox.checked = false;
    emailInput.value = "";
    selectedScent = "";
    hasRefill = false;
    window.exitFresh.setScent(null);
    window.exitFresh.setRefill(false);

    feedback.className = "feedback ok";
    feedback.textContent = `Order ${orderNumber} placed. Total ${total}. It's saved below, even after a reload.`;
    openDrawer({ orderNumber, scent: orders[0].scent, refillLine, total });
  });

  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(ORDER_STORAGE_KEY);
    feedback.textContent = "";
    renderOrders();
  });

  renderOrders();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScentAndCheckout);
} else {
  initScentAndCheckout();
}
