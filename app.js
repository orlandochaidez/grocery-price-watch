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

/* ---------- Cities: Bakersfield + Columbus (Easton) + Youngstown ----------
   One dataset per city, same 64 items. GPW is the ACTIVE dataset — every
   render function reads it, so switching cities is just re-point + re-render.
   The choice sticks in localStorage; Bakersfield is the default. */
let GPW = GPW_BAKERSFIELD;
let CITY = "bakersfield";
const CITIES = { bakersfield: GPW_BAKERSFIELD, columbus: GPW_COLUMBUS, youngstown: GPW_YOUNGSTOWN };

/* ---------- Search: filter the catalog by item name ---------- */
let searchQuery = "";
function matchesSearch(item) {
  if (!searchQuery) return true;
  const q = searchQuery;
  return item.name.toLowerCase().includes(q)
    || item.cat.toLowerCase().includes(q)
    || (item.aka || "").toLowerCase().includes(q);
}
function updateSearchCount() {
  const el = document.getElementById("search-count");
  if (!el) return;
  if (!searchQuery) { el.hidden = true; return; }
  const n = GPW.items.filter(matchesSearch).length;
  el.hidden = false;
  el.textContent = n
    ? n + (n === 1 ? " item matches " : " items match ") + "\u201C" + searchQuery + "\u201D"
    : "No items match \u201C" + searchQuery + "\u201D — try another word.";
}

/* ---------- Add-to-cart controls: + Add, or a qty stepper when the item
   is already in the cart, so the number shows right where you tapped. ---------- */
function addControlHTML(itemId, storeId, kind) {
  const line = cart[itemId];
  const storeAttr = storeId ? ` data-store="${storeId}"` : "";
  if (line) {
    return `<span class="add-stepper${kind === "row" ? " row-add" : ""}" data-add="${itemId}"${storeAttr}>` +
      `<button class="qty-btn" data-qty="-1" aria-label="One less">\u2212</button>` +
      `<span class="qty-num">${line.qty} in cart</span>` +
      `<button class="qty-btn" data-qty="1" aria-label="One more">+</button></span>`;
  }
  const label = kind === "row" ? "+ Add"
    : kind === "modal" ? "+ Add to cart — cheapest at " + (storeId ? storeById(storeId).name : "")
    : "+ Add to cart";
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
  renderHotDeals();
  renderTimedDeals();
  renderAdGrid();
  renderTable();
  const modalEl = document.getElementById("item-modal");
  if (modalItemId && modalEl && !modalEl.hidden) renderItemDetail();
}


function renderAll() {
  renderHotDeals();
  renderTimedDeals();
  renderAdGrid();
  renderTable();
  renderAdCycles();
  renderBasketChips();
  renderBasketResults();
}

function switchCity(city) {
  if (!CITIES[city]) city = "bakersfield";
  CITY = city;
  GPW = CITIES[city];
  try { localStorage.setItem("gpw-city", city); } catch (e) {}
  document.title = "Grocery Price Watch — " + GPW.meta.city;
  document.getElementById("city-kicker").textContent = GPW.meta.kicker;
  document.getElementById("updated-label").textContent = GPW.meta.updatedLabel;
  document.getElementById("clock-label").textContent = GPW.meta.adRolloverLabel;
  document.getElementById("clock-sub").textContent = GPW.meta.clockSub;
  document.getElementById("prices-sub").innerHTML = GPW.meta.pricesSub;
  document.getElementById("city-bakersfield").classList.toggle("on", city === "bakersfield");
  document.getElementById("city-columbus").classList.toggle("on", city === "columbus");
  document.getElementById("city-youngstown").classList.toggle("on", city === "youngstown");
  tickCountdowns();
  renderAll();
  loadCart();
  renderCartButton();
  renderCartDrawer();
}

