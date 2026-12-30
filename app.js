/* Grocery Price Watch v1 — renders from data.js (verified prices only).
   No price is ever guessed: null = not priced yet at that store. */

function money(n) { return n == null ? "—" : "$" + n.toFixed(2); }

function storeById(id) { return GPW.stores.find(s => s.id === id); }
/* Stores with shelf prices — WinCo is deals-only (no shelf prices online),
   so it stays out of the price table, the modal and the store picker. */
function pricedStores() { return GPW.stores.filter(s => !s.dealsOnly); }
function itemById(id) { return GPW.items.find(i => i.id === id); }

function priceEntry(itemId, storeId) {
  const row = GPW.prices[itemId];
  if (!row) return null;
  const e = row[storeId];
  return (e && e.p != null) ? e : null;
}

/* Unit price: divide by the item's locked unit, or by the override size
   when a store sells a different pack (e.g. Aldi Doritos 9.25 oz).
   Bulk prices are already normalized to the standard amount
   (the note gives the real bulk price, e.g. "18 ct $13.79") — those divide
   by the item's unit as usual. Only REAL pack prices divide by the pack
   count: a "20 ct" tortilla pack at $1.85 is $0.09/tortilla, not $1.85. */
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
      // Count packs ("20 ct", "40 ct"): the count is the number of pieces
      // when the item is priced per piece (tortillas, eggs).
      if (u === "ct" && (want === "tortilla" || want === "egg")) return qty;
    }
    // "2 dozen" = 24 pieces, for piece-priced items.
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

/* Lowest total dollars out the door (the pack price itself, any size) —
   different from cheapestStore, which is best PER unit. A 40 ct pack can
   be cheapest per tortilla while an 8 ct pack is cheapest to walk out with. */
function lowestTotal(item) {
  let best = null;
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    if (e && (best == null || e.p < best.entry.p)) best = { store: s, entry: e };
  }
  return best;
}

/* ---------- Per-oz + cheapest real jar ----------
   Bulk packs are real prices, but their entry p is NORMALIZED to the
   locked size — a $2.16 "jar" at Costco is really a 96 oz pack for
   $12.99. Two honest numbers, both shown: $/oz (bulk competes fairly)
   and the cheapest jar you can actually buy (bulk excluded). */
/* Weight of the locked size in ounces, parsed from the item size
   ("16 oz jar" -> 16, "1 lb box" -> 16, "per lb" -> 16). Null when the
   size isn't a weight (counts, heads, bunches, chickens). */
function lockedOz(item) {
  const s = item.size || "";
  let m = s.match(/([\d.]+)\s*oz/i);
  if (m) return parseFloat(m[1]);
  m = s.match(/([\d.]+)\s*lb/i);
  if (m) return parseFloat(m[1]) * 16;
  if (/per\s*lb/i.test(s)) return 16;
  return null;
}

/* Total ounces in a store's pack, parsed from the entry size
   ("2 × 48 oz" -> 96, "2 x 40 oz" -> 80, "38 oz" -> 38). Null when the
   entry carries the locked size or no size at all. */
function packOz(entry) {
  if (!entry || !entry.size) return null;
  const m = entry.size.match(/(\d+)\s*[×x]\s*([\d.]+)\s*oz/i);
  if (m) return parseFloat(m[1]) * parseFloat(m[2]);
  const s = entry.size.match(/([\d.]+)\s*oz/i);
  if (s) return parseFloat(s[1]);
  return null;
}

/* A bulk pack: the store's pack holds meaningfully more than the locked
   size (over 5% more — a 16.3 oz jar is not bulk, a 2 × 48 oz pack is). */
function isBulkEntry(item, entry) {
  const lo = lockedOz(item), po = packOz(entry);
  if (lo == null || po == null) return false;
  return po > lo * 1.05;
}

/* $/oz: entry.p is always normalized to the locked size, so p / lockedOz
   is the true $/oz for every store, bulk packs included. Null when the
   item has no weight. */
function perOz(item, entry) {
  const oz = lockedOz(item);
  if (!entry || oz == null || oz <= 0) return null;
  return entry.p / oz;
}

/* Cheapest jar/pack at the locked size — bulk packs excluded, so the
   number is a price you can actually pay. Falls back to cheapestStore
   when every entry is bulk. */
function cheapestLocked(item) {
  let best = null;
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    if (!e || isBulkEntry(item, e)) continue;
    const up = unitPrice(item, e);
    if (up != null && (best == null || up < best.up)) best = { store: s, entry: e, up };
  }
  return best || cheapestStore(item);
}

/* Best $/oz across all stores, bulk included — that is the point: a big
   pack can win per oz while a small jar wins at checkout. */
function bestPerOz(item) {
  let best = null;
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    const oz = perOz(item, e);
    if (oz != null && (best == null || oz < best.oz)) best = { store: s, entry: e, oz };
  }
  return best;
}

/* The small unit line under a price. When the per-unit price just repeats
   the total (unit = 1 jar / 1 chicken), show $/oz if the size is a weight,
   otherwise show nothing — never "$2.16/jar" next to "$2.16". Weight units
   ($/lb, $/oz) and real per-piece prices keep their line as today. */
function unitLine(item, entry) {
  const up = unitPrice(item, entry);
  if (up == null) return "";
  const label = unitLabelFor(item.unitLabel);
  if (/^(lb|oz)$/i.test(item.unitLabel)) return money(up) + "/" + label;
  if (up !== entry.p) return money(up) + "/" + label;
  const oz = lockedOz(item);
  if (oz != null) return money(entry.p / oz) + "/oz";
  return "";
}

/* ---------- Cities: Bakersfield + Columbus (Easton) + Youngstown ----------
   One dataset per city, same 64 items. GPW is the ACTIVE dataset — every
   render function reads it, so switching cities is just re-point + re-render.
   The choice sticks in localStorage; Bakersfield is the default. */
let GPW = GPW_BAKERSFIELD;
let CITY = "bakersfield";
/* California zones live in data-california.js (loaded after data.js):
   Zone A (SoCal) IS the Bakersfield dataset; Fresno / SF / Sacramento /
   Stockton are their own one-anchor datasets. Ohio groups Columbus +
   Youngstown under one region tab. */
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

/* Region tabs + ZIP row: California shows the 5 zone pills + ZIP entry;
   Ohio shows the 2 city pills. The ZIP row hides outside California. */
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

/* ZIP entry: resolve to a zone and switch; an unplaceable ZIP never
   guesses — it says not covered yet and lists the covered areas. */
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

/* ---------- Search: filter the catalog by item name ---------- */
let searchQuery = "";
function matchesSearch(item) {
  if (!searchQuery) return true;
  const q = searchQuery;
  // Both languages always match, so "huevos" works in English mode too.
  return item.name.toLowerCase().includes(q)
    || itemName(item).toLowerCase().includes(q)
    || item.cat.toLowerCase().includes(q)
    || catName(item.cat).toLowerCase().includes(q)
    || (item.aka || "").toLowerCase().includes(q)
    || itemAkaEs(item).toLowerCase().includes(q);
}
function updateSearchCount() {
  const el = document.getElementById("search-count");
  if (!el) return;
  if (!searchQuery) { el.hidden = true; return; }
  const n = GPW.items.filter(matchesFilters).length;
  el.hidden = false;
  el.textContent = n
    ? tf(n === 1 ? "searchCountOne" : "searchCountMany", { n: n, q: searchQuery })
    : tf("searchNoMatch", { q: searchQuery });
}

/* ---------- Filters: stores / categories / sort, in a left drawer ----------
   Multi-select: stores and categories are ARRAYS — tap a pill to add it,
   tap it again to remove it. "All stores" / "All categories" clears that
   group. Persisted in localStorage; a store drops on city switch if the new
   city doesn't carry it. Composes with matchesSearch everywhere it
   matters, so search + filters narrow the same list together. */
let filters = { stores: [], categories: [], sort: "popularity" }; // sort: "popularity" | "savings" | "price" | "az"

function loadFilters() {
  try {
    const raw = localStorage.getItem("gpw-filters");
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p === "object") {
        // New shape: arrays. Old shape (pre multi-select): single
        // store/category strings — migrate them into one-item arrays.
        if (Array.isArray(p.stores)) filters.stores = p.stores.filter(s => typeof s === "string");
        else if (typeof p.store === "string") filters.stores = [p.store];
        if (Array.isArray(p.categories)) filters.categories = p.categories.filter(c => typeof c === "string");
        else if (typeof p.category === "string") filters.categories = [p.category];
        if (p.sort === "popularity" || p.sort === "savings" || p.sort === "price" || p.sort === "az") filters.sort = p.sort;
        // Dec 10: popularity replaced savings as the default. A stored
        // "savings" from before the switch was the old default, not a
        // choice — migrate it once; picking savings after still sticks.
        try {
          if (!localStorage.getItem("gpw-sort-v2")) {
            if (filters.sort === "savings") filters.sort = "popularity";
            localStorage.setItem("gpw-sort-v2", "1");
          }
        } catch (e2) {}
      }
    }
  } catch (e) {}
  validateFilters();
}

function saveFilters() { try { localStorage.setItem("gpw-filters", JSON.stringify(filters)); } catch (e) {} }

/* Saved stores/categories only survive if the ACTIVE city has them —
   called at boot and on every city switch. */
function validateFilters() {
  if (!Array.isArray(filters.stores)) filters.stores = [];
  if (!Array.isArray(filters.categories)) filters.categories = [];
  filters.stores = filters.stores.filter(id => {
    const s = GPW.stores.find(x => x.id === id);
    return s && !s.dealsOnly;
  });
  filters.categories = filters.categories.filter(c => GPW.items.some(i => i.cat === c));
}

function filtersActive() {
  return !!(filters.stores.length || filters.categories.length || filters.sort !== "popularity");
}

function matchesFilters(item) {
  if (filters.categories.length && !filters.categories.includes(item.cat)) return false;
  if (filters.stores.length && !filters.stores.some(s => priceEntry(item.id, s))) return false;
  return matchesSearch(item);
}

