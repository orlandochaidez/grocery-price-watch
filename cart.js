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
  ca_losangeles: GPW_CA_LOSANGELES,
  columbus: GPW_COLUMBUS, youngstown: GPW_YOUNGSTOWN,
};
const CITY_IDS = ["bakersfield", "ca_fresno", "ca_sf", "ca_sacramento", "ca_stockton", "ca_losangeles", "columbus", "youngstown"];
function regionFor(city) {
  return (city === "columbus" || city === "youngstown") ? "ohio" : "california";
}

/* Region tabs + ZIP row — same as app.js. */
/* Compact location picker: one button with the current city opens the
   existing region/city/ZIP controls in a panel. */
function updateLocationBtn() {
  const btn = document.getElementById("location-btn");
  if (!btn) return;
  btn.textContent = tf("locationBtn", { city: GPW.meta.city });
  btn.setAttribute("aria-label", t("locationChange") + ": " + GPW.meta.city);
}
function setLocationPanel(open) {
  const panel = document.getElementById("location-panel");
  const btn = document.getElementById("location-btn");
  if (panel) panel.hidden = !open;
  if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
}
function wireLocationPicker() {
  const btn = document.getElementById("location-btn");
  if (btn) btn.addEventListener("click", () => {
    const panel = document.getElementById("location-panel");
    setLocationPanel(panel ? panel.hidden : true);
  });
  // Picking a city closes the panel; region tabs and ZIP stay open so
  // the sub-choices / status note remain visible.
  for (const id of CITY_IDS) {
    const b = document.getElementById("city-" + id.replace(/_/g, "-"));
    if (b) b.addEventListener("click", () => setLocationPanel(false));
  }
}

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
function updateZipClearBtn() {
  const b = document.getElementById("zip-clear");
  if (b) { b.hidden = !GPW_ZIP; b.textContent = t("zipClear") + (GPW_ZIP ? " (" + GPW_ZIP + ")" : ""); }
  const input = document.getElementById("zip-input");
  if (input && GPW_ZIP && !input.value) input.value = GPW_ZIP;
}
function clearZip() {
  setGpwZip(null);
  const input = document.getElementById("zip-input");
  if (input) input.value = "";
  const status = document.getElementById("zip-status");
  if (status) { status.textContent = ""; status.hidden = true; }
  updateZipClearBtn();
  switchCity(CITY);
}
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
  // Known Bakersfield ZIP5: persist it — store lists sort closest-first
  // with distances. Unknown 933xx / other zones: city only, no distances.
  const known = city === "bakersfield" && !!zipCentroid(digits);
  setGpwZip(known ? digits : null);
  // switchCity clears the note (stale-zone fix); set it fresh after.
  switchCity(city);
  updateZipClearBtn();
  if (status) {
    status.hidden = false;
    status.textContent = known
      ? tf("zipNear", { zone: GPW.meta.city, zip: digits })
      : (digits.startsWith("933")
        ? tf("zipNoDist", { zone: GPW.meta.city, zip: digits })
        : tf("zipFound", { zone: GPW.meta.city }));
  }
}

/* ---------- Basket comparison: coverage honesty + two-stop plan ----------
   Member prices count by default (Orlando, Dec 4); clip-required coupons
   are opt-in. A switched-off price counts as MISSING at that store — we
   never derive a regular price from a deal/note, and a missing price is
   never treated as $0. Partial baskets rank below complete ones and are
   never called the cheapest complete trip.
   DATA GAP: entries carry ONE type (shelf|clip|member|online), so an
   offer requiring BOTH membership and a clipped coupon (e.g. Just for U
   digital coupons) can't be distinguished from clip-only — it follows
   the clip switch alone. */
let offerPrefs = { member: true, clip: false };
let offerPrefsLoaded = false;
function loadOfferPrefs() {
  if (offerPrefsLoaded) return;
  offerPrefsLoaded = true;
  try {
    const p = JSON.parse(localStorage.getItem("gpw-offer-prefs") || "null");
    if (p && typeof p === "object") {
      if (typeof p.member === "boolean") offerPrefs.member = p.member;
      if (typeof p.clip === "boolean") offerPrefs.clip = p.clip;
    }
  } catch (e) {}
}
function saveOfferPrefs() {
  try { localStorage.setItem("gpw-offer-prefs", JSON.stringify(offerPrefs)); } catch (e) {}
}
function entryAllowed(e) {
  if (!e) return false;
  if (e.t === "member") return offerPrefs.member;
  if (e.t === "clip") return offerPrefs.clip;
  return true;
}
function basketEntry(itemId, storeId) {
  loadOfferPrefs();
  const e = priceEntry(itemId, storeId);
  return entryAllowed(e) ? e : null;
}

