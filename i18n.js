/* Grocery Price Watch — i18n (EN/ES).
   Loaded AFTER the data files and BEFORE app.js / cart.js, so the helpers
   below are available to both pages.
   Spanish item names come from data.js (the single source): ITEM_ES is built
   from GPW_BAKERSFIELD.items by id, so the same names work in every city
   even though each city file carries its own copy of the items array.
   Price notes (entry.note) stay English by design — product-specific text,
   mostly brand names and specs. Stored data (size, cycle, unitLabel) is
   never modified; translations happen at render time only. */

var GPW_LANG = "en";
try {
  var savedLang = localStorage.getItem("gpw-lang");
  if (savedLang === "es" || savedLang === "en") GPW_LANG = savedLang;
  else if ((navigator.language || "").toLowerCase().indexOf("es") === 0) GPW_LANG = "es";
} catch (e) {}

var GPW_I18N = {
  en: {
    langToggle: "Español",
    tagline: "Every price verified. Checked store by store, no Instacart markups, no fake urgency — if a deal has a countdown, it has a real end date.",
    cartBtn: "🛒 Cart",
    cartBtnAria: "Open your cart",
    closeAria: "Close",
    modalAria: "Item prices",
    drawerAria: "Your cart",
    drawerTitle: "🛒 Your Cart",
    hotDealsH: "🔥 Smokin' Hot Deals",
    hotDealsSub: "The biggest real savings right now — cheapest verified price vs. the most expensive store on the same item. No coupons needed unless it says so.",
    timedDealsH: "⏳ Timed Deals — They Die When The Clock Does",
    timedDealsSub: "Every deal below has a real end date. When the timer hits zero, the deal is gone — no extensions, no \"while supplies last\" games.",
    bestPricesH: "🏆 Best Prices — Every Item at Its Cheapest",
    bestPricesSub: "The staples people buy most, first — eggs, milk, chicken, ground beef, steak, bananas — each at the cheapest verified price in town. Tap any card to compare every store.",
    pricesH: "💰 Best Prices — Every Item, Cheapest Store",
    searchPlaceholder: "Search items — try eggs, chicken, Coke…",
    searchAria: "Search items",
    searchClearAria: "Clear search",
    viewAd: "📰 Ad view",
    viewTable: "📋 Table view",
    basketH: "🧺 Basket Builder — Where Should You Actually Shop?",
    basketSub: "Tap the items on your list. We total them at every store, show you the cheapest single stop — and the cheapest split across two stores, if splitting saves real money.",
    uploadH: "📸 Found a Deal? Upload It.",
    uploadSub: "Snap a photo of the shelf tag or your receipt and send it in. Every upload needs three things: the photo, the store location, and when you saw it.",
    uploadP1: "Email it to <a href=\"mailto:museagent69@gmail.com?subject=Grocery%20Price%20Watch%20—%20deal%20upload\">museagent69@gmail.com</a> with the photo attached, or send it to us here in chat.",
    uploadP2: "What to include: <strong>1)</strong> photo of the shelf tag or receipt &nbsp; <strong>2)</strong> store name + address &nbsp; <strong>3)</strong> date + time you saw it.",
    uploadP3: "How it gets on the site: we approve it — or it goes up automatically once <strong>3 different people</strong> report the same deal within 48 hours. A deal expires unless somebody re-confirms it, so stale prices die on their own.",
    footerP1: "<strong>Grocery Price Watch</strong> — now covering California and Ohio.",
    footerP2: "Prices are checked store by store, a few times a week — weekly ads flip the morning they go live. If a price is wrong, it's because a store changed it — tell us and we'll fix it.",
    footerP3: "Membership stores (Costco, Sam's Club) need a membership. Online prices can differ from in-store prices. Always check the shelf tag.",
    searchCountOne: "{n} item matches “{q}”",
    searchCountMany: "{n} items match “{q}”",
    searchNoMatch: "No items match “{q}” — try another word.",
    noMatchGeneric: "No items match your search — try another word.",
    addAdd: "+ Add",
    addToCart: "+ Add to cart",
    addToCartCheapest: "+ Add to cart — cheapest at {store}",
    qtyInCart: "{n} in cart",
    qtyLess: "One less",
    qtyMore: "One more",
    countdownEnded: "Ended",
    countdownPrefix: "ends in ",
    clockLeft: "left",
    noPricesYet: "No verified prices yet in this city — checks are in progress.",
    noSpreadYet: "One store in this zone so far — no price spread to compare yet. This week's deals are in Timed deals.",
    savePct: "SAVE {n}%",
    lastVerified: "Last verified {d}",
    atStore: "at {store}",
    tapHint: "Tap to compare all stores ›",
    noTimedDeals: "No timed deals right now.",
    dealMonthly: "Monthly deal",
    dealDaily: "Daily deal",
    dealWeekly: "Weekly deal",
    seeAd: "See the ad",
    cheaperAt: "Cheaper: {price} at {store}",
    verifiedOn: "Verified {d}",
    verifiedShort: "verified {d}",
    notPricedYet: "Not priced yet",
    tableItem: "Item",
    tableNoteAll: "All {n} items have verified prices — more stores get priced as checks come in. ",
    tableNoteSome: "{n} of {m} items have verified prices so far — the rest get priced as checks come in. ",
    basketEmpty: "Tap items on the left to build your basket.",
    basketOne: "{n} item",
    basketMany: "{n} items",
    basketUnit: "1 unit of each item's standard size",
    basketItemsWord: "items",
    basketPartial: " — partial",
    basketCheapestStop: " · cheapest one-stop",
    basketNoSingle: "No single store carries everything on your list yet — the split below is the move.",
    basketSplit: "Split it:",
    basketSplitAcross: "across two stops",
    basketSaves: "— saves {s} vs one store",
    basketOneStopPrefix: "One stop wins this time — ",
    basketAt: "at {total}",
    basketPriced: "{n} of {m} priced",
    basketMissing: "missing: {items}",
    basketNoCover: "No one- or two-store trip covers your whole list yet.",
    basketTwoStopsCover: "Two stops cover your whole list",
    basketTwoStopsSave: "Two stops save {s} vs the cheapest one-store basket",
    basketTie: "One stop is just as cheap — skip the second trip.",
    basketSubtotal: "Subtotal",
    basketCombined: "Combined total",
    offerMember: "Include member prices",
    offerClip: "Include clip-required coupons",
    offerNote: "Prices you switch off count as missing at that store.",
    locationChange: "Change location",
    locationBtn: "📍 {city} ▾",
    modalStoreOne: "{n} store priced",
    modalStoresMany: "{n} stores priced",
    modalBestPer: "★ Best per {u}: ",
    modalBestPerOz: "Best per oz: ",
    modalLowestTotal: "💰 Lowest total: ",
    modalTotalWord: "total",
    sortBestPer: "Best per {u}",
    sortLowestTotal: "Lowest total",
    modalCheapestPer: "★ Cheapest per {u}",
    modalLowestTag: "💰 Lowest total",
    memberOnly: " · member-only",
    cartEmptySub: "Nothing in here yet — tap + Add on any item.",
    cartSubOne: "{n} item · {city} · quantities are in standard sizes",
    cartSubMany: "{n} items · {city} · quantities are in standard sizes",
    cartMixTotal: "Cheapest mix total",
    cartMixNote: "Mix = each item at the store you picked above (cheapest by default).",
    cartNoSingle: "No single store carries everything in your cart yet.",
    cartTotalsOnly: "Totals only for now — no checkout yet.",
    cartViewFull: "View full cart →",
    tagClip: "CLIP",
    tagOnline: "ONLINE",
    tagMember: "MEMBER",
    backToPrices: "‹ Back to prices",
    cartPageTitle: "Your Cart — {city} — Grocery Price Watch",
    savedLater: "Saved for later",
    estTotal: "Estimated total",
    checkoutSoon: "Checkout — coming soon",
    checkoutNote: "Checkout isn't live yet — this is the total so you know what you're walking into.",
    cartEmptyTitle: "Your cart is empty.",
    cartEmptyBody: "<a href=\"index.html\">&larr; Back to prices</a> and tap + Add on anything you want.",
    removeBtn: "Remove",
    saveLaterBtn: "Save for later",
    moveToCartBtn: "Move to cart",
    cartNote: "Prices are verified, one store at a time. Quantities are in standard sizes (1 lb, 12 ct, 6-pack, etc.).",
    cartSplitAcross: "across {a} + {b}",
    filterBtn: "Filters",
    filterAria: "Open filters",
    filterTitle: "Filters",
    filterSub: "Pick one or more stores or categories — tap a picked one again to remove it — or change the order.",
    filterStoresH: "Stores",
    filterAllStores: "All stores",
    filterCatsH: "Categories",
    filterAllCats: "All categories",
    filterSortH: "Sort by",
    filterSortPopularity: "Most popular",
    filterSortSavings: "Best savings",
    filterSortPrice: "Lowest price",
    filterSortAZ: "A–Z",
    filterClearAll: "Clear all",
    navH: "Pages",
    navMain: "Main page",
    navTimed: "Timed deals",
    navBest: "Best prices",
    navBasket: "Basket builder",
    navMap: "Store map",
    mapH: "🗺️ Store Map — Where To Actually Go",
    mapSub: "Every store we price in town. Tap a pin (or a store below) — 🏆 means that store has the cheapest verified price on that many items.",
    mapCheapest: "🏆 Cheapest on {n} items",
    mapDirections: "Directions",
    histH: "📈 Price History — Cheapest in Town",
    histLow: "Low", histHigh: "High", histAvg: "Avg",
    histDays: "{n} days",
    histSince: "Tracking since {d} — history builds every week.",
    histNow: "now",
    showMore: "Show more ({n} more)",
    showLess: "Show less",
    filterDrawerAria: "Filters",
    noHotDealsStore: "No hot deals at {store} right now.",
    noHotDealsStores: "No hot deals at the selected stores right now.",
    noItemsFiltered: "No items match these filters.",
    regionCalifornia: "California",
    regionOhio: "Ohio",
    zipLabel: "ZIP code",
    zipPlaceholder: "Enter your ZIP",
    zipGo: "Find my zone",
    zipFound: "Showing {zone} prices.",
    zipNotCovered: "We don't cover that ZIP yet — we're in Southern California, Fresno, San Francisco, Sacramento, Monterey & Stockton so far.",
    modalLockedSize: "Locked size: {size}",
    modalPackSize: "{size} pack",
    bestShowAll: "Show all ({n} more)",
    bestUnpricedH: "Not priced yet in this city",
    bestShowLess: "Show less",
    basketSearchPlaceholder: "Search items to add…",
    basketSearchAria: "Search basket items",
    basketGreyNote: "Greyed-out items have no verified price in this city yet.",
    basketNoMatch: "No items match that search.",
    filterDone: "Done",
    footerShort: "Checked store by store, no Instacart markups.",
    moreInfo: "More info",
    lessInfo: "Less info",
    zipInvalid: "Enter a 5-digit ZIP code.",
    zipNear: "Showing {zone} prices, closest stores to {zip} first.",
    zipNoDist: "Showing {zone} prices. We don't have distances for {zip} yet, so stores are in the usual order.",
    zipClear: "Clear ZIP",
    distMi: "{d} mi",
    distFromZip: "{d} mi from {zip}"
  },
  es: {
    langToggle: "English",
    tagline: "Todos los precios verificados. Revisados tienda por tienda, sin recargos de Instacart, sin urgencia falsa — si una oferta tiene cuenta regresiva, tiene una fecha real de vencimiento.",
    cartBtn: "🛒 Carrito",
    cartBtnAria: "Abrir tu carrito",
    closeAria: "Cerrar",
    modalAria: "Precios del artículo",
    drawerAria: "Tu carrito",
    drawerTitle: "🛒 Tu carrito",
    hotDealsH: "🔥 Ofertas buenísimas",
    hotDealsSub: "Los ahorros reales más grandes ahora mismo — el precio verificado más barato vs. la tienda más cara del mismo artículo. No necesitas cupones a menos que lo diga.",
    timedDealsH: "⏳ Ofertas por tiempo limitado — Se acaban cuando se acaba el reloj",
    timedDealsSub: "Cada oferta de abajo tiene una fecha real de vencimiento. Cuando el temporizador llega a cero, la oferta se acabó — sin extensiones, sin juegos de \"hasta agotar existencias\".",
    bestPricesH: "🏆 Mejores precios — Cada producto a su precio más bajo",
    bestPricesSub: "Primero lo que más compra la gente — huevos, leche, pollo, carne molida, bistec, plátanos — cada uno al precio verificado más barato de la ciudad. Toca cualquier tarjeta para comparar todas las tiendas.",
    pricesH: "💰 Mejores precios — cada artículo, su tienda más barata",
    searchPlaceholder: "Buscar artículos — prueba huevos, pollo, Coca-Cola…",
    searchAria: "Buscar artículos",
    searchClearAria: "Borrar búsqueda",
    viewAd: "📰 Vista de anuncio",
    viewTable: "📋 Vista de tabla",
    basketH: "🧺 Arma tu canasta — ¿Dónde te conviene comprar?",
    basketSub: "Toca los artículos de tu lista. Los sumamos en cada tienda, te mostramos la parada única más barata — y la división más barata entre dos tiendas, si dividir te ahorra dinero de verdad.",
    uploadH: "📸 ¿Encontraste una oferta? Súbela.",
    uploadSub: "Tómale una foto a la etiqueta del estante o a tu recibo y envíala. Cada envío necesita tres cosas: la foto, la ubicación de la tienda y cuándo lo viste.",
    uploadP1: "Envíalo por correo a <a href=\"mailto:museagent69@gmail.com?subject=Grocery%20Price%20Watch%20—%20deal%20upload\">museagent69@gmail.com</a> con la foto adjunta, o mándanoslo aquí en el chat.",
    uploadP2: "Qué incluir: <strong>1)</strong> foto de la etiqueta del estante o del recibo &nbsp; <strong>2)</strong> nombre de la tienda + dirección &nbsp; <strong>3)</strong> fecha + hora en que lo viste.",
    uploadP3: "Cómo llega al sitio: lo aprobamos nosotros — o se publica automáticamente cuando <strong>3 personas diferentes</strong> reportan la misma oferta dentro de 48 horas. Una oferta vence a menos que alguien la vuelva a confirmar, así los precios viejos mueren solos.",
    footerP1: "<strong>Grocery Price Watch</strong> — ahora en California y Ohio.",
    footerP2: "Los precios se revisan tienda por tienda, varias veces por semana — los anuncios semanales se actualizan la mañana en que salen. Si un precio está mal, es porque la tienda lo cambió — avísanos y lo corregimos.",
    footerP3: "Las tiendas de membresía (Costco, Sam's Club) requieren membresía. Los precios en línea pueden diferir de los precios en tienda. Siempre revisa la etiqueta del estante.",
    searchCountOne: "{n} artículo coincide con “{q}”",
    searchCountMany: "{n} artículos coinciden con “{q}”",
    searchNoMatch: "Ningún artículo coincide con “{q}” — prueba otra palabra.",
    noMatchGeneric: "Ningún artículo coincide con tu búsqueda — prueba otra palabra.",
    addAdd: "+ Añadir",
    addToCart: "+ Añadir al carrito",
    addToCartCheapest: "+ Añadir al carrito — más barato en {store}",
    qtyInCart: "{n} en el carrito",
    qtyLess: "Uno menos",
    qtyMore: "Uno más",
    countdownEnded: "Terminado",
    countdownPrefix: "termina en ",
    clockLeft: "restantes",
    noPricesYet: "Aún no hay precios verificados en esta ciudad — las revisiones están en curso.",
    noSpreadYet: "Una tienda en esta zona por ahora, así que no hay precios para comparar. Las ofertas de esta semana están en Ofertas por tiempo limitado.",
    savePct: "AHORRA {n}%",
    lastVerified: "Verificado por última vez el {d}",
    atStore: "en {store}",
    tapHint: "Toca para comparar todas las tiendas ›",
    noTimedDeals: "No hay ofertas por tiempo limitado ahora.",
    dealMonthly: "Oferta mensual",
    dealDaily: "Oferta diaria",
    dealWeekly: "Oferta semanal",
    seeAd: "Ver el anuncio",
    cheaperAt: "Más barato: {price} en {store}",
    verifiedOn: "Verificado el {d}",
    verifiedShort: "verificado el {d}",
    notPricedYet: "Aún sin precio",
    tableItem: "Artículo",
    tableNoteAll: "Los {n} artículos tienen precios verificados — más tiendas se verificarán a medida que lleguen los datos. ",
    tableNoteSome: "{n} de {m} artículos tienen precios verificados hasta ahora — el resto se verificarán a medida que lleguen los datos. ",
    basketEmpty: "Toca los artículos de la izquierda para armar tu canasta.",
    basketOne: "{n} artículo",
    basketMany: "{n} artículos",
    basketUnit: "1 unidad del tamaño estándar de cada artículo",
    basketItemsWord: "artículos",
    basketPartial: " — parcial",
    basketCheapestStop: " · la parada más barata",
    basketNoSingle: "Ninguna tienda tiene todo lo de tu lista todavía — la división de abajo es la mejor opción.",
    basketSplit: "Divídelo:",
    basketSplitAcross: "en dos paradas",
    basketSaves: "— ahorra {s} vs. una tienda",
    basketOneStopPrefix: "Una sola parada gana esta vez — ",
    basketAt: "en {total}",
    basketPriced: "{n} de {m} con precio",
    basketMissing: "faltan: {items}",
    basketNoCover: "Ningún viaje de una o dos tiendas cubre toda tu lista todavía.",
    basketTwoStopsCover: "Dos paradas cubren toda tu lista",
    basketTwoStopsSave: "Dos paradas ahorran {s} vs. la canasta de una tienda más barata",
    basketTie: "Una parada sale igual de barata — sáltate el segundo viaje.",
    basketSubtotal: "Subtotal",
    basketCombined: "Total combinado",
    offerMember: "Incluir precios de miembro",
    offerClip: "Incluir cupones que hay que activar",
    offerNote: "Los precios que desactivas cuentan como faltantes en esa tienda.",
    locationChange: "Cambiar ubicación",
    locationBtn: "📍 {city} ▾",
    modalStoreOne: "{n} tienda con precio",
    modalStoresMany: "{n} tiendas con precio",
    modalBestPer: "★ Mejor por {u}: ",
    modalBestPerOz: "Mejor por onza: ",
    modalLowestTotal: "💰 Total más bajo: ",
    modalTotalWord: "en total",
    sortBestPer: "Mejor por {u}",
    sortLowestTotal: "Total más bajo",
    modalCheapestPer: "★ Más barato por {u}",
    modalLowestTag: "💰 Total más bajo",
    memberOnly: " · solo para miembros",
    cartEmptySub: "Nada por aquí todavía — toca + Añadir en cualquier artículo.",
    cartSubOne: "{n} artículo · {city} · las cantidades son en tamaños estándar",
    cartSubMany: "{n} artículos · {city} · las cantidades son en tamaños estándar",
    cartMixTotal: "Total mixto más barato",
    cartMixNote: "Mixto = cada artículo en la tienda que elegiste arriba (la más barata por defecto).",
    cartNoSingle: "Ninguna tienda tiene todo lo de tu carrito todavía.",
    cartTotalsOnly: "Solo totales por ahora — aún no hay pago.",
    cartViewFull: "Ver carrito completo →",
    tagClip: "CUPÓN",
    tagOnline: "EN LÍNEA",
    tagMember: "MIEMBRO",
    backToPrices: "‹ Volver a los precios",
    cartPageTitle: "Tu carrito — {city} — Grocery Price Watch",
    savedLater: "Guardado para después",
    estTotal: "Total estimado",
    checkoutSoon: "Pagar — próximamente",
    checkoutNote: "El pago aún no está disponible — este es el total para que sepas con qué te vas a encontrar.",
    cartEmptyTitle: "Tu carrito está vacío.",
    cartEmptyBody: "<a href=\"index.html\">&larr; Volver a los precios</a> y toca + Añadir en lo que quieras.",
    removeBtn: "Quitar",
    saveLaterBtn: "Guardar para después",
    moveToCartBtn: "Mover al carrito",
    cartNote: "Los precios se verifican, una tienda a la vez. Las cantidades son en tamaños estándar (1 lb, 12 uds., paquete de 6, etc.).",
    cartSplitAcross: "en {a} + {b}",
    filterBtn: "Filtros",
    filterAria: "Abrir filtros",
    filterTitle: "Filtros",
    filterSub: "Elige una o más tiendas o categorías — toca de nuevo una elegida para quitarla — o cambia el orden.",
    filterStoresH: "Tiendas",
    filterAllStores: "Todas las tiendas",
    filterCatsH: "Categorías",
    filterAllCats: "Todas las categorías",
    filterSortH: "Ordenar por",
    filterSortPopularity: "Más populares",
    filterSortSavings: "Mayor ahorro",
    filterSortPrice: "Precio más bajo",
    filterSortAZ: "A–Z",
    filterClearAll: "Borrar todo",
    navH: "Páginas",
    navMain: "Página principal",
    navTimed: "Ofertas por tiempo limitado",
    navBest: "Mejores precios",
    navBasket: "Arma tu canasta",
    navMap: "Mapa de tiendas",
    mapH: "🗺️ Mapa de tiendas — A dónde ir de verdad",
    mapSub: "Cada tienda que revisamos en la ciudad. Toca un pin (o una tienda abajo) — 🏆 significa que esa tienda tiene el precio verificado más barato en esa cantidad de productos.",
    mapCheapest: "🏆 El más barato en {n} productos",
    mapDirections: "Cómo llegar",
    histH: "📈 Historial de precios — El más barato",
    histLow: "Mín", histHigh: "Máx", histAvg: "Prom",
    histDays: "{n} días",
    histSince: "Registrando desde el {d} — el historial crece cada semana.",
    histNow: "hoy",
    showMore: "Ver más ({n} más)",
    showLess: "Ver menos",
    filterDrawerAria: "Filtros",
    noHotDealsStore: "No hay ofertas buenísimas en {store} ahora mismo.",
    noHotDealsStores: "No hay ofertas buenísimas en las tiendas seleccionadas ahora mismo.",
    noItemsFiltered: "Ningún artículo coincide con estos filtros.",
    regionCalifornia: "California",
    regionOhio: "Ohio",
    zipLabel: "Código postal",
    zipPlaceholder: "Escribe tu código postal",
    zipGo: "Buscar mi zona",
    zipFound: "Mostrando precios de {zone}.",
    zipNotCovered: "Aún no cubrimos ese código postal — estamos en el sur de California, Fresno, San Francisco, Sacramento, Monterey y Stockton por ahora.",
    modalLockedSize: "Tamaño estándar: {size}",
    modalPackSize: "Paquete de {size}",
    bestShowAll: "Ver todo ({n} más)",
    bestUnpricedH: "Aún sin precio en esta ciudad",
    bestShowLess: "Ver menos",
    basketSearchPlaceholder: "Buscar artículos para agregar…",
    basketSearchAria: "Buscar artículos de la canasta",
    basketGreyNote: "Los artículos en gris aún no tienen precio verificado en esta ciudad.",
    basketNoMatch: "Ningún artículo coincide con esa búsqueda.",
    filterDone: "Listo",
    footerShort: "Revisados tienda por tienda, sin recargos de Instacart.",
    moreInfo: "Más información",
    lessInfo: "Menos información",
    zipInvalid: "Escribe un código postal de 5 dígitos.",
    zipNear: "Mostrando precios de {zone}, tiendas más cercanas a {zip} primero.",
    zipNoDist: "Mostrando precios de {zone}. Aún no tenemos distancias para {zip}, así que las tiendas están en el orden habitual.",
    zipClear: "Borrar código postal",
    distMi: "{d} mi",
    distFromZip: "{d} mi de {zip}"
  }
};