/* The price a grid card shows: cheapest among the SELECTED stores when a
   store filter is on, otherwise the cheapest store (best per unit) as
   today. Same shape as cheapestStore() so the card code reads it the
   same way. */
function gridPrice(item) {
  if (filters.stores.length) {
    let best = null;
    for (const sid of filters.stores) {
      const e = priceEntry(item.id, sid);
      if (!e) continue;
      const up = unitPrice(item, e);
      if (up == null) continue;
      if (!best || up < best.up) best = { store: storeById(sid), entry: e, up };
    }
    return best;
  }
  return cheapestStore(item);
}

/* ---------- Ranked list: the main page, staples (popularity) first ----------
   Savings spread for one item: cheapest unit price vs most expensive —
   the EXACT math the Hot Deals scorer uses (min/max unit price, pct =
   round((1 - lo/hi) * 100)). Under 2 priced stores there is no spread,
   so those rank after (0%); unpriced items rank last. Ties: dollars
   saved per unit desc, then data order. */
function spreadScore(item) {
  const ups = [];
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    const up = unitPrice(item, e);
    if (up != null) ups.push(up);
  }
  if (ups.length < 2) return { pct: 0, saved: 0 };
  const lo = Math.min(...ups), hi = Math.max(...ups);
  return { pct: Math.round((1 - lo / hi) * 100), saved: hi - lo };
}

function rankedItems() {
  const list = GPW.items.filter(matchesFilters);
  if (filters.sort === "price") {
    list.sort((a, b) => {
      const pa = gridPrice(a), pb = gridPrice(b);
      const va = pa ? pa.entry.p : Infinity, vb = pb ? pb.entry.p : Infinity;
      return (va - vb) || itemName(a).localeCompare(itemName(b));
    });
    return list;
  }
  if (filters.sort === "az") {
    list.sort((a, b) => itemName(a).localeCompare(itemName(b)));
    return list;
  }
  if (filters.sort === "popularity") {
    // Default (Orlando, Dec 10): staples people buy most first, NOT
    // biggest % spread — rice/tomato spreads mix brands and types and
    // headline fake deals. Unlisted items follow in data order.
    return list
      .map((item, i) => ({ item, i, r: POP_RANK.has(item.id) ? POP_RANK.get(item.id) : Infinity }))
      .sort((a, b) => (a.r - b.r) || (a.i - b.i))
      .map(s => s.item);
  }
  // "savings": the spread ranking — flat, no category groups.
  const scored = list.map((item, i) => ({ item, ...spreadScore(item), i }));
  scored.sort((a, b) => (b.pct - a.pct) || (b.saved - a.saved) || (a.i - b.i));
  return scored.map(s => s.item);
}

/* The list is capped at 64 cards until you tap Show more. A search is
   intentional — it shows every match, no cap, no button. */
const LIST_CAP = 64;
let listExpanded = false;

function visibleItems() {
  let list = rankedItems();
  // Unpriced items (no verified price in this city) stay out of the
  // default grid/table — they only surface on an intentional search,
  // where the card shows "Not priced yet".
  if (!searchQuery) list = list.filter(item => gridPrice(item));
  if (searchQuery) return list;
  return listExpanded ? list : list.slice(0, LIST_CAP);
}

function showMoreState() {
  const total = searchQuery ? rankedItems().length
    : rankedItems().filter(item => gridPrice(item)).length;
  if (searchQuery || total <= LIST_CAP) return null;
  return { expanded: listExpanded, more: total - LIST_CAP, total };
}

function renderShowMore() {
  const btn = document.getElementById("show-more");
  if (!btn) return;
  const st = showMoreState();
  if (!st) { btn.hidden = true; return; }
  btn.hidden = false;
  btn.textContent = st.expanded ? t("showLess") : tf("showMore", { n: st.more });
}

function toggleShowMore() {
  listExpanded = !listExpanded;
  renderAdGrid();
  renderTable();
}

function setFilter(key, value) {
  filters[key] = value;
  listExpanded = false;
  saveFilters();
  renderFilterDrawer();
  renderAll();
}

/* Tap a store/category pill to add it, tap it again to remove it. */
function toggleFilter(key, value) {
  const arr = filters[key];
  const i = arr.indexOf(value);
  if (i >= 0) arr.splice(i, 1);
  else arr.push(value);
  listExpanded = false;
  saveFilters();
  renderFilterDrawer();
  renderAll();
}

/* "All stores" / "All categories" pill: empty that group only. */
function clearFilterGroup(key) {
  filters[key] = [];
  listExpanded = false;
  saveFilters();
  renderFilterDrawer();
  renderAll();
}

function clearFilters() {
  filters = { stores: [], categories: [], sort: "popularity" };
  listExpanded = false;
  saveFilters();
  renderFilterDrawer();
  renderAll();
}

/* ---------- Page views: main / best / timed / basket, in the hamburger nav ----------
   Same page, sections shown/hidden — no new page. Best Prices, Timed
   Deals and Basket Builder live in the drawer nav; main is the
   Best Prices list, staples first. Hot Deals section is retired
   from main (renderHotDeals kept, unrendered). The search bar and Deal Clock stay
   visible in every view, and the About section too. */
let currentView = "main"; // "main" | "best" | "timed" | "basket" | "map"

function loadPageView() {
  try {
    const v = localStorage.getItem("gpw-view");
    if (v === "main" || v === "best" || v === "timed" || v === "basket" || v === "map") currentView = v;
  } catch (e) {}
}

function applyPageView() {
  const show = (id, on) => { const el = document.getElementById(id); if (el) el.hidden = !on; };
  show("hot-deals-section", false); // Dec 10: Hot Deals off the main page; Best Prices leads
  show("prices-section", currentView === "main");
  show("best-prices-section", currentView === "best");
  show("timed-deals-section", currentView === "timed");
  show("basket-section", currentView === "basket");
  show("map-section", currentView === "map");
  if (currentView === "map") renderStoreMap();
  if (typeof document !== "undefined" && document.querySelectorAll) {
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.classList.toggle("on", btn.getAttribute("data-nav") === currentView);
    });
  }
}

function setPageView(v) {
  if (v !== "main" && v !== "best" && v !== "timed" && v !== "basket" && v !== "map") v = "main";
  currentView = v;
  try { localStorage.setItem("gpw-view", v); } catch (e) {}
  applyPageView();
  if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
}

/* ---------- Add-to-cart controls: + Add, or a qty stepper when the item
   is already in the cart, so the number shows right where you tapped. ---------- */
function addControlHTML(itemId, storeId, kind) {
  const line = cart[itemId];
  const storeAttr = storeId ? ` data-store="${storeId}"` : "";
  if (line) {
    return `<span class="add-stepper${kind === "row" ? " row-add" : ""}" data-add="${itemId}"${storeAttr}>` +
      `<button class="qty-btn" data-qty="-1" aria-label="${t("qtyLess")}">\u2212</button>` +
      `<span class="qty-num">${tf("qtyInCart", { n: line.qty })}</span>` +
      `<button class="qty-btn" data-qty="1" aria-label="${t("qtyMore")}">+</button></span>`;
  }
  const label = kind === "row" ? t("addAdd")
    : kind === "modal" ? tf("addToCartCheapest", { store: storeId ? storeById(storeId).name : "" })
    : t("addToCart");
  return `<button class="add-btn${kind === "row" ? " row-add" : kind === "modal" ? " modal-add" : ""}" data-add="${itemId}"${storeAttr}>${label}</button>`;
}
function changeCartQty(itemId, delta) {
  const line = cart[itemId];
  if (!line) { if (delta > 0) addToCart(itemId); return; }
  line.qty += delta;
  if (line.qty <= 0) delete cart[itemId];
  saveCart();
  renderCartButton();
  renderCartDrawer();
  refreshAddControls();
}
function refreshAddControls() {
  renderTimedDeals();
  renderAdGrid();
  renderBestPrices();
  renderTable();
  const modalEl = document.getElementById("item-modal");
  if (modalItemId && modalEl && !modalEl.hidden) renderItemDetail();
}


function renderAll() {
  renderTimedDeals();
  renderAdGrid();
  renderBestPrices();
  renderTable();
  renderBasketChips();
  renderBasketResults();
  applyPageView();
}

function switchCity(city) {
  if (!CITIES[city]) city = "bakersfield";
  CITY = city;
  GPW = CITIES[city];
  try { localStorage.setItem("gpw-city", city); } catch (e) {}
  // A hand-picked zone switch clears the ZIP note: it names the zone the
  // lookup found, so it goes stale the moment you pick another zone.
  const zipStatus = document.getElementById("zip-status");
  if (zipStatus) { zipStatus.textContent = ""; zipStatus.hidden = true; }
  document.title = "Grocery Price Watch — " + GPW.meta.city;
  document.getElementById("city-kicker").textContent = GPW.meta.kicker;
  document.getElementById("updated-label").textContent = metaText(GPW.meta, "updatedLabel");
  document.getElementById("clock-label").textContent = metaText(GPW.meta, "adRolloverLabel");
  document.getElementById("clock-sub").textContent = metaText(GPW.meta, "clockSub");
  document.getElementById("prices-sub").innerHTML = metaText(GPW.meta, "pricesSub");
  validateFilters();
  listExpanded = false;
  bestExpanded = false;
  saveFilters();
  applyStaticStrings();
  renderFilterDrawer();
  for (const id of CITY_IDS) {
    const btn = document.getElementById("city-" + id.replace(/_/g, "-"));
    if (btn) btn.classList.toggle("on", city === id);
  }
  applyRegionUI();
  updateLocationBtn();
  tickCountdowns();
  renderAll();
  loadCart();
  renderCartButton();
  renderCartDrawer();
}

/* ---------- Language: static strings + toggle ----------
   Every id below exists in index.html; missing ids are skipped silently,
   so this is safe to call before the DOM is fully built. */