/* ids + qtyOf(id). Store totals carry the missing item ids; the best
   split assigns every item to the cheaper of the pair (ties to the
   first store) with per-store lines + subtotals. */
function computeBasket(ids, qtyOf) {
  const storeTotals = GPW.stores.map(s => {
    let total = 0; const missing = [];
    for (const id of ids) {
      const e = basketEntry(id, s.id);
      if (e) total += e.p * qtyOf(id); else missing.push(id);
    }
    return { store: s, total, count: ids.length - missing.length, missing, full: missing.length === 0 };
  });
  const fullStores = storeTotals.filter(x => x.full).sort((a, b) => a.total - b.total);
  let bestSplit = null;
  for (let i = 0; i < GPW.stores.length; i++) {
    for (let j = i + 1; j < GPW.stores.length; j++) {
      const a = GPW.stores[i], b = GPW.stores[j];
      let total = 0, ok = true;
      const groups = { [a.id]: [], [b.id]: [] };
      for (const id of ids) {
        const ea = basketEntry(id, a.id), eb = basketEntry(id, b.id);
        if (!ea && !eb) { ok = false; break; }
        const q = qtyOf(id);
        if (ea && (!eb || ea.p <= eb.p)) { total += ea.p * q; groups[a.id].push({ id, qty: q, price: ea.p }); }
        else { total += eb.p * q; groups[b.id].push({ id, qty: q, price: eb.p }); }
      }
      if (ok && (!bestSplit || total < bestSplit.total)) {
        const sub = sid => groups[sid].reduce((n, l) => n + l.price * l.qty, 0);
        bestSplit = { a, b, total, groups, subtotals: { [a.id]: sub(a.id), [b.id]: sub(b.id) } };
      }
    }
  }
  return { storeTotals, bestSingle: fullStores[0] || null, bestSplit };
}

function offerTogglesHTML() {
  loadOfferPrefs();
  const sw = (key, label) =>
    `<label class="offer-switch"><input type="checkbox" data-offer="${key}"${offerPrefs[key] ? " checked" : ""}>` +
    `<span>${label}</span></label>`;
  return `<div class="offer-toggles">${sw("member", t("offerMember"))}${sw("clip", t("offerClip"))}` +
    `<p class="offer-note">${t("offerNote")}</p></div>`;
}
function wireOfferToggles(root, onChange) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll("[data-offer]").forEach(box => {
    box.addEventListener("change", () => {
      offerPrefs[box.getAttribute("data-offer")] = box.checked;
      saveOfferPrefs();
      onChange();
    });
  });
}

/* Store lines (complete first, then partial by coverage) + the
   recommendation: exact two-stop savings vs the cheapest COMPLETE
   one-store basket; a tie recommends one stop; when only the split
   covers the list, no dollar-savings claim is made. */