function fmtDateShort(iso) {
  const d = new Date(iso + "T12:00:00-08:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/* ---------- Countdowns ---------- */
function countdownText(expiresIso) {
  const end = new Date(expiresIso).getTime();
  const now = Date.now();
  const ms = end - now;
  if (ms <= 0) return { text: "Ended", expired: true };
  const totalMin = Math.floor(ms / 60000);
  const d = Math.floor(totalMin / 1440);
  const h = Math.floor((totalMin % 1440) / 60);
  const m = totalMin % 60;
  if (d > 0) return { text: "ends in " + d + "d " + h + "h " + m + "m", expired: false };
  if (h > 0) return { text: "ends in " + h + "h " + m + "m", expired: false };
  return { text: "ends in " + m + "m", expired: false };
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
    clock.textContent = c.text.replace("ends in ", "") + " left";
  }
}

/* ---------- Hot deals: biggest real savings, computed from verified prices ---------- */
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
  const top = scored.slice(0, 6);
  const el = document.getElementById("hot-deals");
  if (!top.length) {
    el.innerHTML = "<p class='section-sub'>No verified prices yet in this city — checks are in progress.</p>";
    return;
  }
  el.innerHTML = top.map(d =>
    `<div class="deal-card hot" data-item="${d.item.id}">` +
    (d.item.img ? `<img class="deal-img" src="${d.item.img}" alt="${d.item.name}" loading="lazy">` : "") +
    `<div class="deal-store">${d.lo.store.name} · ${d.lo.store.address}</div>` +
    `<div class="deal-item">${d.item.name}</div>` +
    `<div class="deal-price-row"><span class="deal-price">${money(d.lo.entry.p)}</span>` +
    `<span class="deal-was">${money(d.hi.entry.p)} at ${d.hi.store.name}</span>` +
    `<span class="deal-save">SAVE ${d.savePct}%</span></div>` +
    `<p class="deal-terms">${d.item.size} · ${money(d.lo.up)}/${d.item.unitLabel} vs ${money(d.hi.up)}/${d.item.unitLabel} at ${d.hi.store.name}. Last verified ${fmtDateShort(d.lo.entry.v)}.</p>` +
    addControlHTML(d.item.id, d.lo.store.id, "grid") +
    `<span class="tap-hint">Tap to compare all stores ›</span>` +
    `</div>`
  ).join("");
}

/* ---------- Timed deals ---------- */
function renderTimedDeals() {
  const el = document.getElementById("timed-deals");
  if (!GPW.deals.length) { el.innerHTML = "<p class='section-sub'>No timed deals right now.</p>"; return; }
  el.innerHTML = GPW.deals.map(d => {
    const item = itemById(d.itemId), store = storeById(d.storeId);
    const c = countdownText(d.expires);
    const typeLabel = d.dealType === "monthly" ? "Monthly deal" : d.dealType === "daily" ? "Daily deal" : "Weekly deal";
    return `<div class="deal-card" data-item="${d.itemId}">` +
      (item.img ? `<img class="deal-img" src="${item.img}" alt="${item.name}" loading="lazy">` : "") +
      `<div class="deal-store">${store.name} · ${store.address}</div>` +
      `<div class="deal-item">${d.title}</div>` +
      `<div class="deal-price-row"><span class="deal-price">${money(d.price)}</span>` +
      (d.was != null ? `<span class="deal-was">${money(d.was)}</span>` : "") + `</div>` +
      `<p class="deal-terms">${d.terms}</p>` +
      `<span class="deal-qty">${d.qty} · ${typeLabel}</span>` +
      `<p class="deal-countdown${c.expired ? " expired" : ""}" data-countdown="${d.expires}">${c.text}</p>` +
      `<p class="deal-terms">Verified ${fmtDateShort(d.verified)}</p>` +
      addControlHTML(d.itemId, d.storeId, "grid") +
      `<span class="tap-hint">Tap to compare all stores ›</span>` +
      `</div>`;
  }).join("");
}