function applyStaticStrings() {
  if (typeof document === "undefined") return;
  document.documentElement.lang = GPW_LANG;
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const setHTML = (id, value) => { const el = document.getElementById(id); if (el) el.innerHTML = value; };
  set("lang-toggle", t("langToggle"));
  set("cart-btn-label", t("cartBtn"));
  set("region-california", t("regionCalifornia"));
  set("region-ohio", t("regionOhio"));
  set("zip-label", t("zipLabel"));
  const zipInput = document.getElementById("zip-input");
  if (zipInput) zipInput.placeholder = t("zipPlaceholder");
  set("zip-go", t("zipGo"));
  const cartBtn = document.getElementById("cart-btn");
  if (cartBtn) cartBtn.setAttribute("aria-label", t("cartBtnAria"));
  set("filter-btn-label", t("filterBtn"));
  const basketSearchInput = document.getElementById("basket-search");
if (basketSearchInput) basketSearchInput.addEventListener("input", () => {
  basketQuery = basketSearchInput.value.trim().toLowerCase();
  renderBasketChips();
});
const filterBtn = document.getElementById("filter-btn");
  if (filterBtn) filterBtn.setAttribute("aria-label", t("filterAria"));
  set("filter-drawer-title", t("filterTitle"));
  set("filter-sub", t("filterSub"));
  set("filter-clear", t("filterClearAll"));
  set("filter-done", t("filterDone"));
  set("basket-grey-note", t("basketGreyNote"));
  const basketSearch = document.getElementById("basket-search");
  if (basketSearch) {
    basketSearch.placeholder = t("basketSearchPlaceholder");
    basketSearch.setAttribute("aria-label", t("basketSearchAria"));
  }
  set("footer-short", t("footerShort"));
  const footerMore = document.getElementById("footer-more");
  if (footerMore) {
    const open = !document.getElementById("footer-extra").hidden;
    footerMore.textContent = open ? t("lessInfo") : t("moreInfo");
  }
  const filterDrawer = document.getElementById("filter-drawer");
  if (filterDrawer) filterDrawer.setAttribute("aria-label", t("filterDrawerAria"));
  const filterClose = document.getElementById("filter-close");
  if (filterClose) filterClose.setAttribute("aria-label", t("closeAria"));
  set("tagline", t("tagline"));
  set("hot-deals-h", t("hotDealsH"));
  set("hot-deals-sub", t("hotDealsSub"));
  set("timed-deals-h", t("timedDealsH"));
  set("timed-deals-sub", t("timedDealsSub"));
  set("best-prices-h", t("bestPricesH"));
  set("best-prices-sub", t("bestPricesSub"));
  set("prices-h", t("pricesH"));
  set("view-ad", t("viewAd"));
  set("view-table", t("viewTable"));
  set("basket-h", t("basketH"));
  set("map-h", t("mapH"));
  set("map-sub", t("mapSub"));
  set("basket-sub", t("basketSub"));
  setHTML("footer-p1", t("footerP1"));
  set("footer-p2", t("footerP2"));
  set("footer-p3", t("footerP3"));
  set("cart-drawer-title", t("drawerTitle"));
  const search = document.getElementById("item-search");
  if (search) {
    search.placeholder = t("searchPlaceholder");
    search.setAttribute("aria-label", t("searchAria"));
  }
  const clearBtn = document.getElementById("search-clear");
  if (clearBtn) clearBtn.setAttribute("aria-label", t("searchClearAria"));
  const modal = document.getElementById("item-modal");
  if (modal) modal.setAttribute("aria-label", t("modalAria"));
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.setAttribute("aria-label", t("drawerAria"));
  const modalClose = document.getElementById("item-modal-close");
  if (modalClose) modalClose.setAttribute("aria-label", t("closeAria"));
  const cartClose = document.getElementById("cart-close");
  if (cartClose) cartClose.setAttribute("aria-label", t("closeAria"));
}

/* Freshness: verified-date color by age — under 14 days normal, 14-27 orange, 28+ red. */
function freshClass(iso) {
  if (!iso) return "";
  const days = (Date.now() - new Date(iso + "T12:00:00-08:00").getTime()) / 86400000;
  if (days >= 28) return " fresh-stale";
  if (days >= 14) return " fresh-warn";
  return "";
}

function fmtDateShort(iso) {
  const d = new Date(iso + "T12:00:00-08:00");
  return d.toLocaleDateString(GPW_LANG === "es" ? "es-US" : "en-US", { month: "short", day: "numeric" });
}

/* ---------- Countdowns ---------- */
function countdownText(expiresIso) {
  const end = new Date(expiresIso).getTime();
  const now = Date.now();
  const ms = end - now;
  if (ms <= 0) return { text: t("countdownEnded"), expired: true };
  const totalMin = Math.floor(ms / 60000);
  const d = Math.floor(totalMin / 1440);
  const h = Math.floor((totalMin % 1440) / 60);
  const m = totalMin % 60;
  if (d > 0) return { text: t("countdownPrefix") + d + "d " + h + "h " + m + "m", expired: false };
  if (h > 0) return { text: t("countdownPrefix") + h + "h " + m + "m", expired: false };
  return { text: t("countdownPrefix") + m + "m", expired: false };
}

function tickCountdowns() {
  document.querySelectorAll("[data-countdown]").forEach(el => {
    const c = countdownText(el.getAttribute("data-countdown"));
    el.textContent = c.text;
    el.classList.toggle("expired", c.expired);
  });
  const clock = document.getElementById("clock-countdown");
  if (clock) {
    const c = countdownText(GPW.meta.adRollover);
    if (c.expired) clock.textContent = c.text;
    else clock.textContent = c.text.replace(t("countdownPrefix"), "") + " " + t("clockLeft");
  }
}

/* ---------- Hot deals: biggest real savings, computed from verified prices ---------- */

/* "Tap to compare" only makes sense with 2+ priced stores — one-store
   zones (Fresno/SF/Sacramento/Stockton) hide it. */
function tapHintHTML() {
  return pricedStores().length > 1 ? `<span class="tap-hint">${t("tapHint")}</span>` : "";
}

function renderHotDeals() {
  const scored = [];
  for (const item of GPW.items) {
    const priced = [];
    for (const s of GPW.stores) {
      const e = priceEntry(item.id, s.id);
      const up = unitPrice(item, e);
      if (up != null) priced.push({ store: s, entry: e, up });
    }
    if (priced.length < 2) continue;
    priced.sort((a, b) => a.up - b.up);
    const lo = priced[0], hi = priced[priced.length - 1];
    const savePct = Math.round((1 - lo.up / hi.up) * 100);
    if (savePct < 5) continue;
    scored.push({ item, lo, hi, savePct });
  }
  scored.sort((a, b) => b.savePct - a.savePct);
  // Store filter: only the deals the SELECTED stores actually win.
  const filtered = filters.stores.length ? scored.filter(d => filters.stores.includes(d.lo.store.id)) : scored;
  const top = filtered.slice(0, 6);
  const el = document.getElementById("hot-deals");
  if (!top.length) {
    // No spread anywhere (single-store zone: no item is priced twice).
    // Fall back to the zone's live timed deals so the section isn't an
    // empty box — real member/ad prices, shown without a fake SAVE %.
    if (!scored.length) {
      const live = GPW.deals.filter(d => d.itemId && itemById(d.itemId) && dealIsLive(d) && priceEntry(d.itemId, d.storeId) && (!filters.stores.length || filters.stores.includes(d.storeId)));
      if (live.length) {
        el.innerHTML = live.slice(0, 6).map(d => {
          const item = itemById(d.itemId), s = storeById(d.storeId);
          const srcLink = dealSrcLink(d);
          return `<div class="deal-card hot" data-item="${item.id}">` +
          (item.img ? `<img class="deal-img" src="${item.img}" alt="${itemName(item)}" loading="lazy">` : "") +
          `<div class="deal-store">${s.name} · ${s.address}</div>` +
          `<div class="deal-item">${itemName(item)}</div>` +
          `<div class="deal-price-row"><span class="deal-price">${money(d.price)}</span></div>` +
          `<p class="deal-terms">${dealTitle(d)} · ${tf("lastVerified", { d: fmtDateShort(d.verified) })}.</p>` +
          (srcLink ? `<p class="deal-src-line">${srcLink}</p>` : "") +
          addControlHTML(item.id, s.id, "grid") +
          `${tapHintHTML()}` +
          `</div>`;
        }).join("");
        return;
      }
      // Prices exist but no live timed deal to show: say so honestly.
      const hasPrices = GPW.items.some(it => GPW.stores.some(s => priceEntry(it.id, s.id)));
      el.innerHTML = "<p class='section-sub'>" + (hasPrices ? t("noSpreadYet") : t("noPricesYet")) + "</p>";
      return;
    }
    const msg = !filters.stores.length ? t("noPricesYet")
      : filters.stores.length === 1 ? tf("noHotDealsStore", { store: storeById(filters.stores[0]).name })
      : t("noHotDealsStores");
    el.innerHTML = "<p class='section-sub'>" + msg + "</p>";
    return;
  }
  el.innerHTML = top.map(d => {
    const deal = GPW.deals.find(x => x.itemId === d.item.id && dealIsLive(x) && x.storeId === d.lo.store.id)
      || GPW.deals.find(x => x.itemId === d.item.id && dealIsLive(x));
    const srcLink = dealSrcLink(deal);
    return `<div class="deal-card hot" data-item="${d.item.id}">` +
    (d.item.img ? `<img class="deal-img" src="${d.item.img}" alt="${itemName(d.item)}" loading="lazy">` : "") +
    `<div class="deal-store">${d.lo.store.name} · ${d.lo.store.address}</div>` +
    `<div class="deal-item">${itemName(d.item)}</div>` +
    `<div class="deal-price-row"><span class="deal-price">${money(d.lo.entry.p)}</span>` +
    `<span class="deal-save">${tf("savePct", { n: d.savePct })}</span>` +
    `<span class="deal-was-wrap"><span class="deal-was">${money(d.hi.entry.p)}</span> <span class="deal-was-store">${tf("atStore", { store: d.hi.store.name })}</span></span></div>` +
    `<p class="deal-terms">${sizeText(d.lo.entry.size || d.item.size)} · ${money(d.lo.up)}/${unitLabelFor(d.item.unitLabel)} vs ${money(d.hi.up)}/${unitLabelFor(d.item.unitLabel)} ${tf("atStore", { store: d.hi.store.name })}. ${tf("lastVerified", { d: fmtDateShort(d.lo.entry.v) })}.</p>` +
    (srcLink ? `<p class="deal-src-line">${srcLink}</p>` : "") +
    addControlHTML(d.item.id, d.lo.store.id, "grid") +
    `${tapHintHTML()}` +
    `</div>`;
  }).join("");
}