var CAT_ES = {
  "Staples": "Básicos",
  "Produce": "Frutas y verduras",
  "Meat": "Carnes",
  "Dairy": "Lácteos",
  "Bread": "Pan",
  "Pantry": "Despensa",
  "Frozen": "Congelados",
  "Drinks": "Bebidas",
  "Seafood": "Mariscos",
  "Snacks": "Botanas"
};

var UNIT_ES = {
  "egg": "huevo",
  "gal": "gal",
  "pack": "paq.",
  "bottle": "botella",
  "oz": "oz",
  "pint": "pinta",
  "tortilla": "tortilla",
  "lb": "lb",
  "head": "cabeza",
  "bag": "bolsa",
  "each": "c/u",
  "box": "caja",
  "can": "lata",
  "jar": "frasco",
  "loaf": "pan",
  "kit": "kit",
  "pizza": "pizza",
  "tub": "tina"
};

/* Render-time only: the stored size string is never changed (unitDivisor
   parses it), so sizeText() translates the WORDS at display time instead.
   Phrases first (longest first), then single words — all with word
   boundaries, so brand names (Guerrero, Mission, Skippy, Romero's) and
   units (oz, lb, fl oz) are never touched. Numbers and "×" pass through. */
var SIZE_WORDS = [
  ["whole hot chicken", "pollo entero caliente"],
  ["snack bags", "bolsas de botana"],
  ["twin pack", "paquete doble"],
  ["family size", "tamaño familiar"],
  ["whole grain", "grano entero"],
  ["white corn", "maíz blanco"],
  ["small fajita", "fajita pequeña"],
  ["soft taco", "taco suave"],
  ["king size", "tamaño king"],
  ["large bag", "bolsa grande"],
  ["large box", "caja grande"],
  ["bulk bag", "bolsa a granel"],
  ["bulk box", "caja a granel"],
  ["bulk pack", "paquete a granel"],
  ["per tortilla", "por tortilla"],
  ["per lb", "por lb"],
  ["quarters", "cuartos"],
  ["chicken", "pollo"],
  ["precut", "precortado"],
  ["organic", "orgánico"],
  ["family", "familiar"],
  ["slices", "rebanadas"],
  ["sticks", "barras"],
  ["bricks", "bloques"],
  ["brick", "bloque"],
  ["heads", "cabezas"],
  ["head", "cabeza"],
  ["fresh", "fresco"],
  ["whole", "entero"],
  ["hot", "caliente"],
  ["loaf", "pan"],
  ["pint", "pinta"],
  ["bags", "bolsas"],
  ["bag", "bolsa"],
  ["pouch", "bolsa"],
  ["snack", "botana"],
  ["dozen", "docena"],
  ["count", "uds."],
  ["each", "c/u"],
  ["bulk", "a granel"],
  ["pack", "paquete"],
  ["pkg", "paq."],
  ["can", "lata"],
  ["jar", "frasco"],
  ["box", "caja"],
  ["doz", "doc."],
  ["ct", "uds."],
  ["pk", "paq."]
];

