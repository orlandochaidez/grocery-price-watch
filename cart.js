/* Grocery Price Watch — full cart page (cart.html).
   Standalone: loads data.js + data-columbus.js, reads the same localStorage
   carts the homepage drawer uses (gpw-cart-<city>), shows every line with
   its product photo, Walmart-cart style. Save-for-later lives in
   gpw-saved-<city>. No checkout yet — totals only. */

function money(n) { return n == null ? "—" : "$" + n.toFixed(2); }
function storeById(id) { return GPW.stores.find(s => s.id === id); }
function itemById(id) { return GPW.items.find(i => i.id === id); }

function priceEntry(itemId, storeId) {
  const row = GPW.prices[itemId];
  if (!row) return null;
  const e = row[storeId];
  return (e && e.p != null) ? e : null;
}

/* Same unit math as app.js: real pack prices divide by the pack count
   (tortillas, eggs), bulk equivalents already normalized to the standard
   amount divide by the item's unit. */
function unitDivisor(item, entry) {
  if (entry && entry.size) {
    const m = entry.size.match(/([\d.]+)\s*(oz|lb|ct|egg|bottle)/i);
    if (m) {
      const qty = parseFloat(m[1]);
      const u = m[2].toLowerCase();
      const want = item.unitLabel.toLowerCase();
      if ((u === "oz" && want === "oz") || (u === "lb" && want === "lb") ||
          (u === "egg" && want === "egg") ||
          (u === "bottle" && want === "bottle")) return qty;
      if (u === "ct" && (want === "tortilla" || want === "egg")) return qty;
    }
    const dm = entry.size.match(/([\d.]+)\s*dozen/i);
    if (dm) {
      const want = item.unitLabel.toLowerCase();
      if (want === "tortilla" || want === "egg") return parseFloat(dm[1]) * 12;
    }
  }
  return item.unit;
}

function unitPrice(item, entry) {
  if (!entry) return null;
  return entry.p / unitDivisor(item, entry);
}

function cheapestStore(item) {
  let best = null;
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    const up = unitPrice(item, e);
    if (up != null && (best == null || up < best.up)) best = { store: s, entry: e, up };
  }
  return best;
}

let GPW = GPW_BAKERSFIELD;
let CITY = "bakersfield";
const CITIES = { bakersfield: GPW_BAKERSFIELD, columbus: GPW_COLUMBUS, youngstown: GPW_YOUNGSTOWN };

let cart = {}; // itemId -> { qty, storeId }
let saved = {}; // itemId -> { storeId } — saved for later

function cartKey() { return "gpw-cart-" + CITY; }
function savedKey() { return "gpw-saved-" + CITY; }

function loadCart() {
  cart = {};
  try {
    const raw = localStorage.getItem(cartKey());
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") cart = parsed;
    }
  } catch (e) {}
  for (const id of Object.keys(cart)) {
    const item = itemById(id);
    const best = item && cheapestStore(item);
    if (!best) { delete cart[id]; continue; }
    if (!priceEntry(id, cart[id].storeId)) cart[id].storeId = best.store.id;
    cart[id].qty = Math.max(1, parseInt(cart[id].qty, 10) || 1);
  }
}

function saveCart() { try { localStorage.setItem(cartKey(), JSON.stringify(cart)); } catch (e) {} }

function loadSaved() {
  saved = {};
  try {
    const raw = localStorage.getItem(savedKey());
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") saved = parsed;
    }
  } catch (e) {}
  for (const id of Object.keys(saved)) {
    const item = itemById(id);
    const best = item && cheapestStore(item);
    if (!best) { delete saved[id]; continue; }
    if (!priceEntry(id, saved[id].storeId)) saved[id].storeId = best.store.id;
  }
}

function saveSaved() { try { localStorage.setItem(savedKey(), JSON.stringify(saved)); } catch (e) {} }

function cartCount() { return Object.values(cart).reduce((n, l) => n + l.qty, 0); }

function cartLinePrice(itemId) {
  const line = cart[itemId];
  const e = line && priceEntry(itemId, line.storeId);
  return e ? e.p * line.qty : null;
}