/* ---------- Timed deals ---------- */
/* A deal is live from its starts date (if any) until its expires date.
   Deals with a future starts date are staged, not shown — e.g. the
   Dec 2–8 Albertsons ad merged Dec 1 stays hidden until Dec 2. */
function dealIsLive(d) {
  const now = Date.now();
  return (!d.starts || new Date(d.starts).getTime() <= now) && new Date(d.expires).getTime() > now;
}

/* Deal source link (plumbing only — no deal carries src yet; future merges
   attach the ad/coupon URL and the link appears wherever the deal shows).
   Returns the anchor, or "" when the deal has no src — nothing renders. */
function dealSrcLink(d) {
  if (!d || !d.src) return "";
  const href = String(d.src).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return `<a class="deal-src" href="${href}" target="_blank" rel="noopener">${t("seeAd")}</a>`;
}

/* Timed deals, best first: deals that ARE the cheapest verified price
   for their item lead, biggest savings spread first — a $2.49 Marc's
   chicken deal must never headline over $1.99 at Aldi/Kroger just
   because Marc's merged first. Everything else (pricier deals, extra
   ad food with no tracked item) follows, ending soonest first, and a
   pricier deal's card names the cheaper price + store outright. */
function renderTimedDeals() {
  const el = document.getElementById("timed-deals");
  let live = GPW.deals.filter(dealIsLive);
  if (filters.stores.length) live = live.filter(d => filters.stores.includes(d.storeId));
  if (!live.length) { el.innerHTML = "<p class='section-sub'>" + t("noTimedDeals") + "</p>"; return; }
  const spreadCache = {};
  const itemSpread = (item) => {
    if (spreadCache[item.id]) return spreadCache[item.id];
    let lo = null, hi = null;
    for (const s of GPW.stores) {
      const e = priceEntry(item.id, s.id);
      const up = unitPrice(item, e);
      if (up == null) continue;
      if (!lo || up < lo.up) lo = { store: s, entry: e, up };
      if (!hi || up > hi.up) hi = { store: s, entry: e, up };
    }
    return (spreadCache[item.id] = { lo, hi });
  };
  const scored = live.map(d => {
    const item = itemById(d.itemId);
    let group = 1, spread = 0, cheaper = null;
    if (item) {
      const { lo, hi } = itemSpread(item);
      if (lo) {
        const dealUp = d.price / unitDivisor(item, priceEntry(item.id, d.storeId));
        if (dealUp <= lo.up + 0.005) {
          group = 0;
          spread = hi && hi.up > lo.up ? 1 - lo.up / hi.up : 0;
        } else {
          cheaper = lo;
        }
      }
    }
    return { d, item, group, spread, cheaper };
  });
  scored.sort((a, b) =>
    a.group - b.group ||
    b.spread - a.spread ||
    new Date(a.d.expires) - new Date(b.d.expires));
  el.innerHTML = scored.map(({ d, item, cheaper }) => {
    const store = storeById(d.storeId);
    const c = countdownText(d.expires);
    const srcLink = dealSrcLink(d);
    const typeLabel = d.dealType === "monthly" ? t("dealMonthly") : d.dealType === "daily" ? t("dealDaily") : t("dealWeekly");
    // Deals for items NOT on the 64-item list (extra ad food) have no item
    // row: no photo, no add-to-cart, no modal — just the deal card itself.
    const known = !!item;
    const cheaperLine = cheaper
      ? `<p class="deal-cheaper">${tf("cheaperAt", {
          price: money(cheaper.entry.p) + (/^lb$/i.test(item.unitLabel) ? "/lb" : ""),
          store: cheaper.store.name })}</p>`
      : "";
    return `<div class="deal-card"${known ? ` data-item="${d.itemId}"` : ""}>` +
      (known && item.img ? `<img class="deal-img" src="${item.img}" alt="${itemName(item)}" loading="lazy">` : "") +
      `<div class="deal-store">${store.name} · ${store.address}</div>` +
      `<div class="deal-item">${dealTitle(d)}</div>` +
      `<div class="deal-price-row"><span class="deal-price">${money(d.price)}</span>` +
      (d.was != null ? `<span class="deal-was">${money(d.was)}</span>` : "") + `</div>` +
      cheaperLine +
      `<p class="deal-terms">${dealTerms(d)}</p>` +
      `<span class="deal-qty">${qtyText(d.qty)} · ${typeLabel}</span>` +
      `<p class="deal-countdown${c.expired ? " expired" : ""}" data-countdown="${d.expires}">${c.text}</p>` +
      `<p class="deal-terms">${tf("verifiedOn", { d: fmtDateShort(d.verified) })}</p>` +
      (srcLink ? `<p class="deal-src-line">${srcLink}</p>` : "") +
      (known ? addControlHTML(d.itemId, d.storeId, "grid") : "") +
      (known ? `${tapHintHTML()}` : "") +
      `</div>`;
  }).join("");
}

/* ---------- Ad view: weekly-ad grid, big photo + giant cheapest price ----------
   The main list is ONE ranked list, staples first (popularity) —
   flat, no category headings. With store filters on, each card shows the
   cheapest price among the SELECTED stores and the SAVE badge goes away —
   a filtered spread isn't a saving. Sort "price" / "az" reorder the same
   ranked list; "savings" is the spread ranking. */
function adCardHTML(item) {
  const shown = gridPrice(item);
  const deal = GPW.deals.find(d => d.itemId === item.id && dealIsLive(d) && (!filters.stores.length || filters.stores.includes(d.storeId)));
  let savePct = null;
  if (!filters.stores.length) {
    const ups = [];
    for (const s of GPW.stores) {
      const e = priceEntry(item.id, s.id);
      const up = unitPrice(item, e);
      if (up != null) ups.push(up);
    }
    if (ups.length >= 2) {
      const pct = Math.round((1 - Math.min(...ups) / Math.max(...ups)) * 100);
      if (pct >= 10) savePct = pct;
    }
  }
  const img = item.img ? `<img class="ad-img" src="${item.img}" alt="${itemName(item)}" loading="lazy">` : "";
  if (!shown) {
    return `<div class="item-card" data-item="${item.id}">${img}` +
      `<div class="ad-name">${itemName(item)}</div><div class="ad-size">${sizeText(item.size)}</div>` +
      `<div class="ad-unpriced">${t("notPricedYet")}</div>` +
      `${tapHintHTML()}</div>`;
  }
  const tag = shown.entry.t === "clip" ? ' <span class="tag tag-clip">' + t("tagClip") + '</span>'
    : shown.entry.t === "online" ? ' <span class="tag tag-online">' + t("tagOnline") + '</span>'
    : shown.entry.t === "member" ? ' <span class="tag tag-member">' + t("tagMember") + '</span>' : "";
  const was = deal && deal.price === shown.entry.p && deal.was != null
    ? `<span class="ad-was">${money(deal.was)}</span>` : "";
  const dealLine = deal ? `<div class="ad-deal">🔥 ${dealTitle(deal)} — ${countdownText(deal.expires).text}${deal.src ? ` · ${dealSrcLink(deal)}` : ""}</div>` : "";
  const ul = unitLine(item, shown.entry);
  return `<div class="item-card" data-item="${item.id}">${img}` +
    (savePct != null ? `<span class="ad-save">${tf("savePct", { n: savePct })}</span>` : "") +
    `<div class="ad-name">${itemName(item)}</div><div class="ad-size">${sizeText(shown.entry.size || item.size)}</div>` +
    `<div class="ad-price-row"><span class="ad-price">${money(shown.entry.p)}</span>${was}` +
    (ul ? `<span class="ad-unit">${ul}</span>` : "") + `</div>` +
    `<div class="ad-store">${tf("atStore", { store: shown.store.name })}${tag}</div>` +
    dealLine +
    `<div class="ad-verified${freshClass(shown.entry.v)}">${tf("verifiedShort", { d: fmtDateShort(shown.entry.v) })}</div>` +
    addControlHTML(item.id, null, "grid") +
    `${tapHintHTML()}</div>`;
}

function renderAdGrid() {
  const shown = visibleItems();
  if (!shown.length) {
    document.getElementById("ad-grid").innerHTML = "<p class='section-sub'>" +
      ((filters.stores.length || filters.categories.length) ? t("noItemsFiltered") : t("noMatchGeneric")) + "</p>";
    renderShowMore();
    updateSearchCount();
    return;
  }
  document.getElementById("ad-grid").innerHTML =
    `<div class="item-grid">` + shown.map(adCardHTML).join("") + `</div>`;
  renderShowMore();
  updateSearchCount();
}

/* ---------- Best Prices page: every item at its cheapest ----------
   The whole catalog, no 64 cap, each card headlined at the cheapest
   verified price (among the selected stores when a store filter is
   on, same as the main grid). Tap a card to compare every store.
   Default order is POPULARITY (Orlando, Dec 9): the staples people
   actually buy first — eggs, milk, chicken breast, water, steak —
   then the rest in savings-spread order. Edit POPULARITY to retune;
   unlisted items keep their ranked order after the listed ones.
   An explicit sort (price/A–Z) or a search keeps its own order.
   Unpriced items sink to the very bottom, after Show all. */
