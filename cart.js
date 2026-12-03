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
/* Same city map as app.js: California zones from data-california.js
   (Zone A SoCal IS the Bakersfield dataset), Ohio groups Columbus +
   Youngstown. One cart per city (gpw-cart-<city>), as on the home page. */
const CITIES = {
  bakersfield: GPW_BAKERSFIELD, ca_fresno: GPW_CA_FRESNO, ca_sf: GPW_CA_SF,
  ca_sacramento: GPW_CA_SACRAMENTO, ca_stockton: GPW_CA_STOCKTON,
  columbus: GPW_COLUMBUS, youngstown: GPW_YOUNGSTOWN,
};
const CITY_IDS = ["bakersfield", "ca_fresno", "ca_sf", "ca_sacramento", "ca_stockton", "columbus", "youngstown"];
function regionFor(city) {
  return (city === "columbus" || city === "youngstown") ? "ohio" : "california";
}

/* Region tabs + ZIP row — same as app.js. */
function applyRegionUI() {
  const region = regionFor(CITY);
  const setOn = (id, on) => { const el = document.getElementById(id); if (el) el.classList.toggle("on", on); };
  setOn("region-california", region === "california");
  setOn("region-ohio", region === "ohio");
  const show = (id, on) => { const el = document.getElementById(id); if (el) el.hidden = !on; };
  show("subrow-california", region === "california");
  show("subrow-ohio", region === "ohio");
  show("zip-row", region === "california");
}

/* ZIP entry — same as app.js: resolve to a zone and switch; an
   unplaceable ZIP never guesses. */
function applyZip() {
  const input = document.getElementById("zip-input");
  const status = document.getElementById("zip-status");
  if (!input) return;
  const digits = input.value.trim().replace(/\D/g, "");
  if (digits.length !== 5) {
    if (status) { status.hidden = false; status.textContent = t("zipInvalid"); }
    return;
  }
  const city = resolveZip(input.value);
  if (!city) {
    if (status) { status.hidden = false; status.textContent = t("zipNotCovered"); }
    return;
  }
  // switchCity clears the note (stale-zone fix); set it fresh after.
  switchCity(city);
  if (status) { status.hidden = false; status.textContent = tf("zipFound", { zone: GPW.meta.city }); }
}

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
    el.innerHTML = `<div class="cart-empty"><p><strong>${t("cartEmptyTitle")}</strong></p>` +
      `<p>${t("cartEmptyBody")}</p></div>`;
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
      `<div class="cart-page-price">${money(e ? e.p : null)} <span class="cart-page-unit">${money(up)}/${unitLabelFor(item.unitLabel)}</span></div>` +
      `<div class="cart-page-name">${itemName(item)}</div>` +
      `<div class="cart-page-size">${sizeText(item.size)} · ${tf("atStore", { store: storeById(line.storeId).name })}</div>` +
      `<select class="cart-store" data-cart-item="${id}">${storeOptions(id, line.storeId)}</select>` +
      `<div class="cart-page-actions">` +
      `<button class="cart-link-btn" data-remove="${id}">${t("removeBtn")}</button>` +
      `<button class="cart-link-btn" data-save="${id}">${t("saveLaterBtn")}</button>` +
      `</div></div>` +
      `<div class="cart-page-right">` +
      `<div class="cart-qty"><button class="cart-qty-btn" data-cart-item="${id}" data-delta="-1" aria-label="${t("qtyLess")}">−</button>` +
      `<span class="cart-qty-num">${line.qty}</span>` +
      `<button class="cart-qty-btn" data-cart-item="${id}" data-delta="1" aria-label="${t("qtyMore")}">+</button></div>` +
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
      `<div class="cart-page-price">${money(e ? e.p : null)} <span class="cart-page-unit">${money(up)}/${unitLabelFor(item.unitLabel)}</span></div>` +
      `<div class="cart-page-name">${itemName(item)}</div>` +
      `<div class="cart-page-size">${sizeText(item.size)} · ${tf("atStore", { store: storeById(saved[id].storeId).name })}</div>` +
      `<div class="cart-page-actions">` +
      `<button class="cart-link-btn" data-restore="${id}">${t("moveToCartBtn")}</button>` +
      `<button class="cart-link-btn" data-unsave="${id}">${t("removeBtn")}</button>` +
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
    noteEl.textContent = t("cartNote");
    return;
  }
  const ct = cartTotals();
  let html = `<div class="cart-total-row"><span>${t("cartMixTotal")}</span><strong>${money(ct.mix)}</strong></div>`;
  html += `<p class="cart-note">${t("cartMixNote")}</p>`;
  const sorted = ct.storeTotals.filter(x => x.count > 0).sort((a, b) => (b.full - a.full) || (a.total - b.total));
  for (const st of sorted) {
    const isBest = ct.bestSingle && st.store.id === ct.bestSingle.store.id;
    html += `<div class="basket-line${isBest ? " best" : ""}"><span>${st.store.name} ` +
      `<span class="count">${st.count}/${ct.ids.length} ${t("basketItemsWord")}${st.full ? "" : t("basketPartial")}</span></span>` +
      `<span>${money(st.total)}${isBest ? t("basketCheapestStop") : ""}</span></div>`;
  }
  if (!ct.bestSingle) html += `<p class="cart-note">${t("cartNoSingle")}</p>`;
  if (ct.bestSplit && (!ct.bestSingle || ct.bestSplit.total < ct.bestSingle.total - 0.50)) {
    const save = ct.bestSingle ? ct.bestSingle.total - ct.bestSplit.total : null;
    html += `<div class="basket-split">🪓 <strong>${t("basketSplit")}</strong> ${money(ct.bestSplit.total)} ${tf("cartSplitAcross", { a: ct.bestSplit.a.name, b: ct.bestSplit.b.name })}` +
      (save != null ? ` ${tf("basketSaves", { s: money(save) })}` : "") + `</div>`;
  } else if (ct.bestSingle) {
    html += `<p class="basket-total-line">${t("basketOneStopPrefix")}<strong>${ct.bestSingle.store.name} ${tf("basketAt", { total: money(ct.bestSingle.total) })}</strong>.</p>`;
  }
  el.innerHTML = html;
  noteEl.textContent = t("cartNote");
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
  // Same stale-note fix as app.js: a hand-picked zone switch clears the
  // ZIP note, which names the zone the lookup found.
  const zipStatus = document.getElementById("zip-status");
  if (zipStatus) { zipStatus.textContent = ""; zipStatus.hidden = true; }
  document.title = tf("cartPageTitle", { city: GPW.meta.city });
  document.getElementById("updated-label").textContent = metaText(GPW.meta, "updatedLabel");
  applyStaticStrings();
  for (const id of CITY_IDS) {
    const btn = document.getElementById("city-" + id.replace(/_/g, "-"));
    if (btn) btn.classList.toggle("on", city === id);
  }
  applyRegionUI();
  loadCart();
  loadSaved();
  renderPage();
}