/* ---------- Ad view: weekly-ad grid, big photo + giant cheapest price ---------- */
function renderAdGrid() {
  // Group by category in first-appearance order — the 8 ad items sit at the
  // end of the list, so a straight pass would repeat the Meat/Produce headings.
  const groups = [];
  const byCat = {};
  for (const item of GPW.items) {
    if (!byCat[item.cat]) { byCat[item.cat] = []; groups.push(item.cat); }
    byCat[item.cat].push(item);
  }
  const shown = GPW.items.filter(matchesSearch);
  if (!shown.length) {
    document.getElementById("ad-grid").innerHTML = "<p class='section-sub'>No items match your search — try another word.</p>";
    updateSearchCount();
    return;
  }
  let html = "";
  for (const cat of groups) {
    const catItems = byCat[cat].filter(matchesSearch);
    if (!catItems.length) continue;
    html += `<h3 class="ad-cat">${cat}</h3><div class="item-grid">`;
    for (const item of catItems) {
      const best = cheapestStore(item);
      const deal = GPW.deals.find(d => d.itemId === item.id && new Date(d.expires).getTime() > Date.now());
      let savePct = null;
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
      const img = item.img ? `<img class="ad-img" src="${item.img}" alt="${item.name}" loading="lazy">` : "";
      if (!best) {
        html += `<div class="item-card" data-item="${item.id}">${img}` +
          `<div class="ad-name">${item.name}</div><div class="ad-size">${item.size}</div>` +
          `<div class="ad-unpriced">Not priced yet</div>` +
          `<span class="tap-hint">Tap to compare all stores ›</span></div>`;
        continue;
      }
      const tag = best.entry.t === "clip" ? ' <span class="tag tag-clip">CLIP</span>'
        : best.entry.t === "online" ? ' <span class="tag tag-online">ONLINE</span>'
        : best.entry.t === "member" ? ' <span class="tag tag-member">MEMBER</span>' : "";
      const was = deal && deal.price === best.entry.p && deal.was != null
        ? `<span class="ad-was">${money(deal.was)}</span>` : "";
      const dealLine = deal ? `<div class="ad-deal">🔥 ${deal.title} — ${countdownText(deal.expires).text}</div>` : "";
      html += `<div class="item-card" data-item="${item.id}">${img}` +
        (savePct != null ? `<span class="ad-save">SAVE ${savePct}%</span>` : "") +
        `<div class="ad-name">${item.name}</div><div class="ad-size">${best.entry.size || item.size}</div>` +
        `<div class="ad-price-row"><span class="ad-price">${money(best.entry.p)}</span>${was}` +
        `<span class="ad-unit">${money(best.up)}/${item.unitLabel}</span></div>` +
        `<div class="ad-store">at ${best.store.name}${tag}</div>` +
        dealLine +
        `<div class="ad-verified">verified ${fmtDateShort(best.entry.v)}</div>` +
        addControlHTML(item.id, null, "grid") +
        `<span class="tap-hint">Tap to compare all stores ›</span></div>`;
    }
    html += "</div>";
  }
  document.getElementById("ad-grid").innerHTML = html;
  updateSearchCount();
}

function setView(view) {
  const ad = view === "ad";
  document.getElementById("ad-grid").hidden = !ad;
  document.getElementById("table-wrap").hidden = ad;
  document.getElementById("view-ad").classList.toggle("on", ad);
  document.getElementById("view-table").classList.toggle("on", !ad);
}