const POPULARITY = [
  "eggs12", "milkgal", "chicken", "groundbeef", "ribeye", "steak",
  "bananas", "eggs18", "milkhalf", "butter", "bacon", "avocados",
  "potatoes", "onions", "tomatoes", "vinetomatoes", "beefsteaktomatoes",
  "whitebread", "cheddar", "slicedcheese", "tortflour", "tortcorn",
  "coke", "soda12", "water24", "bustelo", "groundcoffee", "sugar",
  "flour", "rice",
  "sirloin", "sirlointip", "watergal", "blackbeans", "cheerios",
  "thighs", "wings", "wholechicken", "rotisserie", "porkchops",
  "chuckroast", "tritip", "spiralham", "halfham", "turkey", "salmon",
  "shrimp", "cookedshrimp", "sausage", "deliham", "groundbeef73",
  "lettuce", "carrots", "peppers", "oranges", "apples", "grapes",
  "strawberries", "lemons", "limes", "broccoli", "broccolicrowns",
  "cucumbers", "cabbage", "zucchini", "celery", "mushrooms",
  "sweetpotatoes", "garlic", "saladkits",
  "creamcheese", "yogurt", "sourcream", "almondmilk", "oj",
  "buns", "wheatbread", "bagels", "englishmuffins", "dinnerrolls",
  "spaghetti", "tuna", "peanutbutter", "oil", "oliveoil", "mayo",
  "ketchup", "mustard", "ranch", "hotsauce", "sriracha",
  "doritos", "tostitos", "cheetos", "lays", "ruffles", "funyuns",
  "frozenpizza", "icecream", "benjerrys", "haagendazs", "bricecream",
  "reddiwip", "uncrust4", "uncrust8", "gatorade", "energydrink",
  "coffeecreamer", "beer12pk", "beer30pk", "spirits175", "soda2l",
  "masapreparada", "tamales",
];
const POP_RANK = new Map(POPULARITY.map((id, i) => [id, i]));
const BEST_CAP = 10;
let bestExpanded = false;
function renderBestPrices() {
  const el = document.getElementById("best-prices");
  if (!el) return;
  const matched = rankedItems();
  let shown = matched.filter(item => gridPrice(item));
  const unpriced = matched.filter(item => !gridPrice(item));
  if (!searchQuery && filters.sort === "popularity") {
    shown = shown
      .map((item, i) => ({ item, i, r: POP_RANK.has(item.id) ? POP_RANK.get(item.id) : Infinity }))
      .sort((a, b) => (a.r - b.r) || (a.i - b.i))
      .map(s => s.item);
  }
  if (!shown.length && !unpriced.length) {
    el.innerHTML = "<p class='section-sub'>" +
      ((filters.stores.length || filters.categories.length) ? t("noItemsFiltered") : t("noMatchGeneric")) + "</p>";
    return;
  }
  // Top 10 priced first; a search is intentional and shows every match.
  // Unpriced items only appear once expanded (or in search), at the bottom.
  const total = shown.length + unpriced.length;
  const capped = !searchQuery && !bestExpanded && total > BEST_CAP;
  const visible = capped ? shown.slice(0, BEST_CAP) : shown;
  let html = `<div class="item-grid">` + visible.map(adCardHTML).join("") + `</div>`;
  if (!capped && unpriced.length) {
    html += `<h3 class="best-unpriced-h">${t("bestUnpricedH")}</h3>` +
      `<div class="item-grid">` + unpriced.map(adCardHTML).join("") + `</div>`;
  }
  if (!searchQuery && total > BEST_CAP) {
    html += `<div class="show-more-wrap"><button class="view-btn" id="best-show-all" type="button">` +
      (bestExpanded ? t("bestShowLess") : tf("bestShowAll", { n: total - BEST_CAP })) + `</button></div>`;
  }
  el.innerHTML = html;
  const btn = document.getElementById("best-show-all");
  if (btn) btn.addEventListener("click", () => { bestExpanded = !bestExpanded; renderBestPrices(); });
}

function setView(view) {
  const ad = view === "ad";
  document.getElementById("ad-grid").hidden = !ad;
  document.getElementById("table-wrap").hidden = ad;
  document.getElementById("view-ad").classList.toggle("on", ad);
  document.getElementById("view-table").classList.toggle("on", !ad);
}

/* ---------- Price table ----------
   Same ranked list as the grid, same 64 cap + Show more. Store filter:
   the item column + ONLY that store's column, and only the items that
   store prices. Category filter: only that category's rows. The note
   counts use the FULL filtered list (not the capped one) so "All 151
   items" stays true while you're looking at the first 64. */
function renderTable() {
  const stores = filters.stores.length ? filters.stores.map(storeById) : pricedStores();
  document.getElementById("price-head").innerHTML =
    "<th>" + t("tableItem") + "</th>" + stores.map(s =>
      `<th>${s.name}${s.member ? ' <span class="tag tag-member">' + t("tagMember") + '</span>' : ""}</th>`
    ).join("");

  // Drop fully-empty rows: an item no shown store prices is just noise
  // in the table (it still lives in search + Best Prices' bottom).
  const items = visibleItems().filter(item =>
    stores.some(s => priceEntry(item.id, s.id)));
  const all = rankedItems();
  const pricedAll = all.filter(i => cheapestStore(i)).length;
  let html = "";
  for (const item of items) {
    const best = cheapestStore(item);
    const cells = stores.map(s => {
      const e = priceEntry(item.id, s.id);
      if (!e) return `<td class="notpriced">—</td>`;
      const up = unitPrice(item, e);
      const isBest = best && best.store.id === s.id;
      const tag = e.t === "clip" ? ' <span class="tag tag-clip">' + t("tagClip") + '</span>'
        : e.t === "online" ? ' <span class="tag tag-online">' + t("tagOnline") + '</span>'
        : e.t === "member" ? ' <span class="tag tag-member">' + t("tagMember") + '</span>' : "";
      const sizeNote = e.size ? `<span class="verified">${sizeText(e.size)}</span>` : "";
      const note = e.note ? `<span class="verified cell-note" title="${e.note.replace(/"/g, "&quot;")}">${e.note}</span>` : "";
      const ul = unitLine(item, e);
      return `<td${isBest ? ' class="best"' : ""}><span class="cell-price">${money(e.p)}</span>${tag}` +
        (ul ? `<span class="unit-price">${ul}</span>` : "") +
        `<span class="verified${freshClass(e.v)}">${tf("verifiedShort", { d: fmtDateShort(e.v) })}</span>${sizeNote}${note}</td>`;
    }).join("");
    html += `<tr><td class="item-cell" data-item="${item.id}">${itemName(item)}<span class="item-size">${sizeText(item.size)}</span></td>${cells}</tr>`;
  }
  if (!items.length) {
    document.getElementById("price-body").innerHTML = `<tr><td colspan="${stores.length + 1}">` +
      ((filters.stores.length || filters.categories.length) ? t("noItemsFiltered") : t("noMatchGeneric")) + `</td></tr>`;
    document.getElementById("table-note").textContent = "";
    renderShowMore();
    return;
  }
  document.getElementById("price-body").innerHTML = html;
  document.getElementById("table-note").textContent =
    (pricedAll === all.length
      ? tf("tableNoteAll", { n: all.length })
      : tf("tableNoteSome", { n: pricedAll, m: all.length })) +
    metaText(GPW.meta, "tableNote");
  renderShowMore();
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

/* ---------- Basket builder ---------- */
const basket = new Set();

let basketQuery = "";
function renderBasketChips() {
  const el = document.getElementById("basket-items");
  const q = basketQuery;
  const items = GPW.items.filter(item => !q || basket.has(item.id)
    || item.name.toLowerCase().includes(q) || itemName(item).toLowerCase().includes(q)
    || item.cat.toLowerCase().includes(q) || catName(item.cat).toLowerCase().includes(q)
    || (item.aka || "").toLowerCase().includes(q) || itemAkaEs(item).toLowerCase().includes(q));
  el.innerHTML = items.length ? items.map(item => {
    const hasPrice = cheapestStore(item) != null;
    return `<button class="basket-chip${basket.has(item.id) ? " on" : ""}" ` +
      `data-item="${item.id}" ${hasPrice ? "" : "disabled"}>${itemName(item)}</button>`;
  }).join("") : `<p class="section-sub">${t("basketNoMatch")}</p>`;
  el.querySelectorAll(".basket-chip").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-item");
      if (basket.has(id)) basket.delete(id); else basket.add(id);
      renderBasketChips();
      renderBasketResults();
    });
  });
}

function renderBasketResults() {
  const el = document.getElementById("basket-results");
  if (basket.size === 0) {
    el.innerHTML = '<p class="basket-empty">' + t("basketEmpty") + '</p>';
    return;
  }
  const ids = [...basket];
  const ct = computeBasket(ids, () => 1);
  el.innerHTML = offerTogglesHTML() +
    "<p><strong>" + tf(ids.length === 1 ? "basketOne" : "basketMany", { n: ids.length }) + "</strong> · " + t("basketUnit") + "</p>" +
    basketPlanHTML(ct, ids);
  wireOfferToggles(el, renderBasketResults);
}

/* ---------- Item detail modal: tap any item, compare every store ----------
   Two ways to win: best PER unit (bulk can win even if the pack costs more)
   or lowest TOTAL out the door. Default sort is best per unit — that's the
   winner the ad grid shows. The sort sticks while you browse items. */
let modalSort = "unit"; // "unit" | "total"
let modalItemId = null;