/* ---------- Language: static strings + toggle ---------- */
function applyStaticStrings() {
  if (typeof document === "undefined") return;
  document.documentElement.lang = GPW_LANG;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set("lang-toggle", t("langToggle"));
  set("region-california", t("regionCalifornia"));
  set("region-ohio", t("regionOhio"));
  set("zip-label", t("zipLabel"));
  const zipInput = document.getElementById("zip-input");
  if (zipInput) zipInput.placeholder = t("zipPlaceholder");
  set("zip-go", t("zipGo"));
  set("cart-back", t("backToPrices"));
  set("cart-page-h1", t("drawerTitle"));
  set("saved-h", t("savedLater"));
  set("cart-sticky-label", t("estTotal"));
  set("cart-checkout", t("checkoutSoon"));
  set("cart-sticky-note", t("checkoutNote"));
}

/* ---------- Boot ---------- */
let savedCity = "bakersfield";
try { savedCity = localStorage.getItem("gpw-city") || "bakersfield"; } catch (e) {}
document.getElementById("city-bakersfield").addEventListener("click", () => switchCity("bakersfield"));
document.getElementById("city-ca-fresno").addEventListener("click", () => switchCity("ca_fresno"));
document.getElementById("city-ca-sf").addEventListener("click", () => switchCity("ca_sf"));
document.getElementById("city-ca-sacramento").addEventListener("click", () => switchCity("ca_sacramento"));
document.getElementById("city-ca-stockton").addEventListener("click", () => switchCity("ca_stockton"));
document.getElementById("city-columbus").addEventListener("click", () => switchCity("columbus"));
document.getElementById("city-youngstown").addEventListener("click", () => switchCity("youngstown"));
const regionCaBtn = document.getElementById("region-california");
if (regionCaBtn) regionCaBtn.addEventListener("click", () => { if (regionFor(CITY) !== "california") switchCity("bakersfield"); });
const regionOhBtn = document.getElementById("region-ohio");
if (regionOhBtn) regionOhBtn.addEventListener("click", () => { if (regionFor(CITY) !== "ohio") switchCity("columbus"); });
const zipGoBtn = document.getElementById("zip-go");
if (zipGoBtn) zipGoBtn.addEventListener("click", applyZip);
const zipInputEl = document.getElementById("zip-input");
if (zipInputEl) zipInputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyZip(); } });
const langBtn = document.getElementById("lang-toggle");
if (langBtn) langBtn.addEventListener("click", () => setLang(GPW_LANG === "es" ? "en" : "es"));
switchCity(savedCity);