/* ---------- Price table ---------- */
function renderTable() {
  document.getElementById("price-head").innerHTML =
    "<th>Item</th>" + pricedStores().map(s =>
      `<th>${s.name}${s.member ? ' <span class="tag tag-member">MEMBER</span>' : ""}</th>`
    ).join("");

  let html = "";
  let currentCat = null;
  let pricedRows = 0, totalRows = 0;
  for (const item of GPW.items.filter(matchesSearch)) {
    totalRows++;
    if (item.cat !== currentCat) {
      currentCat = item.cat;
      html += `<tr class="cat-row"><td colspan="${pricedStores().length + 1}">${currentCat}</td></tr>`;
    }
    const best = cheapestStore(item);
    if (best) pricedRows++;
    const cells = pricedStores().map(s => {
      const e = priceEntry(item.id, s.id);
      if (!e) return `<td class="notpriced">—</td>`;
      const up = unitPrice(item, e);
      const isBest = best && best.store.id === s.id;
      const tag = e.t === "clip" ? ' <span class="tag tag-clip">CLIP</span>'
        : e.t === "online" ? ' <span class="tag tag-online">ONLINE</span>'
        : e.t === "member" ? ' <span class="tag tag-member">MEMBER</span>' : "";
      const sizeNote = e.size ? `<span class="verified">${e.size}</span>` : "";
      const note = e.note ? `<span class="verified">${e.note}</span>` : "";
      return `<td${isBest ? ' class="best"' : ""}>${money(e.p)}${tag}` +
        `<span class="unit-price">${money(up)}/${item.unitLabel}</span>` +
        `<span class="verified">verified ${fmtDateShort(e.v)}</span>${sizeNote}${note}</td>`;
    }).join("");
    html += `<tr><td class="item-cell" data-item="${item.id}">${item.name}<span class="item-size">${item.size}</span></td>${cells}</tr>`;
  }
  if (!totalRows) {
    document.getElementById("price-body").innerHTML = `<tr><td colspan="${pricedStores().length + 1}">No items match your search — try another word.</td></tr>`;
    document.getElementById("table-note").textContent = "";
    return;
  }
  document.getElementById("price-body").innerHTML = html;
  document.getElementById("table-note").textContent =
    (pricedRows === totalRows
      ? "All " + totalRows + " items have verified prices — more stores get priced as checks come in. "
      : pricedRows + " of " + totalRows + " items have verified prices so far — the rest get priced as checks come in. ") +
    GPW.meta.tableNote;
}

/* ---------- Basket builder ---------- */
const basket = new Set();

function renderBasketChips() {
  const el = document.getElementById("basket-items");
  el.innerHTML = GPW.items.map(item => {
    const hasPrice = cheapestStore(item) != null;
    return `<button class="basket-chip${basket.has(item.id) ? " on" : ""}" ` +
      `data-item="${item.id}" ${hasPrice ? "" : "disabled"}>${item.name}</button>`;
  }).join("");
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
    el.innerHTML = '<p class="basket-empty">Tap items on the left to build your basket.</p>';
    return;
  }
  const ids = [...basket];
  // Per-store totals (only over items that store carries)
  const storeTotals = GPW.stores.map(s => {
    let total = 0, count = 0;
    for (const id of ids) {
      const e = priceEntry(id, s.id);
      if (e) { total += e.p; count++; }
    }
    return { store: s, total, count, full: count === ids.length };
  });
  const fullStores = storeTotals.filter(t => t.full).sort((a, b) => a.total - b.total);
  const bestSingle = fullStores[0] || null;

  // Best 2-store split: every item must be carried by at least one of the pair
  let bestSplit = null;
  for (let i = 0; i < GPW.stores.length; i++) {
    for (let j = i + 1; j < GPW.stores.length; j++) {
      const a = GPW.stores[i], b = GPW.stores[j];
      let total = 0; const assign = {};
      let ok = true;
      for (const id of ids) {
        const ea = priceEntry(id, a.id), eb = priceEntry(id, b.id);
        if (!ea && !eb) { ok = false; break; }
        if (ea && (!eb || ea.p <= eb.p)) { total += ea.p; (assign[a.id] = assign[a.id] || []).push(id); }
        else { total += eb.p; (assign[b.id] = assign[b.id] || []).push(id); }
      }
      if (ok && (!bestSplit || total < bestSplit.total)) bestSplit = { a, b, total, assign };
    }
  }

  let html = "<p><strong>" + ids.length + " item" + (ids.length > 1 ? "s" : "") + "</strong> · 1 unit of each item's standard size</p>";
  storeTotals.sort((x, y) => (y.full - x.full) || (x.total - y.total));
  for (const t of storeTotals) {
    if (t.count === 0) continue;
    const cls = bestSingle && t.store.id === bestSingle.store.id ? " best" : "";
    html += `<div class="basket-line${cls}"><span>${t.store.name} ` +
      `<span class="count">${t.count}/${ids.length} items${t.full ? "" : " — partial"}</span></span>` +
      `<span>${money(t.total)}${bestSingle && t.store.id === bestSingle.store.id ? " · cheapest one-stop" : ""}</span></div>`;
  }
  if (!bestSingle) {
    html += `<p class="basket-total-line">No single store carries everything on your list yet — the split below is the move.</p>`;
  }
  // Only pitch a split when it saves real money (>= 50c) — a 1-cent split is noise.
  if (bestSplit && (!bestSingle || bestSplit.total < bestSingle.total - 0.50)) {
    const save = bestSingle ? bestSingle.total - bestSplit.total : null;
    const parts = [bestSplit.a, bestSplit.b].map(s => {
      const names = (bestSplit.assign[s.id] || []).map(id => itemById(id).name).join(", ");
      return `<strong>${s.name}</strong>: ${names}`;
    }).join("<br>");
    html += `<div class="basket-split">🪓 <strong>Split it:</strong> ${money(bestSplit.total)} across two stops` +
      (save != null ? ` — saves ${money(save)} vs one store` : "") + `<br>${parts}</div>`;
  } else if (bestSingle) {
    html += `<p class="basket-total-line">One stop wins this time — <strong>${bestSingle.store.name} at ${money(bestSingle.total)}</strong>.</p>`;
  }
  el.innerHTML = html;
}