function openItemDetail(itemId) {
  modalItemId = itemId;
  renderItemDetail();
  document.getElementById("item-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

/* ---------- Price history (roadmap #1, Dec 8): cheapest-in-town over time ----------
   GPW_HISTORY[city][itemId][storeId] = [[date, price, type, size?], ...].
   A store's price holds until its next verification (carry-forward), so the
   line is the cheapest known price on each day. Stats + chart use a 30-day
   window (90 toggle); sparse items fall back to their full tracked range. */
let histDays = 30;
function historySeries(itemId) {
  const byStore = (typeof GPW_HISTORY !== "undefined" && GPW_HISTORY[CITY] && GPW_HISTORY[CITY][itemId]) || null;
  if (!byStore) return null;
  const dates = new Set();
  for (const pts of Object.values(byStore)) for (const pt of pts) dates.add(pt[0]);
  const sorted = [...dates].sort();
  if (!sorted.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  if (sorted[sorted.length - 1] < today) sorted.push(today);
  const rawDates = sorted.length;
  const series = sorted.map(date => {
    let best = null;
    for (const pts of Object.values(byStore)) {
      let cur = null;
      for (const pt of pts) { if (pt[0] <= date) cur = pt[1]; else break; }
      if (cur != null && (best == null || cur < best)) best = cur;
    }
    return { date, price: best };
  }).filter(p => p.price != null);
  if (!series.length) return null;
  series.rawDates = rawDates;
  return series;
}
function historyHTML(item) {
  const series = historySeries(item.id);
  if (!series) return "";
  const first = series[0].date;
  if (series.rawDates < 2) {
    return `<div class="hist-block"><h4>${t("histH")}</h4>` +
      `<p class="hist-since">${tf("histSince", { d: fmtDateShort(first) })}</p></div>`;
  }
  const cutoff = new Date(Date.now() - histDays * 864e5).toISOString().slice(0, 10);
  let win = series.filter(p => p.date >= cutoff);
  if (win.length < 2) win = series;
  const prices = win.map(p => p.price);
  const low = Math.min(...prices), high = Math.max(...prices);
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
  const per = item.unit === 1 ? "/" + unitLabelFor(item.unitLabel) : "";
  return `<div class="hist-block"><h4>${t("histH")}</h4>` +
    `<div class="hist-toggle">` +
    `<button class="sort-btn${histDays === 30 ? " on" : ""}" data-hist-days="30">${tf("histDays", { n: 30 })}</button>` +
    `<button class="sort-btn${histDays === 90 ? " on" : ""}" data-hist-days="90">${tf("histDays", { n: 90 })}</button></div>` +
    `<canvas id="hist-chart" width="640" height="180"></canvas>` +
    `<div class="hist-stats">` +
    `<span>${t("histLow")} <strong>${money(low)}${per}</strong></span>` +
    `<span>${t("histAvg")} <strong>${money(avg)}${per}</strong></span>` +
    `<span>${t("histHigh")} <strong>${money(high)}${per}</strong></span></div>` +
    `<p class="hist-since">${tf("histSince", { d: fmtDateShort(first) })}</p></div>`;
}
function drawHistoryChart(item) {
  const cv = document.getElementById("hist-chart");
  if (!cv) return;
  const series = historySeries(item.id);
  if (!series || series.length < 2) return;
  const cutoff = new Date(Date.now() - histDays * 864e5).toISOString().slice(0, 10);
  let win = series.filter(p => p.date >= cutoff);
  if (win.length < 2) win = series;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, padL = 8, padR = 8, padT = 14, padB = 22;
  const t0 = Date.parse(win[0].date), t1 = Math.max(Date.parse(win[win.length - 1].date), t0 + 864e5);
  const prices = win.map(p => p.price);
  let lo = Math.min(...prices), hi = Math.max(...prices);
  if (hi === lo) { hi += 0.5; lo = Math.max(0, lo - 0.5); }
  const span = hi - lo; lo -= span * 0.12; hi += span * 0.12;
  const X = d => padL + (Date.parse(d) - t0) / (t1 - t0) * (W - padL - padR);
  const Y = p => padT + (1 - (p - lo) / (hi - lo)) * (H - padT - padB);
  ctx.clearRect(0, 0, W, H);
  ctx.strokeStyle = "#017eb3"; ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.beginPath();
  win.forEach((p, i) => {
    const x = X(p.date), y = Y(p.price);
    if (i === 0) ctx.moveTo(x, y);
    else { ctx.lineTo(x, Y(win[i - 1].price)); ctx.lineTo(x, y); }
  });
  ctx.stroke();
  ctx.fillStyle = "#017eb3";
  for (const p of win) { ctx.beginPath(); ctx.arc(X(p.date), Y(p.price), 4, 0, 7); ctx.fill(); }
  ctx.fillStyle = "#5a6b7a"; ctx.font = "20px system-ui, sans-serif";
  ctx.textAlign = "left"; ctx.fillText(fmtDateShort(win[0].date), padL, H - 4);
  ctx.textAlign = "right"; ctx.fillText(t("histNow"), W - padR, H - 4);
  const last = win[win.length - 1];
  ctx.fillStyle = "#0b3b54"; ctx.font = "bold 22px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(money(last.price), Math.min(W - padR, X(last.date) + 4), Math.max(20, Y(last.price) - 10));
}

function renderItemDetail() {
  const item = itemById(modalItemId);
  if (!item) return;
  const rows = [];
  for (const s of GPW.stores) {
    const e = priceEntry(item.id, s.id);
    const up = unitPrice(item, e);
    if (up != null) rows.push({ store: s, entry: e, up });
  }
  const bestUp = rows.length ? Math.min(...rows.map(r => r.up)) : null;
  const bestTotal = rows.length ? Math.min(...rows.map(r => r.entry.p)) : null;
  rows.sort((a, b) => modalSort === "total" ? a.entry.p - b.entry.p : a.up - b.up);
  const bestUpRow = rows.find(r => r.up === bestUp);
  const bestTotalRow = rows.find(r => r.entry.p === bestTotal);
  let html = `<h3 class="modal-title">${itemName(item)}</h3>` +
    (item.img ? `<img class="modal-img" src="${item.img}" alt="${itemName(item)}">` : "") +
    `<p class="modal-sub">${tf("modalLockedSize", { size: sizeText(item.size) })} · ${tf(rows.length === 1 ? "modalStoreOne" : "modalStoresMany", { n: rows.length })}</p>`;
  if (bestUpRow) {
    html += addControlHTML(item.id, bestUpRow.store.id, "modal");
  }
  // Cheapest real jar: bulk packs excluded, so the number is a price you
  // can actually pay (a $2.16 "jar" at Costco is really a 96 oz pack).
  const bestJarRow = cheapestLocked(item);
  if (bestJarRow) {
    html += `<p class="modal-summary">${tf("modalBestPer", { u: unitLabelFor(item.unitLabel) })}<strong>${money(bestJarRow.up)}/${unitLabelFor(item.unitLabel)} ${tf("atStore", { store: bestJarRow.store.name })}</strong> (${sizeText(bestJarRow.entry.size || item.size)}, ${money(bestJarRow.entry.p)} ${t("modalTotalWord")})</p>`;
  }
  // Best $/oz: bulk included, so a big pack can win here while a small jar
  // wins at checkout. Only when it adds information (not for $/lb or $/oz
  // items, where the per-unit line already is a weight price).
  const bestOz = (/^(lb|oz)$/i.test(item.unitLabel)) ? null : bestPerOz(item);
  if (bestOz) {
    html += `<p class="modal-summary">${t("modalBestPerOz")}<strong>${money(bestOz.oz)}/oz ${tf("atStore", { store: bestOz.store.name })}</strong> (${sizeText(bestOz.entry.size || item.size)})</p>`;
  }
  if (bestTotalRow && bestTotalRow !== bestUpRow) {
    html += `<p class="modal-summary">${t("modalLowestTotal")}<strong>${money(bestTotalRow.entry.p)} ${tf("atStore", { store: bestTotalRow.store.name })}</strong> (${sizeText(bestTotalRow.entry.size || item.size)}, ${money(bestTotalRow.up)}/${unitLabelFor(item.unitLabel)})</p>`;
  }
  const liveDeals = GPW.deals.filter(x => x.itemId === item.id && dealIsLive(x));
  const modalDeal = (bestUpRow && liveDeals.find(x => x.storeId === bestUpRow.store.id && x.src))
    || liveDeals.find(x => x.src);
  const modalSrcLink = dealSrcLink(modalDeal);
  if (modalSrcLink) html += `<p class="deal-src-line">${modalSrcLink}</p>`;
  html += `<div class="modal-sort">` +
    `<button class="sort-btn${modalSort === "unit" ? " on" : ""}" data-sort="unit">${tf("sortBestPer", { u: unitLabelFor(item.unitLabel) })}</button>` +
    `<button class="sort-btn${modalSort === "total" ? " on" : ""}" data-sort="total">${t("sortLowestTotal")}</button></div>`;
  for (const r of rows) {
    const isBestUp = r.up === bestUp;
    const isBestTotal = r.entry.p === bestTotal;
    const isFirst = (modalSort === "total" && isBestTotal) || (modalSort !== "total" && isBestUp);
    const tag = r.entry.t === "clip" ? ' <span class="tag tag-clip">' + t("tagClip") + '</span>'
      : r.entry.t === "online" ? ' <span class="tag tag-online">' + t("tagOnline") + '</span>'
      : r.entry.t === "member" ? ' <span class="tag tag-member">' + t("tagMember") + '</span>' : "";
    const sizeDiff = r.entry.size && sizeText(r.entry.size) !== sizeText(item.size);
    const sizeNote = r.entry.size && !sizeDiff ? `<span class="modal-note">${sizeText(r.entry.size)}</span>` : "";
    const packBadge = sizeDiff ? ` <span class="modal-pack">${tf("modalPackSize", { size: sizeText(r.entry.size) })}</span>` : "";
    const note = r.entry.note ? `<span class="modal-note">${r.entry.note}</span>` : "";
    const rul = unitLine(item, r.entry);
    html += `<div class="modal-row${isFirst ? " best" : ""}">` +
      `<div class="modal-store">${r.store.name}` +
      (isBestUp ? ' <span class="modal-best-tag">' + tf("modalCheapestPer", { u: unitLabelFor(item.unitLabel) }) + '</span>' : "") +
      (isBestTotal ? ' <span class="modal-best-tag">' + t("modalLowestTag") + '</span>' : "") + `${tag}${packBadge}` +
      `<span class="addr">${r.store.address}${distText(r.store) ? " · " + distText(r.store) : ""}${r.store.member ? t("memberOnly") : ""}</span></div>` +
      `<div class="modal-price">${money(r.entry.p)}` +
      (rul ? `<span class="unit-price">${rul}</span>` : "") +
      `<span class="modal-note${freshClass(r.entry.v)}">${tf("verifiedShort", { d: fmtDateShort(r.entry.v) })}</span>${sizeNote}${note}` +
      addControlHTML(item.id, r.store.id, "row") + `</div>` +
      `</div>`;
  }
  const pricedIds = new Set(rows.map(r => r.store.id));
  for (const s of pricedStores()) {
    if (pricedIds.has(s.id)) continue;
    html += `<div class="modal-row unpriced">` +
      `<div class="modal-store">${s.name}<span class="addr">${s.address}${distText(s) ? " · " + distText(s) : ""}${s.member ? t("memberOnly") : ""}</span></div>` +
      `<div class="modal-price">—</div></div>`;
  }
  html += historyHTML(item);
  document.getElementById("item-modal-body").innerHTML = html;
  drawHistoryChart(item);
  document.querySelectorAll("#item-modal-body .sort-btn[data-sort]").forEach(btn => {
    btn.addEventListener("click", () => { modalSort = btn.getAttribute("data-sort"); renderItemDetail(); });
  });
  document.querySelectorAll("#item-modal-body [data-hist-days]").forEach(btn => {
    btn.addEventListener("click", () => { histDays = parseInt(btn.getAttribute("data-hist-days"), 10); renderItemDetail(); });
  });
}

function closeItemDetail() {
  document.getElementById("item-modal").hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  // Source links are real external links — let them navigate, don't open
  // the comparison modal from the card underneath (it has data-item).
  if (e.target.closest("a.deal-src")) return;
  // Add-to-cart controls live inside [data-item] cards, so they are checked
  // FIRST — otherwise the tap would open the comparison modal instead.
  const addEl = e.target.closest("[data-add]");
  if (addEl) {
    const qtyBtn = e.target.closest("[data-qty]");
    if (qtyBtn) changeCartQty(addEl.getAttribute("data-add"), parseInt(qtyBtn.getAttribute("data-qty"), 10));
    else addToCart(addEl.getAttribute("data-add"), addEl.getAttribute("data-store"));
    return;
  }
  const hit = e.target.closest("[data-item]");
  if (hit) { openItemDetail(hit.getAttribute("data-item")); return; }
  if (e.target.id === "item-modal-close" || e.target.id === "item-modal") closeItemDetail();
  // Filter drawer controls — ALL of them live here, not on direct
  // listeners. Direct listeners on drawer elements proved unreliable in
  // the live browser, and the boot-time ones never attached at all: the
  // scripts run before the drawer markup parses, so getElementById
  // returned null (that is why Clear all was dead). Delegation works no
  // matter when the pills were rendered.
  const mapRow = e.target.closest("[data-map-store]");
  if (mapRow && !e.target.closest("a") && storeMap && storeMarkers[mapRow.getAttribute("data-map-store")]) {
    const mk = storeMarkers[mapRow.getAttribute("data-map-store")];
    storeMap.setView(mk.getLatLng(), Math.max(storeMap.getZoom(), 14));
    mk.openPopup();
    return;
  }
  const navEl = e.target.closest("[data-nav]");
  if (navEl) { setPageView(navEl.getAttribute("data-nav")); closeFilter(); return; }
  const fsEl = e.target.closest("[data-fstore]");
  if (fsEl) {
    const v = fsEl.getAttribute("data-fstore");
    if (v) toggleFilter("stores", v);
    else clearFilterGroup("stores");
    return;
  }
  const fcEl = e.target.closest("[data-fcat]");
  if (fcEl) {
    const v = fcEl.getAttribute("data-fcat");
    if (v) toggleFilter("categories", v);
    else clearFilterGroup("categories");
    return;
  }
  const fsortEl = e.target.closest("[data-fsort]");
  if (fsortEl) { setFilter("sort", fsortEl.getAttribute("data-fsort")); return; }
  if (e.target.closest("#filter-clear")) { clearFilters(); return; }
  // Drawer close lives here too (same proven path as the modal close):
  // the drawer's own listeners did not fire in the live browser across
  // three checks, so the document handler is the reliable close path.
  if (e.target.id === "cart-drawer" || e.target.closest("#cart-close")) closeCart();
  if (e.target.id === "filter-drawer" || e.target.closest("#filter-close") || e.target.closest("#filter-done")) closeFilter();
  if (e.target.closest("#footer-more")) {
    const extra = document.getElementById("footer-extra");
    if (extra) {
      extra.hidden = !extra.hidden;
      e.target.closest("#footer-more").textContent = extra.hidden ? t("moreInfo") : t("lessInfo");
    }
    return;
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeItemDetail(); closeCart(); closeFilter(); }
});


/* ---------- Filter drawer: hamburger, left slide-in ----------
   Same pattern as the cart drawer (backdrop + panel + X), mirrored to the
   left. The body is rebuilt on every open / city switch / language change
   because the store list is per-city and the labels are translated. */
function renderFilterDrawer() {
  const body = document.getElementById("filter-body");
  if (!body) return;
  const cats = [];
  for (const item of GPW.items) if (!cats.includes(item.cat)) cats.push(item.cat);
  // Nav first: the drawer is also how you reach Timed Deals + Basket,
  // which no longer sit on the main page.
  let html = `<div class="filter-group"><h4 class="filter-h">${t("navH")}</h4><div class="filter-pills">`;
  const navs = [["main", "navMain"], ["best", "navBest"], ["timed", "navTimed"], ["basket", "navBasket"], ["map", "navMap"]];
  for (const [v, k] of navs) {
    html += `<button class="filter-pill${currentView === v ? " on" : ""}" data-nav="${v}">${t(k)}</button>`;
  }
  html += `</div></div>`;
  html += `<div class="filter-group"><h4 class="filter-h">${t("filterStoresH")}</h4><div class="filter-pills">` +
    `<button class="filter-pill${!filters.stores.length ? " on" : ""}" data-fstore="">${t("filterAllStores")}</button>`;
  for (const s of sortByDistance(pricedStores())) {
    html += `<button class="filter-pill${filters.stores.includes(s.id) ? " on" : ""}" data-fstore="${s.id}">${s.name}${distText(s) ? " · " + distText(s) : ""}` +
      (s.member ? ' <span class="tag tag-member">' + t("tagMember") + '</span>' : "") + `</button>`;
  }
  html += `</div></div>`;
  html += `<div class="filter-group"><h4 class="filter-h">${t("filterCatsH")}</h4><div class="filter-pills">` +
    `<button class="filter-pill${!filters.categories.length ? " on" : ""}" data-fcat="">${t("filterAllCats")}</button>`;
  for (const c of cats) {
    html += `<button class="filter-pill${filters.categories.includes(c) ? " on" : ""}" data-fcat="${c}">${catName(c)}</button>`;
  }
  html += `</div></div>`;
  html += `<div class="filter-group"><h4 class="filter-h">${t("filterSortH")}</h4><div class="filter-pills">`;
  const sorts = [["popularity", "filterSortPopularity"], ["savings", "filterSortSavings"], ["price", "filterSortPrice"], ["az", "filterSortAZ"]];
  for (const [v, k] of sorts) {
    html += `<button class="filter-pill${filters.sort === v ? " on" : ""}" data-fsort="${v}">${t(k)}</button>`;
  }
  html += `</div></div>`;
  body.innerHTML = html;
  // No direct listeners here on purpose: the pills are rebuilt on every
  // render, and direct listeners on drawer elements have proven flaky in
  // the live browser (see Clear-all: its boot-time listener never attached
  // because the scripts run before the drawer markup parses). All drawer
  // taps go through the document click handler below — one reliable path.
  renderFilterDot();
}

/* The hamburger's active dot: on whenever any filter is non-default. */
function renderFilterDot() {
  const dot = document.getElementById("filter-dot");
  if (dot) dot.hidden = !filtersActive();
  const n = filters.stores.length + filters.categories.length + (filters.sort !== "popularity" ? 1 : 0);
  const label = document.getElementById("filter-btn-label");
  if (label) label.textContent = n ? t("filterBtn") + " · " + n : t("filterBtn");
}

function openFilter() {
  renderFilterDrawer();
  const d = document.getElementById("filter-drawer");
  if (!d) return;
  d.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeFilter() {
  const d = document.getElementById("filter-drawer");
  if (d) d.hidden = true;
  document.body.style.overflow = "";
}


/* ---------- My Cart — add items as you browse, totals by store ----------
   One cart per city (prices differ), saved in localStorage. Each line keeps
   a quantity (in the item's standard size: 1 lb, 12 ct, etc.) and a store —
   default is the cheapest store for that item; the drawer lets you switch
   stores per line. No checkout yet — totals only. */
let cart = {}; // itemId -> { qty, storeId }

function cartKey() { return "gpw-cart-" + CITY; }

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

function cartCount() { return Object.values(cart).reduce((n, l) => n + l.qty, 0); }

function addToCart(itemId, storeId) {
  const item = itemById(itemId);
  if (!item) return;
  const best = cheapestStore(item);
  if (!best) return;
  const sid = (storeId && priceEntry(itemId, storeId)) ? storeId : best.store.id;
  if (cart[itemId]) { cart[itemId].qty += 1; if (storeId) cart[itemId].storeId = sid; }
  else cart[itemId] = { qty: 1, storeId: sid };
  saveCart();
  renderCartButton();
  renderCartDrawer();
  refreshAddControls();
}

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

function renderCartButton() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const n = cartCount();
  badge.textContent = n;
  badge.hidden = n === 0;
}

function renderCartDrawer() {
  const linesEl = document.getElementById("cart-lines");
  const totalsEl = document.getElementById("cart-totals");
  const subEl = document.getElementById("cart-sub");
  if (!linesEl || !totalsEl || !subEl) return;
  const ids = Object.keys(cart);
  if (!ids.length) {
    subEl.textContent = t("cartEmptySub");
    linesEl.innerHTML = "";
    totalsEl.innerHTML = "";
    return;
  }
  subEl.textContent = tf(ids.length === 1 ? "cartSubOne" : "cartSubMany", { n: ids.length, city: GPW.meta.city });
  linesEl.innerHTML = ids.map(id => {
    const item = itemById(id);
    const line = cart[id];
    const e = priceEntry(id, line.storeId);
    const opts = GPW.stores.map(s => {
      const pe = priceEntry(id, s.id);
      if (!pe) return "";
      return `<option value="${s.id}"${s.id === line.storeId ? " selected" : ""}>${s.name} — ${money(pe.p)}</option>`;
    }).join("");
    return `<div class="cart-line">` +
      `<div class="cart-line-info"><div class="cart-line-name">${itemName(item)}</div>` +
      `<div class="cart-line-size">${sizeText(item.size)}</div>` +
      `<select class="cart-store" data-cart-item="${id}">${opts}</select></div>` +
      `<div class="cart-line-right">` +
      `<div class="cart-qty"><button class="cart-qty-btn" data-cart-item="${id}" data-delta="-1" aria-label="One less">−</button>` +
      `<span class="cart-qty-num">${line.qty}</span>` +
      `<button class="cart-qty-btn" data-cart-item="${id}" data-delta="1" aria-label="One more">+</button></div>` +
      `<div class="cart-line-total">${money(e ? e.p * line.qty : null)}</div>` +
      `<button class="cart-remove" data-cart-item="${id}" aria-label="Remove">✕</button>` +
      `</div></div>`;
  }).join("");
  linesEl.querySelectorAll(".cart-qty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-cart-item");
      cart[id].qty += parseInt(btn.getAttribute("data-delta"), 10);
      if (cart[id].qty <= 0) delete cart[id];
      saveCart();
      renderCartButton();
      renderCartDrawer();
      refreshAddControls();
    });
  });
  linesEl.querySelectorAll(".cart-store").forEach(sel => {
    sel.addEventListener("change", () => {
      const id = sel.getAttribute("data-cart-item");
      cart[id].storeId = sel.value;
      saveCart();
      renderCartDrawer();
      refreshAddControls();
    });
  });
  linesEl.querySelectorAll(".cart-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      delete cart[btn.getAttribute("data-cart-item")];
      saveCart();
      renderCartButton();
      renderCartDrawer();
      refreshAddControls();
    });
  });

  const ct = cartTotals();
  let html = offerTogglesHTML();
  html += `<div class="cart-total-row"><span>${t("cartMixTotal")}</span><strong>${money(ct.mix)}</strong></div>`;
  html += `<p class="cart-note">${t("cartMixNote")}</p>`;
  html += basketPlanHTML(ct, ct.ids);
  html += `<p class="cart-note">${t("cartTotalsOnly")}</p>`;
  html += `<p class="cart-note"><a href="cart.html">${t("cartViewFull")}</a></p>`;
  totalsEl.innerHTML = html;
  wireOfferToggles(totalsEl, renderCartDrawer);
}

