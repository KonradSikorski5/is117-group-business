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
  { name: "Cedar & Rain", strength: "Medium — warm wood & clean rain" },
  { name: "Fresh Linen", strength: "Light — crisp cotton & subtle air" },
  { name: "Citrus Bergamot", strength: "Bright — clean peel, fresh lift" },
  { name: "Unscented", strength: "None — zero fragrance odor neutralizer" },
];

function initScentAndCheckout() {
  const slot = document.getElementById("scent-picker");
  if (!slot) return;

  let selectedScent = "";
  let hasRefill = false;

  slot.innerHTML = `
    <form id="ef-checkout-form" novalidate style="display: grid; gap: 0.9rem;">
      <fieldset style="border: none; padding: 0; margin: 0; display: grid; gap: 0.5rem;">
        <legend style="font-weight: 700; margin-bottom: 0.25rem;">1. Choose scent (3 scents + Unscented)</legend>
        ${SCENTS.map(
          (s) => `
          <label style="display: flex; align-items: flex-start; gap: 0.5rem; padding: 0.55rem 0.7rem; border: 1px solid #cbd5e1; border-radius: 6px; cursor: pointer; background: #fff;">
            <input type="radio" name="ef-scent" value="${s.name}" style="margin-top: 0.2rem;" />
            <span>
              <strong>${s.name}</strong><br />
              <small style="color: #475569;">Strength: ${s.strength}</small>
            </span>
          </label>
        `
        ).join("")}
      </fieldset>

      <label style="display: flex; align-items: center; gap: 0.5rem; padding: 0.65rem 0.75rem; background: #f1f5f9; border-radius: 6px; cursor: pointer;">
        <input type="checkbox" id="ef-refill" />
        <span><strong>Add scent refill pouch</strong> (extra cartridge)</span>
      </label>

      <div style="display: grid; gap: 0.35rem;">
        <label for="ef-email" style="font-weight: 700;">2. Demo email (fake info only)</label>
        <input
          type="email"
          id="ef-email"
          placeholder="driver@example.test"
          required
          style="padding: 0.55rem 0.7rem; border: 1px solid #94a3b8; border-radius: 6px; font-size: 0.95rem;"
        />
      </div>

      <button
        type="submit"
        style="padding: 0.7rem 1rem; background: #1f4e5f; color: #fff; border: none; border-radius: 6px; font-weight: 700; cursor: pointer;"
      >
        Place Demo Order
      </button>

      <div id="ef-feedback" role="status" aria-live="polite" style="font-size: 0.9rem;"></div>

      <div style="border-top: 1px solid #cbd5e1; padding-top: 0.75rem; margin-top: 0.25rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
          <strong style="font-size: 0.95rem;">Order History (<span id="ef-order-count">0</span>)</strong>
          <button type="button" id="ef-clear-orders" style="font-size: 0.78rem; padding: 0.25rem 0.55rem; cursor: pointer;">Clear</button>
        </div>
        <ul id="ef-order-list" style="list-style: none; padding: 0; margin: 0; display: grid; gap: 0.45rem; font-size: 0.85rem;"></ul>
      </div>
    </form>
  `;

  const form = document.getElementById("ef-checkout-form");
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
    orderList.innerHTML = "";

    if (orders.length === 0) {
      const li = document.createElement("li");
      li.style.color = "#475569";
      li.textContent = "No demo orders yet.";
      orderList.appendChild(li);
      return;
    }

    for (const o of orders) {
      const li = document.createElement("li");
      li.style.cssText =
        "padding: 0.55rem 0.65rem; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px;";
      li.innerHTML = `<strong>${o.orderNumber}</strong> · Scent: ${o.scent}<br />Refill: ${o.refillLine} · <strong>Total: ${o.total}</strong>`;
      orderList.appendChild(li);
    }
  }

  form.addEventListener("change", (e) => {
    if (e.target.name === "ef-scent") {
      selectedScent = e.target.value;
      if (window.exitFresh && typeof window.exitFresh.setScent === "function") {
        window.exitFresh.setScent(selectedScent);
      }
    }
    if (e.target === refillBox) {
      hasRefill = refillBox.checked;
      if (window.exitFresh && typeof window.exitFresh.setRefill === "function") {
        window.exitFresh.setRefill(hasRefill);
      }
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!selectedScent) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Error: Please pick a scent (or Unscented) before ordering.";
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Error: Enter a valid demo email address (e.g., driver@example.test).";
      return;
    }

    const refillLine = document.getElementById("summary-refill")?.textContent?.trim() || (hasRefill ? "Added" : "Not added");
    const total = document.getElementById("summary-total")?.textContent?.trim() || "$18.00";
    const orderNumber = `EF-${Math.floor(10000 + Math.random() * 90000)}`;

    const orders = loadOrders();
    orders.unshift({ orderNumber, scent: selectedScent, refillLine, total });
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));

    renderOrders();
    feedback.style.color = "#15803d";
    feedback.textContent = `Order ${orderNumber} placed! Total: ${total}. Reload this page to confirm it stays saved.`;
    emailInput.value = "";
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