/* ---------- Ad cycles ---------- */
function renderAdCycles() {
  document.getElementById("ad-cycles").innerHTML = GPW.stores.map(s =>
    `<div class="ad-card"><div class="store">${s.name}${s.member ? ' <span class="tag tag-member">MEMBER</span>' : ""}</div>` +
    `<div class="cycle">${s.cycle}</div><div class="src">${s.address} · ${s.source}</div></div>`
  ).join("");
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
  let html = `<h3 class="modal-title">${item.name}</h3>` +
    (item.img ? `<img class="modal-img" src="${item.img}" alt="${item.name}">` : "") +
    `<p class="modal-sub">${item.size} · ${rows.length} store${rows.length === 1 ? "" : "s"} priced</p>`;
  if (bestUpRow) {
    html += addControlHTML(item.id, bestUpRow.store.id, "modal");
  }
  if (bestUpRow) {
    html += `<p class="modal-summary">★ Best per ${item.unitLabel}: <strong>${money(bestUpRow.up)}/${item.unitLabel} at ${bestUpRow.store.name}</strong> (${bestUpRow.entry.size || item.size}, ${money(bestUpRow.entry.p)} total)</p>`;
  }
  if (bestTotalRow && bestTotalRow !== bestUpRow) {
    html += `<p class="modal-summary">💰 Lowest total: <strong>${money(bestTotalRow.entry.p)} at ${bestTotalRow.store.name}</strong> (${bestTotalRow.entry.size || item.size}, ${money(bestTotalRow.up)}/${item.unitLabel})</p>`;
  }
  html += `<div class="modal-sort">` +
    `<button class="sort-btn${modalSort === "unit" ? " on" : ""}" data-sort="unit">Best per ${item.unitLabel}</button>` +
    `<button class="sort-btn${modalSort === "total" ? " on" : ""}" data-sort="total">Lowest total</button></div>`;
  for (const r of rows) {
    const isBestUp = r.up === bestUp;
    const isBestTotal = r.entry.p === bestTotal;
    const isFirst = (modalSort === "total" && isBestTotal) || (modalSort !== "total" && isBestUp);
    const tag = r.entry.t === "clip" ? ' <span class="tag tag-clip">CLIP</span>'
      : r.entry.t === "online" ? ' <span class="tag tag-online">ONLINE</span>'
      : r.entry.t === "member" ? ' <span class="tag tag-member">MEMBER</span>' : "";
    const sizeNote = r.entry.size ? `<span class="modal-note">${r.entry.size}</span>` : "";
    const note = r.entry.note ? `<span class="modal-note">${r.entry.note}</span>` : "";
    html += `<div class="modal-row${isFirst ? " best" : ""}">` +
      `<div class="modal-store">${r.store.name}` +
      (isBestUp ? ' <span class="modal-best-tag">★ Cheapest per ' + item.unitLabel + '</span>' : "") +
      (isBestTotal ? ' <span class="modal-best-tag">💰 Lowest total</span>' : "") + `${tag}` +
      `<span class="addr">${r.store.address}${r.store.member ? " · member-only" : ""}</span></div>` +
      `<div class="modal-price">${money(r.entry.p)}` +
      `<span class="unit-price">${money(r.up)}/${item.unitLabel}</span>` +
      `<span class="modal-note">verified ${fmtDateShort(r.entry.v)}</span>${sizeNote}${note}` +
      addControlHTML(item.id, r.store.id, "row") + `</div>` +
      `</div>`;
  }
  const pricedIds = new Set(rows.map(r => r.store.id));
  for (const s of pricedStores()) {
    if (pricedIds.has(s.id)) continue;
    html += `<div class="modal-row unpriced">` +
      `<div class="modal-store">${s.name}<span class="addr">${s.address}${s.member ? " · member-only" : ""}</span></div>` +
      `<div class="modal-price">—</div></div>`;
  }
  document.getElementById("item-modal-body").innerHTML = html;
  document.querySelectorAll("#item-modal-body .sort-btn").forEach(btn => {
    btn.addEventListener("click", () => { modalSort = btn.getAttribute("data-sort"); renderItemDetail(); });
  });
}