function openCart() {
  renderCartDrawer();
  const d = document.getElementById("cart-drawer");
  if (!d) return;
  d.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCart() {
  const d = document.getElementById("cart-drawer");
  if (d) d.hidden = true;
  document.body.style.overflow = "";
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

/* ---------- Store map: Leaflet + OpenStreetMap, lazy-loaded ----------
   Pins for every store in the current city; popup + list row show how
   many items that store is cheapest on (best per unit, all items,
   filters ignored — the map is about the city, not the current filter).
   Leaflet loads from CDN only when the map view first opens, so the
   main page stays light. The store list under the map works even if
   the tiles/CDN fail. */
let storeMap = null, storeMapKey = "", storeMarkers = {}, leafletLoading = false;

function cheapestCounts() {
  const counts = {};
  for (const item of GPW.items) {
    const best = cheapestStore(item);
    if (best) counts[best.store.id] = (counts[best.store.id] || 0) + 1;
  }
  return counts;
}

function mapDirectionsURL(s) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + s.lat + "," + s.lng;
}

function mapStoreRowHTML(s, counts) {
  const n = counts[s.id] || 0;
  return '<div class="map-store-row" data-map-store="' + s.id + '">' +
    '<div class="map-store-main"><strong>' + s.name + '</strong>' +
    '<span class="map-store-addr">' + s.address + (distText(s) ? ' · ' + distText(s) : '') + '</span>' +
    (n ? '<span class="map-store-wins">' + tf("mapCheapest", { n }) + '</span>' : "") +
    '</div><a class="map-dir-btn" href="' + mapDirectionsURL(s) +
    '" target="_blank" rel="noopener">' + t("mapDirections") + '</a></div>';
}

function renderStoreMap() {
  if (typeof document === "undefined") return;
  const el = document.getElementById("store-map");
  const list = document.getElementById("map-store-list");
  if (!el || !list) return;
  const counts = cheapestCounts();
  const stores = GPW.stores.filter(s => s.lat != null && s.lng != null);
  list.innerHTML = (GPW_ZIP ? sortByDistance(stores) : stores.slice()
    .sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0)))
    .map(s => mapStoreRowHTML(s, counts)).join("");
  if (typeof L === "undefined") { loadLeaflet(); return; }
  const key = CITY + "|" + GPW_LANG + "|" + (GPW_ZIP || "");
  if (storeMap && storeMapKey === key) { storeMap.invalidateSize(); return; }
  if (storeMap) { storeMap.remove(); storeMap = null; }
  storeMapKey = key;
  storeMarkers = {};
  storeMap = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(storeMap);
  const bounds = [];
  for (const s of stores) {
    const n = counts[s.id] || 0;
    const icon = L.divIcon({
      className: "map-pin-wrap",
      html: '<div class="map-pin' + (n ? " map-pin-win" : "") + '">' + s.name.charAt(0) + '</div>',
      iconSize: [30, 30], iconAnchor: [15, 15]
    });
    const marker = L.marker([s.lat, s.lng], { icon }).addTo(storeMap)
      .bindPopup("<strong>" + s.name + "</strong><br>" + s.address + (distText(s) ? " · " + distText(s) : "") +
        (n ? "<br>" + tf("mapCheapest", { n }) : "") +
        '<br><a href="' + mapDirectionsURL(s) + '" target="_blank" rel="noopener">' +
        t("mapDirections") + " \u2192</a>");
    storeMarkers[s.id] = marker;
    bounds.push([s.lat, s.lng]);
  }
  if (bounds.length === 1) storeMap.setView(bounds[0], 13);
  else if (bounds.length) storeMap.fitBounds(bounds, { padding: [30, 30] });
  setTimeout(() => { if (storeMap) storeMap.invalidateSize(); }, 50);
}

