/* Grocery Price Watch v1 — renders from data.js (verified prices only).
   No price is ever guessed: null = not priced yet at that store. */

function money(n) { return n == null ? "—" : "$" + n.toFixed(2); }

function storeById(id) { return GPW.stores.find(s => s.id === id); }
function itemById(id) { return GPW.items.find(i => i.id === id); }

function priceEntry(itemId, storeId) {
  const row = GPW.prices[itemId];
  if (!row) return null;
  const e = row[storeId];
  return (e && e.p != null) ? e : null;
}

/* Unit price: divide by the item's locked unit, or by the override size
   when a store sells a different pack (e.g. Aldi Doritos 9.25 oz).
   Bulk prices Hank recorded are already normalized to the standard amount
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

/* ---------- Cities: Bakersfield + Columbus (Easton) ----------
   One dataset per city, same 56 items. GPW is the ACTIVE dataset — every
   render function reads it, so switching cities is just re-point + re-render.
   The choice sticks in localStorage; Bakersfield is the default. */
let GPW = GPW_BAKERSFIELD;
let CITY = "bakersfield";
const CITIES = { bakersfield: GPW_BAKERSFIELD, columbus: GPW_COLUMBUS };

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
  tickCountdowns();
  renderAll();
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
  let html = "";
  for (const cat of groups) {
    html += `<h3 class="ad-cat">${cat}</h3><div class="item-grid">`;
    for (const item of byCat[cat]) {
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
        `<span class="tap-hint">Tap to compare all stores ›</span></div>`;
    }
    html += "</div>";
  }
  document.getElementById("ad-grid").innerHTML = html;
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
    "<th>Item</th>" + GPW.stores.map(s =>
      `<th>${s.name}${s.member ? ' <span class="tag tag-member">MEMBER</span>' : ""}</th>`
    ).join("");

  let html = "";
  let currentCat = null;
  let pricedRows = 0, totalRows = 0;
  for (const item of GPW.items) {
    totalRows++;
    if (item.cat !== currentCat) {
      currentCat = item.cat;
      html += `<tr class="cat-row"><td colspan="${GPW.stores.length + 1}">${currentCat}</td></tr>`;
    }
    const best = cheapestStore(item);
    if (best) pricedRows++;
    const cells = GPW.stores.map(s => {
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
  document.getElementById("price-body").innerHTML = html;
  document.getElementById("table-note").textContent =
    pricedRows + " of " + totalRows + " items have verified prices so far — the rest get priced as checks come in. " +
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
    btn.addEventListener("click", () => {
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
      `<span class="modal-note">verified ${fmtDateShort(r.entry.v)}</span>${sizeNote}${note}</div>` +
      `</div>`;
  }
  const pricedIds = new Set(rows.map(r => r.store.id));
  for (const s of GPW.stores) {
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
  const hit = e.target.closest("[data-item]");
  if (hit) { openItemDetail(hit.getAttribute("data-item")); return; }
  if (e.target.id === "item-modal-close" || e.target.id === "item-modal") closeItemDetail();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeItemDetail();
});

/* ---------- Boot ---------- */
let savedCity = "bakersfield";
try { savedCity = localStorage.getItem("gpw-city") || "bakersfield"; } catch (e) {}
document.getElementById("city-bakersfield").addEventListener("click", () => switchCity("bakersfield"));
document.getElementById("city-columbus").addEventListener("click", () => switchCity("columbus"));
document.getElementById("view-ad").addEventListener("click", () => setView("ad"));
document.getElementById("view-table").addEventListener("click", () => setView("table"));
setView("ad");
switchCity(savedCity);
renderBasketResults();
renderAdCycles();
tickCountdowns();
setInterval(tickCountdowns, 1000);