function closeItemDetail() {
  document.getElementById("item-modal").hidden = true;
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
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
  // Drawer close lives here too (same proven path as the modal close):
  // the drawer's own listeners did not fire in the live browser across
  // three checks, so the document handler is the reliable close path.
  if (e.target.id === "cart-drawer" || e.target.closest("#cart-close")) closeCart();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeItemDetail(); closeCart(); }
});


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
    subEl.textContent = "Nothing in here yet — tap + Add on any item.";
    linesEl.innerHTML = "";
    totalsEl.innerHTML = "";
    return;
  }
  subEl.textContent = ids.length + " item" + (ids.length > 1 ? "s" : "") + " · " + GPW.meta.city + " · quantities are in standard sizes";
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
      `<div class="cart-line-info"><div class="cart-line-name">${item.name}</div>` +
      `<div class="cart-line-size">${item.size}</div>` +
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
  html += `<p class="cart-note">Totals only for now — no checkout yet.</p>`;
  html += `<p class="cart-note"><a href="cart.html">View full cart &rarr;</a></p>`;
  totalsEl.innerHTML = html;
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
document.getElementById("city-columbus").addEventListener("click", () => switchCity("columbus"));
document.getElementById("city-youngstown").addEventListener("click", () => switchCity("youngstown"));
const searchInput = document.getElementById("item-search");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    const clearBtn = document.getElementById("search-clear");
    if (clearBtn) clearBtn.hidden = !searchInput.value;
    renderAdGrid();
    renderTable();
  });
}
const searchClearBtn = document.getElementById("search-clear");
if (searchClearBtn) searchClearBtn.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  searchQuery = "";
  searchClearBtn.hidden = true;
  renderAdGrid();
  renderTable();
  if (searchInput) searchInput.focus();
});
document.getElementById("view-ad").addEventListener("click", () => setView("ad"));
document.getElementById("view-table").addEventListener("click", () => setView("table"));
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
setView("ad");
switchCity(savedCity);
renderBasketResults();
renderAdCycles();
tickCountdowns();
setInterval(tickCountdowns, 1000);