function cartTotals() {
  const ids = Object.keys(cart);
  let mix = 0;
  for (const id of ids) mix += cartLinePrice(id) || 0;
  const storeTotals = GPW.stores.map(s => {
    let total = 0, count = 0;
    for (const id of ids) {
      const e = priceEntry(id, s.id);
      if (e) { total += e.p * cart[id].qty; count++; }
    }
    return { store: s, total, count, full: count === ids.length };
  });
  const fullStores = storeTotals.filter(t => t.full).sort((a, b) => a.total - b.total);
  let bestSplit = null;
  for (let i = 0; i < GPW.stores.length; i++) {
    for (let j = i + 1; j < GPW.stores.length; j++) {
      const a = GPW.stores[i], b = GPW.stores[j];
      let total = 0, ok = true;
      for (const id of ids) {
        const ea = priceEntry(id, a.id), eb = priceEntry(id, b.id);
        if (!ea && !eb) { ok = false; break; }
        if (ea && (!eb || ea.p <= eb.p)) total += ea.p * cart[id].qty;
        else total += eb.p * cart[id].qty;
      }
      if (ok && (!bestSplit || total < bestSplit.total)) bestSplit = { a, b, total };
    }
  }
  return { ids, mix, storeTotals, bestSingle: fullStores[0] || null, bestSplit };
}

function storeOptions(itemId, selectedId) {
  return GPW.stores.map(s => {
    const pe = priceEntry(itemId, s.id);
    if (!pe) return "";
    return `<option value="${s.id}"${s.id === selectedId ? " selected" : ""}>${s.name} — ${money(pe.p)}</option>`;
  }).join("");
}

function renderLines() {
  const el = document.getElementById("cart-page-lines");
  const ids = Object.keys(cart);
  if (!ids.length) {
    el.innerHTML = `<div class="cart-empty"><p><strong>Your cart is empty.</strong></p>` +
      `<p><a href="index.html">&larr; Back to prices</a> and tap + Add on anything you want.</p></div>`;
    return;
  }
  el.innerHTML = ids.map(id => {
    const item = itemById(id);
    const line = cart[id];
    const e = priceEntry(id, line.storeId);
    const up = unitPrice(item, e);
    return `<div class="cart-page-line">` +
      (item.img ? `<img class="cart-page-img" src="${item.img}" alt="${item.name}" loading="lazy">` : "") +
      `<div class="cart-page-info">` +
      `<div class="cart-page-price">${money(e ? e.p : null)} <span class="cart-page-unit">${money(up)}/${item.unitLabel}</span></div>` +
      `<div class="cart-page-name">${item.name}</div>` +
      `<div class="cart-page-size">${item.size} · at ${storeById(line.storeId).name}</div>` +
      `<select class="cart-store" data-cart-item="${id}">${storeOptions(id, line.storeId)}</select>` +
      `<div class="cart-page-actions">` +
      `<button class="cart-link-btn" data-remove="${id}">Remove</button>` +
      `<button class="cart-link-btn" data-save="${id}">Save for later</button>` +
      `</div></div>` +
      `<div class="cart-page-right">` +
      `<div class="cart-qty"><button class="cart-qty-btn" data-cart-item="${id}" data-delta="-1" aria-label="One less">−</button>` +
      `<span class="cart-qty-num">${line.qty}</span>` +
      `<button class="cart-qty-btn" data-cart-item="${id}" data-delta="1" aria-label="One more">+</button></div>` +
      `<div class="cart-line-total">${money(e ? e.p * line.qty : null)}</div>` +
      `</div></div>`;
  }).join("");
  el.querySelectorAll(".cart-qty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-cart-item");
      cart[id].qty += parseInt(btn.getAttribute("data-delta"), 10);
      if (cart[id].qty <= 0) delete cart[id];
      saveCart();
      renderPage();
    });
  });
  el.querySelectorAll(".cart-store").forEach(sel => {
    sel.addEventListener("change", () => {
      cart[sel.getAttribute("data-cart-item")].storeId = sel.value;
      saveCart();
      renderPage();
    });
  });
  el.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      delete cart[btn.getAttribute("data-remove")];
      saveCart();
      renderPage();
    });
  });
  el.querySelectorAll("[data-save]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-save");
      saved[id] = { storeId: cart[id].storeId };
      delete cart[id];
      saveSaved();
      saveCart();
      renderPage();
    });
  });
}