function basketPlanHTML(ct, ids) {
  let html = "";
  const sorted = ct.storeTotals.filter(x => x.count > 0)
    .sort((a, b) => (b.full - a.full) || (b.count - a.count) || (a.total - b.total) ||
      ((storeDistanceMi(a.store) ?? 1e9) - (storeDistanceMi(b.store) ?? 1e9)));
  for (const st of sorted) {
    const isBest = ct.bestSingle && st.store.id === ct.bestSingle.store.id;
    const missing = st.missing.length
      ? ` · ${tf("basketMissing", { items: st.missing.map(id => itemName(itemById(id))).join(", ") })}` : "";
    html += `<div class="basket-line${isBest ? " best" : ""}${st.full ? "" : " partial"}"><span>${st.store.name}${distText(st.store) ? " · " + distText(st.store) : ""} ` +
      `<span class="count">${tf("basketPriced", { n: st.count, m: ids.length })}${missing}</span></span>` +
      `<span>${money(st.total)}${st.full ? "" : t("basketPartial")}${isBest ? t("basketCheapestStop") : ""}</span></div>`;
  }
  const splitGroups = () => [ct.bestSplit.a, ct.bestSplit.b].map(s => {
    const lines = ct.bestSplit.groups[s.id].map(l =>
      `<div class="split-line"><span>${itemName(itemById(l.id))} ×${l.qty}</span><span>${money(l.price * l.qty)}</span></div>`).join("");
    return `<div class="split-store"><strong>${s.name}</strong> <span class="split-addr">${s.address || ""}${distText(s) ? " · " + distText(s) : ""}</span>${lines}` +
      `<div class="split-line split-sub"><span>${t("basketSubtotal")}</span><span>${money(ct.bestSplit.subtotals[s.id])}</span></div></div>`;
  }).join("");
  if (ct.bestSingle && ct.bestSplit) {
    const save = ct.bestSingle.total - ct.bestSplit.total;
    if (save >= 0.01) {
      html += `<div class="basket-split">🪓 <strong>${tf("basketTwoStopsSave", { s: money(save) })}</strong>` +
        splitGroups() +
        `<div class="split-line split-total"><span>${t("basketCombined")}</span><span>${money(ct.bestSplit.total)}</span></div></div>`;
    } else {
      html += `<p class="basket-total-line">${t("basketOneStopPrefix")}<strong>${ct.bestSingle.store.name} ${tf("basketAt", { total: money(ct.bestSingle.total) })}</strong>. ${t("basketTie")}</p>`;
    }
  } else if (ct.bestSplit) {
    html += `<p class="basket-total-line">${t("basketNoSingle")}</p>` +
      `<div class="basket-split">🪓 <strong>${t("basketTwoStopsCover")}</strong>` +
      splitGroups() +
      `<div class="split-line split-total"><span>${t("basketCombined")}</span><span>${money(ct.bestSplit.total)}</span></div></div>`;
  } else if (ct.bestSingle) {
    html += `<p class="basket-total-line">${t("basketOneStopPrefix")}<strong>${ct.bestSingle.store.name} ${tf("basketAt", { total: money(ct.bestSingle.total) })}</strong>.</p>`;
  } else {
    html += `<p class="basket-total-line">${t("basketNoCover")}</p>`;
  }
  return html;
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
  const ct = computeBasket(ids, id => cart[id].qty);
  return { ids, mix, storeTotals: ct.storeTotals, bestSingle: ct.bestSingle, bestSplit: ct.bestSplit };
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
  let html = offerTogglesHTML();
  html += `<div class="cart-total-row"><span>${t("cartMixTotal")}</span><strong>${money(ct.mix)}</strong></div>`;
  html += `<p class="cart-note">${t("cartMixNote")}</p>`;
  html += basketPlanHTML(ct, ct.ids);
  el.innerHTML = html;
  wireOfferToggles(el, renderPage);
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
  updateLocationBtn();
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
document.getElementById("city-ca-losangeles").addEventListener("click", () => switchCity("ca_losangeles"));
document.getElementById("city-columbus").addEventListener("click", () => switchCity("columbus"));
document.getElementById("city-youngstown").addEventListener("click", () => switchCity("youngstown"));
const regionCaBtn = document.getElementById("region-california");
if (regionCaBtn) regionCaBtn.addEventListener("click", () => { if (regionFor(CITY) !== "california") switchCity("bakersfield"); });
const regionOhBtn = document.getElementById("region-ohio");
if (regionOhBtn) regionOhBtn.addEventListener("click", () => { if (regionFor(CITY) !== "ohio") switchCity("columbus"); });
const zipGoBtn = document.getElementById("zip-go");
if (zipGoBtn) zipGoBtn.addEventListener("click", applyZip);
const zipClearBtn = document.getElementById("zip-clear");
if (zipClearBtn) zipClearBtn.addEventListener("click", clearZip);
updateZipClearBtn();
const zipInputEl = document.getElementById("zip-input");
if (zipInputEl) zipInputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyZip(); } });
const langBtn = document.getElementById("lang-toggle");
if (langBtn) langBtn.addEventListener("click", () => setLang(GPW_LANG === "es" ? "en" : "es"));
wireLocationPicker();
switchCity(savedCity);