function loadLeaflet() {
  if (leafletLoading || typeof document === "undefined") return;
  leafletLoading = true;
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
  document.head.appendChild(css);
  const js = document.createElement("script");
  js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  js.onload = () => { leafletLoading = false; if (currentView === "map") renderStoreMap(); };
  js.onerror = () => { leafletLoading = false; };
  document.head.appendChild(js);
}

const langBtn = document.getElementById("lang-toggle");
if (langBtn) langBtn.addEventListener("click", () => setLang(GPW_LANG === "es" ? "en" : "es"));
/* Search applies here (not inline in the listener) so the view switch is
   testable: typing while Timed/Basket is showing jumps back to main,
   where the results live. A fresh query also collapses Show more. */
function applySearch() {
  listExpanded = false;
  // Search filters Main and Best Prices in place; from Timed/Basket a
  // search jumps to Main, where the matching items live.
  if (searchQuery && currentView !== "main" && currentView !== "best") setPageView("main");
  renderAdGrid();
  renderBestPrices();
  renderTable();
}

const searchInput = document.getElementById("item-search");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const prevQuery = searchQuery;
    searchQuery = searchInput.value.trim().toLowerCase();
    const clearBtn = document.getElementById("search-clear");
    if (clearBtn) clearBtn.hidden = !searchInput.value;
    applySearch();
    // First keystroke of a new search: jump to the matching items, since
    // the bar sits at the top and the results live further down the page.
    if (searchQuery && !prevQuery) {
      const section = document.getElementById(currentView === "best" ? "best-prices-section" : "prices-section");
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}
const searchClearBtn = document.getElementById("search-clear");
if (searchClearBtn) searchClearBtn.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  searchQuery = "";
  searchClearBtn.hidden = true;
  listExpanded = false;
  renderAdGrid();
  renderBestPrices();
  renderTable();
  if (searchInput) searchInput.focus();
});
document.getElementById("view-ad").addEventListener("click", () => setView("ad"));
document.getElementById("view-table").addEventListener("click", () => setView("table"));
const showMoreBtn = document.getElementById("show-more");
if (showMoreBtn) showMoreBtn.addEventListener("click", toggleShowMore);
const cartBtn = document.getElementById("cart-btn");
if (cartBtn) cartBtn.addEventListener("click", openCart);
const cartClose = document.getElementById("cart-close");
if (cartClose) cartClose.addEventListener("click", closeCart);
const cartDrawer = document.getElementById("cart-drawer");
if (cartDrawer) cartDrawer.addEventListener("click", (e) => {
  // Tap-away closes the drawer; the X is also caught here by delegation,
  // so the drawer closes even if the direct listener above never attached.
  if (e.target.id === "cart-drawer" || e.target.closest("#cart-close")) closeCart();
});
const filterBtn = document.getElementById("filter-btn");
if (filterBtn) filterBtn.addEventListener("click", openFilter);
// No direct listeners for #filter-close / #filter-clear: both live in the
// document click handler (delegation). Their boot-time attaches used to
// silently no-op — the scripts ran before the drawer markup parsed.
const filterDrawer = document.getElementById("filter-drawer");
if (filterDrawer) filterDrawer.addEventListener("click", (e) => {
  // Same tap-away pattern as the cart drawer (see above).
  if (e.target.id === "filter-drawer" || e.target.closest("#filter-close")) closeFilter();
});
loadFilters();
loadPageView();
setView("ad");
wireLocationPicker();
switchCity(savedCity);
renderBasketResults();
tickCountdowns();
setInterval(tickCountdowns, 1000);