function renderSaved() {
  const section = document.getElementById("saved-section");
  const el = document.getElementById("saved-lines");
  const ids = Object.keys(saved);
  section.hidden = ids.length === 0;
  if (!ids.length) { el.innerHTML = ""; return; }
  el.innerHTML = ids.map(id => {
    const item = itemById(id);
    const e = priceEntry(id, saved[id].storeId);
    const up = unitPrice(item, e);
    return `<div class="cart-page-line">` +
      (item.img ? `<img class="cart-page-img" src="${item.img}" alt="${item.name}" loading="lazy">` : "") +
      `<div class="cart-page-info">` +
      `<div class="cart-page-price">${money(e ? e.p : null)} <span class="cart-page-unit">${money(up)}/${item.unitLabel}</span></div>` +
      `<div class="cart-page-name">${item.name}</div>` +
      `<div class="cart-page-size">${item.size} · at ${storeById(saved[id].storeId).name}</div>` +
      `<div class="cart-page-actions">` +
      `<button class="cart-link-btn" data-restore="${id}">Move to cart</button>` +
      `<button class="cart-link-btn" data-unsave="${id}">Remove</button>` +
      `</div></div></div>`;
  }).join("");
  el.querySelectorAll("[data-restore]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-restore");
      cart[id] = { qty: 1, storeId: saved[id].storeId };
      delete saved[id];
      saveCart();
      saveSaved();
      renderPage();
    });
  });
  el.querySelectorAll("[data-unsave]").forEach(btn => {
    btn.addEventListener("click", () => {
      delete saved[btn.getAttribute("data-unsave")];
      saveSaved();
      renderPage();
    });
  });
}

function renderTotals() {
  const el = document.getElementById("cart-page-totals");
  const noteEl = document.getElementById("cart-page-note");
  const ids = Object.keys(cart);
  if (!ids.length) {
    el.innerHTML = "";
    noteEl.textContent = "Prices are verified, one store at a time. Quantities are in standard sizes (1 lb, 12 ct, 6-pack, etc.).";
    return;
  }
  const t = cartTotals();
  let html = `<div class="cart-total-row"><span>Cheapest mix total</span><strong>${money(t.mix)}</strong></div>`;
  html += `<p class="cart-note">Mix = each item at the store you picked above (cheapest by default).</p>`;
  const sorted = t.storeTotals.filter(x => x.count > 0).sort((a, b) => (b.full - a.full) || (a.total - b.total));
  for (const st of sorted) {
    const isBest = t.bestSingle && st.store.id === t.bestSingle.store.id;
    html += `<div class="basket-line${isBest ? " best" : ""}"><span>${st.store.name} ` +
      `<span class="count">${st.count}/${t.ids.length} items${st.full ? "" : " — partial"}</span></span>` +
      `<span>${money(st.total)}${isBest ? " · cheapest one-stop" : ""}</span></div>`;
  }
  if (!t.bestSingle) html += `<p class="cart-note">No single store carries everything in your cart yet.</p>`;
  if (t.bestSplit && (!t.bestSingle || t.bestSplit.total < t.bestSingle.total - 0.50)) {
    const save = t.bestSingle ? t.bestSingle.total - t.bestSplit.total : null;
    html += `<div class="basket-split">🪓 <strong>Split it:</strong> ${money(t.bestSplit.total)} across ${t.bestSplit.a.name} + ${t.bestSplit.b.name}` +
      (save != null ? ` — saves ${money(save)} vs one store` : "") + `</div>`;
  } else if (t.bestSingle) {
    html += `<p class="basket-total-line">One stop wins this time — <strong>${t.bestSingle.store.name} at ${money(t.bestSingle.total)}</strong>.</p>`;
  }
  el.innerHTML = html;
  noteEl.textContent = "Prices are verified, one store at a time. Quantities are in standard sizes (1 lb, 12 ct, 6-pack, etc.).";
}

function renderSticky() {
  const bar = document.getElementById("cart-sticky-bar");
  const amount = document.getElementById("cart-sticky-amount");
  const ids = Object.keys(cart);
  bar.hidden = ids.length === 0;
  if (ids.length) amount.textContent = money(cartTotals().mix);
}

function renderPage() {
  renderLines();
  renderSaved();
  renderTotals();
  renderSticky();
}

function switchCity(city) {
  if (!CITIES[city]) city = "bakersfield";
  CITY = city;
  GPW = CITIES[city];
  try { localStorage.setItem("gpw-city", city); } catch (e) {}
  document.title = "Your Cart — " + GPW.meta.city + " — Grocery Price Watch";
  document.getElementById("updated-label").textContent = GPW.meta.updatedLabel;
  document.getElementById("city-bakersfield").classList.toggle("on", city === "bakersfield");
  document.getElementById("city-columbus").classList.toggle("on", city === "columbus");
  document.getElementById("city-youngstown").classList.toggle("on", city === "youngstown");
  loadCart();
  loadSaved();
  renderPage();
}

/* ---------- Boot ---------- */
let savedCity = "bakersfield";
try { savedCity = localStorage.getItem("gpw-city") || "bakersfield"; } catch (e) {}
document.getElementById("city-bakersfield").addEventListener("click", () => switchCity("bakersfield"));
document.getElementById("city-columbus").addEventListener("click", () => switchCity("columbus"));
document.getElementById("city-youngstown").addEventListener("click", () => switchCity("youngstown"));
switchCity(savedCity);