var CYCLE_ES = {
  "Wed–Tue": "mié–mar",
  "Thu–Wed": "jue–mié",
  "Sun–Sat": "dom–sáb",
  "Weekly ad": "Anuncio semanal",
  "Monthly": "Mensual",
  "Monthly coupon book": "Libro de cupones mensual",
  "No weekly ad — rollbacks just end": "Sin anuncio semanal — las ofertas terminan",
  "No weekly ad — Prime deals": "Sin anuncio semanal — ofertas Prime",
  "No weekly ad — specials in store": "Sin anuncio semanal — especiales en tienda"
};

function t(key) {
  var d = GPW_I18N[GPW_LANG] || GPW_I18N.en;
  var s = d[key];
  if (s == null) s = GPW_I18N.en[key];
  return s == null ? key : s;
}

function tf(key, vars) {
  var s = t(key);
  if (vars) {
    for (var k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  }
  return s;
}

/* Spanish item names, keyed by id, built from data.js (single source). */
var ITEM_ES = {};
try {
  (GPW_BAKERSFIELD.items || []).forEach(function (it) {
    if (it.es) ITEM_ES[it.id] = { name: it.es, akaEs: it.akaEs || "" };
  });
} catch (e) {}

function itemName(item) {
  if (GPW_LANG === "es" && item && ITEM_ES[item.id]) return ITEM_ES[item.id].name;
  return item ? item.name : "";
}

function itemAkaEs(item) {
  return (item && ITEM_ES[item.id]) ? ITEM_ES[item.id].akaEs : "";
}

function catName(cat) {
  return GPW_LANG === "es" ? (CAT_ES[cat] || cat) : cat;
}

function unitLabelFor(u) {
  return GPW_LANG === "es" ? (UNIT_ES[u] || u) : u;
}

function sizeText(s) {
  if (GPW_LANG !== "es" || !s) return s;
  var out = s;
  // "20oz" / "14.5oz" / "16oz" -> "20 oz" / "14.5 oz" / "16 oz" first,
  // so the word rules below see a clean token.
  out = out.replace(/(\d)(oz|lb|ct|pk)\b/gi, "$1 $2");
  // "4-pack" / "8-pack" -> "paquete de 4" / "paquete de 8" (not "4-paquete").
  out = out.replace(/(\d+)-pack\b/gi, "paquete de $1");
  for (var i = 0; i < SIZE_WORDS.length; i++) {
    var from = SIZE_WORDS[i][0], to = SIZE_WORDS[i][1];
    out = out.replace(new RegExp("\\b" + from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), to);
  }
  return out;
}

/* Deal qty strings ("Buy 2", "Limit 6", "No limit shown", ...) are data
   values, so they translate at render time too. Compound forms first. */
function qtyText(q) {
  if (GPW_LANG !== "es" || !q) return q;
  var out = q;
  out = out.replace(/No limit shown/gi, "Sin límite indicado");
  out = out.replace(/Unlimited/gi, "Sin límite");
  out = out.replace(/Buy (\d+) \(BOGO\)/gi, "Compra $1 (BOGO)");
  out = out.replace(/Buy (\d+) · Limit (\d+) offers\/household/gi, "Compra $1 · Límite de $2 ofertas por hogar");
  out = out.replace(/Buy (\d+) Get (\d+) Free/gi, "Compra $1 y llévate $2 gratis");
  out = out.replace(/Buy (\d+) for \$(\d+)/gi, "Compra $1 por $$$2");
  out = out.replace(/Buy (\d+)\+ Pick 4 items/gi, "Compra $1+ artículos Pick 4");
  out = out.replace(/Buy (\d+)/gi, "Compra $1");
  out = out.replace(/Limit (\d+)/gi, "Límite de $1");
  return out;
}

/* California ZIP -> zone dataset. Only the TESTED ZIPs' 3-digit prefixes,
   plus 936 (Fresno County, same metro as tested 93704). Anything else is
   NOT covered — never guess a zone. Shared by app.js and cart.js. */
var GPW_ZIP_PREFIXES = {
  // Zone A — Southern California (Bakersfield dataset): 900 LA, 921 San
  // Diego, 922 Palm Springs, 925 Riverside, 928 Orange, 930 Ventura,
  // 931 Santa Barbara, 933 Bakersfield, 934 San Luis Obispo.
  "921": "bakersfield", "922": "bakersfield",
  "925": "bakersfield", "928": "bakersfield", "930": "bakersfield",
  "931": "bakersfield", "933": "bakersfield", "934": "bakersfield",
  // Zone B — Fresno (Vons): 937 tested, 936 Fresno County.
  "936": "ca_fresno", "937": "ca_fresno",
  // Zone C — San Francisco (Safeway): 941 tested.
  "941": "ca_sf",
  // Zone D — Sacramento (Safeway): 958 tested; Monterey 939 uses the
  // Sacramento ad (same prices on the checked basket).
  "939": "ca_sacramento", "958": "ca_sacramento",
  // Zone D check — Stockton (Safeway): 952 tested; its own dataset
  // (apples $0.99/lb vs $1.49 in Sacramento).
  "952": "ca_stockton",
  // Los Angeles (LA-lite anchors, Dec 30 2026): 900-905/907/908 core,
  // 910-912 Pasadena/Glendale, 913-916 Valley, 917/918 SGV.
  "900": "ca_losangeles", "901": "ca_losangeles", "902": "ca_losangeles",
  "903": "ca_losangeles", "904": "ca_losangeles", "905": "ca_losangeles",
  "907": "ca_losangeles", "908": "ca_losangeles", "910": "ca_losangeles",
  "911": "ca_losangeles", "912": "ca_losangeles", "913": "ca_losangeles",
  "914": "ca_losangeles", "915": "ca_losangeles", "916": "ca_losangeles",
  "917": "ca_losangeles", "918": "ca_losangeles",
};
function resolveZip(zip) {
  const digits = String(zip || "").replace(/\D/g, "");
  if (digits.length !== 5) return null;
  return GPW_ZIP_PREFIXES[digits.slice(0, 3)] || null;
}

/* Bakersfield ZIP5 centroids (OpenStreetMap/Nominatim postalcode lookup,
   Dec 9 2026) — straight-line distance only, never driving distance.
   Only these ZIPs get distances; any other 933xx shows the city in the
   usual order with an honest note. */
var GPW_ZIP_CENTROIDS = {
  "93301": [35.37884, -119.02602], "93304": [35.34131, -119.03060],
  "93305": [35.40150, -118.99326], "93306": [35.38655, -118.92916],
  "93307": [35.32670, -118.96831], "93308": [35.41299, -119.08171],
  "93309": [35.34555, -119.05873], "93311": [35.32698, -119.11458],
  "93312": [35.40736, -119.11953], "93313": [35.30102, -119.06939],
  "93314": [35.35907, -119.15493]
};
var GPW_ZIP = null;
try { GPW_ZIP = localStorage.getItem("gpw-zip") || null; } catch (e) {}
if (GPW_ZIP && !GPW_ZIP_CENTROIDS[GPW_ZIP]) GPW_ZIP = null;
function setGpwZip(zip) {
  GPW_ZIP = (zip && GPW_ZIP_CENTROIDS[zip]) ? zip : null;
  try {
    if (GPW_ZIP) localStorage.setItem("gpw-zip", GPW_ZIP);
    else localStorage.removeItem("gpw-zip");
  } catch (e) {}
}
function zipCentroid(zip) { return GPW_ZIP_CENTROIDS[zip] || null; }
/* Miles from the saved ZIP centroid to a store, or null when no ZIP is
   set / the store has no coordinates. */
function storeDistanceMi(store) {
  const c = GPW_ZIP && GPW_ZIP_CENTROIDS[GPW_ZIP];
  if (!c || !store || store.lat == null || store.lng == null) return null;
  const R = 3958.8, rad = Math.PI / 180;
  const dLat = (store.lat - c[0]) * rad, dLng = (store.lng - c[1]) * rad;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(c[0] * rad) * Math.cos(store.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function distText(store) {
  const d = storeDistanceMi(store);
  return d == null ? "" : tf("distMi", { d: d.toFixed(1) });
}
/* Closest-first copy of a store list when a ZIP is set; original order
   otherwise. Never hides far stores. */
function sortByDistance(stores) {
  if (!GPW_ZIP) return stores.slice();
  return stores.slice().sort((a, b) =>
    (storeDistanceMi(a) ?? 1e9) - (storeDistanceMi(b) ?? 1e9));
}

function cycleText(c) {
  return GPW_LANG === "es" ? (CYCLE_ES[c] || c) : c;
}

function metaText(meta, key) {
  if (GPW_LANG === "es" && meta && meta[key + "Es"]) return meta[key + "Es"];
  return meta ? meta[key] : "";
}

function dealTitle(d) {
  return (GPW_LANG === "es" && d.titleEs) ? d.titleEs : d.title;
}

function dealTerms(d) {
  return (GPW_LANG === "es" && d.termsEs) ? d.termsEs : d.terms;
}

function tagText(kind) {
  if (GPW_LANG !== "es") return kind.toUpperCase();
  if (kind === "clip") return "CUPÓN";
  if (kind === "online") return "EN LÍNEA";
  return "MIEMBRO";
}

function setLang(lang) {
  GPW_LANG = (lang === "es") ? "es" : "en";
  try { localStorage.setItem("gpw-lang", GPW_LANG); } catch (e) {}
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = GPW_LANG;
  }
  if (typeof applyStaticStrings === "function") applyStaticStrings();
  if (typeof switchCity === "function" && typeof CITY !== "undefined") switchCity(CITY);
  else if (typeof renderPage === "function") renderPage();
  try {
    if (typeof renderItemDetail === "function" && typeof modalItemId !== "undefined" && modalItemId) {
      var m = document.getElementById("item-modal");
      if (m && !m.hidden) renderItemDetail();
    }
  } catch (e) {}
}

try {
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.lang = GPW_LANG;
  }
} catch (e) {}
