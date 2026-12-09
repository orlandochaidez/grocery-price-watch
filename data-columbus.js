// Grocery Price Watch — Columbus (Easton) seed data
// Same 64 items as Bakersfield. Prices start empty (null = not priced yet)
// and fill in from: Kroger API (free, official) + Walmart connector (ZIP 43219)
// + Giant Eagle / Meijer / Target / Costco / Sam's / Whole Foods online checks (Nov 29).
// Aldi still unpriced — aldi.us would not switch stores without a sign-in.
// Store anchors (verified Nov 29, 2026): Kroger E Broad Whitehall, 3675 E Broad St
// (locationId 01600897 — nearest Kroger to Easton, ~0.9 mi, confirmed by the Kroger API) ·
// Giant Eagle 2900 Stelzer Rd · Meijer 5050 Hamilton Rd · Walmart #2098
// 3900 Morse Rd · Target 4199 Morse Crossing · Costco 3888 Stelzer Rd ·
// Sam's Club 3950 Morse Rd · Aldi 5531 N Hamilton Rd.
// Polaris-area spot-check (Nov 29, 15 items each): Target Polaris #1236, 1485 Polaris Pkwy ·
// Walmart #2725, 8659 Columbus Pike, Lewis Center · Meijer #143, 8870 Columbus Pike,
// Lewis Center · Giant Eagle Westerville Market District #6507, 650 N State St ·
// Kroger Polaris 016/00839, 1177 Polaris Pkwy.

const GPW_COLUMBUS = {
  meta: {
    city: "Columbus (Easton), OH",
    kicker: "COLUMBUS (EASTON), OHIO",
    updated: "2026-12-03",
    updatedLabel: "All 64 items priced Nov 29, 2026 at 9 of 9 Easton stores, plus 5 Polaris-area stores spot-checked on 15 items (12–15 priced each) — Kroger 64, Walmart 63, Target 55, Meijer 53, Giant Eagle 51, Sam's 45, Whole Foods 36, Costco 28, Aldi 51 (priced Nov 30); Marc's Henderson Rd ad Dec 2–8 added Dec 1 (food deals only); 87 more items added Dec 2 (151 total — new items unpriced until Hank's monthly sweep lands); Kroger E Broad ad Dec 2–8 added Dec 3 (87 food deals + 9 shelf changes; clock rolled to Dec 8)",
    updatedLabelEs: "Los 64 artículos con precio el 29 de nov. de 2026 en las 9 tiendas de Easton, más 5 tiendas del área de Polaris revisadas en 15 artículos (12–15 con precio cada una) — Kroger 64, Walmart 63, Target 55, Meijer 53, Giant Eagle 51, Sam's 45, Whole Foods 36, Costco 28, Aldi 51 (con precio el 30 de nov.); anuncio de Marc's Henderson Rd del 2–8 de dic. añadido el 1 de dic. (solo comida); 87 artículos más añadidos el 2 de dic. (151 en total — los artículos nuevos no tienen precio hasta el próximo chequeo mensual); anuncio de Kroger E Broad del 2–8 de dic. añadido el 3 de dic. (87 ofertas de comida + 9 cambios de precio; reloj hasta el 8 de dic.)",
    // Kroger ads run Wed–Tue, so the rollover is Tue 11:59pm ET.
    adRollover: "2026-12-08T23:59:00-05:00",
    adRolloverLabel: "⏰ DEAL CLOCK — KROGER AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE KROGER",
    clockSub: "Kroger's new weekly ad runs Dec 2–8 — 87 food deals at E Broad Whitehall, including 4 three-day deals Dec 5–7.",
    clockSubEs: "El nuevo anuncio semanal de Kroger es del 2–8 de dic. — 87 ofertas de comida en E Broad Whitehall, incluyendo 4 ofertas de tres días del 5–7 de dic.",
    pricesSub: "Ad view shows the best deals first, like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 15 stores side by side (9 Easton + 5 Polaris-area + Marc's Henderson Rd; Polaris stores spot-checked on 15 items, 12–15 priced each; Marc's priced on 13); blue = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra primero las mejores ofertas, como un anuncio semanal — foto, precio más barato en grande, toca cualquier tarjeta para comparar todas las tiendas. La vista de tabla tiene las 15 tiendas lado a lado (9 de Easton + 5 del área de Polaris + Marc's Henderson Rd; las tiendas de Polaris revisadas en 15 artículos, 12–15 con precio cada una; Marc's con precio en 13); azul = precio verificado más barato de ese artículo. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. <span class=\"tag tag-online\">EN LÍNEA</span> significa solo en línea — el precio en tienda puede ser diferente. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Kroger (free official API), Giant Eagle, Meijer, Walmart, Target, Costco, Sam's Club and Whole Foods are priced as of Nov 29. Kroger is the Easton-area anchor, 3675 E Broad St, Whitehall — the nearest Kroger to Easton, confirmed by the API. Giant Eagle is 2900 Stelzer Rd, Meijer is 5050 Hamilton Rd, Walmart #2098 is 3900 Morse Rd, Target is 4199 Morse Crossing, Costco is 3888 Stelzer Rd, Sam's Club is 3950 Morse Rd, Whole Foods is 4100 Easton Gateway Dr, Aldi is 5531 N Hamilton Rd (priced Nov 30, 51 items). Online prices can differ from in-store prices. Meijer items pork chops through rice are first-pass captures — meijer.com blocked the re-check. Kroger’s 8 meat & seafood prices are now priced at the E Broad anchor (3675 E Broad St, Whitehall) via Scavio, Nov 30. Polaris-area stores were spot-checked Nov 29 on 15 items each: Target Polaris 1485 Polaris Pkwy, Walmart Lewis Center 8659 Columbus Pike, Meijer Lewis Center 8870 Columbus Pike, Giant Eagle Westerville 650 N State St, Kroger Polaris 1177 Polaris Pkwy. Prices run basically the same chain-wide — the only real diffs: Meijer Lewis Center milk $2.39 vs $2.74, Walmart Lewis Center milk $2.54 vs $2.94, Kroger Polaris milk $2.39 vs $2.89, Walmart Lewis Center ground beef $4.73/lb (4 lb tray) vs $4.99. Marc's is 1828 W Henderson Rd, Columbus (Upper Arlington) — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Kroger (API oficial gratuita), Giant Eagle, Meijer, Walmart, Target, Costco, Sam's Club y Whole Foods tienen precio al 29 de nov. Kroger es la tienda ancla del área de Easton, 3675 E Broad St, Whitehall — el Kroger más cercano a Easton, confirmado por la API. Giant Eagle está en 2900 Stelzer Rd, Meijer en 5050 Hamilton Rd, Walmart #2098 en 3900 Morse Rd, Target en 4199 Morse Crossing, Costco en 3888 Stelzer Rd, Sam's Club en 3950 Morse Rd, Whole Foods en 4100 Easton Gateway Dr, Aldi en 5531 N Hamilton Rd (con precio desde el 30 de nov., 51 artículos). Los precios en línea pueden diferir de los precios en tienda. Los artículos de Meijer desde chuletas de puerco hasta arroz son capturas de primera pasada — meijer.com bloqueó la segunda revisión. Los 8 precios de carne y mariscos de Kroger ahora tienen precio en la tienda ancla de E Broad (3675 E Broad St, Whitehall) vía Scavio, el 30 de nov. Las tiendas del área de Polaris se revisaron el 29 de nov. en 15 artículos cada una: Target Polaris 1485 Polaris Pkwy, Walmart Lewis Center 8659 Columbus Pike, Meijer Lewis Center 8870 Columbus Pike, Giant Eagle Westerville 650 N State St, Kroger Polaris 1177 Polaris Pkwy. Los precios son básicamente iguales en toda la cadena — las únicas diferencias reales: leche en Meijer Lewis Center $2.39 vs $2.74, leche en Walmart Lewis Center $2.54 vs $2.94, leche en Kroger Polaris $2.39 vs $2.89, carne molida en Walmart Lewis Center $4.73/lb (bandeja de 4 lb) vs $4.99. Marc's está en 1828 W Henderson Rd, Columbus (Upper Arlington) — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "kroger",     name: "Kroger",      address: "3675 E Broad St, Whitehall", lat: 39.97294, lng: -82.90401,    source: "Kroger API",         cycle: "Wed–Tue",             member: false },
    { id: "krogerpolaris", name: "Kroger (Polaris)", address: "1177 Polaris Pkwy", lat: 40.14026, lng: -82.99065, source: "kroger.com", cycle: "Wed–Tue", member: false },
    { id: "gianteagle", name: "Giant Eagle", address: "2900 Stelzer Rd", lat: 40.03208, lng: -82.90814,    source: "gianteagle.com",     cycle: "Thu–Wed",             member: false },
    { id: "gewesterville", name: "Giant Eagle (Westerville)", address: "650 N State St, Westerville", lat: 40.14291, lng: -82.92398, source: "gianteagle.com", cycle: "Thu–Wed", member: false },
    { id: "meijer",     name: "Meijer",      address: "5050 Hamilton Rd", lat: 40.06085, lng: -82.86012,   source: "meijer.com",         cycle: "Sun–Sat",             member: false },
    { id: "meijerlewis", name: "Meijer (Lewis Center)", address: "8870 Columbus Pike, Lewis Center", lat: 40.16099, lng: -83.02279, source: "meijer.com", cycle: "Sun–Sat", member: false },
    { id: "walmart",    name: "Walmart",     address: "3900 Morse Rd", lat: 40.06052, lng: -82.91315,      source: "walmart.com pickup", cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "walmartlewis", name: "Walmart (Lewis Center)", address: "8659 Columbus Pike, Lewis Center", lat: 40.16501, lng: -83.01586, source: "walmart.com pickup", cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "target",     name: "Target",      address: "4199 Morse Crossing", lat: 40.05665, lng: -82.92138, source: "target.com pickup", cycle: "Sun–Sat",             member: false },
    { id: "targetpolaris", name: "Target (Polaris)", address: "1485 Polaris Pkwy", lat: 40.13828, lng: -82.97899, source: "target.com pickup", cycle: "Sun–Sat", member: false },
    { id: "costco",     name: "Costco",      address: "3888 Stelzer Rd", lat: 40.05350, lng: -82.90828,    source: "costco.com online",  cycle: "Monthly coupon book", member: true },
    { id: "sams",       name: "Sam's Club",  address: "3950 Morse Rd", lat: 40.06051, lng: -82.91138,      source: "samsclub.com",       cycle: "Monthly",             member: true },
    { id: "wholefoods", name: "Whole Foods", address: "4100 Easton Gateway Dr", lat: 40.05701, lng: -82.90957, source: "wholefoodsmarket.com", cycle: "No weekly ad — Prime deals", member: false },
    { id: "aldi",       name: "Aldi",        address: "5531 N Hamilton Rd", lat: 40.06949, lng: -82.86401, source: "aldi.us",            cycle: "Wed–Tue",             member: false },
    { id: "marcs",      name: "Marc's",       address: "1828 W Henderson Rd, Columbus", lat: 40.05421, lng: -83.06816,   source: "marcs.com",         cycle: "Wed–Tue",           member: false },
    { id: "krogerworth", name: "Kroger (Worthington)", address: "60 Worthington Mall, Worthington", lat: 40.10832, lng: -83.01913, source: "kroger.com", cycle: "Wed–Tue", member: false },
    { id: "freshthyme", name: "Fresh Thyme", address: "933 N High St, Worthington", lat: 40.09356, lng: -83.01790, source: "freshthyme.com", cycle: "Wed–Tue", member: false },
    { id: "aldinhigh",  name: "Aldi (N High St)", address: "5455 N High St, Columbus", lat: 40.07423, lng: -83.01944, source: "aldi.us", cycle: "Wed–Tue", member: false },
    { id: "genhigh",    name: "Giant Eagle (N High St)", address: "2801 N High St, Columbus", lat: 40.01949, lng: -83.01279, source: "gianteagle.com", cycle: "Thu–Wed", member: false }
  ],

  // size = the ONE locked standard size per item. unit = what the unit price divides by.
  // unitLabel is what the unit price reads as ($/egg, $/oz, $/lb...).
  items: [
    // ---- His 13 staples (17 rows) ----
    { id: "eggs12",    name: "Eggs, 12 ct", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Large-White-Eggs-12-Count_22b4f531-750e-41ed-9057-079dc022c618.62b239344db5102e607637e1048a53b9.jpeg",            cat: "Staples", size: "12 ct",        unit: 12,   unitLabel: "egg",  staple: true },
    { id: "eggs18",    name: "Eggs, 18 ct", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Grade-AA-Extra-Large-White-Eggs-18-Count_7df77bdd-5c32-48bb-8200-3f5dcd984be1.089fd70290fe2f4362fc814f7078361a.jpeg",            cat: "Staples", size: "18 ct",        unit: 18,   unitLabel: "egg",  staple: true },
    { id: "milkhalf",  name: "Milk, whole, half gal", img: "https://i5.walmartimages.com/seo/Great-Value-Milk-Whole-Vitamin-D-Half-Gallon-Plastic-Jug-64oz_52ec45c4-586d-42c0-a42c-93218631e277.ec8d19bdf634f97445cbf455eac874a8.jpeg",  cat: "Staples", size: "1/2 gal",      unit: 0.5,  unitLabel: "gal",  staple: true },
    { id: "musclemilk", img: "https://i5.walmartimages.com/seo/Muscle-Milk-26g-High-Protein-Shake-Chocolate-Ultra-Filtered-Milk-11-fl-oz-4-pack_b6774722-8734-4273-8933-c3e84a637ec9.c4314c155db5b3f8cc809d96d9860d13.jpeg", name: "Muscle Milk, choc, 4-pack", aka: "protein shake", cat: "Staples", size: "4-pack",     unit: 1,    unitLabel: "pack", staple: true },
    { id: "coke",      name: "Coca-Cola, 6-pack bottles", aka: "coke soda", img: "https://i5.walmartimages.com/seo/Coca-Cola-Classic-Soda-Pop-16-9-fl-oz-Bottles-6-Pack_00967164-5a41-45c3-a080-e41ca291c90d.49bad260c30c134dad611d4694c9354e.jpeg", cat: "Staples", size: "6 × 16.9 oz", unit: 6,  unitLabel: "bottle", staple: true },
    { id: "broccoli",  name: "Broccoli florets, precut", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Broccoli-Florets-32-oz_eedb3828-e05e-495f-b4e3-df3b23914be8.bdf3ccde776c1463361eca4bba562b0f.jpeg", cat: "Staples", size: "12 oz",     unit: 12,   unitLabel: "oz",   staple: true },
    { id: "benjerrys", name: "Ben & Jerry's, Half Baked pint", aka: "ice cream", img: "https://i5.walmartimages.com/seo/Ben-Jerry-s-Half-Baked-Chocolate-Vanilla-Ice-Cream-Kosher-Milk-Cage-Free-Eggs-1-Pint_8f1befa1-06d1-4793-afea-88f59d185cc4.138269fc826c34cba8291a8382229559.jpeg", cat: "Staples", size: "1 pint", unit: 1, unitLabel: "pint", staple: true },
    { id: "uncrust4",  name: "Uncrustables, strawberry, 4-pack", aka: "pb&j sandwich", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Peanut-Butter-Strawberry-Jam-Sandwiches-4-Count-2-Oz-Each-Frozen_165a2117-fb4f-4409-b880-464f2a6b8a45.8138b3fd2f9f95330b5d719cc2065330.jpeg", cat: "Staples", size: "4-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "uncrust8",  name: "Uncrustables, protein strawberry, 8-pack", aka: "pb&j sandwich", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Bright-Eyed-Berry-Morning-Protein-Snacks-Peanut-Butter-Strawberry-Jam-Sandwiches-Wheat-Bread-8-Count-2-8-oz-Frozen_77fe4b2b-fef7-4ac0-8f4f-054561f2f47e.ef05343b52281b3bf69b2b4bf9b51a7f.jpeg", cat: "Staples", size: "8-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "oil",       name: "Cooking oil, vegetable, 48 oz", img: "https://i5.walmartimages.com/seo/Great-Value-Vegetable-Oil-48-fl-oz_442d7376-6c1e-437a-b7ff-9a6b7b25210f.08fc3c061a0b9ee2c379f122c98484c5.jpeg", cat: "Staples", size: "48 oz", unit: 48,  unitLabel: "oz",   staple: true },
    { id: "bustelo",   name: "Cafe Bustelo brick", aka: "coffee", img: "https://i5.walmartimages.com/seo/Cafe-Bustelo-Espresso-Style-Dark-Roast-Ground-Coffee-Vacuum-Packed-10-oz-Brick_4c3fb1f7-6418-4a7f-a5d1-fe1f4f4731b0.eba0f86bcfee48952cc30ca52f971e30.jpeg",     cat: "Staples", size: "10 oz",        unit: 10,   unitLabel: "oz",   staple: true },
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", img: "https://i5.walmartimages.com/seo/Great-Value-Finely-Shredded-Sharp-Cheddar-Cheese-8-oz_3f490f17-2f67-4e06-9080-4d1c1aa9312e.783aa9b49dcdb9e518be4f97f7a4f158.jpeg", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour", img: "https://upload.wikimedia.org/wikipedia/commons/7/74/Corn_tortilla%2C_medium_flour_tortilla%2C_and_large_flour_tortilla%2C_stacked.jpg",       cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn", img: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Stacks_of_corn_tortillas_and_flour_tortillas%2C_with_the_top_one_rolled%2C_side_view_%282%29.jpg",        cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "doritos",   name: "Doritos, party size", aka: "chips", img: "https://i5.walmartimages.com/seo/Doritos-Nacho-Cheese-Tortilla-Snack-Chips-Party-Size-14-5-Ounce-Bag_e5f41929-fd15-43ec-bf70-fe0b4a554257.910461210dd12b19bad6d943cb5a8fac.jpeg",    cat: "Staples", size: "14.5 oz",      unit: 14.5, unitLabel: "oz",   staple: true },
    { id: "funyuns",   name: "Funyuns, party size", img: "https://i5.walmartimages.com/seo/Funyuns-Onion-Flavored-Rings-Original-Snacks-Party-Size-8-25-oz-Bag_c74bacae-304f-4b7f-bcd7-3a4b7638d952.558ffdb346212f946f028db96af2c6a1.jpeg",    cat: "Staples", size: "8.25 oz",      unit: 8.25, unitLabel: "oz",   staple: true },
    { id: "cookspray", name: "Cooking spray", img: "https://i5.walmartimages.com/seo/PAM-Non-Stick-Original-Cooking-Spray-6-oz_a76ce05f-fcd1-421d-98a8-d688c65cb7f0.a32232ca9104eb19b15571e4d1c7b3b1.jpeg", cat: "Staples", size: "6 oz", unit: 6, unitLabel: "oz" },
    // ---- Produce ----
    { id: "bananas",   name: "Bananas", img: "https://i5.walmartimages.com/seo/Fresh-Banana-Each_5939a6fa-a0d6-431c-88c6-b4f21608e4be.f7cd0cc487761d74c69b7731493c1581.jpeg",                cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "tomatoes",  name: "Tomatoes", img: "https://i5.walmartimages.com/seo/Fresh-Roma-Tomato-Each_ecef8a3e-ab96-445e-a16a-d639b40eb5fb.93fcc627f542f02488e5ee9d8e26f152.jpeg",               cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "onions",    name: "Yellow onions", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Yellow-Onion-Each_980c6780-7179-491e-978f-8101cdda6760.60f5a7e656c6aea9d94f732ca795dddf.jpeg",          cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "potatoes",  name: "Russet potatoes", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Russet-Potatoes-5lb-bag_39e383c7-abe5-42fa-9078-5d6d0bb5c0d4.8fc19a526bf85bd640d369c4c85a2bf2.jpeg",        cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "lettuce",   name: "Iceberg lettuce", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Shredded-Iceberg-Lettuce-8-oz-Bag-Fresh_5868cfab-7943-4911-8972-b3fb8e2c31b0.6d4417e2a83151e26c64556d92c6db1f.jpeg",        cat: "Produce", size: "1 head",  unit: 1, unitLabel: "head" },
    { id: "carrots",   name: "Baby carrots", img: "https://i5.walmartimages.com/seo/Fresh-Produce-Baby-Peeled-Carrots-1lb-Bag_617f9288-f283-4bd4-9fc3-a7b94d7921dd.42e63e092f287d858a59ae2dde00917a.jpeg",           cat: "Produce", size: "1 lb bag", unit: 1, unitLabel: "bag" },
    { id: "avocados",  name: "Avocados", img: "https://i5.walmartimages.com/seo/Fresh-Hass-Avocados-Each_af510d27-f416-4691-99fa-0943d730f8d2.8607ec56ce71993860620dc4c8ca9cd6.jpeg",               cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "peppers",   name: "Bell peppers", img: "https://i5.walmartimages.com/seo/Fresh-Color-Bell-Peppers-3-Count_0b51d605-f0eb-49d1-a834-6b93746d180c_3.4063b270d6248fae43f21774f6fe1cfa.jpeg",           cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "garlic", name: "Garlic", img: "https://i5.walmartimages.com/seo/Garlic-Bulb-Fresh-Whole-Each_a4f114d9-93ab-4d39-a8d6-9170536f57a9.f9f8e58c8e3e74894050c7c2267437e3.jpeg", cat: "Produce", size: "1 head", unit: 1, unitLabel: "head" },
    { id: "lemons", name: "Lemons", img: "https://i5.walmartimages.com/seo/Fresh-Bulk-Yellow-Lemons_f025c57c-13e1-4a1a-ac81-0695aaf2473d.7f3c9f067735c2730223c9147a646f7c.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "limes", name: "Limes", img: "https://i5.walmartimages.com/seo/Fresh-Lime-Each_12314833-2e54-4739-94a2-7db45b63109d.16ff07e3c111df9be4158853c2e505ef.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "celery", name: "Celery", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Celery-1ea-Premium-Quality-Rich-in-antioxidants_97952019-44f1-4f75-97c5-92889882a80f.0dee12d64e812ace8e79b1d7fa57695a.jpeg", cat: "Produce", size: "1 bunch", unit: 1, unitLabel: "bunch" },
    { id: "zucchini", name: "Zucchini", img: "https://i5.walmartimages.com/seo/Fresh-Zucchini-Squash-Each_a0a095ec-99b9-49b0-958a-78aae79983ed.c29ff310960450bd0bb3f01a9919f83a.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "mushrooms", name: "White mushrooms", img: "https://i5.walmartimages.com/seo/Fresh-Whole-White-Mushrooms-8-oz_b28f70b0-352f-43a0-8628-b146fbe91893.da361e057d3e643632e59d3f753b1910.jpeg", cat: "Produce", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "cabbage", name: "Green cabbage", img: "https://i5.walmartimages.com/seo/Fresh-Green-Cabbage-Each_164666b6-9c50-4505-bc1d-29f4d316f7dc.754a17269329372872578ecaef0c9d99.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "cucumbers", name: "Cucumbers", img: "https://i5.walmartimages.com/seo/Fresh-Cucumber-Each_5985ccc8-109e-411d-aca7-556ab217e1da.e3770028b0d00b3fa4e6a40c4e630ef9.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "sweetpotatoes", name: "Sweet potatoes", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Sweet-Potato_1696f72c-2214-4f16-9a53-f737b4039260.5059dac4fe3ac4097e944e7e59ac55b9.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "oranges", name: "Navel oranges", img: "https://i5.walmartimages.com/seo/Fresh-Navel-Oranges-4-lb-Bag_fde3a905-a587-489d-baf8-399c6a685b03.30b341eb36f6f629e51f36434db8015f.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "apples", name: "Gala apples", img: "https://i5.walmartimages.com/seo/Fresh-Gala-Apples-3-lb-Bag_5486f25e-8797-4f66-96c8-a74e114466da.6602476caa06b99d36fd64a1aff0b866.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "strawberries", name: "Strawberries", img: "https://i5.walmartimages.com/seo/Fresh-Strawberries-1-lb-Container_b54a64ad-e961-46cf-b60c-bc763716fb0b.a481cdfd237c5ab5438d5c9e90bead07.jpeg", cat: "Produce", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "grapes", name: "Grapes", img: "https://i5.walmartimages.com/seo/Red-Seedless-Grapes-From-California-Bag-2-25-lbs-Bag-Est_ace8729f-1c79-402e-8e32-a55c8083e4de.8adffa6c612c7353af44b587e61cec04.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    // ---- Meat ----
    { id: "chicken",   name: "Chicken breast", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Breasts-2-75-7-0-lb-Tray_4693e429-b926-4913-984c-dd29d4bdd586.780145c264e407b17e86cd4a7106731f.jpeg", cat: "Meat", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "groundbeef", name: "Ground beef, 80/20", img: "https://i5.walmartimages.com/seo/All-Natural-80-Lean-20-Fat-Ground-Beef-Chuck-1-lb-Tray_ff09eee7-7fbf-49e4-8aae-1be2b923e7de.9b1924047389d6cf9017076d1bd1954d.jpeg",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Thighs-2-75-4-0-lb-Tray_8d322aa9-8df3-4777-8ee4-7eab035867dc.8f0b38d12ee415368873227f44d30c6a.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops", img: "https://i5.walmartimages.com/seo/Pork-Loin-Chops-Boneless-Family-Pack-6-count-1-56-2-93-lb-Tray_96a572f3-a9ec-49c6-be70-cd513643827e.f06cc40e67df34a31a804592da1286e8.png",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "NY strip steak", aka: "ny strip", img: "https://i5.walmartimages.com/seo/New-York-Strip-Steak-Choice-Angus-Beef-2-per-Tray-1-25-1-90-lb_a0dcc810-0864-4b47-8cd7-bef86060f050.e40c9f7a839db6011932d240df617101.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon", img: "https://i5.walmartimages.com/seo/Great-Value-Hickory-Smoked-Bacon-16-oz_bec0a7e1-33b8-474c-b763-3be98ae6b465.c1006c76ccc807894ab50a45c2618299.jpeg",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey", img: "https://i5.walmartimages.com/seo/JENNIE-O-Fresh-Lean-Ground-Turkey-Fresh-Meat-93-Lean-7-Fat-All-Natural-16-oz-Plastic-Tray_98193c97-d3b7-4d3e-bdf2-fa63160602ef.e0d7910cd86c1478489360e8f3403f61.jpeg",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "ribeye",    name: "Ribeye steak", aka: "ribeye steak", img: "https://i5.walmartimages.com/seo/Thin-Ribeye-Steak-Choice-Angus-Beef-2-Per-Tray-0-43-1-68-lb_aa5726dc-6f85-434d-a716-9775dd56890a.d80fd414589640972ea180f6d459d4a4.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "sirloin",   name: "Sirloin steak", aka: "sirloin steak", img: "https://i5.walmartimages.com/seo/Sirloin-Tender-Steak-Choice-Angus-Beef-3-4-per-Tray-Fresh-0-6-1-62-lb_035ae12e-3e41-4fd5-9ee3-d13ab054e07f.005db02400a3f05a1afb676d859dff29.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chuckroast", name: "Chuck roast", aka: "chuck roast", img: "https://i5.walmartimages.com/seo/Chuck-Roast-Choice-Angus-Beef-Tray-Fresh-2-00-2-65-lb_c228e3a1-347e-4229-beb8-daa7d22ce8f1.bb7e51cd2465e586d41dee20e35843b2.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wings",     name: "Chicken wings", aka: "chicken wings", img: "img/chicken-wings.jpg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wholechicken", name: "Whole chicken", aka: "whole chicken", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Premium-Young-Whole-Chicken-5-0-6-5-lb_748d8fa7-a559-4880-b168-8a752e5ac769.a59168826a86878fbd3d5e8f91dbd8e3.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "rotisserie", name: "Rotisserie chicken", aka: "rotisserie chicken", img: "https://i5.walmartimages.com/seo/Hot-Freshness-Guaranteed-Traditional-Rotisserie-Whole-Chicken-2-25-lb_24492fe8-6825-4228-8f16-6615006c86c4.5c70a30e685ec453a13d5eba877529a8.jpeg", cat: "Meat", size: "1 chicken", unit: 1, unitLabel: "each" },
    { id: "porkloin", name: "Pork loin roast", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Pork-Half-Loin-Roast-Boneless-3-8-6-0-lb_2c373e74-f418-4660-91a1-73b0da58e806.8e11823de57795f8bc2cc69ab5bc1a0f.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "stewmeat", name: "Beef stew meat", img: "https://i5.walmartimages.com/seo/Beef-Stew-Meat-Tray-Family-Pack-Fresh-2-15-3-0-lb_ced6b790-0933-46cb-9cfa-71600b5e4e24.dc8e73ae719b9f406538a256970148ff.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "deliham", name: "Sliced deli ham", img: "https://i5.walmartimages.com/seo/Prima-Della-Black-Forest-Ham-Pre-Sliced_ceb15dde-d74a-41c1-9c53-acc40594bc9f.c1b4654d80cc7ce36c7a8505ea00ecc6.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "groundpork", name: "Ground pork", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-85-Lean-15-Fat-Ground-Pork-1-5-lb-Tray_c4291914-9d9f-4ee1-9d22-edba6df22a4b.602c16c3fd56e1b24c0be930b4a044c9.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chickentenders", name: "Chicken tenders", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Chicken-Breast-Tenderloins-2-25-3-2-lb-Tray_71631179-1a59-455d-8c15-becbc2dc9ee7.4e8693b1f8abc387ebe752031f49bf72.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Whole-Vitamin-D-Milk-Gallon-Plastic-Jug-128-Fl-Oz_6a7b09b4-f51d-4bea-a01c-85767f1b481a.86876244397d83ce6cdedb030abe6e4a.jpeg",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter", img: "img/butter.jpg",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese", img: "img/sliced-cheese.jpg",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    { id: "creamcheese", name: "Cream cheese", img: "https://i5.walmartimages.com/seo/Philadelphia-Cream-Cheese-1-Block-for-Recipes-and-Baking-Original-Style-No-Artificial-Preservatives-Flavors-or-Dye-8-oz_0f902ad1-879d-46e0-9129-28ee3bfc26d5.671df66c7d736ec03286b456d8855d3f.jpeg", cat: "Dairy", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "sourcream", name: "Sour cream", img: "https://i5.walmartimages.com/seo/Great-Value-Original-Sour-Cream-16-oz-Tub_1dce8dd9-506d-4ce8-b4d7-f4019f23e635.8b223761c45dfbffa4c361ed7d5abf13.jpeg", cat: "Dairy", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "cottagecheese", name: "Cottage cheese", img: "https://i5.walmartimages.com/seo/Great-Value-4-Milkfat-Minimum-Small-Curd-Cottage-Cheese-16-oz_d31fa92b-1a22-4912-828f-9b0b94bd4f3a.a1b1db86c8e3ceead96c78ef43527156.jpeg", cat: "Dairy", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "yogurt", name: "Yogurt, plain", img: "https://i5.walmartimages.com/seo/Great-Value-Plain-Nonfat-Yogurt-32-oz_015c769e-4219-4d88-9dda-ffbe573773d1.86e510646bda68ba8db6c9f6aeb187db.jpeg", cat: "Dairy", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "halfhalf", name: "Half & half", img: "https://i5.walmartimages.com/seo/Great-Value-Half-Half-32-fl-oz_cf4bb0b3-9aca-41d8-b098-cea5d0fcc207.cbf7f72c066e45179a4ab94d5150ffd8.jpeg", cat: "Dairy", size: "1 quart", unit: 1, unitLabel: "quart" },
    { id: "heavycream", name: "Heavy whipping cream", img: "https://i5.walmartimages.com/seo/Great-Value-Heavy-Whipping-Cream-16-oz-Carton-Refrigerated_1045c3ae-6f22-45df-b271-ac26ee21dff0_2.98baf618acab7c5c605d0b7931ad8e41.jpeg", cat: "Dairy", size: "1 pint", unit: 1, unitLabel: "pint" },
    { id: "stringcheese", name: "String cheese", img: "https://i5.walmartimages.com/seo/Great-Value-String-Low-Moisture-Part-Skim-Mozzarella-Cheese-12-oz-Bag-12-Sticks_d0f6c07d-a358-4bd7-96ec-97a65f0585f1.948a35116c60651cbd2ac66b8fac8a79.jpeg", cat: "Dairy", size: "12 ct", unit: 12, unitLabel: "stick" },
    { id: "mozzshred", name: "Shredded mozzarella", img: "https://i5.walmartimages.com/seo/Great-Value-Finely-Shredded-Low-Moisture-Part-Skim-Mozzarella-Cheese-8-oz-Bag_44660dd0-9402-4b99-89a7-effe4448d607.6804cfbc9e4e8abe7d4b5fd5ffc3c34b.jpeg", cat: "Dairy", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "almondmilk", name: "Almond milk", img: "https://i5.walmartimages.com/seo/Almond-Breeze-Unsweetened-Original-Almond-Milk-64-oz_c5f77823-38f3-4e1a-8f19-fb03f9b3d0f0.12d0bb28558dca7f271223e10b970d27.jpeg", cat: "Dairy", size: "1/2 gal", unit: 0.5, unitLabel: "gal" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf", img: "https://i5.walmartimages.com/seo/Great-Value-White-Sandwich-Bread-20-oz_b61644ef-cf31-438a-a445-30eb615b8e7b.ab3a9171e3107e8f706412c54fb1a4d4.jpeg",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns", img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Sesame_seed_hamburger_buns.jpg",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    { id: "wheatbread", name: "Wheat bread loaf", img: "https://i5.walmartimages.com/seo/Great-Value-100-Whole-Wheat-Round-Top-Bread-20-oz_087c7ba1-b2ab-491c-aac1-7a22a7769f27.29dc3af7a24b0acccc6ac7ca57ad9264.jpeg", cat: "Bread", size: "1 loaf", unit: 1, unitLabel: "loaf" },
    { id: "bagels", name: "Bagels, plain", img: "https://i5.walmartimages.com/seo/Great-Value-Pre-Sliced-Plain-Bagels-RTE-20-oz-6-Count_0d29550b-1cb2-4c4e-8b34-e8d4e3ae134f.23ca75533f81e03112ebdda97479fe2c.jpeg", cat: "Bread", size: "6 ct", unit: 6, unitLabel: "bagel" },
    { id: "englishmuffins", name: "English muffins", img: "https://i5.walmartimages.com/seo/Great-Value-Original-Fork-Split-English-Muffins-12-oz-6-Count_3d19b1a9-412f-4e38-980e-cd24cd405f9d.a5c05f75686493c5fa82d0135f0bffc7.jpeg", cat: "Bread", size: "6 ct", unit: 6, unitLabel: "muffin" },
    { id: "dinnerrolls", name: "Dinner rolls", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Yeasty-Dinner-Rolls_fee35397-6ad3-4ba1-8566-ffe31381e60a.1ac9ad071ce0a507872e5d31aeebbbba.png", cat: "Bread", size: "12 ct", unit: 12, unitLabel: "roll" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice", img: "img/rice.jpg",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti", img: "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzcGlza2Utbm92MTgtbXNwXzA3MTBfOTE0MS5qcGc.jpg",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans", img: "https://i5.walmartimages.com/seo/Great-Value-Black-Beans-15-oz-Can_eda74fce-1af9-45bc-8f56-05721b6abb52.111c67135274d7670ad44553d567d9d6.jpeg",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Pirkka_Sweet_Chili_canned_tuna.jpg",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter", img: "https://i5.walmartimages.com/seo/Jif-Creamy-Peanut-Butter-16-Ounce-Jar_d789ab3e-f8b8-4391-869a-32e1a059667e.876f99dfc9f7c529d86bc6af3918ea85.jpeg",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios", img: "https://i5.walmartimages.com/seo/Honey-Nut-Cheerios-Heart-Healthy-Cereal-Limited-Edition-Happy-Heart-Shapes-10-8-oz_8ad02f6d-635b-433f-9240-e5574c6e57a5.23c6667c73725253e3cc8b4cffb65735.jpeg",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar", img: "https://i5.walmartimages.com/seo/Great-Value-Pure-Granulated-Sugar-4-lb_0697b95e-eb68-4da1-afce-499793e190ac.267330310c7c523c5f187e59f93d3cd4.jpeg",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour", img: "https://upload.wikimedia.org/wikipedia/commons/6/64/All-Purpose_Flour_%284107895947%29.jpg",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "cannedcorn", name: "Canned corn", aka: "corn", img: "https://i5.walmartimages.com/seo/Del-Monte-Fresh-Cut-Golden-Sweet-Whole-Kernel-Corn-Canned-Vegetables-15-25-oz-Can_e6203919-e59a-45b1-ab71-75969d0b496e.d0d498ab98f4545f2e5c7e9376c66204.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "greenbeans", name: "Canned green beans", aka: "green beans", img: "https://i5.walmartimages.com/seo/Great-Value-Cut-Green-Beans-Canned-Green-Beans-14-5-oz-Can_52599de6-2a05-4460-b331-f2c66fcb635a.a5e6cc6c0e96f1e1f1e24aa29f54d1b8.jpeg", cat: "Pantry", size: "14.5 oz", unit: 14.5, unitLabel: "oz" },
    { id: "dicedtomatoes", name: "Canned diced tomatoes", img: "https://i5.walmartimages.com/seo/Great-Value-Diced-Tomatoes-in-Tomato-Juice-14-5-oz-Can_39e84d3f-f0dd-4c35-b004-2def423e136c.7bea3f64d881a1f87c001e140ffc4af8.jpeg", cat: "Pantry", size: "14.5 oz", unit: 14.5, unitLabel: "oz" },
    { id: "tomatosauce", name: "Tomato sauce", img: "https://i5.walmartimages.com/seo/Hunt-s-Tomato-Sauce-Perfect-for-Soups-Pizza-Pasta-Sauces-8-oz-Can_587d4839-b34c-4331-ae22-66a86e1b9a4e.d49ce3d9f9bc9952a35964bc46158a97.jpeg", cat: "Pantry", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "refriedbeans", name: "Refried beans", img: "https://i5.walmartimages.com/seo/Old-El-Paso-Traditional-Canned-Refried-Beans-1-Can-16-oz_a2bc7305-8360-4c5d-b75f-0b86b7c888df.8bc8d811a726c064253979f8abd8df23.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "cannedsoup", name: "Chicken noodle soup", img: "https://i5.walmartimages.com/seo/Campbell-s-Condensed-Homestyle-Chicken-Noodle-Soup-10-5-oz-Can_aee28409-2c02-49fa-81ce-7c21701ae75e.5825312a593c19e54476a24bfd6d6982.jpeg", cat: "Pantry", size: "10.5 oz", unit: 10.5, unitLabel: "oz" },
    { id: "maccheese", name: "Mac & cheese", img: "https://i5.walmartimages.com/seo/Kraft-Mac-and-Cheese-1-Box-for-Easy-Dinner-or-Dinner-Sides-Original-Flavor-No-Artificial-Flavors-Preservatives-or-Dyes-7-25-oz_baf44349-de15-415b-a71a-6b95e91d95b0.f40b65c5bc85d7886c685d426deed12c.jpeg", cat: "Pantry", size: "7.25 oz", unit: 7.25, unitLabel: "oz" },
    { id: "ramen", name: "Ramen noodles", img: "https://i5.walmartimages.com/seo/Nissin-Foods-Top-Ramen-The-Original-Ramen-Noodle-Soup-Chicken-Flavor-3-oz-Bag-Shelf-Stable_d37a5486-303e-44db-983a-09199e50be58.1a6284df6eb6d5d010788413886b3c70.jpeg", cat: "Pantry", size: "3 oz", unit: 3, unitLabel: "oz" },
    { id: "pastasauce", name: "Pasta sauce (marinara)", img: "https://i5.walmartimages.com/seo/Ragu-Kettle-Cooked-Marinara-Pasta-Sauce-Slow-Simmered-24-oz_afe7136c-d6c8-4f41-a156-123f3436782a.0c486bc8a5f4b007694cae021de5e63c.jpeg", cat: "Pantry", size: "24 oz", unit: 24, unitLabel: "oz" },
    { id: "alfredo", name: "Alfredo sauce", img: "https://i5.walmartimages.com/seo/Classico-Creamy-Alfredo-Spaghetti-Pasta-Sauce-15-oz-Jar_4d08bf86-9148-41eb-a10f-9f072aff1a1e.8c074ccbc43a01fefcda6277c58479b1.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "soysauce", name: "Soy sauce", img: "https://i5.walmartimages.com/seo/Kikkoman-Soy-Sauce-15-0-FL-OZ_bebe857c-3ba0-446a-b019-35aaa727e845.315ccee09c32027b32e06f820788ef3c.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "bbqsauce", name: "BBQ sauce", img: "https://i5.walmartimages.com/seo/Sweet-Baby-Ray-s-Original-Barbecue-Sauce-18-oz_75466104-925b-41f0-a73b-da742e38a2e4.a363e35a703a58ea8d96ec74ce5f478e.jpeg", cat: "Pantry", size: "18 oz", unit: 18, unitLabel: "oz" },
    { id: "ketchup", name: "Ketchup", img: "https://i5.walmartimages.com/seo/Heinz-Tomato-Ketchup-Inverted-Squeeze-Bottle-1-Bottle-for-Easy-Sharing-and-Easy-Serving-Gluten-Free-20-oz_c7b73f58-227e-4bb2-980d-598e30ddc0e5.0cfb16a721b36012047eca84fe5b8545.jpeg", cat: "Pantry", size: "20 oz", unit: 20, unitLabel: "oz" },
    { id: "mayo", name: "Mayonnaise", img: "https://i5.walmartimages.com/seo/Hellmann-s-Real-Mayonnaise-Sandwich-Spread-Condiments-30-fl-oz-Jar_ceea8ac9-046e-4c80-8f67-5c46768172db.54a2857d0b233bcb2808095bd514ff2d.jpeg", cat: "Pantry", size: "30 oz", unit: 30, unitLabel: "oz" },
    { id: "mustard", name: "Yellow mustard", img: "https://i5.walmartimages.com/seo/French-s-Kosher-Classic-Yellow-Mustard-14-0-oz-Squeeze-Bottle_5e9138e3-4af7-4436-9ab8-19ca2ab8334d.32551d40546100e804d3bbb7975de928.jpeg", cat: "Pantry", size: "14 oz", unit: 14, unitLabel: "oz" },
    { id: "hotsauce", name: "Hot sauce", aka: "tapatio cholula", img: "https://i5.walmartimages.com/seo/Cholula-Kosher-Original-Hot-Sauce-12-fl-oz-Bottle_3f4c77ba-d3f4-497d-9d9a-ae3979c2d4ce.1a5b3864bb62206e6616528183df13b2.jpeg", cat: "Pantry", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "ranch", name: "Ranch dressing", img: "https://i5.walmartimages.com/seo/Hidden-Valley-Light-Ranch-Salad-Dressing-Condiment-16-fl-oz-Squeeze-Bottle_210388fe-80d1-40f0-a69e-a450216df7f5.184a0272e87bde50cbd75e12753e6221.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "oliveoil", name: "Olive oil", img: "https://i5.walmartimages.com/seo/Bertolli-Cooking-Olive-Oil-25-4-fl-oz_1471e2a5-69e1-45eb-a813-0abff7e2685e.f52e3c147f0308e43073eb3533605bf4.jpeg", cat: "Pantry", size: "25.5 oz", unit: 25.5, unitLabel: "oz" },
    { id: "coconutoil", name: "Coconut oil", img: "https://i5.walmartimages.com/seo/LouAna-100-Pure-Coconut-Oil-14-fl-oz_94a0802d-863d-4ca0-a737-c0d50cf26042_1.2ead9e98a46679247d2ec1d5cd6a3ab9.jpeg", cat: "Pantry", size: "14 oz", unit: 14, unitLabel: "oz" },
    { id: "vinegar", name: "White vinegar", img: "https://i5.walmartimages.com/seo/Great-Value-Distilled-White-Vinegar-128-fl-oz_14a3c80b-74ca-4b68-9aac-a00daadbd611.be1cfa0d9e44fc22f7eaade60345e1a5.jpeg", cat: "Pantry", size: "1 gal", unit: 1, unitLabel: "gal" },
    { id: "bakingsoda", name: "Baking soda", img: "https://i5.walmartimages.com/seo/Great-Value-Baking-Soda-1-Lb_9bc59ac8-e977-4353-ab24-62d86f1ec3ad.2f7be8ebdefb5be933c93eb9b3efb0a0.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "oats", name: "Old fashioned oats", img: "https://i5.walmartimages.com/seo/Quaker-Old-Fashioned-Instant-Whole-Grain-Oatmeal-42-oz-Canister_84985906-ca92-40b6-b105-e04ecf1d73e4.9efc643d2f08be6522f98168e7ced4e2.jpeg", cat: "Pantry", size: "42 oz", unit: 42, unitLabel: "oz" },
    { id: "pancakemix", name: "Pancake mix", img: "https://i5.walmartimages.com/seo/Great-Value-Complete-Pancake-Waffle-Mix-Buttermilk-32-oz_e9af4372-c3f3-4cc1-a9fb-2c70bf7ab786.5e9bcc5b4c5fdad8d2f585d20a533b5f.jpeg", cat: "Pantry", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "syrup", name: "Pancake syrup", img: "https://i5.walmartimages.com/seo/Pearl-Milling-Company-Original-Syrup-24-oz-Bottle-24-Servings-Packaging-May-Vary_b1014561-e898-40f3-a5c9-07593f5fd272.36cfd38f6c88aa6cb180a3d8cda8bd1b.png", cat: "Pantry", size: "24 oz", unit: 24, unitLabel: "oz" },
    { id: "honey", name: "Honey", img: "https://i5.walmartimages.com/seo/Great-Value-Honey-12-oz-Plastic-Bear_c07e5a16-fb71-4313-a8e2-5a5561a9b3d3.9f104c3a50f0a5278dd722c470f6b9a9.jpeg", cat: "Pantry", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "salt", name: "Salt", img: "https://i5.walmartimages.com/seo/Morton-Iodized-Table-Salt-All-Purpose-Iodized-Salt-for-Cooking-Seasoning-and-Baking-26-OZ-Canister_c58b0d5e-7016-4bbf-a26a-7ac09f1df18f.7d181195ae148742c9dbe1329bb59b22.jpeg", cat: "Pantry", size: "26 oz", unit: 26, unitLabel: "oz" },
    { id: "groundcoffee", name: "Ground coffee", aka: "coffee folgers", img: "https://i5.walmartimages.com/seo/Folgers-Classic-Roast-Ground-Coffee-Medium-Roast-Coffee-30-5-Ounce-Canister_38803f6d-daf7-40d4-9b90-b9b073f771dd_1.6eb368bfc1cd917d424c6be79df03ed2.jpeg", cat: "Pantry", size: "30 oz", unit: 30, unitLabel: "oz" },
    { id: "teabags", name: "Black tea bags", img: "https://i5.walmartimages.com/seo/Great-Value-Black-Tea-Bags-8-oz-100-Count_19557e7c-3e62-4beb-9b30-57b0ef5eb7d0.57c05521acfb28e96f2832bcbbc6d2a5.jpeg", cat: "Pantry", size: "100 ct", unit: 100, unitLabel: "bag" },
    { id: "instantmash", name: "Instant mashed potatoes", img: "https://i5.walmartimages.com/seo/Idahoan-13-75-oz-Original-Mashed-Potatoes-13-75-oz_71a9fa25-8454-4703-8efb-41483d864e7d.810306a071cc6c3e6753bf243a8ed59d.jpeg", cat: "Pantry", size: "13.75 oz", unit: 13.75, unitLabel: "oz" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza", img: "https://i5.walmartimages.com/seo/Red-Baron-Pepperoni-Brick-Oven-Frozen-Pizza-17-89-oz_1e06ab9c-c69c-444f-9670-cc81d5088778.f9ded93d05afed79f4b49c9432956fea.jpeg",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    { id: "frozenveg", name: "Frozen mixed vegetables", aka: "mixed vegetables", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Mixed-Vegetables-12-oz-Steamable-Bag_be5bbcae-3ed8-443b-abc5-07cac8ec48e7_4.bc7a328bba4613224aec09e646e41d05.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "frozenbroccoli", name: "Frozen broccoli florets", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Broccoli-Florets-12-oz-Steamable-Bag_c6e47501-d339-4baa-ac33-94518223ff3b.e6736cdc6c8437702d6a2f6db2d243c0.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "frozenfries", name: "Frozen french fries", img: "https://i5.walmartimages.com/seo/Great-Value-Crinkle-Cut-French-Fried-Potatoes-32-oz-Bag-Frozen_0c86403f-0228-408c-8b53-d8fc33657a4c_1.cf80a4df96e7650e3d76e06fbde19539.jpeg", cat: "Frozen", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "frozenberries", name: "Frozen mixed berries", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Whole-Berry-Medley-16-oz_dced2c90-5ad2-4f5d-be72-eb651c54087e.a9ba2d6fa7a3ae402212a6c39bc104a5.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "nuggets", name: "Frozen chicken nuggets", img: "https://i5.walmartimages.com/seo/Great-Value-Fully-Cooked-Chicken-Nuggets-32-oz-Frozen_58d7566c-77e5-4f87-83c3-23d6c72b89ac.dedf5c12c2c16637141a732f30aff4b7.jpeg", cat: "Frozen", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "frozenwaffles", name: "Frozen waffles", img: "https://i5.walmartimages.com/seo/Eggo-Homestyle-Original-Waffles-Frozen-Breakfast-12-3-oz-10-Count-Regular_206fdd46-4ace-4356-8ded-cb225950e9c5.457200cf342284437ad79bb5949d58e3.jpeg", cat: "Frozen", size: "12.3 oz", unit: 12.3, unitLabel: "oz" },
    { id: "icecream", name: "Vanilla ice cream", aka: "vanilla", img: "https://i5.walmartimages.com/seo/Great-Value-Homestyle-Vanilla-Flavored-Ice-Cream-48-fl-oz_dee31be5-3d2a-432e-9f4e-009d310788ba.1ad7e6f36c9250d755a604031d9f4e23.jpeg", cat: "Frozen", size: "48 oz", unit: 48, unitLabel: "oz" },
    { id: "frozenburritos", name: "Frozen burritos", img: "https://i5.walmartimages.com/seo/El-Monterey-Beef-Bean-Burritos-32-oz-8-Count-Frozen_b0b752f2-e4c0-493e-b753-273036de8137.b8fb63231e7dfa452968bfdfca848801.png", cat: "Frozen", size: "4-pack", unit: 1, unitLabel: "pack" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-16-9-fl-oz-24-Count_ccb7a298-8772-4ef2-bf1f-e50b467979ea.77cc0effbfcdfd781b754be92d2d098c.jpeg",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-PET-1-Gallon-bottle_94c16124-37ca-482f-b65b-180a1dca27de.d6f52b2f4e4ff15b20365d59c51c528d.jpeg",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", aka: "oj", img: "https://i5.walmartimages.com/seo/Great-Value-100-Orange-Juice-from-Concentrate-No-Pulp-64-fl-oz_9977be56-f6c3-441a-bea5-20411022906d.08989268db9d0b308c42355822b3017e.jpeg", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    { id: "gatorade", name: "Gatorade", img: "https://i5.walmartimages.com/seo/Gatorade-Cool-Blue-flavor-Thirst-Quencher-28-fl-oz-Bottle_0f50bffd-3294-4032-aa45-e38cd59cb8f8.b41b542c328ba7f2089fefb836b3f988.jpeg", cat: "Drinks", size: "28 oz", unit: 28, unitLabel: "oz" },
    { id: "icedtea", name: "Iced tea", img: "https://i5.walmartimages.com/seo/Great-Value-Unsweet-Brewed-Iced-Tea-128-fl-oz-Bottle_9a3948a4-1262-438f-8fad-20c9fb084bfb.a3c6144fa0e9231303c4e1465593354b.jpeg", cat: "Drinks", size: "1 gal", unit: 1, unitLabel: "gal" },
    { id: "lemonade", name: "Lemonade", img: "https://i5.walmartimages.com/seo/Minute-Maid-Lemonade-Real-Fruit-Juice-2-Liter-Bottle_20a491c5-5608-442a-8f57-08ebb464c03d.f21d3101e6890f5282aec96f7a7a4160.jpeg", cat: "Drinks", size: "59 oz", unit: 59, unitLabel: "oz" },
    { id: "applejuice", name: "Apple juice", img: "https://i5.walmartimages.com/seo/Great-Value-No-Added-Sweeteners-100-Apple-Juice-64-fl-oz_a943f6cd-7088-40f1-b5a5-7a7654c768e9.ac1a8fc04b6e39f4b5b214c88ba16fa9.jpeg", cat: "Drinks", size: "64 oz", unit: 64, unitLabel: "oz" },
    { id: "soda12", name: "Soda, 12-pack cans", aka: "coke pepsi", img: "https://i5.walmartimages.com/seo/Coca-Cola-Soda-Pop-Fridge-Pack-Cans-12-fl-oz-12-Pack_a5eb2946-3667-49f9-b6ec-e300dce67f7d.a3f39b6fa99d5716bd3878ec6ba2ceb7.jpeg", cat: "Drinks", size: "12 × 12 oz", unit: 12, unitLabel: "can" },
    { id: "sparklingwater", name: "Sparkling water", img: "https://i5.walmartimages.com/seo/LaCroix-Tangerine-Sparkling-Water-12-Fl-Oz-8-Count_3fe1a6da-d82c-419b-9c43-28a6b9d0f094.66946621515fa0bbf3cc1ca8e1ff4edf.jpeg", cat: "Drinks", size: "8 × 12 oz", unit: 8, unitLabel: "can" },
    { id: "energydrink", name: "Energy drink", img: "https://i5.walmartimages.com/seo/Monster-Energy-Original-Energy-Drink-16-fl-oz-Aluminum-Can_a8586f37-c0d8-4fb4-8b50-ccea939973ef.62206eb1f81288a9f1fd0cc7c9ca3789.jpeg", cat: "Drinks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "coffeecreamer", name: "Coffee creamer, liquid", img: "https://i5.walmartimages.com/seo/Coffee-mate-Original-Flavored-Coffee-Creamer-Non-Dairy-Gluten-Free-63-Servings-32-fl-oz_16d0bcdc-0eea-4ec8-a4ea-bd1d85e64d64.5fb04afb0cfd142a4103851c48bfa853.jpeg", cat: "Drinks", size: "32 oz", unit: 32, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", img: "https://i5.walmartimages.com/seo/Farmer-John-Pork-Shoulder-Butt-Roast-4-9-10lbs-Fresh-20-Grams-of-Protein-per-4-oz-Serving_04b94829-5cd4-48dd-b7d6-9fb168f7e2d9.4ac2c6d2d9729e5f15f246d2fa07f4ba.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", img: "https://i5.walmartimages.com/seo/Marketside-Skinless-Atlantic-Salmon-Fillet-0-95-1-2-lb_770f71e9-d3c1-4070-bf3d-58f9d3d89475.b08f6dc4611d11f630541d4261421cd2.jpeg", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "shrimp",    name: "Shrimp, raw", aka: "shrimp", img: "https://i5.walmartimages.com/seo/Frozen-Seafood-26-30-Peeled-and-Deveined-Tail-On-Raw-Shrimp-2-Pound-5-per-case_be30404b-4632-4673-9758-9029c5b42423.a7138701db1ae114dabfa3ff14d97240.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "tilapia",   name: "Tilapia fillets", aka: "tilapia", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Tilapia-Skinless-Boneless-Fillets-2-lb-Bag_750c9994-5b6e-47d4-9d9a-9ae621552300.fd48420acaf6e3a884951321179d7016.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "cod", name: "Cod fillets", img: "https://i5.walmartimages.com/seo/Great-Value-Wild-Caught-Skinless-Cod-Fillets-2-lb-Bag-Frozen-Fish_0db38a79-f3bb-435a-93a9-9e940a36aaf5.9644f87d8d959026a54b5adc172a4f3b.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "catfish", name: "Catfish fillets", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Catfish-Skinless-Fillets-2-lb-Bag_2ae7c883-b9d4-4ddc-8f4b-088cea4ad8eb.3195fd08c3caeba272dad504db520153.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", img: "https://i5.walmartimages.com/seo/Taylor-Farms-Protein-Caesar-Kit-10-95z_70bb7b2c-94a6-42ed-b6d2-d3324cbc5942.aa8021696c12061a5c738599f6f55f5c.jpeg", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", img: "https://i5.walmartimages.com/seo/Johnsonville-Brats-Original-Pork-Bratwurst-Links-19-oz-5-Count-Triton-Tray_bb20fb32-2976-4295-845f-083c95405fba.7d14a8fb6e40af859184c4690b8ac5c7.jpeg", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Tostitos-Tortilla-Chips-Hint-of-Lime-11-oz-Bag-Snack-Chips_b5028953-f272-4355-a2fc-17c0f0b49598.d8ebc1284892664b8e2b1641173055d8.jpeg", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Cheetos-Crunchy-XXTRA-Flamin-Hot-Cheese-Flavored-Snack-Chips-8-5-Ounce-Bag-Packaging-May-Vary_890fba34-44a0-4d52-899f-b8036234cf6e.af32cc935e22bc896d8a858a5a6a799e.jpeg", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/SIMPLY-RUFFLES-SEA-SALT-6OZ_a2a54c98-d59c-4e26-a54e-e2f1fbd5d51c.f950daf9916a0e07276b95e8a1e4e75a.jpeg", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "lays", name: "Lay's Classic potato chips", img: "https://i5.walmartimages.com/seo/Lay-s-Classic-Potato-Chips-8-oz-Bag_a2b2467f-cfee-4785-8220-bd0dfa344aa9.95165b9fe53a529f7e8ceaa732323e27.jpeg", cat: "Snacks", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "pretzels", name: "Pretzels", img: "https://i5.walmartimages.com/seo/Rold-Gold-Original-Tiny-Twists-Pretzels-16-oz-Bag_9051f5aa-398b-46e6-90eb-4d9a3f1964fc.dbe7ae2cdef46dcabd2c1ca2ea2cf0cb.jpeg", cat: "Snacks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "popcorn", name: "Microwave popcorn", img: "https://i5.walmartimages.com/seo/Act-II-Butter-Lovers-Microwave-Popcorn-2-75-oz-6-Count_8226bf3b-63d2-4232-b428-6f68f53745c9.c6c705b8ed35097a4b285f72b675f36c.jpeg", cat: "Snacks", size: "6-pack", unit: 1, unitLabel: "pack" },
    { id: "ritz", name: "Ritz crackers", img: "https://i5.walmartimages.com/seo/RITZ-Original-Crackers-Snacks-for-Kids-and-Adults-Lunch-Snacks-13-7-oz_d248171f-bbbe-42a3-a7b8-3dac4e00e51d.faa12758e657c3722b8d34030a592d19.jpeg", cat: "Snacks", size: "13.7 oz", unit: 13.7, unitLabel: "oz" },
    { id: "saltines", name: "Saltine crackers", img: "https://i5.walmartimages.com/seo/Premium-Original-Saltine-Crackers-Lunch-Snacks-16-oz_866768ee-82d0-4082-8cef-8daa570d13c5.2ab247515d73af5afdc58c5587c9694c.jpeg", cat: "Snacks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "goldfish", name: "Goldfish crackers", img: "https://i5.walmartimages.com/seo/Goldfish-Cheddar-Cheese-Crackers-Baked-Snack-Crackers-6-6-oz-Bag_7a71181d-2ae6-4fe1-b6e5-614bce8af617.a14af24fcdfcac6f6cef5b4d11041a3e.jpeg", cat: "Snacks", size: "6.6 oz", unit: 6.6, unitLabel: "oz" },
    { id: "oreos", name: "Oreos", img: "https://i5.walmartimages.com/seo/OREO-Chocolate-Sandwich-Cookies-13-29-oz_0c0a7e5a-1b55-4295-892e-8000c7e82091.768b59f3877d9bb2c413420259005289.jpeg", cat: "Snacks", size: "14.3 oz", unit: 14.3, unitLabel: "oz" },
    { id: "granolabars", name: "Granola bars", img: "https://i5.walmartimages.com/seo/Nature-Valley-Crunchy-Granola-Bars-Oats-n-Honey-12-Bars-8-94-OZ-6-Pouches_7cee8e8f-a465-49d1-8996-a8b8870c419e.9f9cdbe8d7f0bbbe28eae1c31ee05b2a.jpeg", cat: "Snacks", size: "8 ct", unit: 8, unitLabel: "bar" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", img: "https://i5.walmartimages.com/seo/Baskin-Robbins-Pralines-N-Cream-Ice-Cream-14-fl-oz-Cup_a199578f-2e5b-4080-8de8-5496f0bdff45.2a1b9a9b553cba0a42bd872d949809fe.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" },
    { id: "haagendazs", name: "Häagen-Dazs ice cream, 14 oz", aka: "ice cream haagen haagen-dazs", img: "https://i5.walmartimages.com/seo/Haagen-Dazs-Vanilla-Bean-Ice-Cream-Gluten-Free-Kosher-14-oz_6afa02b7-76da-4c79-8725-e3c2727f1010.a19aa89ac840d01f27e99502bb4bb2b9.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  prices: {
    eggs12: { kroger: { p: 1.79, t: "shelf", v: "2026-11-29", size: "12 ct", note: "Kroger Grade A Large White — Kroger API" }, krogerpolaris: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Kroger® Grade A Large White Eggs, 12 ct" }, gianteagle: { p: 1.99, t: "shelf", v: "2026-11-29", size: "12 ct", note: "Crystal Spring Large White" }, gewesterville: { p: 1.99, t: "online", v: "2026-11-29", note: "Crystal Spring Large White Eggs, 12 Ct, 12 each" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", size: "12 ct", note: "Penny Smart Grade A Large" }, meijerlewis: { p: 1.69, t: "shelf", v: "2026-11-29", note: "Penny Smart Grade A Large Eggs, Dozen, Dozen (12 ct)" }, walmart: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Great Value Large White Eggs, 12 Count, 12 ct" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "12 ct", note: "Good & Gather Grade A Large" }, targetpolaris: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Grade A Large Eggs - 12ct/1dz (Packaging May Vary), 12ct/1dz" }, wholefoods: { p: 3.99, t: "shelf", v: "2026-11-29", size: "12 ct", note: "365 Large White Grade A Eggs" }, aldi: { p: 1.66, t: "shelf", v: "2026-11-30", note: "Goldhen Large Grade A Eggs, 12 ct — Aldi (API.SH)" }, marcs: { p: 2.5, t: "shelf", v: "2026-12-01", note: "Cage Free Omega 3 Eggs, 1 dozen, 2/$5 — weekly ad, Dec 2–8" }, krogerworth: { p: 2.29, t: "online", v: "2026-12-08", note: "Kroger Grade A Large White Eggs, 12 ct — kroger.com" }, freshthyme: { p: 3.19, t: "online", v: "2026-12-08", note: "Fresh Thyme Cage Free Large Grade A White Eggs, 12 ct — Fresh Thyme site" }, aldinhigh: { p: 1.96, t: "shelf", v: "2026-12-08", note: "Goldhen Large Grade A Eggs - 1 Dozen, 12 ct — Aldi (API.SH)" }, genhigh: { p: 1.99, t: "online", v: "2026-12-08", note: "Crystal Spring Large White Eggs, 12 ct — Giant Eagle site" } },
    eggs18: { kroger: { p: 1.77, t: "clip", v: "2026-12-02", size: "18 ct", note: "Kroger Grade A Large White 18 ct — $2.65 regular, $1.77 with digital coupon (ad)" }, walmart: { p: 2.47, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 2.69, t: "shelf", v: "2026-11-29", size: "18 ct", note: "Crystal Spring Large White" }, meijer: { p: 3.19, t: "shelf", v: "2026-11-29", size: "18 ct", note: "Meijer Cage Free Grade A Large" }, target: { p: 2.49, t: "shelf", v: "2026-11-29", size: "18 ct", note: "Good & Gather Grade A Large" }, sams: { p: 6.42, t: "member", v: "2026-11-29", size: "18 ct", note: "Member's Mark Pasture Raised Grade A Large Brown Eggs" }, krogerworth: { p: 3.39, t: "online", v: "2026-12-08", note: "Kroger Grade A Large White Eggs, 18 ct — kroger.com" }, freshthyme: { p: 3.99, t: "online", v: "2026-12-08", note: "Fresh Thyme Cage Free Large Grade A White Eggs, 18 ct — sale thru Dec 29, reg $4.49 — Fresh Thyme site" }, genhigh: { p: 2.69, t: "online", v: "2026-12-08", note: "Crystal Spring Large White Eggs, 18 ct — Giant Eagle site" } },
    milkhalf: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger Vitamin D whole — Kroger API" }, walmart: { p: 1.78, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.89, t: "shelf", v: "2026-11-29", note: "Giant Eagle Whole Milk, Vitamin D" }, meijer: { p: 1.89, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, 1/2 gal" }, costco: { p: 4.66, t: "online", v: "2026-11-29", size: "3-pack", note: "Kirkland Organic A2 Whole Milk, 3 x 64 fl oz $13.99" }, sams: { p: 4.61, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Organic Whole Milk, 3 x 64 fl oz $13.84" }, wholefoods: { p: 3.39, t: "shelf", v: "2026-11-29", note: "365 Whole Milk, 64 fl oz" }, aldi: { p: 1.64, t: "shelf", v: "2026-11-30", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" }, krogerworth: { p: 2.39, t: "online", v: "2026-12-08", note: "Kroger Vitamin D Whole Milk, 1/2 gal — kroger.com" }, freshthyme: { p: 4.99, t: "online", v: "2026-12-08", note: "Fresh Thyme Organic Whole Milk, 64 fl oz — Fresh Thyme site" }, aldinhigh: { p: 1.73, t: "shelf", v: "2026-12-08", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" }, genhigh: { p: 1.89, t: "online", v: "2026-12-08", note: "Giant Eagle Whole Milk, 1/2 gal — Giant Eagle site" } },
    musclemilk: { kroger: { p: 9, t: "shelf", v: "2026-11-29", size: "4-pack", note: "Muscle Milk Chocolate 4 pk — Kroger API" }, walmart: { p: 6.98, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 11.99, t: "shelf", v: "2026-11-29", size: "4-pack", note: "Muscle Milk PRO 4x11 oz; regular 4-pack out of stock" }, meijer: { p: 9.99, t: "shelf", v: "2026-11-29", size: "4-pack", note: "Muscle Milk UF Pro Chocolate, 4x11 oz" }, target: { p: 8.79, t: "online", v: "2026-11-29", size: "4-pack", note: "Muscle Milk Genuine Chocolate, 4x11 oz; shipping only, no pickup at #1072 (arrives Dec 3)" }, sams: { p: 7.14, t: "member", v: "2026-11-29", size: "15 ct", note: "Muscle Milk 33g Pro Chocolate, 15 ct $26.78" }, krogerworth: { p: 9.00, t: "online", v: "2026-12-08", note: "Muscle Milk Chocolate, 4-pack — kroger.com" }, genhigh: { p: 10.79, t: "online", v: "2026-12-08", note: "Muscle Milk Chocolate, 4-pack — Giant Eagle site" } },
    chicken: { kroger: { p: 2.29, t: "member", v: "2026-12-02", note: "Heritage Farm boneless skinless — $2.59/lb regular, $2.29/lb card (ad)" }, krogerpolaris: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Heritage Farm® Boneless Skinless Chicken Breasts, about $8.96 each (fresh) — Sale, discounted from $11.66" }, gianteagle: { p: 3.33, t: "shelf", v: "2026-11-29", note: "3 lb tray $9.99" }, gewesterville: { p: 3.33, t: "online", v: "2026-11-29", note: "Giant Eagle Chicken Breasts, Skinless & Boneless, 3 lb" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Family Pack ~4.94 lb $12.79" }, meijerlewis: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Boneless Skinless Chicken Breasts, Family Pack, Approx. 4.94 lb" }, walmart: { p: 2.23, t: "shelf", v: "2026-11-29", note: "Freshness Guaranteed boneless skinless tray, $2.23/lb unit price (tray $11.15, was $12.85; Walmart connector, ZIP 43219)" }, walmartlewis: { p: 2.5, t: "shelf", v: "2026-11-29", note: "Great Value All Natural Boneless Skinless Chicken Breast 8 lb Frozen, 8 lb — Rollback" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather Boneless Skinless, priced per lb" }, targetpolaris: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh All Natural Boneless & Skinless Chicken Breast Value Pack - 2.5-5.25lbs - price per lb, 2.5-5.25lbs — Final price based on weight" }, costco: { p: 2.99, t: "online", v: "2026-11-29", note: "Kirkland Air-Chilled Boneless Skinless, $2.99/lb; in-warehouse price on costco.com" }, sams: { p: 2.88, t: "member", v: "2026-11-29", note: "Member's Mark Boneless Skinless, ~5.7 lb pkg $16.39" }, wholefoods: { p: 5.99, t: "shelf", v: "2026-11-29", note: "365 Boneless Skinless Chicken Breast, per lb" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Kirkwood Boneless Skinless Chicken Breasts Family Pack, $1.99/lb — Aldi (API.SH)" }, marcs: { p: 2.49, t: "shelf", v: "2026-12-01", note: "Tyson Boneless/Skinless Chicken Breasts — weekly ad, Dec 2–8" }, krogerworth: { p: 2.59, t: "online", v: "2026-12-08", note: "Heritage Farm Boneless Skinless Chicken Breast, $2.59/lb — kroger.com" }, freshthyme: { p: 3.79, t: "online", v: "2026-12-08", note: "Fresh Boneless Skinless Chicken Breast Value Pack, $3.79/lb — Fresh Thyme site" }, aldinhigh: { p: 1.99, t: "shelf", v: "2026-12-08", note: "Boneless Skinless Chicken Breasts Family Pack, per lb, $1.99/lb — Aldi (API.SH)" }, genhigh: { p: 4.49, t: "online", v: "2026-12-08", note: "Market District Chicken Breast Family Pack, $4.49/lb — Giant Eagle site" } },
    coke: { kroger: { p: 7.49, t: "shelf", v: "2026-11-29", note: "Coca-Cola 6 pk bottles — Kroger API" }, walmart: { p: 4.37, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 7.99, t: "shelf", v: "2026-11-29", note: "6 x 16.9 oz; Buy 2 for $11.98" }, meijer: { p: 5.79, t: "shelf", v: "2026-11-29", note: "6 x 16.9 oz; 3 for $15 mix & match" }, target: { p: 5.19, t: "shelf", v: "2026-11-29", note: "Coca-Cola 6 x 16.9 oz" }, sams: { p: 4, t: "member", v: "2026-11-29", size: "24 pk", note: "Coca-Cola 24 x 16.9 oz $15.98; Instant Savings $1.80 off (was $17.78), ends Jan 03" }, krogerworth: { p: 7.49, t: "online", v: "2026-12-08", note: "Coca-Cola 6-pack bottles — Buy 3 for $15 offer — kroger.com" }, freshthyme: { p: 8.19, t: "online", v: "2026-12-08", note: "Coca-Cola Original 6-pack bottles — Fresh Thyme site" }, genhigh: { p: 7.99, t: "online", v: "2026-12-08", note: "Coca-Cola 6-pack bottles — Buy 3 Get 3 Free promo — Giant Eagle site" } },
    broccoli: { kroger: { p: 3.49, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Kroger fresh florets — Kroger API" }, walmart: { p: 2.58, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Broccoli Florets, 12 oz" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer Broccoli Florets, 12 oz" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", note: "Good & Gather Broccoli Florets, 12 oz" }, costco: { p: 1.84, t: "online", v: "2026-11-29", size: "bulk pack", note: "Kirkland Organic Broccoli Florets, 4 x 1 lb $9.79" }, sams: { p: 1.86, t: "member", v: "2026-11-29", size: "bulk pack", note: "Broccoli Florets, 2 lb $4.97" }, wholefoods: { p: 2.99, t: "shelf", v: "2026-11-29", note: "365 Broccoli Florets, 12 oz" }, aldi: { p: 1.15, t: "shelf", v: "2026-11-30", note: "Season's Choice Frozen Steamed Broccoli Florets, 12 oz — Aldi (API.SH)" }, krogerworth: { p: 1.50, t: "online", v: "2026-12-08", note: "Kroger Frozen Broccoli Florets, 12 oz — sale, reg $1.59; fresh $3.49 — kroger.com" }, freshthyme: { p: 1.99, t: "online", v: "2026-12-08", size: "10 oz", note: "Fresh Thyme Broccoli Florets, 10 oz — Fresh Thyme site" }, aldinhigh: { p: 1.15, t: "shelf", v: "2026-12-08", note: "Season's Choice Frozen Steamed Broccoli Florets, 12 oz — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", note: "Giant Eagle Broccoli Florets, 12 oz — Giant Eagle site" } },
    benjerrys: { kroger: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Half Baked pint, sale price — Kroger API" }, walmart: { p: 4.87, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Half Baked pint" }, meijer: { p: 5.39, t: "shelf", v: "2026-11-29", note: "Half Baked pint, 16 oz" }, target: { p: 4, t: "shelf", v: "2026-11-29", note: "Half Baked pint; Target Circle 2 for $8, ends tonight" }, wholefoods: { p: 5.79, t: "shelf", v: "2026-11-29", note: "Ben & Jerry's Half Baked pint" }, krogerworth: { p: 5.99, t: "online", v: "2026-12-08", note: "Ben & Jerry's Half Baked, pint — sale, reg $6.49 — kroger.com" }, genhigh: { p: 6.49, t: "online", v: "2026-12-08", note: "Ben & Jerry's Half Baked, pint — Giant Eagle site" } },
    uncrust4: { kroger: { p: 4.19, t: "shelf", v: "2026-11-29", size: "4 ct", note: "Smucker's PB & Strawberry — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 4.99, t: "shelf", v: "2026-11-29", size: "4 ct", note: "Smucker's PB & Strawberry, 4 ct" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", size: "4 ct", note: "Smucker's PB & Strawberry, 4 ct" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "4 ct", note: "Smucker's PB & Strawberry, 4 ct" }, sams: { p: 3.08, t: "member", v: "2026-11-29", size: "bulk pack", note: "Smucker's PB & Strawberry, 18 ct $13.87" }, krogerworth: { p: 4.19, t: "online", v: "2026-12-08", note: "Smucker's Uncrustables PB & Strawberry, 4 ct — sale, reg $4.79 — kroger.com" }, genhigh: { p: 4.99, t: "online", v: "2026-12-08", note: "Smucker's Uncrustables PB & Strawberry, 4-pack — Giant Eagle site" } },
    uncrust8: { kroger: { p: 9.99, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Uncrustables Protein PB & Strawberry — Kroger API" }, walmart: { p: 9.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, target: { p: 9.99, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Smucker's PB & Strawberry 12g Protein, 8 ct" } },
    oil: { kroger: { p: 3.79, t: "member", v: "2026-12-02", note: "Kroger 48 fl oz — $4.39 regular, $3.79 card (ad)" }, walmart: { p: 3.82, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Vegetable Oil, 48 oz; 2 for $10.00" }, meijer: { p: 4.19, t: "shelf", v: "2026-11-29", note: "Meijer Vegetable Oil, 48 oz" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Vegetable Oil, 48 oz" }, costco: { p: 3.87, t: "online", v: "2026-11-29", size: "bulk pack", note: "Kirkland Vegetable Oil, 2 x 3 qt $15.49" }, sams: { p: 14.98, t: "member", v: "2026-11-29", size: "192 oz", note: "Member's Mark Vegetable Oil, 192 oz $14.98" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", note: "Carlini Pure Vegetable Oil, 48 fl oz — Aldi (API.SH)" }, krogerworth: { p: 3.49, t: "online", v: "2026-12-08", note: "Kroger Vegetable Oil, 48 fl oz — sale, reg $4.38 — kroger.com" }, aldinhigh: { p: 3.75, t: "shelf", v: "2026-12-08", note: "Carlini Pure Vegetable Oil, 48 fl oz — Aldi (API.SH)" }, genhigh: { p: 5.99, t: "online", v: "2026-12-08", note: "Giant Eagle Vegetable Oil, 48 fl oz — 2 for $10 promo — Giant Eagle site" } },
    bustelo: { kroger: { p: 6.29, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo 10 oz, sale price — Kroger API" }, walmart: { p: 5.96, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo 10 oz brick (first pass; re-verify logged the 10 oz can $11.49 instead)" }, meijer: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo 10 oz brick" }, target: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo 10 oz brick" }, krogerworth: { p: 6.29, t: "online", v: "2026-12-08", note: "Cafe Bustelo Brick, 10 oz — sale, reg $7.79 — kroger.com" }, genhigh: { p: 8.99, t: "online", v: "2026-12-08", note: "Cafe Bustelo Brick, 10 oz — Giant Eagle site" } },
    cheddar: { kroger: { p: 1.5, t: "shelf", v: "2026-11-29", size: "bulk pack", note: "Kroger 16 oz $2.99 sale price; 8 oz equiv $1.50 — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Giant Eagle Shredded Sharp Cheddar, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", note: "Meijer Mild Cheddar Shredded, 8 oz" }, target: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Shredded Mild Cheddar, 8 oz" }, sams: { p: 1.2, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Shredded Mild Yellow Cheddar, 5 lb $11.98" }, wholefoods: { p: 2.99, t: "shelf", v: "2026-11-29", note: "365 Sharp Cheddar Shreds, 8 oz" }, aldi: { p: 1.57, t: "shelf", v: "2026-11-30", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 32 oz $6.29; 8 oz equiv $1.57 — Aldi (API.SH)" }, marcs: { p: 1.5, t: "shelf", v: "2026-12-01", note: "Hillandale Farms Shredded Cheese 8 oz, 2/$3 — weekly ad, Dec 2–8" }, krogerworth: { p: 2.00, t: "online", v: "2026-12-08", note: "Kroger Sharp Cheddar Shredded, 8 oz — sale, reg $2.49 — kroger.com" }, freshthyme: { p: 3.29, t: "online", v: "2026-12-08", note: "Fresh Thyme Fancy Sharp Cheddar Shredded, 8 oz — Fresh Thyme site" }, aldinhigh: { p: 1.65, t: "shelf", v: "2026-12-08", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 16 oz $3.29; 8 oz equiv $1.65 — Aldi (API.SH)" }, genhigh: { p: 2.49, t: "online", v: "2026-12-08", note: "Giant Eagle Shredded Sharp Cheddar, 8 oz — Giant Eagle site" } },
    tortflour: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", size: "Kroger Soft Taco 10 ct", note: "lowest unit price — Kroger API" }, walmart: { p: 3.48, t: "shelf", v: "2026-11-29", size: "Mission fajita 20 ct", note: "lowest unit price at #2098 (Walmart connector, ZIP 43219)" }, gianteagle: { p: 1.89, t: "shelf", v: "2026-11-29", size: "10 ct", note: "Giant Eagle Flour Tortillas, 10 ct" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", size: "20 ct", note: "Meijer Fajita Flour Tortillas, 20 ct" }, target: { p: 2.49, t: "shelf", v: "2026-11-29", size: "20 ct", note: "Market Pantry Flour Tortillas, 20 ct" }, sams: { p: 5.68, t: "member", v: "2026-11-29", size: "40 ct", note: "Mission Soft Flour Taco Tortillas, 40 ct" }, wholefoods: { p: 5.99, t: "shelf", v: "2026-11-29", size: "18 ct", note: "365 Flour Tortillas, 18 ct $5.99 (8 ct $3.99 also listed)" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH); 10 ct $1.95" }, krogerworth: { p: 1.99, t: "online", v: "2026-12-08", size: "10 ct", note: "Kroger Soft Taco Flour Tortillas, 10 ct — kroger.com" }, aldinhigh: { p: 1.85, t: "shelf", v: "2026-12-08", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH)" }, genhigh: { p: 2.39, t: "online", v: "2026-12-08", size: "10 ct", note: "Giant Eagle Soft Flour Tortillas, 10 ct — Giant Eagle site" } },
    tortcorn: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", size: "Kroger White Corn 30 ct", note: "lowest unit price — Kroger API" }, walmart: { p: 2.44, t: "shelf", v: "2026-11-29", size: "La Banderita 30 ct", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.69, t: "shelf", v: "2026-11-29", size: "18 ct", note: "Giant Eagle White Corn Tortillas, 18 ct" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "30 ct", note: "Meijer Yellow Corn Tortillas, 30 ct" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "30 ct", note: "Mission White Corn Tortillas, 30 ct" }, costco: { p: 5.99, t: "online", v: "2026-11-29", size: "110 ct", note: "Guerrero White Corn Tortillas, 110 ct" }, wholefoods: { p: 1.99, t: "shelf", v: "2026-11-29", size: "12 ct", note: "365 Stone Ground Corn Tortillas, 12 ct" }, aldi: { p: 1.95, t: "shelf", v: "2026-11-30", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" }, krogerworth: { p: 1.99, t: "online", v: "2026-12-08", size: "30 ct", note: "Kroger White Corn Tortillas, 30 ct — kroger.com" }, aldinhigh: { p: 1.95, t: "shelf", v: "2026-12-08", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" }, genhigh: { p: 1.69, t: "online", v: "2026-12-08", size: "18 ct", note: "Giant Eagle White Corn Tortillas, 18 ct — Giant Eagle site" } },
    doritos: { kroger: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Nacho Cheese Party Size 14.5 oz, sale price — Kroger API" }, krogerpolaris: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Doritos® Nacho Cheese Flavored Tortilla Chips Party Size, 14.5 oz — $3.99 Party Size Ruffles, Doritos, Fritos or Smartfood; Sponsored" }, gianteagle: { p: 7.29, t: "shelf", v: "2026-11-29", note: "Nacho Cheese Party Size, 14.5 oz" }, gewesterville: { p: 7.29, t: "online", v: "2026-11-29", note: "Doritos Tortilla Chips, Nacho Cheese Flavored, Party Size!, 14.5 oz" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Nacho Cheese, 14.5 oz" }, meijerlewis: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Doritos Tortilla Chips Nacho Cheese Flavored 14 1/2 Oz, 14.5 oz" }, walmart: { p: 4.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 4.94, t: "shelf", v: "2026-11-29", note: "Doritos Nacho Cheese Tortilla Snack Chips, Party Size, 14.5 oz Bag, 14.5 oz — Rollback" }, target: { p: 5, t: "shelf", v: "2026-11-29", note: "Nacho Cheese Party Size, 14.5 oz; Target Circle 2 for $10, ends tonight" }, targetpolaris: { p: 6.69, t: "shelf", v: "2026-11-29", size: "14.5oz", note: "Doritos Nacho Cheese Flavored Party Size Tortilla Chips - 14.5oz, 14.5oz — Buy 2 for $10 on select chips, snacks & dips" }, costco: { p: 6.99, t: "online", v: "2026-11-29", size: "30 oz", note: "Doritos Nacho Cheese, 30 oz bag $6.99 (50 x 1 oz $22.99 also listed)" }, aldi: { p: 3.97, t: "shelf", v: "2026-11-30", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Aldi (API.SH)" }, krogerworth: { p: 5.99, t: "online", v: "2026-12-08", note: "Doritos Nacho Cheese Party Size, 14.5 oz — sale, reg $6.99 — kroger.com" }, freshthyme: { p: 5.49, t: "online", v: "2026-12-08", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Fresh Thyme site" }, aldinhigh: { p: 3.97, t: "shelf", v: "2026-12-08", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Aldi (API.SH)" }, genhigh: { p: 7.29, t: "online", v: "2026-12-08", note: "Doritos Nacho Cheese Party Size, 14.5 oz — Giant Eagle site" } },
    funyuns: { kroger: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Party Size 8.25 oz, sale price — Kroger API" }, walmart: { p: 5.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 7.29, t: "shelf", v: "2026-11-29", note: "Party Size, 8.25 oz" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Original, 8.25 oz" }, target: { p: 6.69, t: "shelf", v: "2026-11-29", note: "Party Size, 8.25 oz; Target Circle 2 for $10, ends tonight" }, costco: { p: 5.06, t: "online", v: "2026-11-29", size: "bulk pack", note: "Funyuns, 50 x 0.75 oz $22.99" }, sams: { p: 4.48, t: "member", v: "2026-11-29", size: "8.75 oz", note: "Funyuns, 8.75 oz bag (8.25 oz on list)" }, krogerworth: { p: 4.99, t: "online", v: "2026-12-08", size: "5.25 oz", note: "Funyuns, 5.25 oz — kroger.com" }, genhigh: { p: 7.29, t: "online", v: "2026-12-08", note: "Funyuns Party Size, 8.25 oz — Buy 2 for $8 promo — Giant Eagle site" } },
    bananas: { kroger: { p: 0.49, t: "shelf", v: "2026-11-29", note: "fresh bunch — Kroger API" }, gianteagle: { p: 0.39, t: "shelf", v: "2026-11-29", note: "sale, orig. $0.59/lb" }, gewesterville: { p: 0.4, t: "online", v: "2026-11-29", note: "Produce Bananas, 4 oz (avg.) — sale" }, meijer: { p: 0.48, t: "shelf", v: "2026-11-29", note: "per lb; ~$0.24 each" }, meijerlewis: { p: 0.55, t: "shelf", v: "2026-11-29", note: "Bananas, per lb (loose)" }, walmart: { p: 0.5, t: "shelf", v: "2026-11-29", note: "Fresh Banana, sold by the pound; ~$0.20 each" }, walmartlewis: { p: 0.5, t: "shelf", v: "2026-11-29", note: "Fresh Banana, Each, each / per lb" }, target: { p: 0.9, t: "shelf", v: "2026-11-29", note: "2 lb organic bag $1.79; loose $0.29 each, no per-lb price shown" }, costco: { p: 1.49, t: "online", v: "2026-11-29", size: "3 lb", note: "Bananas, 3 lb $1.49" }, sams: { p: 1.47, t: "member", v: "2026-11-29", size: "3 lb", note: "Bananas, 3 lb $1.47" }, wholefoods: { p: 0.69, t: "shelf", v: "2026-11-29", note: "Bananas (conventional), per lb" }, aldi: { p: 0.49, t: "shelf", v: "2026-11-30", note: "Bananas, per lb — Aldi (API.SH)" }, marcs: { p: 0.49, t: "shelf", v: "2026-12-01", note: "Dole Fresh Bananas — weekly ad, Dec 2–8" }, krogerworth: { p: 0.69, t: "online", v: "2026-12-08", note: "Fresh Bananas, $0.69/lb — kroger.com" }, freshthyme: { p: 0.69, t: "online", v: "2026-12-08", note: "Bananas, $0.69/lb — Fresh Thyme site" }, aldinhigh: { p: 0.47, t: "shelf", v: "2026-12-08", note: "Bananas, per lb, $0.47/lb — Aldi (API.SH)" }, genhigh: { p: 0.59, t: "online", v: "2026-12-08", note: "Bananas, $0.59/lb — Giant Eagle site" } },
    tomatoes: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Roma — Kroger API" }, walmart: { p: 2.66, t: "shelf", v: "2026-11-29", note: "on-the-vine bag, $2.66/lb unit price (Walmart connector, ZIP 43219)" }, gianteagle: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Stem Tomatoes, per lb" }, meijer: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Roma, per lb; ~$0.57 each" }, target: { p: 2.99, t: "shelf", v: "2026-11-29", size: "1 lb pack", note: "Organic Roma Tomatoes, 1 lb pack; no loose tomatoes" }, costco: { p: 5.49, t: "online", v: "2026-11-29", size: "2 lb", note: "Campari Tomatoes, 2 lb $5.49" }, sams: { p: 5.52, t: "member", v: "2026-11-29", size: "3 lb", note: "Tomatoes on the Vine, 3 lb $5.52" }, wholefoods: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Vine Ripe Tomatoes, per lb" }, aldi: { p: 1.93, t: "shelf", v: "2026-11-30", size: "24 oz", note: "Tomatoes On the Vine, 24 oz $2.89 ($1.93/lb) — Aldi (API.SH)" }, krogerworth: { p: 2.49, t: "online", v: "2026-12-08", note: "Fresh Red Tomato, $2.49/lb — kroger.com" }, freshthyme: { p: 1.49, t: "online", v: "2026-12-08", note: "Roma Tomatoes, $1.49/lb — Fresh Thyme site" }, aldinhigh: { p: 3.29, t: "shelf", v: "2026-12-08", size: "1 lb", note: "Beefsteak Tomatoes, 1 lb — Aldi (API.SH)" }, genhigh: { p: 2.99, t: "online", v: "2026-12-08", note: "Stem Tomatoes, $2.99/lb — Giant Eagle site" } },
    onions: { kroger: { p: 1.13, t: "shelf", v: "2026-12-02", note: "3 lb bag $3.39 — Kroger API; ad card price $3.39, Dec 2–8" }, walmart: { p: 1.11, t: "shelf", v: "2026-11-29", note: "3 lb bag $3.34 (Walmart connector, ZIP 43219)" }, gianteagle: { p: 1.2, t: "shelf", v: "2026-11-29", note: "5 lb bag $5.99" }, meijer: { p: 1.13, t: "shelf", v: "2026-11-29", note: "3 lb bag $3.39 (no loose yellow onions)" }, target: { p: 1.16, t: "shelf", v: "2026-11-29", note: "3 lb bag $3.49" }, sams: { p: 6.57, t: "member", v: "2026-11-29", size: "10 lb", note: "Yellow Onions, 10 lb $6.57" }, wholefoods: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Yellow Onion, per lb" }, aldi: { p: 2.39, t: "shelf", v: "2026-11-30", size: "3 lb", note: "Fresh Yellow Onions, 3 lb $2.39 — Aldi (API.SH)" }, krogerworth: { p: 1.19, t: "online", v: "2026-12-08", note: "Fresh Jumbo Yellow Onion, $1.19/lb — kroger.com" }, freshthyme: { p: 1.59, t: "online", v: "2026-12-08", note: "Yellow Onion, $1.59/lb — Fresh Thyme site" }, aldinhigh: { p: 2.39, t: "shelf", v: "2026-12-08", size: "3 lb", note: "Fresh Yellow Onions, 3 lb — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", size: "3 lb", note: "Giant Eagle Yellow Onions, 3 lb bag ($1.33/lb) — Giant Eagle site" } },
    potatoes: { kroger: { p: 0.5, t: "shelf", v: "2026-11-29", note: "10 lb bag $5.00 — Kroger API" }, walmart: { p: 0.4, t: "shelf", v: "2026-11-29", note: "5 lb bag $2.00 sale (Walmart connector, ZIP 43219)" }, gianteagle: { p: 0.7, t: "shelf", v: "2026-11-29", note: "10 lb bag $6.99" }, meijer: { p: 0.5, t: "shelf", v: "2026-11-29", note: "5 lb bag $2.49 sale (orig. $3.49); loose $0.99/lb" }, target: { p: 0.5, t: "shelf", v: "2026-11-29", note: "5 lb bag $2.49; new lower price (was $3.49)" }, costco: { p: 4.99, t: "online", v: "2026-11-29", size: "10 lb", note: "Baking Potatoes (russet), 10 lb $4.99" }, sams: { p: 4.98, t: "member", v: "2026-11-29", size: "10 lb", note: "Russet Potatoes, 10 lb $4.98" }, wholefoods: { p: 1.09, t: "shelf", v: "2026-11-29", note: "Russet Potato, per lb" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "10 lb", note: "Russet Potatoes, 10 lb $3.99 — Aldi (API.SH)" }, krogerworth: { p: 0.99, t: "online", v: "2026-12-08", note: "Fresh Russet Potato, $0.99/lb — kroger.com" }, freshthyme: { p: 0.99, t: "online", v: "2026-12-08", note: "Russet Potatoes, $0.99/lb — Fresh Thyme site" }, aldinhigh: { p: 3.99, t: "shelf", v: "2026-12-08", size: "10 lb", note: "Russet Potatoes, 10 lb — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", size: "5 lb", note: "Giant Eagle Russet Potatoes, 5 lb bag ($0.80/lb) — Giant Eagle site" } },
    lettuce: { kroger: { p: 2.59, t: "shelf", v: "2026-11-29", note: "wrapped iceberg head — Kroger API" }, walmart: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Iceberg head" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Iceberg head" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", note: "Iceberg head" }, sams: { p: 1.87, t: "member", v: "2026-11-29", size: "2 heads", note: "Iceberg Lettuce, 2 heads $3.74" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Iceberg Lettuce, each — Aldi (API.SH)" }, krogerworth: { p: 2.99, t: "online", v: "2026-12-08", note: "Fresh Wrapped Iceberg Lettuce, head — kroger.com" }, freshthyme: { p: 2.89, t: "online", v: "2026-12-08", note: "Organic Iceberg Lettuce, each — Fresh Thyme site" }, aldinhigh: { p: 2.49, t: "shelf", v: "2026-12-08", note: "Iceberg Lettuce, each, 1 each — Aldi (API.SH)" }, genhigh: { p: 2.99, t: "online", v: "2026-12-08", note: "Iceberg Lettuce, head — Giant Eagle site" } },
    carrots: { kroger: { p: 0.94, t: "shelf", v: "2026-11-29", note: "Grimmway 5 lb bag $4.69 — Kroger API" }, walmart: { p: 0.93, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Baby Cut Carrots, 1 lb" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Baby-Cut Carrots, 1 lb; sale, orig. $1.39" }, target: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Baby-Cut Carrots, 1 lb; new lower price (was $1.39)" }, costco: { p: 1.4, t: "online", v: "2026-11-29", size: "bulk pack", note: "Organic Peeled Carrots, 2 x 2 lb $5.59" }, sams: { p: 1.58, t: "member", v: "2026-11-29", size: "bulk pack", note: "Organic Sweet Petite Baby Carrots, 3 lb $4.74" }, wholefoods: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Baby Carrots Cut & Peeled, 1 lb" }, aldi: { p: 0.89, t: "shelf", v: "2026-11-30", note: "Baby Peeled Carrots, 16 oz — Aldi (API.SH)" }, krogerworth: { p: 1.29, t: "online", v: "2026-12-08", note: "Kroger Baby Carrots, 16 oz — kroger.com" }, freshthyme: { p: 1.79, t: "online", v: "2026-12-08", note: "Organic Baby Carrots, 1 lb — Fresh Thyme site" }, aldinhigh: { p: 0.89, t: "shelf", v: "2026-12-08", note: "Baby Peeled Carrots, 16 oz — Aldi (API.SH)" }, genhigh: { p: 1.79, t: "online", v: "2026-12-08", note: "Giant Eagle Baby Cut Carrots, 1 lb — Giant Eagle site" } },
    avocados: { kroger: { p: 0.88, t: "shelf", v: "2026-11-29", note: "medium ripe, each — Kroger API" }, walmart: { p: 0.72, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 0.99, t: "shelf", v: "2026-11-29", note: "sale, orig. $1.50" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Avocado, extra large, each" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "West Pak Large Hass Avocado, each" }, sams: { p: 1.43, t: "member", v: "2026-11-29", size: "5 ct", note: "Avocados, 5 ct $7.17" }, wholefoods: { p: 1.39, t: "member", v: "2026-11-29", note: "Medium Hass Avocado; regular $1.49, Prime 7% off" }, aldi: { p: 0.65, t: "shelf", v: "2026-11-30", note: "Large Avocados, each — Aldi (API.SH)" }, krogerworth: { p: 0.79, t: "online", v: "2026-12-08", note: "Fresh Medium Hass Avocado, each — kroger.com" }, freshthyme: { p: 1.49, t: "online", v: "2026-12-08", note: "Hass Avocado, each — Fresh Thyme site" }, aldinhigh: { p: 0.69, t: "shelf", v: "2026-12-08", note: "Large Avocados, each, 1 each — Aldi (API.SH)" }, genhigh: { p: 1.50, t: "online", v: "2026-12-08", note: "Avocado, each — Giant Eagle site" } },
    peppers: { kroger: { p: 0.89, t: "shelf", v: "2026-11-29", note: "large green bell pepper, each — Kroger API" }, walmart: { p: 0.86, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.09, t: "shelf", v: "2026-11-29", note: "Green Pepper, each" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Green Bell Pepper, each" }, target: { p: 0.95, t: "shelf", v: "2026-11-29", size: "2 ct", note: "2 ct $1.89; no single pepper listed" }, costco: { p: 1, t: "online", v: "2026-11-29", size: "6 ct", note: "Mixed Bell Peppers, 6 ct $5.99" }, sams: { p: 0.91, t: "member", v: "2026-11-29", size: "6 ct", note: "Green Bell Peppers, 6 ct $5.47" }, aldi: { p: 0.9, t: "shelf", v: "2026-11-30", size: "3 ct", note: "Freshire Farms Green Peppers, 3 ct $2.69 — Aldi (API.SH)" }, krogerworth: { p: 0.99, t: "online", v: "2026-12-08", note: "Fresh Large Green Bell Pepper, each — kroger.com" }, freshthyme: { p: 0.95, t: "online", v: "2026-12-08", note: "Green Bell Pepper, each — Fresh Thyme site" }, genhigh: { p: 1.09, t: "online", v: "2026-12-08", note: "Green Bell Pepper, each — Giant Eagle site" } },
    groundbeef: { kroger: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Kroger 80/20 1 lb roll — Kroger API" }, krogerpolaris: { p: 4, t: "shelf", v: "2026-11-29", note: "Kroger® 80/20 Ground Beef Roll 3 LB (Limit 2 at sale price), 3 lb — Limit 2 at sale price" }, gianteagle: { p: 6.99, t: "shelf", v: "2026-11-29", note: "80/20 Value Pack, 3 lb $20.97" }, gewesterville: { p: 6.99, t: "online", v: "2026-11-29", note: "Giant Eagle Ground Beef, 80% Lean 20% Fat, Value Pack, 3 lb (avg.)" }, meijer: { p: 3.79, t: "shelf", v: "2026-11-29", note: "80/20 Family Pack ~3 lb $11.37; sale, save $3.00/lb (orig. $20.37/pkg)" }, meijerlewis: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer 80/20 Ground Beef Family Pack, Approx. 3 lb — Save $3.00/lb" }, walmart: { p: 4.99, t: "shelf", v: "2026-11-29", note: "2 lb pack $9.97 (Walmart connector, ZIP 43219)" }, walmartlewis: { p: 4.73, t: "shelf", v: "2026-11-29", note: "Ground Beef 80% Lean/20% Fat, All Natural, 4 lb Tray, 4 lb — Rollback" }, target: { p: 6.89, t: "shelf", v: "2026-11-29", note: "Our Certified 80/20 Ground Chuck, 1 lb" }, targetpolaris: { p: 7.39, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh All Natural 80/20 Ground Beef - 1lb, 1lb" }, sams: { p: 5.57, t: "member", v: "2026-11-29", note: "Member's Mark 80/20 Ground Chuck Roll, ~10.8 lb $59.99" }, wholefoods: { p: 7.49, t: "shelf", v: "2026-11-29", note: "365 Ground Beef 80/20, 16 oz" }, aldi: { p: 5.29, t: "shelf", v: "2026-11-30", note: "80% Lean 20% Fat Ground Beef, $5.29/lb — Aldi (API.SH)" }, krogerworth: { p: 5.99, t: "online", v: "2026-12-08", note: "Kroger Ground Beef 80/20, $5.99/lb — sale, reg $6.79/lb — kroger.com" }, freshthyme: { p: 6.99, t: "online", v: "2026-12-08", note: "Fresh Ground Beef 80% Lean, $6.99/lb — Fresh Thyme site" }, aldinhigh: { p: 5.29, t: "shelf", v: "2026-12-08", note: "80% Lean 20% Fat Ground Beef, $5.29/lb — Aldi (API.SH)" }, genhigh: { p: 6.99, t: "online", v: "2026-12-08", note: "Giant Eagle Ground Beef 80/20 Value Pack, $6.99/lb; 10 lb tube $4.49/lb — Giant Eagle site" } },
    thighs: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Heritage Farm bone-in skin-on — Kroger API" }, walmart: { p: 1.19, t: "shelf", v: "2026-11-29", note: "5 lb bag drumsticks $5.94 (Walmart connector, ZIP 43219)" }, gianteagle: { p: 2.79, t: "shelf", v: "2026-11-29", note: "3.5 lb tray $9.77" }, meijer: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Bone-In Thighs Family Pack ~4.5 lb $8.06" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather Air Chilled Drumsticks, priced per lb" }, sams: { p: 0.98, t: "member", v: "2026-11-29", note: "Member's Mark Chicken Drumsticks, ~5 lb pkg $4.89; bone-in thighs $1.38/lb" }, wholefoods: { p: 5.99, t: "shelf", v: "2026-11-29", note: "365 Chicken Thighs, per lb" }, aldi: { p: 1.55, t: "shelf", v: "2026-11-30", note: "Family Pack Bone-In Skin-On Chicken Thighs, $1.55/lb — Aldi (API.SH); leg quarters $1.19/lb" }, krogerworth: { p: 1.29, t: "online", v: "2026-12-08", note: "Heritage Farm Bone-In Skin-On Chicken Thighs, $1.29/lb — sale — kroger.com" }, freshthyme: { p: 1.99, t: "online", v: "2026-12-08", note: "Fresh Chicken Thighs Family Pack, $1.99/lb — Fresh Thyme site" }, aldinhigh: { p: 1.55, t: "shelf", v: "2026-12-08", note: "Family Pack Bone-In Skin-On Chicken Thighs, per lb, $1.55/lb — Aldi (API.SH)" }, genhigh: { p: 1.49, t: "online", v: "2026-12-08", note: "Giant Eagle Chicken Thighs Bone-In, $1.49/lb — sale — Giant Eagle site" } },
    porkchops: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", note: "bone-in assorted end — Kroger API" }, walmart: { p: 3.77, t: "shelf", v: "2026-11-29", note: "boneless family pack tray, $3.77/lb unit price (Walmart connector, ZIP 43219)" }, gianteagle: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Boneless Loin Center Cut, 1 lb tray; sale, orig. $7.49/lb" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Assorted Bone-In ~3.75 lb pkg $7.46; sale, save $2.00/lb (orig. $14.96/pkg); first pass — site blocked re-check" }, target: { p: 4.29, t: "shelf", v: "2026-11-29", note: "Good & Gather Bone-in Thin Cut Center Cut, priced per lb" }, sams: { p: 2.48, t: "member", v: "2026-11-29", note: "Member's Mark Boneless Center Cut Pork Loin Chops, priced per lb" }, wholefoods: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Bone-In Pork Loin Chops, per lb" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Assorted Pork Chops, $2.79/lb — Aldi (API.SH); boneless center cut $3.99/lb" }, marcs: { p: 3.99, t: "shelf", v: "2026-12-01", note: "Bone-In Center Cut Pork Chops — weekly ad, Dec 2–8" }, krogerworth: { p: 4.44, t: "online", v: "2026-12-08", note: "Kroger Bone-In Pork Loin Chops, $4.44/lb — kroger.com" }, freshthyme: { p: 4.49, t: "online", v: "2026-12-08", note: "Boneless Pork Chops, $4.49/lb — Fresh Thyme site" }, aldinhigh: { p: 2.79, t: "shelf", v: "2026-12-08", note: "Assorted Pork Chops, $2.79/lb — Aldi (API.SH)" }, genhigh: { p: 4.99, t: "online", v: "2026-12-08", note: "Giant Eagle Bone-In Center Cut Pork Chops Family Pack, $4.99/lb — sale — Giant Eagle site" } },
    steak: { kroger: { p: 15.99, t: "member", v: "2026-12-02", note: "Choice boneless strip, value pack — $18.99/lb regular, $15.99/lb card (ad)" }, krogerpolaris: { p: 17.99, t: "shelf", v: "2026-11-29", note: "Choice Boneless Beef Strip Steak, about $42.28 each" }, gianteagle: { p: 16.95, t: "shelf", v: "2026-11-29", note: "Prime Certified Angus strip, 1.5 lb tray $25.43; sale, orig. $40.49" }, gewesterville: { p: 12.95, t: "online", v: "2026-11-29", note: "Market District Steak, Strip, Boneless, Value Pack, 3 lb (avg.) — sale" }, meijer: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Certified Angus NY Strip, ~1 lb pkg; first pass — site blocked re-check" }, meijerlewis: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless New York Strip Steak, approx. 1 lb/pkg" }, walmart: { p: 14.87, t: "shelf", v: "2026-11-29", note: "Choice Angus 1 per pack 0.6–1.5 lb $13.38" }, walmartlewis: { p: 14.87, t: "shelf", v: "2026-11-29", note: "New York Strip Steak, Choice Angus Beef, 1 per Package, Fresh, 0.6–1.5 lb" }, target: { p: 17.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Choice Angus NY Strip, priced per lb (ribeye $19.99/lb)" }, sams: { p: 14.12, t: "member", v: "2026-11-29", note: "Member's Mark Grass Fed NY Strip, priced per lb (USDA Choice Angus NY strip $13.97/lb, $47.50 pkg, also listed)" }, wholefoods: { p: 25.99, t: "shelf", v: "2026-11-29", note: "New York Strip Steak, per lb (ribeye $26.99/lb)" }, aldi: { p: 11.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Boneless New York Strip Steak, $11.99/lb — Aldi (API.SH); Choice Black Angus strip $14.79/lb" }, krogerworth: { p: 14.99, t: "online", v: "2026-12-08", note: "Choice Boneless NY Strip Steak, $14.99/lb — sale — kroger.com" }, freshthyme: { p: 11.49, t: "online", v: "2026-12-08", note: "Beef Choice Boneless NY Strip Value Pack, $11.49/lb — sale thru Dec 25, reg $12.99/lb — Fresh Thyme site" }, aldinhigh: { p: 11.99, t: "shelf", v: "2026-12-08", note: "USDA Grass Fed Boneless New York Strip Steak, per lb, $11.99/lb — Aldi (API.SH)" }, genhigh: { p: 18.99, t: "online", v: "2026-12-08", note: "Market District Certified Angus NY Strip Steak, $18.99/lb — Giant Eagle site" } },
    ribeye: { kroger: { p: 20.99, t: "shelf", v: "2026-11-30", note: "Choice boneless ribeye — E Broad (Scavio)" }, krogerpolaris: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Kroger® Thin Sliced Beef Ribeye Steak, about $28.59 each" }, gewesterville: { p: 20.49, t: "online", v: "2026-11-29", note: "Market District Beef, Semi Boneless, Rib MD Cab, 1.2 lb (avg.)" }, meijerlewis: { p: 21.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless Ribeye Steak, approx. 0.75 lb/pkg" }, walmart: { p: 15.87, t: "shelf", v: "2026-11-29", note: "Choice Angus 1 per pack 0.9–1.6 lb $17.46" }, walmartlewis: { p: 15.87, t: "shelf", v: "2026-11-29", note: "Ribeye Steak, Choice Angus Beef, 1 per Package, Fresh, 0.9–1.6 lb" }, target: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Choice Angus ribeye, priced per lb" }, targetpolaris: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Beef Ribeye Steak - 0.62-1.13 lbs - price per lb, 0.62-1.13 lbs — Final price based on weight" }, costco: { p: 22.86, t: "online", v: "2026-11-29", note: "Great Southern Grass Fed Ribeye Steaks, 14 x 12 oz, 10.5 lb $239.99" }, aldi: { p: 12.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Ribeye Steak, $12.99/lb — Aldi (API.SH); Choice Black Angus ribeye $15.79/lb" }, krogerworth: { p: 20.99, t: "online", v: "2026-12-08", note: "Choice Boneless Ribeye Steak, $20.99/lb — kroger.com" }, freshthyme: { p: 14.79, t: "online", v: "2026-12-08", note: "Thomas Farms Grass Fed Ribeye Value Pack, $14.79/lb — Fresh Thyme site" }, aldinhigh: { p: 12.99, t: "shelf", v: "2026-12-08", note: "USDA Grass Fed Ribeye Steak, $12.99/lb — Aldi (API.SH)" }, genhigh: { p: 21.99, t: "online", v: "2026-12-08", note: "Market District Certified Angus Ribeye Steak, $21.99/lb — Giant Eagle site" } },
    sirloin: { target: { p: 12.99, t: "shelf", v: "2026-11-29", note: "Good & Gather top sirloin, was $14.99/lb, new lower price" }, aldi: { p: 9.99, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Top Sirloin Steak, $9.99/lb — Aldi (API.SH)" }, kroger: { p: 17.58, t: "shelf", v: "2026-11-30", note: "Private Selection Choice Angus top sirloin, 10 oz $10.99 — E Broad (Scavio); per-lb cut temporarily out of stock" }, walmart: { p: 11.94, t: "shelf", v: "2026-11-29", note: "Top sirloin family pack 1.15–2.0 lb $17.31; sirloin tender $14.94/lb also listed" }, krogerworth: { p: 13.99, t: "online", v: "2026-12-08", note: "Private Selection Angus Top Sirloin Steak, $13.99/lb — sale — kroger.com" }, freshthyme: { p: 11.99, t: "online", v: "2026-12-08", note: "Beef Choice Boneless Top Sirloin Steak, $11.99/lb — Fresh Thyme site" }, aldinhigh: { p: 9.99, t: "shelf", v: "2026-12-08", note: "USDA Choice Black Angus Top Sirloin Steak, per lb, $9.99/lb — Aldi (API.SH)" }, genhigh: { p: 14.99, t: "online", v: "2026-12-08", note: "Market District Certified Angus Top Sirloin Filet, $14.99/lb — Giant Eagle site" } },
    chuckroast: { walmart: { p: 7.97, t: "shelf", v: "2026-11-29", note: "Choice Angus 1.6–2.85 lb $17.93" }, target: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Good & Gather boneless, was $9.99/lb, new lower price" }, aldi: { p: 7.89, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Chuck Roast, $7.89/lb — Aldi (API.SH); seasoned chuck $6.99/lb" }, kroger: { p: 7.99, t: "clip", v: "2026-12-02", note: "Choice chuck roast — $10.99/lb regular, $9.99/lb card, $7.99/lb with $2 digital coupon (ad)" }, krogerworth: { p: 8.99, t: "online", v: "2026-12-08", note: "Choice Beef Chuck Roast, $8.99/lb — sale — kroger.com" }, aldinhigh: { p: 7.89, t: "shelf", v: "2026-12-08", note: "USDA Choice Black Angus Chuck Roast, per lb, $7.89/lb — Aldi (API.SH)" }, genhigh: { p: 10.29, t: "online", v: "2026-12-08", note: "Market District Boneless Chuck Roast, $10.29/lb — Giant Eagle site" } },
    wings: { kroger: { p: 2.29, t: "member", v: "2026-12-02", note: "Heritage Farm bone-in — $3.49/lb regular, $2.29/lb card (ad)" }, krogerpolaris: { p: 2.25, t: "shelf", v: "2026-11-29", note: "Heritage Farm® Bone In Skin On Chicken Party Wings, 64 oz (4 lb)" }, gewesterville: { p: 3, t: "online", v: "2026-11-29", note: "Bell & Evans Cut Chicken Wings Family Pack 2.5 lb, 2.5 lb" }, meijerlewis: { p: 4.19, t: "shelf", v: "2026-11-29", note: "Meijer Bone-In Chicken Wings 100% All Natural, approx. 1.75 lb/pkg — Buy 1 Get 1 50% Off" }, walmart: { p: 3.84, t: "shelf", v: "2026-11-29", note: "Tyson tray 1.0–3.0 lb $7.53" }, walmartlewis: { p: 2.5, t: "shelf", v: "2026-11-29", note: "Great Value All Natural Chicken Wing Sections, 8 lb (Frozen), 8 lb" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Good & Gather air chilled 0.75–1.90 lb, max $7.58" }, targetpolaris: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ No Antibiotics Ever Air Chilled Chicken Wings - 0.75-1.90lbs - price per lb, 0.75-1.90lbs — Final price based on weight" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Kirkwood Chicken Wings Family Pack, $2.49/lb — Aldi (API.SH)" }, krogerworth: { p: 3.49, t: "online", v: "2026-12-08", note: "Heritage Farm Chicken Wings, $3.49/lb — kroger.com" }, freshthyme: { p: 2.99, t: "online", v: "2026-12-08", note: "Fresh Chicken Wings, $2.99/lb — sale thru Dec 29, reg $4.29/lb — Fresh Thyme site" }, aldinhigh: { p: 2.49, t: "shelf", v: "2026-12-08", note: "Chicken Wings Family Pack, $2.49/lb — Aldi (API.SH)" }, genhigh: { p: 4.99, t: "online", v: "2026-12-08", note: "Giant Eagle Chicken Wings Family Size, $4.99/lb — Giant Eagle site" } },
    wholechicken: { walmart: { p: 1.46, t: "shelf", v: "2026-11-29", note: "Tyson whole 3.5–8.5 lb $8.73" }, aldi: { p: 1.59, t: "shelf", v: "2026-11-30", note: "Never Any! Fresh Whole Chicken, $1.59/lb — Aldi (API.SH)" }, kroger: { p: 1.49, t: "shelf", v: "2026-11-30", note: "Heritage Farm whole chicken, per lb — E Broad (Scavio)" }, krogerworth: { p: 1.49, t: "online", v: "2026-12-08", note: "Heritage Farm Whole Chicken, $1.49/lb — kroger.com" }, freshthyme: { p: 3.49, t: "online", v: "2026-12-08", note: "Abf Whole Fryer Chicken, $3.49/lb — Fresh Thyme site" }, aldinhigh: { p: 1.59, t: "shelf", v: "2026-12-08", note: "Never Any! Fresh Whole Chicken, per lb, $1.59/lb — Aldi (API.SH)" }, genhigh: { p: 2.49, t: "online", v: "2026-12-08", note: "Giant Eagle Fresh Young Whole Frying Chicken, $2.49/lb — Giant Eagle site" } },
    rotisserie: { kroger: { p: 7.99, t: "shelf", v: "2026-11-30", note: "Private Selection Classic Seasoned hot, 32 oz — E Broad (Scavio); $6.00 promo shown, no end date" }, walmart: { p: 5.97, t: "shelf", v: "2026-11-29", note: "hot, 2.25 lb" }, walmartlewis: { p: 5.97, t: "shelf", v: "2026-11-29", size: "1 whole hot chicken, 2.25 lb", note: "(Hot) Freshness Guaranteed Traditional Rotisserie Whole Chicken, 2.25 lb, 1 whole hot chicken, 2.25 lb" }, krogerworth: { p: 6.00, t: "online", v: "2026-12-08", note: "Private Selection Roasted Chicken, 32 oz — kroger.com" }, genhigh: { p: 6.99, t: "online", v: "2026-12-08", note: "Giant Eagle Rotisserie Chicken, each — Giant Eagle site" } },
    deliham: { kroger: { p: 9.99, t: "clip", v: "2026-12-02", note: "Private Selection Black Forest, sliced to order — $10.99/lb card, $9.99/lb with digital coupon (ad)" }, krogerworth: { p: 11.99, t: "online", v: "2026-12-08", note: "Private Selection Black Forest Deli Ham, $11.99/lb — kroger.com" }, genhigh: { p: 6.99, t: "online", v: "2026-12-08", note: "Giant Eagle Cooked Ham, deli sliced $6.99/lb — Giant Eagle site" } },
    bacon: { kroger: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Smithfield 16 oz, sale price — Kroger API" }, krogerpolaris: { p: 3.99, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Kroger® Naturally Hardwood Smoked Bacon, 16 oz" }, gianteagle: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Bacon, 16 oz; sale, orig. $5.99" }, gewesterville: { p: 4.99, t: "online", v: "2026-11-29", size: "16 oz", note: "Giant Eagle Bacon, Original, Sliced, 16 oz — sale" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Meijer Hardwood Smoked Bacon, 16 oz; first pass — site blocked re-check" }, meijerlewis: { p: 4.49, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Hardwood Smoked Bacon, 16 oz, 16 oz" }, walmart: { p: 3.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 4.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Naturally Hickory Smoked Thick Cut Sliced Bacon, 16 oz" }, target: { p: 4.39, t: "shelf", v: "2026-11-29", note: "Market Pantry Hardwood Smoked Thick Cut Bacon, 16 oz" }, targetpolaris: { p: 4.39, t: "shelf", v: "2026-11-29", size: "16oz", note: "Market Pantry™ Hardwood Smoked Thick Cut Bacon - 16oz, 16oz" }, sams: { p: 3.49, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Hickory Smoked Bacon, 3 x 1 lb $10.47" }, aldi: { p: 3.95, t: "shelf", v: "2026-11-30", note: "Appleton Farms Premium Sliced Bacon, 16 oz — Aldi (API.SH)" }, marcs: { p: 3.99, t: "shelf", v: "2026-12-01", size: "16 oz pack", note: "Smithfield Original Bacon 12 oz $2.99 — $3.99 per 16 oz; Hillandale Farms 12 oz also $2.99 — weekly ad, Dec 2–8" }, krogerworth: { p: 4.79, t: "online", v: "2026-12-08", note: "Kroger Hardwood Smoked Bacon, 16 oz — kroger.com" }, freshthyme: { p: 11.49, t: "online", v: "2026-12-08", note: "Boar's Head Bacon, 16 oz — Fresh Thyme site" }, aldinhigh: { p: 3.95, t: "shelf", v: "2026-12-08", note: "Appleton Farms Premium Sliced Bacon, 16 oz — Aldi (API.SH)" }, genhigh: { p: 4.99, t: "online", v: "2026-12-08", note: "Kentucky Legend Hickory Bacon, 16 oz — sale, reg $8.29 — Giant Eagle site" } },
    turkey: { kroger: { p: 3.33, t: "shelf", v: "2026-11-29", note: "85/15, 3 lb tray $10.00 — Kroger API" }, walmart: { p: 1.98, t: "shelf", v: "2026-11-29", note: "FESTIVE frozen 1 lb roll (Walmart connector, ZIP 43219)" }, gianteagle: { p: 5.99, t: "shelf", v: "2026-11-29", note: "85% Lean, 16 oz; Pick 5 for $25" }, meijer: { p: 3.99, t: "shelf", v: "2026-11-29", note: "85/15 Ground Turkey Roll, 16 oz frozen (fresh Jennie-O 85% 16 oz $5.29); first pass — site blocked re-check" }, target: { p: 5.29, t: "shelf", v: "2026-11-29", note: "Good & Gather 93/7 Ground Turkey, 1 lb" }, costco: { p: 109.99, t: "online", v: "2026-11-29", size: "12 lb", note: "Jaindl Premium Ground Turkey, 12 x 1 lb $109.99" }, sams: { p: 4.55, t: "member", v: "2026-11-29", note: "Jennie-O 93/7 Ground Turkey, 2 x 2.5 lb $22.77" }, wholefoods: { p: 5.99, t: "shelf", v: "2026-11-29", note: "365 93% Lean Ground Turkey, 16 oz" }, aldi: { p: 2.19, t: "shelf", v: "2026-11-30", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH)" }, krogerworth: { p: 4.99, t: "online", v: "2026-12-08", note: "Kroger 85/15 Ground Turkey, 1 lb — kroger.com" }, freshthyme: { p: 7.89, t: "online", v: "2026-12-08", note: "Shady Brook Farms Ground Turkey 93% Lean, 16 oz — Fresh Thyme site" }, aldinhigh: { p: 2.19, t: "shelf", v: "2026-12-08", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH)" }, genhigh: { p: 5.99, t: "online", v: "2026-12-08", note: "Giant Eagle Ground Turkey 85% Lean, 16 oz — sale — Giant Eagle site" } },
    milkgal: { kroger: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Kroger Vitamin D whole — Kroger API" }, krogerpolaris: { p: 2.39, t: "shelf", v: "2026-11-29", note: "Kroger® Vitamin D Whole Milk Gallon, 1 gal" }, gianteagle: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Whole Milk, 1 gal" }, gewesterville: { p: 2.99, t: "online", v: "2026-11-29", note: "Giant Eagle Whole Milk, with Vitamin D, Grade A, 1 gl" }, meijer: { p: 2.74, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, 1 gal; first pass — site blocked re-check" }, meijerlewis: { p: 2.39, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, Gallon, 1 gal" }, walmart: { p: 2.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 2.54, t: "shelf", v: "2026-11-29", note: "Great Value Whole Vitamin D Milk, Gallon, 1 gal (128 fl oz)" }, target: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Vitamin D Whole Milk, 1 gal" }, targetpolaris: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Vitamin D Whole Milk - 1gal, 1gal" }, sams: { p: 3.87, t: "member", v: "2026-11-29", note: "Member's Mark Vitamin D Whole Milk, 1 gal" }, wholefoods: { p: 6.39, t: "shelf", v: "2026-11-29", note: "365 Whole Milk, 1 gal" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Friendly Farms Whole Milk, 1 gal — Aldi (API.SH)" }, krogerworth: { p: 1.49, t: "online", v: "2026-12-08", note: "Kroger Vitamin D Whole Milk, 1 gal — sale, reg $3.39, limit 5 — kroger.com" }, freshthyme: { p: 7.79, t: "online", v: "2026-12-08", note: "Fresh Thyme Organic Vitamin D Whole Milk, 1 gal — Fresh Thyme site" }, aldinhigh: { p: 2.87, t: "shelf", v: "2026-12-08", note: "Friendly Farms Whole Milk, 1 gal — Aldi (API.SH)" }, genhigh: { p: 2.99, t: "online", v: "2026-12-08", note: "Giant Eagle Whole Milk, 1 gal — Giant Eagle site" } },
    butter: { kroger: { p: 3.00, t: "member", v: "2026-12-02", note: "Challenge 16 oz — $5.99 regular, Buy 1 Get 1 Free with card = $3.00 each when you buy 2 (ad); stick format not confirmed in API" }, krogerpolaris: { p: 3.29, t: "shelf", v: "2026-11-29", size: "4 sticks / 16 oz", note: "Kroger® Salted Butter Sticks, 4 sticks / 16 oz — Everyday Low Price" }, gianteagle: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Salted Butter, 4 sticks" }, gewesterville: { p: 2.99, t: "online", v: "2026-11-29", size: "16 oz", note: "Giant Eagle Salted Butter, 4 Sticks, 16 oz" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Meijer Salted Butter Sticks, 4 ct; first pass — site blocked re-check" }, meijerlewis: { p: 2.99, t: "shelf", v: "2026-11-29", size: "16 oz (1 lb, 4 quarters)", note: "Challenge Salted Butter Quarters, 16 oz, 16 oz (1 lb, 4 quarters) — Save $1.50" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 2.96, t: "shelf", v: "2026-11-29", size: "16 oz / 1 lb, 4 sticks", note: "Great Value Sweet Cream Salted Butter, 4 Sticks, 16 oz / 1 lb, 4 sticks" }, target: { p: 3.19, t: "shelf", v: "2026-11-29", note: "Good & Gather Salted Stick Butter, 1 lb" }, targetpolaris: { p: 3.19, t: "shelf", v: "2026-11-30", note: "Good & Gather™ Salted Stick Butter - 1lb, 1lb/4ct — 4-pack $3.19" }, costco: { p: 5.5, t: "online", v: "2026-11-29", size: "bulk pack", note: "Kirkland Grass-Fed Butter, 4 x 8 oz (2 lb) $10.99" }, sams: { p: 2.25, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Unsalted Sweet Cream Butter, 16 sticks (4 lb) $8.98" }, wholefoods: { p: 3.99, t: "shelf", v: "2026-11-29", note: "365 Salted Butter, 4 sticks" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Countryside Creamery Salted Butter Quarters, 16 oz — was $2.89 — Aldi (API.SH)" }, marcs: { p: 1.0, t: "shelf", v: "2026-12-01", note: "Essential Everyday Butter Quarters 16 oz — 5/$5 mix & match (also 2/$5) — weekly ad, Dec 2–8" }, krogerworth: { p: 3.29, t: "online", v: "2026-12-08", note: "Kroger Salted Butter Sticks, 16 oz — kroger.com" }, freshthyme: { p: 10.49, t: "online", v: "2026-12-08", note: "Organic Valley Salted Butter, 16 oz — Fresh Thyme site" }, aldinhigh: { p: 2.89, t: "shelf", v: "2026-12-08", note: "Countryside Creamery Salted Butter Quarters, 16 oz — Aldi (API.SH)" }, genhigh: { p: 2.99, t: "online", v: "2026-12-08", note: "Giant Eagle Salted Butter, 4 sticks 16 oz — Giant Eagle site" } },
    slicedcheese: { kroger: { p: 1.65, t: "shelf", v: "2026-11-29", size: "bulk pack", note: "Kroger Singles 16 oz $3.29; 8 oz equiv $1.65 — Kroger API" }, walmart: { p: 2.48, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 2.69, t: "shelf", v: "2026-11-29", note: "Giant Eagle Sliced Sharp Cheddar, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", note: "Meijer Sliced Mild Cheddar, 8 oz; first pass — site blocked re-check" }, target: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Good & Gather Mild Cheddar Deli Sliced, 8 oz" }, costco: { p: 2.25, t: "online", v: "2026-11-29", size: "bulk pack", note: "Finlandia Premium Cheese Slices, 2 lb $8.99" }, sams: { p: 1.61, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Sliced Mild Cheddar, 2 lb $6.42" }, wholefoods: { p: 3.69, t: "shelf", v: "2026-11-29", note: "365 Sharp Cheddar Slices, 8 oz" }, aldi: { p: 1.59, t: "shelf", v: "2026-11-30", note: "Happy Farms Deli Sliced Sharp Cheddar, 8 oz — Aldi (API.SH)" }, marcs: { p: 1.0, t: "shelf", v: "2026-12-01", note: "Essential Everyday Sliced Cheese 7–8 oz — 5/$5 mix & match (also 2/$5) — weekly ad, Dec 2–8" }, krogerworth: { p: 3.49, t: "online", v: "2026-12-08", note: "Kraft Singles American, 8 oz — kroger.com" }, freshthyme: { p: 5.99, t: "online", v: "2026-12-08", note: "BelGioioso Fresh Mozzarella Sliced, 8 oz — Fresh Thyme site" }, aldinhigh: { p: 1.59, t: "shelf", v: "2026-12-08", note: "Happy Farms Deli Sliced Sharp Cheddar Cheese, 8 oz — Aldi (API.SH)" }, genhigh: { p: 2.69, t: "online", v: "2026-12-08", note: "Giant Eagle Sliced Sharp Cheddar, 8 oz — Giant Eagle site" } },
    creamcheese: { kroger: { p: 2.49, t: "member", v: "2026-12-02", note: "Philadelphia Original 8 oz — $3.49 regular, $2.49 card (ad)" }, krogerworth: { p: 1.79, t: "online", v: "2026-12-08", note: "Kroger Cream Cheese Brick, 8 oz — sale, reg $1.99 — kroger.com" }, freshthyme: { p: 2.99, t: "online", v: "2026-12-08", note: "Dutch Farms Cream Cheese, 8 oz — Fresh Thyme site" }, aldinhigh: { p: 1.45, t: "shelf", v: "2026-12-08", note: "Happy Farms Cream Cheese, 8 oz — Aldi (API.SH)" }, genhigh: { p: 1.89, t: "online", v: "2026-12-08", note: "Giant Eagle Cream Cheese Original, 8 oz — Giant Eagle site" } },
    whitebread: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger 20 oz loaf — Kroger API" }, krogerpolaris: { p: 1.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Smart Way™ Enriched White Bread, 16 oz — Everyday Low Price" }, gianteagle: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Old Home White Bread, 20 oz loaf" }, gewesterville: { p: 2.69, t: "online", v: "2026-11-29", size: "20 oz", note: "Bimbo Soft White Bread, 20 oz, White Bread, Bag, 20 oz — sale" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", note: "Meijer Round Top White Bread, 20 oz; first pass — site blocked re-check" }, meijerlewis: { p: 1.69, t: "shelf", v: "2026-11-29", size: "1 loaf (20 oz)", note: "Meijer Round Top White Bread, 20 oz, 1 loaf (20 oz)" }, walmart: { p: 1.43, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, walmartlewis: { p: 1.52, t: "shelf", v: "2026-11-29", size: "1 loaf (20 oz)", note: "Great Value White Sandwich Bread, 20 oz, 1 loaf (20 oz)" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", note: "Market Pantry White Sandwich Bread, 20 oz" }, targetpolaris: { p: 1.69, t: "shelf", v: "2026-11-29", size: "20oz loaf", note: "Market Pantry™ White Sandwich Bread - 20oz, 20oz loaf" }, sams: { p: 4.98, t: "member", v: "2026-11-29", size: "24 oz loaf", note: "Oroweat Protein White Bread, 24 oz loaf" }, wholefoods: { p: 2.69, t: "shelf", v: "2026-11-29", size: "16 oz", note: "365 Classic White Bread, 16 oz loaf" }, aldi: { p: 1.45, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" }, marcs: { p: 1.79, t: "shelf", v: "2026-12-01", size: "1 loaf, 20 oz", note: "Heiner’s Old Fashioned Bread 20 oz $1.79; Giant White Bread 24 oz also $1.99 (2/$3.98) — weekly ad, Dec 2–8" }, krogerworth: { p: 2.00, t: "online", v: "2026-12-08", note: "Kroger White Bread, 20 oz — kroger.com" }, freshthyme: { p: 3.19, t: "online", v: "2026-12-08", note: "Aunt Millie's Giant White Bread, 24 oz — Fresh Thyme site" }, aldinhigh: { p: 1.45, t: "shelf", v: "2026-12-08", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", note: "Wonder Classic White Bread, 20 oz — Giant Eagle site" } },
    buns: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger 8 ct — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Bimbo 8 ct (Walmart connector, ZIP 43219)" }, gianteagle: { p: 1.79, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Old Home Buns, 8 ct" }, meijer: { p: 1.59, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Meijer Hamburger Buns, 8 ct; first pass — site blocked re-check" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Market Pantry Hamburger Buns, 8 ct" }, sams: { p: 1.79, t: "member", v: "2026-11-29", size: "bulk pack", note: "Aunt Millie's Hamburger Buns, 16 ct $3.58" }, wholefoods: { p: 3.59, t: "shelf", v: "2026-11-29", size: "8 ct", note: "365 Classic White Hamburger Buns, 8 ct" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" }, krogerworth: { p: 1.99, t: "online", v: "2026-12-08", note: "Kroger White Hamburger Buns, 8 ct — kroger.com" }, aldinhigh: { p: 2.99, t: "shelf", v: "2026-12-08", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", note: "Wonder Hamburger Buns, 8 ct — Giant Eagle site" } },
    rice: { kroger: { p: 4.73, t: "shelf", v: "2026-11-29", size: "32 oz bag", note: "Kroger 32 oz $1.89; 5 lb equiv $4.73 — Kroger API" }, walmart: { p: 3.52, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Giant Eagle Long Grain White Rice, 5 lb" }, meijer: { p: 3.69, t: "shelf", v: "2026-11-29", note: "Meijer Extra Long Grain Rice, 5 lb; first pass — site blocked re-check" }, target: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Good & Gather Enriched Long Grain White Rice, 5 lb" }, costco: { p: 15.99, t: "online", v: "2026-11-29", size: "25 lb", note: "Supreme Long Grain Rice, 25 lb $15.99" }, sams: { p: 3.49, t: "member", v: "2026-11-29", size: "bulk pack", note: "ParExcellence Long Grain Rice, 10 lb $6.98 (Minute Instant 72 oz $5.84 also listed; Instant Savings $1.00 off Minute, ends Dec 15)" }, wholefoods: { p: 4.29, t: "shelf", v: "2026-11-29", note: "365 Long Grain White Rice, 5 lb" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb $3.99 — Aldi (API.SH); 3 lb long grain $2.65" }, krogerworth: { p: 5.49, t: "online", v: "2026-12-08", note: "Goya Canilla Extra Long Grain White Rice, 5 lb — kroger.com" }, freshthyme: { p: 7.59, t: "online", v: "2026-12-08", note: "Mahatma Extra Long Grain White Rice, 5 lb — Fresh Thyme site" }, aldinhigh: { p: 3.99, t: "shelf", v: "2026-12-08", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb — Aldi (API.SH)" }, genhigh: { p: 3.99, t: "online", v: "2026-12-08", note: "Giant Eagle Long Grain White Rice, 5 lb — Giant Eagle site" } },
    spaghetti: { kroger: { p: 1, t: "shelf", v: "2026-11-29", note: "Kroger 16 oz, sale price — Kroger API" }, walmart: { p: 1.36, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Giant Eagle Spaghetti, 16 oz" }, meijer: { p: 1.29, t: "shelf", v: "2026-11-29", note: "Meijer Spaghetti, 16 oz" }, target: { p: 1.39, t: "shelf", v: "2026-11-29", note: "Good & Gather Pot-Size Spaghetti, 16 oz" }, costco: { p: 1.59, t: "online", v: "2026-11-29", size: "bulk pack", note: "Garofalo Organic Spaghetti, 8 x 17.6 oz $13.99 (Santa Maria 10 lb $13.99 also listed)" }, sams: { p: 1.17, t: "member", v: "2026-11-29", size: "bulk pack", note: "Barilla Thin Spaghetti, 6 x 1 lb $7.02; Instant Savings $1.50 (was $8.52), ends Nov 29" }, wholefoods: { p: 1.19, t: "shelf", v: "2026-11-29", note: "365 Spaghetti, 16 oz" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" }, krogerworth: { p: 1.33, t: "online", v: "2026-12-08", note: "Kroger Spaghetti, 16 oz — kroger.com" }, freshthyme: { p: 1.69, t: "online", v: "2026-12-08", note: "Racconto Spaghetti, 16 oz — Fresh Thyme site" }, aldinhigh: { p: 0.95, t: "shelf", v: "2026-12-08", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" }, genhigh: { p: 1.49, t: "online", v: "2026-12-08", note: "Giant Eagle Spaghetti, 16 oz — Giant Eagle site" } },
    blackbeans: { kroger: { p: 1, t: "shelf", v: "2026-11-29", note: "Kroger 15.25 oz — Kroger API" }, walmart: { p: 0.92, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 1.39, t: "shelf", v: "2026-11-29", note: "Joan of Arc Black Beans, 15 oz (GE 15.5 oz $1.09 is cheaper but 15.5 oz)" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Meijer Reduced Sodium Black Beans, 15 oz" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Good & Gather Organic Low Sodium Black Beans, 15 oz (GG 15.5 oz $0.99 is cheaper but 15.5 oz)" }, costco: { p: 1.31, t: "online", v: "2026-11-29", size: "bulk pack", note: "S&W Organic Black Beans, 8 x 15 oz $10.49; Instant Savings $2.50, ends Dec 6" }, sams: { p: 1.12, t: "member", v: "2026-11-29", size: "bulk pack", note: "Bush's Black Beans, 6 x 15 oz $6.74" }, wholefoods: { p: 0.99, t: "shelf", v: "2026-11-29", note: "365 Unsalted Black Beans, 15 oz" }, aldi: { p: 0.85, t: "shelf", v: "2026-11-30", note: "ALDI Black Beans, 15 oz — Aldi (API.SH)" }, marcs: { p: 1.25, t: "shelf", v: "2026-12-01", note: "Ortega Black Beans 15 oz, 4/$5 — weekly ad, Dec 2–8" }, krogerworth: { p: 0.88, t: "online", v: "2026-12-08", size: "15.5 oz", note: "Kroger Black Beans, 15.5 oz — sale, reg $1.00 — kroger.com" }, freshthyme: { p: 1.09, t: "online", v: "2026-12-08", note: "Fresh Thyme Black Beans, 15 oz — Fresh Thyme site" }, aldinhigh: { p: 0.85, t: "shelf", v: "2026-12-08", note: "ALDI Black Beans, 15 oz — Aldi (API.SH)" }, genhigh: { p: 1.09, t: "online", v: "2026-12-08", size: "15.5 oz", note: "Giant Eagle Black Beans, 15.5 oz — Giant Eagle site" } },
    tuna: { kroger: { p: 0.97, t: "shelf", v: "2026-11-29", note: "Kroger 5 oz — Kroger API" }, walmart: { p: 0.96, t: "shelf", v: "2026-11-29", note: "single 5 oz can (Walmart connector, ZIP 43219)" }, gianteagle: { p: 1.29, t: "member", v: "2026-11-29", note: "StarKist Chunk Light, 5 oz; Everyday savings loyalty price" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Meijer Chunk Light Tuna in Water, 5 oz" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Good & Gather Chunk Light Tuna in Water, 5 oz" }, sams: { p: 0.92, t: "member", v: "2026-11-29", size: "bulk pack", note: "StarKist Chunk Light Tuna in Water, 12 x 5 oz $10.98" }, wholefoods: { p: 2.49, t: "shelf", v: "2026-11-29", note: "365 Unsalted Skipjack Tuna, 5 oz" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", note: "Northern Catch Chunk Light Tuna in Water, 5 oz — Aldi (API.SH)" }, krogerworth: { p: 0.97, t: "online", v: "2026-12-08", note: "Kroger Chunk Light Tuna in Water, 5 oz — kroger.com" }, freshthyme: { p: 1.79, t: "online", v: "2026-12-08", note: "Chicken Of The Sea Chunk Light Tuna, 5 oz — Fresh Thyme site" }, aldinhigh: { p: 0.95, t: "shelf", v: "2026-12-08", note: "Northern Catch Chunk Light Tuna in Water, 5 oz — Aldi (API.SH)" }, genhigh: { p: 1.09, t: "online", v: "2026-12-08", note: "Giant Eagle Chunk Light Tuna in Water, 5 oz — Giant Eagle site" } },
    peanutbutter: { kroger: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Kroger Creamy 16 oz, sale price — Kroger API" }, krogerpolaris: { p: 1.67, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Kroger® Creamy Peanut Butter, 16 oz — 3 For $5.00" }, gianteagle: { p: 2.19, t: "shelf", v: "2026-11-29", note: "Giant Eagle Creamy Peanut Butter, 16 oz" }, gewesterville: { p: 2.19, t: "online", v: "2026-11-29", size: "16 oz", note: "Giant Eagle Creamy Peanut Butter, 16 oz" }, meijer: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Meijer Creamy Peanut Butter, 16 oz" }, meijerlewis: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Creamy Peanut Butter, 16 oz, 16 oz" }, walmart: { p: 2.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value 16 oz (Walmart connector, ZIP 43219)" }, walmartlewis: { p: 1.52, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Natural No Stir Creamy Peanut Butter, 16 oz, 16 oz" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather Creamy Peanut Butter, 16 oz" }, targetpolaris: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16oz", note: "Good & Gather™ Creamy Peanut Butter - 16oz, 16oz" }, costco: { p: 2.33, t: "online", v: "2026-11-29", size: "2 × 48 oz", note: "Jif Creamy 48 oz 2-ct $13.99 — costco.com online" }, sams: { p: 1.56, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Natural Creamy Peanut Butter, 2 x 40 oz $7.78" }, wholefoods: { p: 2.39, t: "shelf", v: "2026-11-29", note: "365 Creamy Peanut Butter, 16 oz" }, aldi: { p: 1.49, t: "shelf", v: "2026-11-30", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz — Aldi (API.SH); 18 oz $1.59" }, krogerworth: { p: 2.59, t: "online", v: "2026-12-08", note: "Kroger Creamy Peanut Butter, 16 oz — kroger.com" }, freshthyme: { p: 3.99, t: "online", v: "2026-12-08", note: "Jif Natural Crunchy Peanut Butter, 16 oz — Fresh Thyme site" }, aldinhigh: { p: 1.49, t: "shelf", v: "2026-12-08", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz; 18 oz $1.59 — Aldi (API.SH)" }, genhigh: { p: 2.19, t: "online", v: "2026-12-08", note: "Giant Eagle Creamy Peanut Butter, 16 oz — Giant Eagle site" } },
    cheerios: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", size: "8.9 oz", note: "General Mills Cheerios — Kroger API" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "8.9 oz", note: "Walmart connector, ZIP 43219" }, costco: { p: 2.25, t: "online", v: "2026-11-29", size: "bulk pack", note: "General Mills Cheerios, 2 x 20.35 oz $8.49" }, sams: { p: 6.88, t: "member", v: "2026-11-29", size: "40.7 oz", note: "Cheerios, 40.7 oz (2-box pack) $6.88" }, krogerworth: { p: 3.99, t: "online", v: "2026-12-08", size: "8.9 oz", note: "Cheerios plain, 8.9 oz — sale, reg $4.29 — kroger.com" }, genhigh: { p: 6.39, t: "online", v: "2026-12-08", size: "12 oz", note: "Cheerios plain, 12 oz box — Giant Eagle site" } },
    sugar: { kroger: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Smart Way 4 lb — Kroger API" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Giant Eagle Granulated Sugar, 4 lb; sale, orig. $3.99" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Meijer Granulated Sugar, 4 lb; sale, $0.30 off (orig. $3.19)" }, target: { p: 3.39, t: "shelf", v: "2026-11-29", note: "Good & Gather Granulated Sugar, 4 lb" }, costco: { p: 5.60, t: "online", v: "2026-11-29", size: "organic bulk", note: "Kirkland organic 10 lb $13.99 — no plain white listed — costco.com online" }, sams: { p: 2.63, t: "member", v: "2026-11-29", size: "bulk bag", note: "Member's Mark Granulated Sugar, 10 lb $6.58" }, wholefoods: { p: 3.65, t: "member", v: "2026-11-29", note: "365 Cane Sugar, 4 lb; regular $4.39, Prime 17% off" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" }, krogerworth: { p: 4.39, t: "online", v: "2026-12-08", note: "Kroger Granulated Sugar, 4 lb — kroger.com" }, freshthyme: { p: 3.99, t: "online", v: "2026-12-08", note: "Pioneer Pure Granulated Sugar, 4 lb — sale thru Dec 29, reg $4.99 — Fresh Thyme site" }, aldinhigh: { p: 2.79, t: "shelf", v: "2026-12-08", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" }, genhigh: { p: 3.49, t: "online", v: "2026-12-08", note: "Giant Eagle Granulated Sugar, 4 lb — sale, reg $3.99 — Giant Eagle site" } },
    flour: { kroger: { p: 2, t: "shelf", v: "2026-11-29", note: "Kroger bleached AP flour, sale price — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 2.69, t: "shelf", v: "2026-11-29", note: "Giant Eagle All-Purpose Flour, 5 lb; sale, orig. $2.99" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Meijer All-Purpose Bleached Flour, 5 lb; sale, $0.60 off (orig. $2.59)" }, target: { p: 2.69, t: "shelf", v: "2026-11-29", note: "Good & Gather Unbleached All Purpose Flour, 5 lb" }, costco: { p: 5, t: "online", v: "2026-11-29", size: "bulk pack", note: "Kirkland Organic Unbleached Flour, 2 x 10 lb $19.99 (Gold Medal 10 lb 2-ct $14.49 with Instant Savings $4.50, ends Dec 6, also listed)" }, sams: { p: 2.38, t: "member", v: "2026-11-29", size: "bulk pack", note: "Gold Medal All Purpose Flour, 12 lb $5.72; Instant Savings $1.00 (was $6.72), ends Nov 29" }, wholefoods: { p: 2.9, t: "member", v: "2026-11-29", note: "365 All Purpose Flour, 5 lb; regular $3.49, Prime 17% off" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", note: "Baker's Corner All Purpose Flour, 5 lb — was $1.95 — Aldi (API.SH)" }, marcs: { p: 2.0, t: "shelf", v: "2026-12-01", note: "Gold Medal All Purpose Flour 5 lb, 2/$4 — 4-day deal Dec 3–6 — weekly ad, Dec 2–8" }, krogerworth: { p: 2.59, t: "online", v: "2026-12-08", note: "Kroger All-Purpose Flour, 5 lb — kroger.com" }, freshthyme: { p: 5.99, t: "online", v: "2026-12-08", note: "Bob's Red Mill All Purpose Flour, 5 lb — sale thru Dec 28, reg $6.49 — Fresh Thyme site" }, aldinhigh: { p: 1.95, t: "shelf", v: "2026-12-08", note: "Baker's Corner All Purpose Flour, 5 lb — Aldi (API.SH)" }, genhigh: { p: 2.69, t: "online", v: "2026-12-08", note: "Giant Eagle All-Purpose Flour, 5 lb — sale, reg $2.99 — Giant Eagle site" } },
    frozenpizza: { kroger: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Red Baron pepperoni, sale price — Kroger API" }, walmart: { p: 4.82, t: "shelf", v: "2026-11-29", note: "Red Baron 17.89 oz (Walmart connector, ZIP 43219)" }, gianteagle: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Tombstone Pepperoni, 18.5 oz; sale" }, meijer: { p: 3, t: "shelf", v: "2026-11-29", note: "Meijer Pepperoni Thin Crust Pizza, 15.4 oz; sale, $0.49 off (orig. $3.49)" }, target: { p: 4.37, t: "shelf", v: "2026-11-29", note: "Red Baron Pepperoni, 20.61 oz; Target Circle BOGO 25% off, ends tonight" }, costco: { p: 2.75, t: "online", v: "2026-11-29", size: "bulk pack", note: "Kirkland Cheese Pizza, 4 x 18.25 oz $10.99" }, sams: { p: 5.82, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Cauliflower Crust Cheese Pizza, 2 x 15 oz $11.63 (Rising Crust Pepperoni 3 pk $13.76, ~$4.59/each, also listed)" }, wholefoods: { p: 5.29, t: "shelf", v: "2026-11-29", note: "365 Four Cheese Thin Crust Pizza, 12.5 oz" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" }, marcs: { p: 4.49, t: "shelf", v: "2026-12-01", note: "DiGiorno Classic Crust Pizza 16.9–19.1 oz — weekly ad, Dec 2–8" }, krogerworth: { p: 4.00, t: "online", v: "2026-12-08", note: "Kroger Pepperoni Rising Crust Pizza, 27.7 oz — sale, reg $4.49 — kroger.com" }, freshthyme: { p: 4.99, t: "online", v: "2026-12-08", note: "Jack's Original Pepperoni Frozen Pizza, 14.3 oz — Fresh Thyme site" }, aldinhigh: { p: 2.99, t: "shelf", v: "2026-12-08", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" }, genhigh: { p: 7.99, t: "online", v: "2026-12-08", note: "Giant Eagle Four Cheese Pizza, 14.1 oz — Giant Eagle site" } },
    water24: { kroger: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Kroger 24 pk, sale price — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 4.29, t: "shelf", v: "2026-11-29", note: "Giant Eagle Purified Water, 24 x 16.9 oz; Buy 3 for $10" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Meijer Purified Water, 24 x 16.9 oz; sale, $0.50 off (orig. $3.99)" }, target: { p: 4.29, t: "shelf", v: "2026-11-29", note: "DASANI Purified Water, 24 x 16.9 oz; sale, reg. $5.69" }, sams: { p: 2.57, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Purified Water, 40 x 16.9 oz $4.28" }, aldi: { p: 3.19, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Water, 24 pack — Aldi (API.SH)" }, marcs: { p: 3.5, t: "shelf", v: "2026-12-01", note: "Niagara Purified Drinking Water .5L 24 pk, 2/$7 — weekly ad, Dec 2–8" }, krogerworth: { p: 4.19, t: "online", v: "2026-12-08", note: "Kroger Purified Drinking Water, 24-pack — kroger.com" }, aldinhigh: { p: 3.19, t: "shelf", v: "2026-12-08", note: "Puraqua Purified Water, 24 pack — Aldi (API.SH)" }, genhigh: { p: 4.29, t: "online", v: "2026-12-08", note: "Giant Eagle Purified Water 24-pack — sale, Buy 2 Get 1 Free — Giant Eagle site" } },
    watergal: { kroger: { p: 1.59, t: "shelf", v: "2026-11-29", note: "Kroger 1 gallon — Kroger API" }, walmart: { p: 1.47, t: "shelf", v: "2026-11-29", note: "6-pack $8.82 (Walmart connector, ZIP 43219)" }, gianteagle: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Giant Eagle Spring Water, 1 gal" }, meijer: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Meijer Purified Water, 1 gal" }, target: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Purified Water, 1 gal" }, sams: { p: 0.98, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Purified Water, 6 x 1 gal $5.88" }, wholefoods: { p: 1.59, t: "shelf", v: "2026-11-29", note: "365 Spring Water, 1 gal" }, aldi: { p: 1.35, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" }, krogerworth: { p: 1.59, t: "online", v: "2026-12-08", note: "Kroger Drinking Water, 1 gal — kroger.com" }, aldinhigh: { p: 1.35, t: "shelf", v: "2026-12-08", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" }, genhigh: { p: 1.79, t: "online", v: "2026-12-08", note: "Giant Eagle Spring Water, 1 gal — Giant Eagle site" } },
    oj: { kroger: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Kroger 100% OJ 64 oz — Kroger API" }, walmart: { p: 4.27, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, target: { p: 4.59, t: "shelf", v: "2026-11-29", note: "Good & Gather Pulp Free 100% Orange Juice, 64 oz" }, sams: { p: 4.27, t: "member", v: "2026-11-29", size: "bulk pack", note: "Member's Mark Pulp-Free 100% Orange Juice, 2 x 52 fl oz $6.94" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" }, krogerworth: { p: 6.99, t: "online", v: "2026-12-08", note: "Kroger 100% Orange Juice, 64 fl oz — kroger.com" }, freshthyme: { p: 4.79, t: "online", v: "2026-12-08", size: "46 oz", note: "Simply Orange, 46 fl oz — Fresh Thyme site" }, aldinhigh: { p: 3.75, t: "shelf", v: "2026-12-08", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" }, genhigh: { p: 4.49, t: "online", v: "2026-12-08", size: "46 oz", note: "Tropicana Pure Premium Orange Juice No Pulp, 46 fl oz — sale, reg $4.99 — Giant Eagle site" } },
    porkshoulder: { kroger: { p: 2.99, t: "shelf", v: "2026-11-29", note: "bone-in butt — Kroger API" }, walmart: { p: 1.84, t: "shelf", v: "2026-11-29", note: "Tyson bone-in butt roast, $1.84/lb unit price (Walmart connector, ZIP 43219)" }, gianteagle: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Bone-in Butt, whole ~7 lb $20.93; sale, orig. $31.43" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Bone-In Boston Roast; larger ~7 lb butt $13.93 (sale, orig. $20.93); ~4 lb pkg $11.96" }, sams: { p: 2.48, t: "member", v: "2026-11-29", note: "Member's Mark Bone In Pork Boston Butt, priced per lb" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "USDA Premium Bone-In Butt Pork Shoulder Steak, $2.99/lb — Aldi (API.SH); boneless half butt $2.99/lb" }, krogerworth: { p: 2.99, t: "online", v: "2026-12-08", note: "Kroger Pork Shoulder Butt Bone-In, $2.99/lb — kroger.com" }, aldinhigh: { p: 2.99, t: "shelf", v: "2026-12-08", note: "Boneless Half Butt Pork Roast, $2.99/lb — Aldi (API.SH)" }, genhigh: { p: 2.99, t: "online", v: "2026-12-08", note: "Giant Eagle Pork Shoulder Bone-In Butt Roast, $2.99/lb — sale — Giant Eagle site" } },
    salmon: { kroger: { p: 3.12, t: "shelf", v: "2026-11-29", size: "5 oz", note: "fillet $9.99/lb; 5 oz portion — Kroger API" }, walmart: { p: 3.43, t: "shelf", v: "2026-11-29", size: "0.95–1.2 lb pack", note: "Marketside fillets $11.81 for ~1.1 lb — 5 oz portion ≈ $3.43 (Walmart connector, ZIP 43219)" }, gianteagle: { p: 5, t: "shelf", v: "2026-11-29", size: "5 oz", note: "Pier 33 Atlantic Salmon Portions, 1.5 lb $23.98 ($15.99/lb); 5 oz portion derived" }, meijer: { p: 3.75, t: "shelf", v: "2026-11-29", size: "5 oz", note: "Atlantic salmon fillet $11.99/lb, sale (orig. $12.99); 12 oz portions $9.99 also listed; 5 oz portion derived" }, target: { p: 5, t: "shelf", v: "2026-11-29", size: "2-pack", note: "Good & Gather Skin-On Atlantic Salmon, 2 x 5 oz $9.99" }, sams: { p: 3.38, t: "member", v: "2026-11-29", size: "5 oz", note: "Member's Mark Skinless Atlantic Salmon Fillet, $10.82/lb (skin-on $9.82/lb); price reduction, was $32.00 pkg" }, aldi: { p: 2.81, t: "shelf", v: "2026-11-30", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" }, krogerworth: { p: 3.75, t: "online", v: "2026-12-08", size: "5 oz", note: "Kroger Atlantic Salmon Fillet, $12.00/lb; 5 oz portion — kroger.com" }, freshthyme: { p: 3.75, t: "online", v: "2026-12-08", size: "5 oz", note: "Atlantic Salmon Fillet, $11.99/lb; 5 oz portion — Fresh Thyme site" }, aldinhigh: { p: 2.81, t: "shelf", v: "2026-12-08", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" }, genhigh: { p: 3.12, t: "online", v: "2026-12-08", size: "5 oz", note: "Giant Eagle Atlantic Salmon Fillet, $9.99/lb sale (reg $12.99/lb); 5 oz portion — Giant Eagle site" } },
    shrimp: { kroger: { p: 7.99, t: "shelf", v: "2026-11-30", note: "Kroger P&D raw 31/40, sale $15.98/2 lb (was $17.98) — E Broad (Scavio)" }, krogerpolaris: { p: 9.28, t: "shelf", v: "2026-11-29", note: "Kroger® Large Raw Shrimp Peeled & Deveined Tail Off, 12 ounces — $4.99 Kroger Bagged Shrimp (View 1 Offer)" }, gewesterville: { p: 7.99, t: "online", v: "2026-11-29", note: "Seamazz Shrimp, Raw, Tail-On, 2 lb — sale" }, meijerlewis: { p: 10.65, t: "shelf", v: "2026-11-29", note: "(Sponsored) Meijer Raw Shrimp, Peeled & Deveined, Tail-Off, 45-50 per lb, 12 oz, 12 oz — Save $0.70" }, walmart: { p: 9.01, t: "shelf", v: "2026-11-29", note: "Great Value small P&D 12 oz $6.76" }, walmartlewis: { p: 6.97, t: "shelf", v: "2026-11-29", note: "Frozen Wild Caught US Gulf Shrimp, IQF 71-100 Count, Small (raw), 16 oz" }, target: { p: 8.49, t: "shelf", v: "2026-11-29", note: "Good & Gather large 16 oz $8.49" }, targetpolaris: { p: 8.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Large Tail Off Peeled & Deveined Raw Shrimp - Frozen - 41-50ct per lb/16oz, 16oz (41-50ct per lb)" }, aldi: { p: 9.49, t: "shelf", v: "2026-11-30", note: "Peeled, Deveined & Tail-Off Raw Shrimp, $9.49/lb — Aldi (API.SH); EZ Peel 12 oz $6.29 ($8.39/lb); Extra Jumbo Raw 32 oz $13.99 ($6.99/lb)" }, krogerworth: { p: 7.99, t: "online", v: "2026-12-08", note: "Large Peeled & Deveined Raw Shrimp 31/40, $7.99/lb — sale, reg $8.99/lb — kroger.com" }, freshthyme: { p: 12.50, t: "online", v: "2026-12-08", note: "Aqua Star Argentine Shrimp Raw EZ Peel, $12.50/lb — Fresh Thyme site" }, aldinhigh: { p: 8.25, t: "shelf", v: "2026-12-08", note: "Fremont Fish Market Large Raw Peeled Shrimp Family Pack, 32 oz $16.49 ($8.25/lb) — Aldi (API.SH)" }, genhigh: { p: 10.99, t: "online", v: "2026-12-08", note: "Nature's Basket Raw Shrimp P&D Tail Off XL, 24 oz $16.48 sale ($10.99/lb) — Giant Eagle site" } },
    tilapia: { walmart: { p: 6.28, t: "shelf", v: "2026-11-29", note: "Great Value frozen 1 lb bag" }, aldi: { p: 4.43, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH); fresh fillets $6.79/lb" }, kroger: { p: 5, t: "shelf", v: "2026-11-30", note: "Kroger frozen 2 lb $10.00 — E Broad (Scavio); fresh fillet $8.49/lb" }, krogerworth: { p: 6.99, t: "online", v: "2026-12-08", note: "Fresh Tilapia Fillet, $6.99/lb — sale — kroger.com" }, freshthyme: { p: 9.49, t: "online", v: "2026-12-08", note: "Tilapia Fillet, $9.49/lb — Fresh Thyme site" }, aldinhigh: { p: 4.42, t: "shelf", v: "2026-12-08", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH)" }, genhigh: { p: 9.99, t: "online", v: "2026-12-08", note: "Giant Eagle Tilapia Fillet, $9.99/lb — Giant Eagle site" } },
    saladkits: { kroger: { p: 3.67, t: "shelf", v: "2026-11-29", note: "Taylor Farms, sale price — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "11.57 oz", note: "Taylor Farms Everything Chopped (Walmart connector, ZIP 43219)" }, gianteagle: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Taylor Farms Sunflower Crunch Chopped Kit, 12.85 oz" }, meijer: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Taylor Farms Caesar Chopped Kit, 11.15 oz; Buy 1 Get 1 50% off" }, costco: { p: 4.5, t: "online", v: "2026-11-29", size: "bulk pack", note: "Taylor Farms Organic Mediterranean Chopped Kit, 2 x 12 oz $8.99" }, wholefoods: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Taylor Farms Mediterranean Chopped Kit, 11 oz" }, krogerworth: { p: 3.67, t: "online", v: "2026-12-08", note: "Taylor Farms Caesar Chopped Salad Kit — sale, reg $4.99 — kroger.com" }, genhigh: { p: 3.49, t: "online", v: "2026-12-08", note: "Taylor Farms Sunflower Crunch Chopped Salad Kit — Giant Eagle site" } },
    sausage: { kroger: { p: 7.49, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Bratwurst 19 oz — Kroger API" }, walmart: { p: 6.92, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Brats 19 oz (Walmart connector, ZIP 43219)" }, gianteagle: { p: 7.99, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Brats, 19 oz" }, meijer: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Bratwurst, 19 oz" }, target: { p: 6.39, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Nathan's Famous Skinless Beef Franks, 12 oz; Johnsonville 19 oz not carried" }, aldi: { p: 5.45, t: "shelf", v: "2026-11-30", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" }, krogerworth: { p: 5.99, t: "online", v: "2026-12-08", note: "Johnsonville Mild Italian Sausage Links, 19 oz — sale, reg $7.49 — kroger.com" }, aldinhigh: { p: 5.45, t: "shelf", v: "2026-12-08", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" }, genhigh: { p: 7.99, t: "online", v: "2026-12-08", note: "Johnsonville Original Brats, 19 oz — Giant Eagle site" } },
    tostitos: { kroger: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Hint of Lime 11 oz — Kroger API" }, walmart: { p: 4.34, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 5.79, t: "shelf", v: "2026-11-29", note: "Hint of Lime, 11 oz" }, meijer: { p: 4.89, t: "shelf", v: "2026-11-29", note: "Hint of Lime, 11 oz; Buy 2 Get 2 Free" }, target: { p: 4, t: "shelf", v: "2026-11-29", note: "Hint of Lime, 11 oz; Target Circle 2 for $8, ends tonight" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "17 oz", note: "Tostitos Hint of Lime Bite Size Rounds, 17 oz — Aldi (API.SH)" }, krogerworth: { p: 5.49, t: "online", v: "2026-12-08", note: "Tostitos Hint of Lime, 11 oz — kroger.com" }, genhigh: { p: 5.79, t: "online", v: "2026-12-08", note: "Tostitos Hint of Lime, 11 oz — Giant Eagle site" } },
    cheetos: { kroger: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin' Hot 8.5 oz — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, gianteagle: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin’ Hot, 8.5 oz; sale, orig. $5.69; Buy 3 for $9" }, meijer: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin’ Hot, 8.5 oz; Buy 2 Get 2 Free" }, target: { p: 4, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin’ Hot, 8.5 oz; Target Circle 2 for $8, ends tonight" }, costco: { p: 3.91, t: "online", v: "2026-11-29", size: "bulk pack", note: "Cheetos Crunchy Flamin’ Hot, 50 x 1 oz $22.99" }, sams: { p: 4.48, t: "member", v: "2026-11-29", size: "17.37 oz", note: "Cheetos Crunchy Flamin’ Hot, 17.37 oz bag" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "15 oz", note: "Cheetos Flamin' Hot Crunchy, 15 oz — Aldi (API.SH)" }, krogerworth: { p: 5.69, t: "online", v: "2026-12-08", note: "Cheetos Crunchy Flamin' Hot, 8.5 oz — kroger.com" }, genhigh: { p: 5.69, t: "online", v: "2026-12-08", note: "Cheetos Crunchy Flamin' Hot, 8.5 oz — Giant Eagle site" } },
    ruffles: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt 6 oz — Kroger API" }, walmart: { p: 3.47, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" }, meijer: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Sea Salt, 6 oz; Buy 2 Get 2 Free" }, krogerworth: { p: 3.99, t: "online", v: "2026-12-08", note: "Simply Ruffles Sea Salt, 6 oz — kroger.com" } },
    bricecream: { kroger: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Baskin Robbins 14 oz, sale price — Kroger API" }, meijer: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Baskin Robbins Mint Chocolate Chip, 14 oz; sale $0.50 off (orig. $4.49), through Dec 1; mPerks clip $1.00 off also through Dec 1" }, krogerworth: { p: 5.79, t: "online", v: "2026-12-08", note: "Baskin Robbins Mint Chocolate Chip, 14 oz — kroger.com" } },
  },

  deals: [
    {
      itemId: "benjerrys", storeId: "target", price: 4, was: 5.19,
      type: "shelf", dealType: "weekly",
      title: "Ben & Jerry's pint — 2 for $8 ($4.00 each)",
      titleEs: "Pinta de Ben & Jerry's — 2 por $8 ($4.00 c/u)",
      terms: "Buy 2 for $8 at Target #1072. Single pint $5.19.",
      termsEs: "Compra 2 por $8 en Target #1072. Una pinta sola cuesta $5.19.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "doritos", storeId: "target", price: 5, was: 6.69,
      type: "shelf", dealType: "weekly",
      title: "Doritos / Funyuns party size — 2 for $10 ($5.00 each)",
      titleEs: "Doritos / Funyuns tamaño fiesta — 2 por $10 ($5.00 c/u)",
      terms: "Buy 2 for $10 on select chips, snacks & dips at Target #1072. Single bag $6.69.",
      termsEs: "Compra 2 por $10 en papitas, botanas y dips selectos en Target #1072. Una bolsa sola cuesta $6.69.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "tostitos", storeId: "target", price: 4, was: 4.59,
      type: "shelf", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — 2 for $8 ($4.00 each)",
      titleEs: "Tostitos Hint of Lime, 11 oz — 2 por $8 ($4.00 c/u)",
      terms: "Buy 2 for $8 Tostitos and Lay's chips & dips at Target #1072. Single bag $4.59.",
      termsEs: "Compra 2 por $8 en papitas y dips Tostitos y Lay's en Target #1072. Una bolsa sola cuesta $4.59.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "cheetos", storeId: "target", price: 4, was: 4.79,
      type: "shelf", dealType: "weekly",
      title: "Cheetos Crunchy Flamin' Hot, 8.5 oz — 2 for $8 ($4.00 each)",
      titleEs: "Cheetos Crunchy Flamin' Hot, 8.5 oz — 2 por $8 ($4.00 c/u)",
      terms: "Buy 2 for $8 Cheetos snacks at Target #1072. Single bag $4.79.",
      termsEs: "Compra 2 por $8 en botanas Cheetos en Target #1072. Una bolsa sola cuesta $4.79.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "frozenpizza", storeId: "target", price: 4.37, was: 4.99,
      type: "shelf", dealType: "weekly",
      title: "Red Baron frozen pizza — buy 1 get 1 25% off ($4.37 each)",
      titleEs: "Pizza congelada Red Baron — compra 1 y la 2ª con 25% de descuento ($4.37 c/u)",
      terms: "Buy 1 get 1 25% off frozen pizza at Target #1072. Single pizza $4.99.",
      termsEs: "Compra 1 y llévate la 2ª con 25% de descuento en pizza congelada en Target #1072. Una pizza sola cuesta $4.99.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "bricecream", storeId: "meijer", price: 2.99, was: 4.49,
      type: "clip", dealType: "weekly",
      title: "Baskin Robbins ice cream, 14 oz — $2.99 with mPerks clip",
      titleEs: "Helado Baskin Robbins, 14 oz — $2.99 con cupón mPerks",
      terms: "Sale $0.50 off (orig. $4.49) + mPerks clip $1.00 off each, both through Dec 1.",
      termsEs: "Oferta de $0.50 (antes $4.49) + cupón mPerks de $1.00 por cada uno, ambos hasta el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "coke", storeId: "sams", price: 4, was: 4.45,
      type: "member", dealType: "monthly",
      title: "Coca-Cola, 6-pack bottles — $4.00 each (24-pack)",
      titleEs: "Coca-Cola, botellas en paquete de 6 — $4.00 c/u (paquete de 24)",
      terms: "Instant Savings $1.80 off the 24-pack (was $17.78), ends Jan 3. 6-pack equiv $4.00.",
      termsEs: "Instant Savings de $1.80 en el paquete de 24 (antes $17.78), termina el 3 de ene. Equivale a $4.00 por paquete de 6.",
      qty: "No limit shown", expires: "2027-01-03T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "spaghetti", storeId: "sams", price: 1.17, was: 1.42,
      type: "member", dealType: "monthly",
      title: "Spaghetti, 1 lb box — $1.17 (Barilla 6-pack)",
      titleEs: "Espagueti, caja de 1 lb — $1.17 (paquete de 6 de Barilla)",
      terms: "Instant Savings $1.50 off the Barilla 6 x 1 lb pack (was $8.52), ends Nov 29.",
      termsEs: "Instant Savings de $1.50 en el paquete de 6 x 1 lb de Barilla (antes $8.52), termina el 29 de nov.",
      qty: "No limit shown", expires: "2026-11-29T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "flour", storeId: "sams", price: 2.38, was: 2.8,
      type: "member", dealType: "monthly",
      title: "Flour, 5 lb bag — $2.38 (Gold Medal 12 lb)",
      titleEs: "Harina, bolsa de 5 lb — $2.38 (Gold Medal de 12 lb)",
      terms: "Instant Savings $1.00 off the Gold Medal 12 lb bag (was $6.72), ends Nov 29.",
      termsEs: "Instant Savings de $1.00 en la bolsa de 12 lb de Gold Medal (antes $6.72), termina el 29 de nov.",
      qty: "No limit shown", expires: "2026-11-29T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "blackbeans", storeId: "costco", price: 1.31, was: 1.62,
      type: "member", dealType: "monthly",
      title: "Canned black beans, 15 oz — $1.31 (S&W 8-pack)",
      titleEs: "Frijoles negros enlatados, 15 oz — $1.31 (paquete de 8 de S&W)",
      terms: "Instant Savings $2.50 off the 8 x 15 oz pack (was $12.99), ends Dec 6.",
      termsEs: "Instant Savings de $2.50 en el paquete de 8 x 15 oz (antes $12.99), termina el 6 de dic.",
      qty: "No limit shown", expires: "2026-12-06T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "shrimp", storeId: "kroger", price: 7.99, was: 8.99,
      type: "shelf", dealType: "weekly",
      title: "Shrimp, raw P&D — $7.99/lb (was $8.99)",
      titleEs: "Camarones crudos P&D — $7.99/lb (antes $8.99)",
      terms: "Kroger P&D raw shrimp 31/40 on sale $15.98/2 lb (was $17.98) at E Broad Whitehall, through Dec 8.",
      termsEs: "Camarones crudos P&D 31/40 de Kroger en oferta a $15.98/2 lb (antes $17.98) en E Broad Whitehall, hasta el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-11-30"
    },
    {
      itemId: "chicken", storeId: "marcs", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken breast, boneless/skinless — $2.49/lb",
      titleEs: "Pechuga de pollo sin hueso ni piel — $2.49/lb",
      terms: "Marc's weekly ad, Dec 2–8. Tyson boneless/skinless chicken breasts, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pechugas de pollo Tyson sin hueso ni piel, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bananas", storeId: "marcs", price: 0.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 49¢/lb",
      titleEs: "Plátanos — 49¢/lb",
      terms: "Marc's weekly ad, Dec 2–8. Dole fresh bananas, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Plátanos frescos Dole, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bacon", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bacon, 16 oz pack — $3.99 (Smithfield 12 oz $2.99)",
      titleEs: "Tocino, paquete de 16 oz — $3.99 (Smithfield 12 oz $2.99)",
      terms: "Marc's weekly ad, Dec 2–8. Smithfield Original Bacon, 12 oz $2.99 — $3.99 per 16 oz pack. Hillandale Farms 12 oz also $2.99. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Tocino Original Smithfield, 12 oz $2.99 — $3.99 por paquete de 16 oz. Hillandale Farms 12 oz también $2.99. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cheddar", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Shredded cheddar, 8 oz — $1.50 each (2/$3)",
      titleEs: "Queso cheddar rallado, 8 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Hillandale Farms shredded cheese, assorted varieties, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso rallado Hillandale Farms, variedad surtida, 8 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "frozenpizza", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "DiGiorno Classic Crust Pizza — $4.49",
      titleEs: "Pizza DiGiorno Classic Crust — $4.49",
      terms: "Marc's weekly ad, Dec 2–8. DiGiorno Classic Crust pizza, 16.9–19.1 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pizza DiGiorno Classic Crust, 16.9–19.1 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "porkchops", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork chops, bone-in center cut — $3.99/lb",
      titleEs: "Chuletas de cerdo con hueso — $3.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Bone-in center cut pork chops, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Chuletas de cerdo con hueso, corte central, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eggs12", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 12 ct — $2.50 each (2/$5)",
      titleEs: "Huevos, 12 uds. — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Cage Free Omega 3 eggs, 1 dozen. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Huevos Omega 3 de gallinas libres, 1 docena. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "water24", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Water, 24-pack — $3.50 each (2/$7)",
      titleEs: "Agua, paquete de 24 — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Niagara purified drinking water, .5 liter 24 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Agua purificada Niagara, paquete de 24 de .5 litros. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "whitebread", storeId: "marcs", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "White bread loaf — $1.79 (Heiner’s 20 oz)",
      titleEs: "Pan blanco — $1.79 (Heiner’s 20 oz)",
      terms: "Marc's weekly ad, Dec 2–8. Heiner’s Old Fashioned bread, 20 oz loaf. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pan Heiner’s Old Fashioned, barra de 20 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "flour", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Flour, 5 lb bag — $2.00 each (2/$4)",
      titleEs: "Harina, bolsa de 5 lb — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Gold Medal all purpose flour, 5 lb bag. 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Harina Gold Medal para todo uso, bolsa de 5 lb. Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "Buy 2 for $4", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "blackbeans", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Canned black beans, 15 oz — $1.25 each (4/$5)",
      titleEs: "Frijoles negros en lata, 15 oz — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Ortega black beans, 15 oz can. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Frijoles negros Ortega, lata de 15 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "butter", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butter, 1 lb — $1.00 each (5/$5)",
      titleEs: "Mantequilla, 1 lb — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday butter quarters, 16 oz. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mantequilla Essential Everyday, 16 oz. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "slicedcheese", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sliced cheese, 8 oz pack — $1.00 each (5/$5)",
      titleEs: "Queso en rebanadas, paquete de 8 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday sliced cheese, 7–8 oz. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso en rebanadas Essential Everyday, 7–8 oz. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "progressosoup", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Progresso Soup, 18.5–19 oz — $1.50 each (2/$3)",
      titleEs: "Sopa Progresso, 18.5–19 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Progresso soups, 18.5–19 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Sopas Progresso, 18.5–19 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "zesta", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Zesta Saltine Crackers, 15 ct or 16 oz — $3.00 each (2/$6)",
      titleEs: "Galletas saladas Zesta, 15 uds. o 16 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Zesta saltine crackers, 15 ct caddy or 16 oz box. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas saladas Zesta, paquete de 15 o caja de 16 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "breakstone", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Breakstone’s Sour Cream — $1.50 each (2/$3)",
      titleEs: "Crema agria Breakstone’s — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Breakstone’s sour cream, original or light. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Crema agria Breakstone’s, original o light. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dolespinach", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Spinach, 8 oz — 99¢",
      titleEs: "Espinaca Dole, 8 oz — 99¢",
      terms: "Marc's weekly ad, Dec 2–8. Dole spinach, 8 oz. 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Espinaca Dole, 8 oz. Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "butterballturkey", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butterball 85% Lean Ground Turkey, 16 oz — $2.50 each (2/$5)",
      titleEs: "Pavo molido Butterball 85% magro, 16 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Butterball 85% lean ground turkey, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pavo molido Butterball 85% magro, 16 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pierres", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pierre’s HomeStyle Ice Cream, 48 oz — $3.50 each (2/$7)",
      titleEs: "Helado Pierre’s HomeStyle, 48 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Pierre’s HomeStyle ice cream, assorted varieties, 48 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Helado Pierre’s HomeStyle, variedad surtida, 48 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "blackberries", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Blackberries, 6 oz — $2.50 each (2/$5)",
      titleEs: "Moras frescas, 6 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Fresh blackberries (Driscoll’s), 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Moras frescas (Driscoll’s), 6 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "thomasmuffins", storeId: "marcs", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Thomas’ English Muffins, 6 ct — $2.75 each (buy 1 get 1 free)",
      titleEs: "Muffins ingleses Thomas’, 6 uds. — $2.75 c/u (compra 1 llévate 1 gratis)",
      terms: "Marc's weekly ad, Dec 2–8. Thomas’ English muffins, assorted varieties, 6 ct. Buy 1 get 1 free, 2/$5.49. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Muffins ingleses Thomas’, variedad surtida, 6 uds. Compra 1 llévate 1 gratis, 2/$5.49. Termina el 8 de dic.",
      qty: "Buy 1 Get 1 Free", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pepsi2l", storeId: "marcs", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepsi 2 Liters or Pure Leaf Tea, 64 oz — $2.75 each (2/$5.50)",
      titleEs: "Pepsi 2 litros o té Pure Leaf, 64 oz — $2.75 c/u (2/$5.50)",
      terms: "Marc's weekly ad, Dec 2–8. Pepsi 2 liters or Pure Leaf brewed tea, 64 oz. Limit 8; additional at $3.99. 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pepsi 2 litros o té Pure Leaf, 64 oz. Límite de 8; adicionales a $3.99. Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "Buy 2 for $5.50", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "coke24pk", storeId: "marcs", price: 11.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Coca-Cola 24 Pack Cans — $11.99",
      titleEs: "Coca-Cola, paquete de 24 latas — $11.99",
      terms: "Marc's weekly ad, Dec 2–8. Coca-Cola 24 pack cans, assorted varieties. Limit 4; additional at $14.99. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Coca-Cola, paquete de 24 latas, variedad surtida. Límite de 4; adicionales a $14.99. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sevenup6pk", storeId: "marcs", price: 4.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "7-Up .5 L 6 Pk. Bottles — $4.00 each (3/$12)",
      titleEs: "7-Up, botellas de .5 L, paquete de 6 — $4.00 c/u (3/$12)",
      terms: "Marc's weekly ad, Dec 2–8. 7-Up .5 L 6 pk bottles, assorted varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. 7-Up, botellas de .5 L, paquete de 6, variedad surtida. Termina el 8 de dic.",
      qty: "Buy 3 for $12", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "snyderutz", storeId: "marcs", price: 2.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Snyder of Berlin or Utz Kettle Potato Chips, 7.5–8 oz — $2.33 each (3/$7)",
      titleEs: "Papas fritas Snyder of Berlin o Utz Kettle, 7.5–8 oz — $2.33 c/u (3/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Snyder of Berlin potato chips, 7.5–8 oz, or Utz Kettle potato chips, 7.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Papas fritas Snyder of Berlin, 7.5–8 oz, o Utz Kettle, 7.5 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ditaliano", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "D’Italiano Italian Bread, 20 oz or Steak Rolls, 6 ct — $2.50 each (2/$5)",
      titleEs: "Pan italiano D’Italiano, 20 oz o panecillos, 6 uds. — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. D’Italiano Italian bread, 20 oz, or steak rolls, 6 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pan italiano D’Italiano, 20 oz, o panecillos para steak, 6 uds. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sevenup2l", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "7-Up 2 Liters — $1.50 each (2/$3)",
      titleEs: "7-Up 2 litros — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. 2 liters, assorted varieties (7-Up, as pictured). Limit 8; additional at $3.49. 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Botellas de 2 litros, variedad surtida (7-Up, como en la foto). Límite de 8; adicionales a $3.49. Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "Buy 2 for $3", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nabisco", storeId: "marcs", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nabisco Snack Crackers, 8.5–9.1 oz — $3.49",
      titleEs: "Galletas Nabisco, 8.5–9.1 oz — $3.49",
      terms: "Marc's weekly ad, Dec 2–8. Nabisco snack crackers (Triscuits, Wheat Thins & more), 8.5–9.1 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas Nabisco (Triscuits, Wheat Thins y más), 8.5–9.1 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cheezit", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheez-It Baked Snack Crackers, 7 oz — $2.00 each (2/$4)",
      titleEs: "Galletas Cheez-It, 7 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Cheez-It baked snack crackers, assorted types, 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas Cheez-It, varios tipos, 7 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pioneerbrown", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pioneer Brown or Powdered Sugar, 2 lb — $1.25 each (4/$5)",
      titleEs: "Azúcar morena o en polvo Pioneer, 2 lb — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Pioneer brown sugar or powdered sugar, 2 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Azúcar morena o en polvo Pioneer, 2 lb. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "daveskiller", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dave’s Killer Bread Thin-Sliced, 20.5 oz — $4.99",
      titleEs: "Pan Dave’s Killer Bread, rebanada fina, 20.5 oz — $4.99",
      terms: "Marc's weekly ad, Dec 2–8. Dave’s Killer Bread thin-sliced, assorted types, 20.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pan Dave’s Killer Bread, rebanada fina, varios tipos, 20.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nicklesitalian", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nickles Italian Bread, 20 oz — $1.99 each (2/$3.98)",
      titleEs: "Pan italiano Nickles, 20 oz — $1.99 c/u (2/$3.98)",
      terms: "Marc's weekly ad, Dec 2–8. Nickles Italian bread, 20 oz. Listed 2/$3.98 on p.2 and 2/$4.98 on p.7 of the ad. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pan italiano Nickles, 20 oz. En el anuncio sale 2/$3.98 en la pág. 2 y 2/$4.98 en la pág. 7. Termina el 8 de dic.",
      qty: "Buy 2 for $3.98", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "fritolayparty", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Frito Lay Party Size, 9.25–18 oz — $3.99",
      titleEs: "Frito Lay tamaño fiesta, 9.25–18 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Frito Lay party size, 9.25–18 oz (Doritos, Cheetos, Ruffles, Tostitos, Fritos, Rold Gold, Funyuns or Munchies). 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Frito Lay tamaño fiesta, 9.25–18 oz (Doritos, Cheetos, Ruffles, Tostitos, Fritos, Rold Gold, Funyuns o Munchies). Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nickleswheat", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nickles Split Top Wheat Bread, 20 oz — $1.50 each (2/$3)",
      titleEs: "Pan integral Nickles Split Top, 20 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Nickles split top wheat bread, 20 oz. 4-day deal, Dec 3–6 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pan integral Nickles Split Top, 20 oz. Oferta de 4 días, solo del 3 al 6 de dic. Termina el 6 de dic.",
      qty: "Buy 2 for $3", starts: "2026-12-03T00:00:00-05:00", expires: "2026-12-06T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pepsipropel", storeId: "marcs", price: 5.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepsi, Propel or Gatorade 6 Pk. — $5.00 each (2/$10)",
      titleEs: "Pepsi, Propel o Gatorade, paquete de 6 — $5.00 c/u (2/$10)",
      terms: "Marc's weekly ad, Dec 2–8. Pepsi and Propel fitness water, .5 L 6 pk bottles, or Gatorade Thirst Quencher, 12 oz 6 pk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pepsi y agua Propel, botellas de .5 L, paquete de 6, o Gatorade, 12 oz paquete de 6. Termina el 8 de dic.",
      qty: "Buy 2 for $10", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sevenupminis", storeId: "marcs", price: 6.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "7Up Mini Cans, 7.5 oz 10 Pk. — $6.00 each (2/$12)",
      titleEs: "7Up mini latas, 7.5 oz, paquete de 10 — $6.00 c/u (2/$12)",
      terms: "Marc's weekly ad, Dec 2–8. 7Up mini cans, 7.5 oz 10 pk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. 7Up mini latas, 7.5 oz, paquete de 10. Termina el 8 de dic.",
      qty: "Buy 2 for $12", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "seagrams", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Seagram’s Ginger Ale, Fanta or Barq’s, 2 Liters — $2.00 each (2/$4)",
      titleEs: "Seagram’s Ginger Ale, Fanta o Barq’s, 2 litros — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Seagram’s ginger ale, Fanta, or Barq’s rootbeer, 2 liters. Limit 8; additional at $2.50. Not available in Cuyahoga County. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Seagram’s ginger ale, Fanta o Barq’s, 2 litros. Límite de 8; adicionales a $2.50. No disponible en el condado de Cuyahoga. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lacroix", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "LaCroix Sparkling Flavored Water, 12 Pk. Cans — $4.99",
      titleEs: "Agua con gas LaCroix, paquete de 12 latas — $4.99",
      terms: "Marc's weekly ad, Dec 2–8. LaCroix sparkling flavored water, 12 pk cans. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Agua con gas LaCroix, paquete de 12 latas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "greencabbage", storeId: "marcs", price: 0.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Green Cabbage — 49¢/lb",
      titleEs: "Repollo verde — 49¢/lb",
      terms: "Marc's weekly ad, Dec 2–8. Green cabbage, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Repollo verde, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hamptonpeanuts", storeId: "marcs", price: 8.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hampton Farms Roasted Peanuts, 5 lb Bag — $8.49",
      titleEs: "Cacahuates tostados Hampton Farms, bolsa de 5 lb — $8.49",
      terms: "Marc's weekly ad, Dec 2–8. Hampton Farms roasted in shell peanuts, salted or unsalted, 5 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Cacahuates tostados Hampton Farms, con cáscara, con o sin sal, bolsa de 5 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "aquafina32", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Aquafina Purified Water, .5 Liter 32 Pk. — $7.99",
      titleEs: "Agua purificada Aquafina, .5 litro, paquete de 32 — $7.99",
      terms: "Marc's weekly ad, Dec 2–8. Aquafina purified drinking water, .5 liter 32 pk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Agua purificada Aquafina, .5 litro, paquete de 32. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "adirondack", storeId: "marcs", price: 2.39, was: null,
      type: "shelf", dealType: "weekly",
      title: "Adirondack Enhanced Water, 6 Pk. — $2.39",
      titleEs: "Agua Adirondack, paquete de 6 — $2.39",
      terms: "Marc's weekly ad, Dec 2–8. Adirondack enhanced water, 6 pk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Agua Adirondack, paquete de 6. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "northland", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Northland 100% Juice, 64 oz — $3.50 each (2/$7)",
      titleEs: "Jugo 100% Northland, 64 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Northland 100% juice, 64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jugo 100% Northland, 64 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "naveloranges8", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Navel Oranges, 8 lb Bag — $7.99",
      titleEs: "Naranjas navel, bolsa de 8 lb — $7.99",
      terms: "Marc's weekly ad, Dec 2–8. Navel oranges, 8 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Naranjas navel, bolsa de 8 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "oldorchard", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Old Orchard 100% Juice, Apple, 96 oz — $4.49",
      titleEs: "Jugo 100% Old Orchard, manzana, 96 oz — $4.49",
      terms: "Marc's weekly ad, Dec 2–8. Old Orchard 100% juice, apple, 96 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jugo 100% Old Orchard, manzana, 96 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "roses", storeId: "marcs", price: 3.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Rose’s Grenadine, Simple Syrup or Lime Juice, 12 oz — $3.29",
      titleEs: "Rose’s granadina, jarabe o jugo de lima, 12 oz — $3.29",
      terms: "Marc's weekly ad, Dec 2–8. Rose’s grenadine, simple syrup, or sweetened lime juice, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Granadina, jarabe simple o jugo de lima endulzado Rose’s, 12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mrandmrst", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mr & Mrs T Drink Mixes, 1 Liter — $3.99",
      titleEs: "Mezclas para bebidas Mr & Mrs T, 1 litro — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Mr & Mrs T drink mixes, 1 liter. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mezclas para bebidas Mr & Mrs T, 1 litro. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "redrosetea", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Rose Tea Bags, 100 ct — $4.50 each (2/$9)",
      titleEs: "Té Red Rose, 100 bolsitas — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 2–8. Red Rose tea bags, 100 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Té Red Rose, 100 bolsitas. Termina el 8 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "garlicexpressions", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Garlic Expressions Vinaigrette, 12.5 oz — $4.49",
      titleEs: "Vinagreta Garlic Expressions, 12.5 oz — $4.49",
      terms: "Marc's weekly ad, Dec 2–8. Garlic Expressions vinaigrette, 12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Vinagreta Garlic Expressions, 12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cucumbers", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Seedless Cucumbers — $1.50 each (2/$3)",
      titleEs: "Pepinos sin semilla — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Seedless cucumbers. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pepinos sin semilla. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "apples3lb", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Apples, 3 lb Bag — $3.00 each (2/$6)",
      titleEs: "Manzanas, bolsa de 3 lb — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Apples (Gala, Fuji or Golden Delicious, Fowler Farms), 3 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Manzanas (Gala, Fuji o Golden Delicious, Fowler Farms), bolsa de 3 lb. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mariani", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Almonds or Shelled Pecans — $4.50 each (2/$9)",
      titleEs: "Almendras o nueces Mariani — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 2–8. Mariani almonds, whole or slivered, 12 oz, or shelled pecans, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Almendras Mariani, enteras o en láminas, 12 oz, o nueces sin cáscara, 8 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "simplejoy", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simple Joy Sliced Cakes, 14 oz — $3.99",
      titleEs: "Pasteles en rebanadas Simple Joy, 14 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Simple Joy sliced cakes, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pasteles en rebanadas Simple Joy, 14 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cafevalleycupcakes", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Café Valley Mini Cupcakes, 12 ct — $2.50 each (2/$5)",
      titleEs: "Mini cupcakes Café Valley, 12 uds. — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Café Valley mini cupcakes, 12 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mini cupcakes Café Valley, 12 uds. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lofthouse", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lofthouse Classic Cookies, 12.5–15 oz — $4.99",
      titleEs: "Galletas clásicas Lofthouse, 12.5–15 oz — $4.99",
      terms: "Marc's weekly ad, Dec 2–8. Lofthouse classic cookies, 12.5–15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas clásicas Lofthouse, 12.5–15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tumaros", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tumaro’s Carb Wise Wraps, 11.2 oz — $2.99",
      titleEs: "Wraps Tumaro’s Carb Wise, 11.2 oz — $2.99",
      terms: "Marc's weekly ad, Dec 2–8. Tumaro’s Carb Wise wraps, 11.2 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Wraps Tumaro’s Carb Wise, 11.2 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lipton", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lipton Tea Bags, 100 ct — $4.49",
      titleEs: "Té Lipton, 100 bolsitas — $4.49",
      terms: "Marc's weekly ad, Dec 2–8. Lipton tea bags, 100 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Té Lipton, 100 bolsitas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "filippo", storeId: "marcs", price: 6.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Filippo Berio Olive Oil, 16.9 oz — $6.89",
      titleEs: "Aceite de oliva Filippo Berio, 16.9 oz — $6.89",
      terms: "Marc's weekly ad, Dec 2–8. Filippo Berio extra virgin or 100% pure olive oil, 16.9 oz. Also: Evoo Italian 16.9 oz $8.27; extra virgin 25.3 oz $10.75; olive oil 50.7 oz $19.99; pesto 6.7 oz $2.65. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Aceite de oliva Filippo Berio extra virgen o 100% puro, 16.9 oz. También: Evoo italiano 16.9 oz $8.27; extra virgen 25.3 oz $10.75; aceite 50.7 oz $19.99; pesto 6.7 oz $2.65. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tazo", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tazo Concentrate, 32 oz — $4.49",
      titleEs: "Concentrado Tazo, 32 oz — $4.49",
      terms: "Marc's weekly ad, Dec 2–8. Tazo concentrate, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Concentrado Tazo, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bostonsbestss", storeId: "marcs", price: 4.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boston’s Best Single Serve Coffee, 12 ct — $4.29",
      titleEs: "Café Boston’s Best de una porción, 12 uds. — $4.29",
      terms: "Marc's weekly ad, Dec 2–8. Boston’s Best single serve coffee, 12 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Café Boston’s Best de una porción, 12 uds. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bostonsbestground", storeId: "marcs", price: 5.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boston’s Best Ground Coffee, 11 oz — $5.49",
      titleEs: "Café molido Boston’s Best, 11 oz — $5.49",
      terms: "Marc's weekly ad, Dec 2–8. Boston’s Best ground coffee, 11 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Café molido Boston’s Best, 11 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "singleservecoffee", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Single Serve Coffee, 10–12 ct — $5.99",
      titleEs: "Café de una porción, 10–12 uds. — $5.99",
      terms: "Marc's weekly ad, Dec 2–8. Single serve coffee (Chock Full O’ Nuts, 12 ct, or Kauai, 10 ct). Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Café de una porción (Chock Full O’ Nuts, 12 uds., o Kauai, 10 uds.). Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mccormickvanilla", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "McCormick’s Pure Vanilla Extract, 2 oz — $5.99",
      titleEs: "Extracto puro de vainilla McCormick’s, 2 oz — $5.99",
      terms: "Marc's weekly ad, Dec 2–8. McCormick’s pure vanilla extract, 2 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Extracto puro de vainilla McCormick’s, 2 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chockfullground", storeId: "marcs", price: 10.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chock Full O’ Nuts Ground Coffee, 23–26 oz — $10.99",
      titleEs: "Café molido Chock Full O’ Nuts, 23–26 oz — $10.99",
      terms: "Marc's weekly ad, Dec 2–8. Chock Full O’ Nuts ground coffee, 23–26 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Café molido Chock Full O’ Nuts, 23–26 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "carnation", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Carnation Evaporated or Condensed Milk, 12 oz — $1.50 each (2/$3)",
      titleEs: "Leche evaporada o condensada Carnation, 12 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Carnation evaporated or condensed milk, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Leche evaporada o condensada Carnation, 12 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "crisco", storeId: "marcs", price: 9.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "Crisco Pure Canola or Vegetable Oil, 64 oz — $9.19",
      titleEs: "Aceite Crisco, canola o vegetal, 64 oz — $9.19",
      terms: "Marc's weekly ad, Dec 2–8. Crisco pure canola or vegetable oil, 64 oz. Also: spray oil 6 oz $3.15; spray olive oil 5 oz $5.09. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Aceite Crisco, canola o vegetal, 64 oz. También: aceite en aerosol 6 oz $3.15; aerosol de oliva 5 oz $5.09. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kitchenstock", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kitchen Basics Stock, 32 oz — $2.50 each (2/$5)",
      titleEs: "Caldo Kitchen Basics, 32 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Kitchen Basics stock, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Caldo Kitchen Basics, 32 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kitchenbroth", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kitchen Basics Bone Broth, 8.25 oz — $1.50 each (2/$3)",
      titleEs: "Caldo de hueso Kitchen Basics, 8.25 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Kitchen Basics bone broth, 8.25 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Caldo de hueso Kitchen Basics, 8.25 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "fritosgroup", storeId: "marcs", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fritos, Cheetos, Rold Gold & More — $3.49 each (2/$6.98)",
      titleEs: "Fritos, Cheetos, Rold Gold y más — $3.49 c/u (2/$6.98)",
      terms: "Marc's weekly ad, Dec 2–8. Fritos 9.25 oz; Cheetos 7–8 oz; Rold Gold pretzels 10–16 oz; baked snacks 6.2–7.7 oz; Miss Vickie’s kettle chips 8 oz; PopCorners 7 oz; Munchies snack mix 8–9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Fritos 9.25 oz; Cheetos 7–8 oz; pretzels Rold Gold 10–16 oz; snacks horneados 6.2–7.7 oz; papas Miss Vickie’s 8 oz; PopCorners 7 oz; mezcla Munchies 8–9 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6.98", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mccormickcinnamon", storeId: "marcs", price: 6.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "McCormick’s Ground Cinnamon, 7.12 oz — $6.49",
      titleEs: "Canela molida McCormick’s, 7.12 oz — $6.49",
      terms: "Marc's weekly ad, Dec 2–8. McCormick’s ground cinnamon, 7.12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Canela molida McCormick’s, 7.12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbyspumpkin15", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s 100% Pure Pumpkin, 15 oz — $2.00 each (2/$4)",
      titleEs: "Calabaza 100% pura Libby’s, 15 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s 100% pure pumpkin, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Calabaza 100% pura Libby’s, 15 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbyspumpkin29", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Pumpkin, 29 oz or Pie Mix, 30 oz — $3.50 each (2/$7)",
      titleEs: "Calabaza Libby’s, 29 oz o mezcla para pay, 30 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s 100% pure pumpkin, 29 oz, or pumpkin pie mix, 30 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Calabaza 100% pura Libby’s, 29 oz, o mezcla para pay de calabaza, 30 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nestle", storeId: "marcs", price: 4.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nestle Toll House Baking Morsels, 10–12 oz — $4.00 each (2/$8)",
      titleEs: "Chispas para hornear Nestle Toll House, 10–12 oz — $4.00 c/u (2/$8)",
      terms: "Marc's weekly ad, Dec 2–8. Nestle Toll House baking morsels, 10–12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Chispas para hornear Nestle Toll House, 10–12 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $8", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "marianiwalnuts", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Shelled or Chopped Walnuts, 12 oz — $3.50 each (2/$7)",
      titleEs: "Nueces Mariani, sin cáscara o picadas, 12 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Mariani shelled or chopped walnuts, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nueces Mariani, sin cáscara o picadas, 12 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "totinos100", storeId: "marcs", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Totino’s Pizza Rolls, 100 ct — $8.99",
      titleEs: "Rollos de pizza Totino’s, 100 uds. — $8.99",
      terms: "Marc's weekly ad, Dec 2–8. Totino’s pizza rolls, assorted variety, 100 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Rollos de pizza Totino’s, variedad surtida, 100 uds. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hotpockets", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hot Pockets Stuffed Sandwiches, 17–18 oz — $4.99",
      titleEs: "Sándwiches rellenos Hot Pockets, 17–18 oz — $4.99",
      terms: "Marc's weekly ad, Dec 2–8. Hot Pockets stuffed sandwiches, 17–18 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Sándwiches rellenos Hot Pockets, 17–18 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "justbare", storeId: "marcs", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Just Bare Lightly Breaded Chicken, 24 oz — $8.99",
      titleEs: "Pollo ligeramente empanizado Just Bare, 24 oz — $8.99",
      terms: "Marc's weekly ad, Dec 2–8. Just Bare lightly breaded chicken, 24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pollo ligeramente empanizado Just Bare, 24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "clabberpowder", storeId: "marcs", price: 2.68, was: null,
      type: "shelf", dealType: "weekly",
      title: "Clabber Girl Baking Powder, 8.1 oz — $2.68",
      titleEs: "Polvo para hornear Clabber Girl, 8.1 oz — $2.68",
      terms: "Marc's weekly ad, Dec 2–8. Clabber Girl baking powder, 8.1 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Polvo para hornear Clabber Girl, 8.1 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "clabbersoda", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Clabber Girl Baking Soda, 12 oz — $1.00 each (2/$2)",
      titleEs: "Bicarbonato Clabber Girl, 12 oz — $1.00 c/u (2/$2)",
      terms: "Marc's weekly ad, Dec 2–8. Clabber Girl baking soda, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Bicarbonato Clabber Girl, 12 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $2", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "clabberstarch", storeId: "marcs", price: 1.45, was: null,
      type: "shelf", dealType: "weekly",
      title: "Clabber Girl Corn Starch, 6.5 oz — $1.45",
      titleEs: "Maicena Clabber Girl, 6.5 oz — $1.45",
      terms: "Marc's weekly ad, Dec 2–8. Clabber Girl corn starch, 6.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Maicena Clabber Girl, 6.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chosenoil", storeId: "marcs", price: 12.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chosen 100% Pure Avocado Oil, 25.4 oz — $12.59",
      titleEs: "Aceite de aguacate 100% puro Chosen, 25.4 oz — $12.59",
      terms: "Marc's weekly ad, Dec 2–8. Chosen 100% pure avocado oil, 25.4 oz. Also: 16.9 oz $9.59; spray 4.7 oz $4.59; classic mayo 12 oz $5.59. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Aceite de aguacate 100% puro Chosen, 25.4 oz. También: 16.9 oz $9.59; aerosol 4.7 oz $4.59; mayonesa clásica 12 oz $5.59. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mariecallenders", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Marie Callender’s Bowls or Chicken Pot Pie — $3.50 each (2/$7)",
      titleEs: "Marie Callender’s Bowls o pay de pollo — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Marie Callender’s bowls, 11.8–13 oz, or chicken pot pie, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Marie Callender’s Bowls, 11.8–13 oz, o pay de pollo, 10 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "banquetpotpies", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Banquet Pot Pies — $1.50 each (2/$3)",
      titleEs: "Pays Banquet — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Banquet pot pies, 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pays Banquet, 7 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tysonstuffed", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tyson Stuffed Chicken Breasts — $3.99",
      titleEs: "Pechugas de pollo rellenas Tyson — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Tyson stuffed chicken breasts, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pechugas de pollo rellenas Tyson, 10 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "planetoatcreamer", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Planet Oat Coffee Creamer, 32 oz — $2.99",
      titleEs: "Crema para café Planet Oat, 32 oz — $2.99",
      terms: "Marc's weekly ad, Dec 2–8. Planet Oat coffee creamer, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Crema para café Planet Oat, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "planetoatmilk", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Planet Oat Oatmilk, 52 oz — $3.50 each (2/$7)",
      titleEs: "Leche de avena Planet Oat, 52 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 2–8. Planet Oat oatmilk, 52 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Leche de avena Planet Oat, 52 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "icantbelieve", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "I Can’t Believe It’s Not Butter! 15 oz — $3.99",
      titleEs: "I Can’t Believe It’s Not Butter! 15 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. I Can’t Believe It’s Not Butter! tub, 15 oz, or spray, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. I Can’t Believe It’s Not Butter! tina de 15 oz o aerosol de 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "amishcheese", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Amish Country Half Moon Cheese, 8 oz — $3.99",
      titleEs: "Queso Amish Country Half Moon, 8 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Amish Country half moon cheese, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso Amish Country Half Moon, 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nathans", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nathan’s Famous 100% Beef Franks, 10–12 oz — $4.99",
      titleEs: "Salchichas de res Nathan’s Famous, 10–12 oz — $4.99",
      terms: "Marc's weekly ad, Dec 2–8. Nathan’s Famous 100% beef franks, 10–12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salchichas 100% de res Nathan’s Famous, 10–12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "jimmydean", storeId: "marcs", price: 3.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jimmy Dean Simple Scrambles Breakfast Cups, 5.35 oz — $3.29",
      titleEs: "Vasitos de desayuno Jimmy Dean Simple Scrambles, 5.35 oz — $3.29",
      terms: "Marc's weekly ad, Dec 2–8. Jimmy Dean Simple Scrambles breakfast cups, 5.35 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Vasitos de desayuno Jimmy Dean Simple Scrambles, 5.35 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "argshrimp", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nature’s Best Argentine Red Shrimp, 1 lb — $7.99",
      titleEs: "Camarón rojo argentino Nature’s Best, 1 lb — $7.99",
      terms: "Marc's weekly ad, Dec 2–8. Nature’s Best Argentine red shrimp, 1 lb bag, 16–20 ct. (Not confirmed peeled & deveined — not the raw shrimp on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Camarón rojo argentino Nature’s Best, bolsa de 1 lb, 16–20 uds. (No confirmado pelado y desvenado, no es el camarón crudo de la lista de precios.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hillshire", storeId: "marcs", price: 5.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hillshire Farm Ultra Thin Sliced Lunchmeat, 7–9 oz — $5.00 each (2/$9.99)",
      titleEs: "Fiambre Hillshire Farm, rebanado ultrafino, 7–9 oz — $5.00 c/u (2/$9.99)",
      terms: "Marc's weekly ad, Dec 2–8. Hillshire Farm ultra thin sliced lunchmeat, 7–9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Fiambre Hillshire Farm, rebanado ultrafino, 7–9 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $9.99", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "landohalf", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Land O Lakes Half & Half Creamer, 32 oz — $3.99",
      titleEs: "Crema Land O Lakes Half & Half, 32 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Land O Lakes half & half creamer, original or fat free, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Crema Land O Lakes Half & Half, original o sin grasa, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chobani4", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chobani Greek Yogurt, 4 Pk — $3.99",
      titleEs: "Yogur griego Chobani, paquete de 4 — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Chobani Greek yogurt, 4 pk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Yogur griego Chobani, paquete de 4. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "minutemaid", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Minute Maid Orange Juice, 59 oz — $3.99",
      titleEs: "Jugo de naranja Minute Maid, 59 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Minute Maid orange juice, 59 oz. (59 oz — not the 64 oz on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jugo de naranja Minute Maid, 59 oz. (59 oz, no las 64 oz de la lista de precios.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "palmetto", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Palmetto Cheese Spread, 11 oz — $3.99",
      titleEs: "Queso para untar Palmetto, 11 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Palmetto cheese spread, 11 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso para untar Palmetto, 11 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "stella", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Stella Cheese Cups, 5 oz — $2.50 each (2/$5)",
      titleEs: "Vasitos de queso Stella, 5 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Stella cheese cups, 5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Vasitos de queso Stella, 5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pillsburystrudel", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pillsbury Toaster Strudel or Toaster Scrambles — $2.99",
      titleEs: "Pillsbury Toaster Strudel o Toaster Scrambles — $2.99",
      terms: "Marc's weekly ad, Dec 2–8. Pillsbury Toaster Strudel, 11.7 oz, or Toaster Scrambles, 7.2 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pillsbury Toaster Strudel, 11.7 oz, o Toaster Scrambles, 7.2 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "a1sauce", storeId: "marcs", price: 5.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "A-1 Steak Sauce, 10 oz — $5.49",
      titleEs: "Salsa para carne A-1, 10 oz — $5.49",
      terms: "Marc's weekly ad, Dec 2–8. A-1 steak sauce, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para carne A-1, 10 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftrealmayo", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Real Mayo, 30 oz — $5.99",
      titleEs: "Mayonesa real Kraft, 30 oz — $5.99",
      terms: "Marc's weekly ad, Dec 2–8. Kraft real mayo, 30 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mayonesa real Kraft, 30 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "redgold", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Gold Tomatoes or Tomato Sauce, 14.5–15 oz — $1.00 each (5/$5)",
      titleEs: "Tomates o salsa de tomate Red Gold, 14.5–15 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Red Gold tomatoes or tomato sauce, 14.5–15 oz; fire roasted tomato paste, 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Tomates o salsa de tomate Red Gold, 14.5–15 oz; pasta de tomate asada, 6 oz. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "redgoldketchup", storeId: "marcs", price: 3.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Gold Squeeze Ketchup, 64 oz — $3.67",
      titleEs: "Kétchup Red Gold, 64 oz — $3.67",
      terms: "Marc's weekly ad, Dec 2–8. Red Gold squeeze ketchup, 64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Kétchup Red Gold, 64 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "redgoldsalsa", storeId: "marcs", price: 2.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Gold Salsa, 15.5 oz — $2.25",
      titleEs: "Salsa Red Gold, 15.5 oz — $2.25",
      terms: "Marc's weekly ad, Dec 2–8. Red Gold salsa, assorted varieties, 15.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa Red Gold, variedad surtida, 15.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "redgoldjuice", storeId: "marcs", price: 2.85, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Gold Tomato Juice, 46 oz — $2.85",
      titleEs: "Jugo de tomate Red Gold, 46 oz — $2.85",
      terms: "Marc's weekly ad, Dec 2–8. Red Gold tomato juice, 46 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jugo de tomate Red Gold, 46 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "blackcanyon", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Black Canyon Beef Bottom Roast — $6.99/lb",
      titleEs: "Roast de res Black Canyon — $6.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Black Canyon beef bottom roast, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Roast de res Black Canyon, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "koolaid", storeId: "marcs", price: 3.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kool-Aid Jammers, 10 Pack — $3.89",
      titleEs: "Kool-Aid Jammers, paquete de 10 — $3.89",
      terms: "Marc's weekly ad, Dec 2–8. Kool-Aid Jammers, 10 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Kool-Aid Jammers, paquete de 10. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftmac8", storeId: "marcs", price: 9.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Mac & Cheese or Velveeta Shells & Cheese, 8 Pack — $9.29",
      titleEs: "Kraft Mac & Cheese o Velveeta Shells & Cheese, paquete de 8 — $9.29",
      terms: "Marc's weekly ad, Dec 2–8. Kraft mac & cheese or Velveeta shells & cheese, 8 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Kraft Mac & Cheese o Velveeta Shells & Cheese, paquete de 8. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "deijuice", storeId: "marcs", price: 2.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dei Fratelli Vegetable Juice, 46 oz — $2.29",
      titleEs: "Jugo de vegetales Dei Fratelli, 46 oz — $2.29",
      terms: "Marc's weekly ad, Dec 2–8. Dei Fratelli vegetable juice, 46 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jugo de vegetales Dei Fratelli, 46 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dei28", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dei Fratelli Tomatoes or Tomato Sauce, 28 oz — $2.00 each (2/$4)",
      titleEs: "Tomates o salsa de tomate Dei Fratelli, 28 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Dei Fratelli tomatoes or tomato sauce, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Tomates o salsa de tomate Dei Fratelli, 28 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "deisauce", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dei Fratelli Pasta Sauce, 24 oz — $2.50 each (2/$5)",
      titleEs: "Salsa para pasta Dei Fratelli, 24 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Dei Fratelli pasta sauce, 24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para pasta Dei Fratelli, 24 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "deipizza", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dei Fratelli Simply Pizza Sauce, 14 oz — $1.50 each (2/$3)",
      titleEs: "Salsa para pizza Dei Fratelli, 14 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Dei Fratelli simply pizza sauce, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para pizza Dei Fratelli, 14 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dei8", storeId: "marcs", price: 0.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dei Fratelli Tomato Sauce, 8 oz — 67¢ each (3/$2)",
      titleEs: "Salsa de tomate Dei Fratelli, 8 oz — 67¢ c/u (3/$2)",
      terms: "Marc's weekly ad, Dec 2–8. Dei Fratelli tomato sauce, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa de tomate Dei Fratelli, 8 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $2", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sugardaleham", storeId: "marcs", price: 1.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sugardale Shank or Butt Portion Hams — $1.69/lb",
      titleEs: "Jamón Sugardale, porción de pierna o paleta — $1.69/lb",
      terms: "Marc's weekly ad, Dec 2–8. Sugardale shank or butt portion hams, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jamón Sugardale, porción de pierna o paleta, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "polaner", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Polaner Marmalade, Jam or Preserves, 13.5 oz — $3.00 each (2/$6)",
      titleEs: "Mermelada Polaner, 13.5 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Polaner marmalade, jam, or preserves, 13.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mermelada o conserva Polaner, 13.5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftmayo12", storeId: "marcs", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Mayonnaise or Miracle Whip, 12 oz — $3.59",
      titleEs: "Mayonesa Kraft o Miracle Whip, 12 oz — $3.59",
      terms: "Marc's weekly ad, Dec 2–8. Kraft mayonnaise or Miracle Whip, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mayonesa Kraft o Miracle Whip, 12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tuttorosso8", storeId: "marcs", price: 0.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tuttorosso Tomato Sauce, 8 oz — 75¢",
      titleEs: "Salsa de tomate Tuttorosso, 8 oz — 75¢",
      terms: "Marc's weekly ad, Dec 2–8. Tuttorosso tomato sauce, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa de tomate Tuttorosso, 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tuttorossotom28", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tuttorosso Tomatoes, 28 oz — $1.67 each (3/$5)",
      titleEs: "Tomates Tuttorosso, 28 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Tuttorosso tomatoes, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Tomates Tuttorosso, 28 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tuttorossosauce28", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tuttorosso Tomato Sauce, 28 oz — $1.67 each (3/$5)",
      titleEs: "Salsa de tomate Tuttorosso, 28 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Tuttorosso tomato sauce, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa de tomate Tuttorosso, 28 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "delgrosso", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Del Grosso Pasta Sauce, 45 oz — $3.00 each (2/$6)",
      titleEs: "Salsa para pasta Del Grosso, 45 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Del Grosso pasta sauce, 45 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para pasta Del Grosso, 45 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "crockpot", storeId: "marcs", price: 2.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "Crock-Pot Seasoning Mixes, 1.25 oz — $2.09",
      titleEs: "Mezclas de sazonador Crock-Pot, 1.25 oz — $2.09",
      terms: "Marc's weekly ad, Dec 2–8. Crock-Pot seasoning mixes, 1.25 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mezclas de sazonador Crock-Pot, 1.25 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mamamarys2", storeId: "marcs", price: 4.58, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mama Mary’s Pizza Crust, 2 Pack — $4.58",
      titleEs: "Masa para pizza Mama Mary’s, paquete de 2 — $4.58",
      terms: "Marc's weekly ad, Dec 2–8. Mama Mary’s pizza crust, 2 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Masa para pizza Mama Mary’s, paquete de 2. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mamamarys3", storeId: "marcs", price: 3.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mama Mary’s Pizza Crust, 3 Pack — $3.25",
      titleEs: "Masa para pizza Mama Mary’s, paquete de 3 — $3.25",
      terms: "Marc's weekly ad, Dec 2–8. Mama Mary’s pizza crust, 3 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Masa para pizza Mama Mary’s, paquete de 3. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegaseasoning", storeId: "marcs", price: 0.95, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Seasoning, 1 oz — 95¢",
      titleEs: "Sazonador Ortega, 1 oz — 95¢",
      terms: "Marc's weekly ad, Dec 2–8. Ortega seasoning, 1 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Sazonador Ortega, 1 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegaseasoning3", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Seasoning, 3 ct — $2.00 each (2/$4)",
      titleEs: "Sazonador Ortega, 3 uds. — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Ortega seasoning, 3 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Sazonador Ortega, 3 uds. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegatacoshells", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Taco Shells, 8–12 ct — $1.50 each (2/$3)",
      titleEs: "Conchas para tacos Ortega, 8–12 uds. — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Ortega taco shells, 8–12 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Conchas para tacos Ortega, 8–12 uds. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegakit", storeId: "marcs", price: 2.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Dinner or Soft Taco Kit, 10–12 ct — $2.79",
      titleEs: "Kit para tacos Ortega, 10–12 uds. — $2.79",
      terms: "Marc's weekly ad, Dec 2–8. Ortega dinner or soft taco kit, 10–12 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Kit para tacos Ortega, 10–12 uds. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegasliders", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Mini Slider Shells, 18 ct — $2.50 each (2/$5)",
      titleEs: "Mini conchas Ortega, 18 uds. — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Ortega mini slider shells, 18 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mini conchas Ortega, 18 uds. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegagrande", storeId: "marcs", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Grande Shells, 12.5 oz — $2.75",
      titleEs: "Conchas grandes Ortega, 12.5 oz — $2.75",
      terms: "Marc's weekly ad, Dec 2–8. Ortega grande shells, 12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Conchas grandes Ortega, 12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegarefried", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Refried Beans, 16 oz — $1.67 each (3/$5)",
      titleEs: "Frijoles refritos Ortega, 16 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Ortega refried beans, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Frijoles refritos Ortega, 16 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegaenchilada", storeId: "marcs", price: 2.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Red Enchilada Sauce, 10 oz — $2.09",
      titleEs: "Salsa roja para enchiladas Ortega, 10 oz — $2.09",
      terms: "Marc's weekly ad, Dec 2–8. Ortega red enchilada sauce, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa roja para enchiladas Ortega, 10 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ortegatacosauce", storeId: "marcs", price: 2.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ortega Taco Sauce, 8 oz — $2.09",
      titleEs: "Salsa para tacos Ortega, 8 oz — $2.09",
      terms: "Marc's weekly ad, Dec 2–8. Ortega taco sauce, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para tacos Ortega, 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "mowisalmon", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mowi Atlantic Salmon Portions, 6 oz — $4.50 each (2/$9)",
      titleEs: "Porciones de salmón atlántico Mowi, 6 oz — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 2–8. Mowi Atlantic salmon portions, 6 oz. (6 oz portions — not the 5 oz on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Porciones de salmón atlántico Mowi, 6 oz. (Porciones de 6 oz, no las de 5 oz de la lista de precios.) Termina el 8 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hanoverbeans", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hanover Beans, 15–16 oz — $1.00 each (5/$5)",
      titleEs: "Frijoles Hanover, 15–16 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Hanover beans, 15–16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Frijoles Hanover, 15–16 oz. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "maruchan", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maruchan Souper, 6 Pack — $1.50 each (2/$3)",
      titleEs: "Maruchan Souper, paquete de 6 — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Maruchan Souper, assorted varieties, 6 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Maruchan Souper, variedad surtida, paquete de 6. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "groundbeef90", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "90% Lean Ground Beef, Family Pack — $6.99/lb",
      titleEs: "Carne molida 90% magra, paquete familiar — $6.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. 90% lean ground beef, family pack, per lb. (90% lean — not the 80/20 on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Carne molida 90% magra, paquete familiar, por libra. (90% magra, no la 80/20 de la lista de precios.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "freshgourmet", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Gourmet Toppings, 3–5 oz — $2.50 each (2/$5)",
      titleEs: "Toppings Fresh Gourmet, 3–5 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Fresh Gourmet toppings, 3–5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Toppings Fresh Gourmet, 3–5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "croutons", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Gourmet Croutons, 5 oz — $1.50 each (2/$3)",
      titleEs: "Crutones Fresh Gourmet, 5 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Fresh Gourmet croutons, 5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Crutones Fresh Gourmet, 5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kretschmarham", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spicy Pineapple or Spiral Recipe Ham — $6.99/lb",
      titleEs: "Jamón, piña picante o receta espiral — $6.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Spicy pineapple or spiral recipe ham, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jamón, piña picante o receta espiral, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "greatlakescheddarlb", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mild Cheddar Cheese — $5.99/lb",
      titleEs: "Queso cheddar suave — $5.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Mild cheddar cheese, per lb. (Deli cheddar — not the shredded bag on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso cheddar suave, por libra. (Queso de deli, no la bolsa rallada de la lista de precios.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "springglen", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spring Glen Strawberry Cheese Dessert — $7.99/lb",
      titleEs: "Postre de queso y fresa Spring Glen — $7.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Spring Glen strawberry cheese dessert, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Postre de queso y fresa Spring Glen, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "fligners", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fligner’s Sausage — $3.99/lb",
      titleEs: "Salchicha Fligner’s — $3.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Fligner’s sausage, assorted varieties, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salchicha Fligner’s, variedad surtida, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hillandalecottage", storeId: "marcs", price: 2.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hillandale Farms Cottage Cheese, 16 oz — $2.59",
      titleEs: "Requesón Hillandale Farms, 16 oz — $2.59",
      terms: "Marc's weekly ad, Dec 2–8. Hillandale Farms cottage cheese, assorted varieties, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Requesón Hillandale Farms, variedad surtida, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "huntsketchup", storeId: "marcs", price: 1.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hunt’s Ketchup, 20 oz — $1.69",
      titleEs: "Kétchup Hunt’s, 20 oz — $1.69",
      terms: "Marc's weekly ad, Dec 2–8. Hunt’s ketchup, 20 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Kétchup Hunt’s, 20 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "huntssauce", storeId: "marcs", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hunt’s Tomato Sauce, 15 oz — $1.29",
      titleEs: "Salsa de tomate Hunt’s, 15 oz — $1.29",
      terms: "Marc's weekly ad, Dec 2–8. Hunt’s tomato sauce, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa de tomate Hunt’s, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbysgravy", storeId: "marcs", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Sausage Country Gravy, 15 oz — $1.79",
      titleEs: "Salsa de salchicha Libby’s, 15 oz — $1.79",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s sausage country gravy, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa de salchicha Libby’s, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nutella77", storeId: "marcs", price: 3.45, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutella Hazelnut Spread, 7.7 oz — $3.45",
      titleEs: "Nutella, 7.7 oz — $3.45",
      terms: "Marc's weekly ad, Dec 2–8. Nutella hazelnut spread, 7.7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nutella, 7.7 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nutella13", storeId: "marcs", price: 5.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutella Hazelnut Spread, 13 oz — $5.09",
      titleEs: "Nutella, 13 oz — $5.09",
      terms: "Marc's weekly ad, Dec 2–8. Nutella hazelnut spread, 13 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nutella, 13 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nutella265", storeId: "marcs", price: 9.58, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutella Hazelnut Spread, 26.5 oz — $9.58",
      titleEs: "Nutella, 26.5 oz — $9.58",
      terms: "Marc's weekly ad, Dec 2–8. Nutella hazelnut spread, 26.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nutella, 26.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nutellago", storeId: "marcs", price: 7.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutella & Go, 4 Pack — $7.09",
      titleEs: "Nutella & Go, paquete de 4 — $7.09",
      terms: "Marc's weekly ad, Dec 2–8. Nutella & Go, 4 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nutella & Go, paquete de 4. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "nutellabready", storeId: "marcs", price: 3.85, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutella B-ready, 4.06 oz — $3.85",
      titleEs: "Nutella B-ready, 4.06 oz — $3.85",
      terms: "Marc's weekly ad, Dec 2–8. Nutella B-ready, 4.06 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nutella B-ready, 4.06 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dececco", storeId: "marcs", price: 2.88, was: null,
      type: "shelf", dealType: "weekly",
      title: "De Cecco Pasta, 16 oz — $2.88",
      titleEs: "Pasta De Cecco, 16 oz — $2.88",
      terms: "Marc's weekly ad, Dec 2–8. De Cecco pasta, assorted varieties, 16 oz. (Assorted shapes — not necessarily spaghetti.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pasta De Cecco, variedad surtida, 16 oz. (Varias formas, no necesariamente espagueti.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dececcowheat", storeId: "marcs", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "De Cecco Wheat Pasta — $2.75",
      titleEs: "Pasta de trigo De Cecco — $2.75",
      terms: "Marc's weekly ad, Dec 2–8. De Cecco wheat pasta, 13.25 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pasta de trigo De Cecco, 13.25 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eepastasauce", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Pasta Sauce, 32 oz — $1.00 each (5/$5)",
      titleEs: "Salsa para pasta Essential Everyday, 32 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday pasta sauce, 32 oz. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Salsa para pasta Essential Everyday, 32 oz. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eebiscuits", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Jumbo Biscuits, 8 ct — $1.00 each (5/$5)",
      titleEs: "Bizcochos jumbo Essential Everyday, 8 uds. — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday jumbo biscuits, 8 ct. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Bizcochos jumbo Essential Everyday, 8 uds. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eenoodles", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Egg Noodles, 16 oz — $1.00 each (5/$5)",
      titleEs: "Fideos de huevo Essential Everyday, 16 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday egg noodles, 16 oz. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Fideos de huevo Essential Everyday, 16 oz. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eedressing", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Salad Dressing, 16 oz — $1.00 each (5/$5)",
      titleEs: "Aderezo Essential Everyday, 16 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Essential Everyday salad dressing, 16 oz. Mix & match 5 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Aderezo Essential Everyday, 16 oz. Mezcla y combina: 5 por $5. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lachoy", storeId: "marcs", price: 1.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Choy Water Chestnuts, 8 oz — $1.19",
      titleEs: "Castañas de agua La Choy, 8 oz — $1.19",
      terms: "Marc's weekly ad, Dec 2–8. La Choy water chestnuts, whole or sliced, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Castañas de agua La Choy, enteras o en rebanadas, 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lindsay", storeId: "marcs", price: 2.58, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lindsay Medium Crafted Olives, 6 oz — $2.58",
      titleEs: "Aceitunas Lindsay, 6 oz — $2.58",
      terms: "Marc's weekly ad, Dec 2–8. Lindsay medium crafted olives, 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Aceitunas Lindsay, 6 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "michellefarms", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Michelle Farms Oats, 42 oz — $3.99",
      titleEs: "Avena Michelle Farms, 42 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Michelle Farms oats, assorted varieties, 42 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Avena Michelle Farms, variedad surtida, 42 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cambridge4", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cambridge & Thames Butter Cookies, 4 oz — 99¢",
      titleEs: "Galletas de mantequilla Cambridge & Thames, 4 oz — 99¢",
      terms: "Marc's weekly ad, Dec 2–8. Cambridge & Thames butter cookies, 4 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas de mantequilla Cambridge & Thames, 4 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cambridge12", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cambridge & Thames Butter Cookies, 12 oz — $2.00 each (2/$4)",
      titleEs: "Galletas de mantequilla Cambridge & Thames, 12 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Cambridge & Thames butter cookies, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas de mantequilla Cambridge & Thames, 12 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "knotty", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Knotty Pretzels, 7.5 oz — $2.50 each (2/$5)",
      titleEs: "Pretzels Knotty, 7.5 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Knotty pretzels, 7.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pretzels Knotty, 7.5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bigbold", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Big & Bold Popcorn, 5–7 oz — $2.00 each (2/$4)",
      titleEs: "Palomitas Big & Bold, 5–7 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Big & Bold popcorn, 5–7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Palomitas Big & Bold, 5–7 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "lildutch", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lil Dutch Maid Holiday Cookies, 9 oz — $1.50 each (2/$3)",
      titleEs: "Galletas navideñas Lil Dutch Maid, 9 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Lil Dutch Maid holiday cookies, 9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Galletas navideñas Lil Dutch Maid, 9 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "benzels", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Benzel’s Rod or Pennysticks Pretzels, 8–12 oz — $1.25 each (4/$5)",
      titleEs: "Pretzels Benzel’s, 8–12 oz — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Benzel’s rod pretzels or pennysticks pretzels, 8–12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pretzels Benzel’s, 8–12 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbyspine8", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Pineapple, 8 oz — $1.25 each (4/$5)",
      titleEs: "Piña Libby’s, 8 oz — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s pineapple, assorted varieties, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Piña Libby’s, variedad surtida, 8 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbyspine20", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Pineapple, 20 oz — $2.00 each (2/$4)",
      titleEs: "Piña Libby’s, 20 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s pineapple, assorted varieties, 20 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Piña Libby’s, variedad surtida, 20 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbysfruit15", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Fruit, 15 oz — $2.00 each (2/$4)",
      titleEs: "Fruta Libby’s, 15 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s fruit, assorted varieties, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Fruta Libby’s, variedad surtida, 15 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "libbyscups", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby’s Fruit Cups, 4 Pack — $3.00 each (2/$6)",
      titleEs: "Vasitos de fruta Libby’s, paquete de 4 — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Libby’s fruit cups, assorted varieties, 4 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Vasitos de fruta Libby’s, variedad surtida, paquete de 4. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "walnuts", storeId: "marcs", price: 3.97, was: null,
      type: "shelf", dealType: "weekly",
      title: "California Grown Walnuts, 16 oz — $3.97",
      titleEs: "Nueces de California, 16 oz — $3.97",
      terms: "Marc's weekly ad, Dec 2–8. California grown walnuts, halves & pieces, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Nueces de California, mitades y trozos, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "postcerealbig", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Cereal, 14–20.5 oz — $3.99",
      titleEs: "Cereal Post, 14–20.5 oz — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Post cereal, 14–20.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Cereal Post, 14–20.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "postcerealsmall", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Cereal, 11–16.6 oz — $3.00 each (2/$6)",
      titleEs: "Cereal Post, 11–16.6 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 2–8. Post cereal, 11–16.6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Cereal Post, 11–16.6 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cafevalleyvanilla", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Café Valley Vanilla Mini Cupcakes, 12 ct — $2.50 each (2/$5)",
      titleEs: "Mini cupcakes de vainilla Café Valley, 12 uds. — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Café Valley vanilla mini cupcakes, 12 ct (10 oz). Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Mini cupcakes de vainilla Café Valley, 12 uds. (10 oz). Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "daisy", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Daisy Brand Sour Cream, 8 oz — $1.50 each (2/$3)",
      titleEs: "Crema agria Daisy, 8 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Daisy Brand sour cream, original or light, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Crema agria Daisy, original o light, 8 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pioneersugar2lb", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pioneer Sugar, 2 lb — $2.50 each (2/$5)",
      titleEs: "Azúcar Pioneer, 2 lb — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Pioneer sugar, 2 lb. (2 lb — not the 4 lb on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Azúcar Pioneer, 2 lb. (2 lb, no las 4 lb de la lista de precios.) Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "eggs18", storeId: "kroger", price: 1.77, was: 2.65,
      type: "clip", dealType: "weekly",
      title: "Eggs, 18 ct — $1.77 ea",
      titleEs: "Huevos, 18 ct — $1.77 c/u",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Grade A Large White eggs, 18 ct, $1.77 ea with digital coupon. Regular $2.65. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Huevos Kroger Grade A Large White, 18 ct, $1.77 c/u con cupón digital. Regular $2.65. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "oil", storeId: "kroger", price: 3.79, was: 4.39,
      type: "member", dealType: "weekly",
      title: "Vegetable oil, Kroger — $3.79",
      titleEs: "Aceite vegetal Kroger — $3.79",
      terms: "Kroger weekly ad, Dec 2–8. Kroger 100% pure vegetable oil, 48 fl oz, $3.79 with card. Regular $4.39. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Aceite vegetal 100% puro Kroger, 48 fl oz, $3.79 con tarjeta. Regular $4.39. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "onions", storeId: "kroger", price: 1.13, was: null,
      type: "member", dealType: "weekly",
      title: "Yellow onions — $1.13/lb",
      titleEs: "Cebollas amarillas — $1.13/lb",
      terms: "Kroger weekly ad, Dec 2–8. Kroger yellow onions, 3 lb bag $3.39 with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Cebollas amarillas Kroger, bolsa de 3 lb $3.39 con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "chicken", storeId: "kroger", price: 2.29, was: 2.59,
      type: "member", dealType: "weekly",
      title: "Chicken breast, boneless — $2.29/lb",
      titleEs: "Pechuga de pollo sin hueso — $2.29/lb",
      terms: "Kroger weekly ad, Dec 2–8. Heritage Farm boneless chicken breast $2.29/lb with card. Regular $2.59/lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Pechuga de pollo sin hueso Heritage Farm $2.29/lb con tarjeta. Regular $2.59/lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "steak", storeId: "kroger", price: 15.99, was: 18.99,
      type: "member", dealType: "weekly",
      title: "Strip steak, boneless — $15.99/lb",
      titleEs: "Bistec de tira sin hueso — $15.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Choice boneless strip steak, value pack, $15.99/lb with card. Regular $18.99/lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Bistec de tira sin hueso Choice, paquete económico, $15.99/lb con tarjeta. Regular $18.99/lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "chuckroast", storeId: "kroger", price: 7.99, was: 10.99,
      type: "clip", dealType: "weekly",
      title: "Chuck roast, boneless — $7.99/lb",
      titleEs: "Roast de res (chuck) sin hueso — $7.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Choice boneless chuck roast $7.99/lb with card + $2 digital coupon. Card price $9.99/lb, regular $10.99/lb. Limit 5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Roast de res (chuck) sin hueso Choice $7.99/lb con tarjeta + cupón digital de $2. Precio con tarjeta $9.99/lb, regular $10.99/lb. Límite de 5. Termina el 8 de dic.",
      qty: "Limit 5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "wings", storeId: "kroger", price: 2.29, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Chicken wings, bone-in — $2.29/lb",
      titleEs: "Alitas de pollo con hueso — $2.29/lb",
      terms: "Kroger weekly ad, Dec 2–8. Heritage Farm bone-in chicken wings $2.29/lb with card. Regular $3.49/lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Alitas de pollo con hueso Heritage Farm $2.29/lb con tarjeta. Regular $3.49/lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "deliham", storeId: "kroger", price: 9.99, was: 11.99,
      type: "clip", dealType: "weekly",
      title: "Sliced deli ham, Black Forest — $9.99/lb",
      titleEs: "Jamón Black Forest rebanado — $9.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Black Forest ham, sliced to order, $9.99/lb with digital coupon. Card price $10.99/lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Jamón Black Forest de Private Selection, cortado al momento, $9.99/lb con cupón digital. Precio con tarjeta $10.99/lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "butter", storeId: "kroger", price: 3, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Butter, Challenge — $3.00 each (Buy 1 Get 1 Free)",
      titleEs: "Mantequilla Challenge — $3.00 c/u (compra 1 y llévate 1 gratis)",
      terms: "Kroger weekly ad, Dec 2–8. Challenge butter, 16 oz, Buy 1 Get 1 Free with card. $5.99 regular; $3.00 each when you buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Mantequilla Challenge, 16 oz, compra 1 y llévate 1 gratis con tarjeta. Regular $5.99; $3.00 c/u al comprar 2. Termina el 8 de dic.",
      qty: "Buy 1 Get 1 Free", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "creamcheese", storeId: "kroger", price: 2.49, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Cream cheese, Philadelphia — $2.49",
      titleEs: "Queso crema Philadelphia — $2.49",
      terms: "Kroger weekly ad, Dec 2–8. Philadelphia Original cream cheese, 8 oz, $2.49 with card. Regular $3.49. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Queso crema Philadelphia Original, 8 oz, $2.49 con tarjeta. Regular $3.49. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogerhickorysmokedspiralham", storeId: "kroger", price: 0.89, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Hickory Smoked Spiral Ham — 89¢/lb",
      titleEs: "Kroger Hickory Smoked Spiral Ham — 89¢/lb",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Hickory Smoked Spiral Ham. With card. Limit 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Hickory Smoked Spiral Ham. Con tarjeta. Límite de 2. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "kedemgrapejuice", storeId: "kroger", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kedem Grape Juice, 64 fl oz — $7.99",
      titleEs: "Kedem Grape Juice, 64 fl oz — $7.99",
      terms: "Kroger weekly ad, Dec 2–8. Kedem Grape Juice, 64 fl oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kedem Grape Juice, 64 fl oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "roteldicedtomatoes10ozorhuntst", storeId: "kroger", price: 1.33, was: null,
      type: "member", dealType: "weekly",
      title: "Rotel Diced Tomatoes 10 oz or Hunt's Tomatoes, 14.5-15 oz — $1.33",
      titleEs: "Rotel Diced Tomatoes 10 oz or Hunt's Tomatoes, 14.5-15 oz — $1.33",
      terms: "Kroger weekly ad, Dec 2–8. Rotel Diced Tomatoes 10 oz or Hunt's Tomatoes, 14.5-15 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Rotel Diced Tomatoes 10 oz or Hunt's Tomatoes, 14.5-15 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "Buy 3 for $4", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "spanglercandycanes", storeId: "kroger", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Spangler Candy Canes, 12 ct — $1.99",
      titleEs: "Spangler Candy Canes, 12 ct — $1.99",
      terms: "Kroger weekly ad, Dec 2–8. Spangler Candy Canes, 12 ct. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Spangler Candy Canes, 12 ct. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "beechnutorganicsbabyfood", storeId: "kroger", price: 1.59, was: null,
      type: "member", dealType: "weekly",
      title: "Beech-Nut Organics Baby Food, 4 oz — $1.59 each",
      titleEs: "Beech-Nut Organics Baby Food, 4 oz — $1.59 each",
      terms: "Kroger weekly ad, Dec 2–8. Beech-Nut Organics Baby Food, 4 oz. With card. Save an extra $15 when you spend $60 on select baby items with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Beech-Nut Organics Baby Food, 4 oz. Con tarjeta. Ahorra $15 extra al gastar $60 en artículos selectos para bebé con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "celsiusenergydrink", storeId: "kroger", price: 2, was: null,
      type: "member", dealType: "weekly",
      title: "Celsius Energy Drink, 12 fl oz — $2",
      titleEs: "Celsius Energy Drink, 12 fl oz — $2",
      terms: "Kroger weekly ad, Dec 2–8. Celsius Energy Drink, 12 fl oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Celsius Energy Drink, 12 fl oz. Con tarjeta. Termina el 8 de dic.",
      qty: "Buy 3 for $6", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "happybabyorganicsbabyfoodpouch", storeId: "kroger", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Happy Baby Organics Baby Food Pouch, 4 oz — $1.99 each",
      titleEs: "Happy Baby Organics Baby Food Pouch, 4 oz — $1.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Happy Baby Organics Baby Food Pouch, 4 oz. With card. Save an extra $15 when you spend $60 on select baby items with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Happy Baby Organics Baby Food Pouch, 4 oz. Con tarjeta. Ahorra $15 extra al gastar $60 en artículos selectos para bebé con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "generalmillschexcereal", storeId: "kroger", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "General Mills Chex Cereal, 12-14 oz — $1.99 each",
      titleEs: "General Mills Chex Cereal, 12-14 oz — $1.99 each",
      terms: "Kroger weekly ad, Dec 2–8. General Mills Chex Cereal, 12-14 oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. General Mills Chex Cereal, 12-14 oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "rufflespartysize", storeId: "kroger", price: 3.99, was: null,
      type: "member", dealType: "daily",
      title: "Ruffles Party Size — $3.99",
      titleEs: "Ruffles Party Size — $3.99",
      terms: "Kroger weekly ad, Dec 2–8. Ruffles Party Size. With card. Limit 5 pkgs. Valid Dec 5–7 only.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Ruffles Party Size. Con tarjeta. Límite de 5 paquetes. Válido solo del 5 al 7 de dic.",
      qty: "Limit 5",
      starts: "2026-12-05T00:00:00-05:00", expires: "2026-12-07T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "40packkrogerpurifiedwater", storeId: "kroger", price: 3.49, was: null,
      type: "member", dealType: "daily",
      title: "40-Pack Kroger Purified Water, 16.9 fl oz — $3.49",
      titleEs: "40-Pack Kroger Purified Water, 16.9 fl oz — $3.49",
      terms: "Kroger weekly ad, Dec 2–8. 40-Pack Kroger Purified Water, 16.9 fl oz. With card. Limit 5 pkgs. Valid Dec 5–7 only.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. 40-Pack Kroger Purified Water, 16.9 fl oz. Con tarjeta. Límite de 5 paquetes. Válido solo del 5 al 7 de dic.",
      qty: "Limit 5",
      starts: "2026-12-05T00:00:00-05:00", expires: "2026-12-07T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "dotspretzels1416ozorredbaronpi", storeId: "kroger", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Dot's Pretzels 14-16 oz or Red Baron Pizza, 22.75-28.4 oz — $6.99",
      titleEs: "Dot's Pretzels 14-16 oz or Red Baron Pizza, 22.75-28.4 oz — $6.99",
      terms: "Kroger weekly ad, Dec 2–8. Dot's Pretzels 14-16 oz or Red Baron Pizza, 22.75-28.4 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Dot's Pretzels 14-16 oz or Red Baron Pizza, 22.75-28.4 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "tysonfamilypackfrozenchicken", storeId: "kroger", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tyson Family Pack Frozen Chicken, 40-64 oz — $12.99",
      titleEs: "Tyson Family Pack Frozen Chicken, 40-64 oz — $12.99",
      terms: "Kroger weekly ad, Dec 2–8. Tyson Family Pack Frozen Chicken, 40-64 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Tyson Family Pack Frozen Chicken, 40-64 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "oscarmayerlunchables", storeId: "kroger", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Oscar Mayer Lunchables, 1.3-1.9 oz — $1 each",
      titleEs: "Oscar Mayer Lunchables, 1.3-1.9 oz — $1 each",
      terms: "Kroger weekly ad, Dec 2–8. Oscar Mayer Lunchables, 1.3-1.9 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Oscar Mayer Lunchables, 1.3-1.9 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "freshbakedchocolatechipcookies", storeId: "kroger", price: 3, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Chocolate Chip Cookies or Other Varieties, 12 ct — $3",
      titleEs: "Fresh Baked Chocolate Chip Cookies or Other Varieties, 12 ct — $3",
      terms: "Kroger weekly ad, Dec 2–8. Fresh Baked Chocolate Chip Cookies or Other Varieties, 12 ct. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Fresh Baked Chocolate Chip Cookies or Other Varieties, 12 ct. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "manischewitzpancakemix", storeId: "kroger", price: 3.49, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Pancake Mix, 6 oz — $3.49",
      titleEs: "Manischewitz Pancake Mix, 6 oz — $3.49",
      terms: "Kroger weekly ad, Dec 2–8. Manischewitz Pancake Mix, 6 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Manischewitz Pancake Mix, 6 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "gerberlilcrunchies", storeId: "kroger", price: 3.19, was: null,
      type: "member", dealType: "weekly",
      title: "Gerber Lil' Crunchies, 1.48 oz — $3.19 each",
      titleEs: "Gerber Lil' Crunchies, 1.48 oz — $3.19 each",
      terms: "Kroger weekly ad, Dec 2–8. Gerber Lil' Crunchies, 1.48 oz. With card. Save an extra $15 when you spend $60 on select baby items with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Gerber Lil' Crunchies, 1.48 oz. Con tarjeta. Ahorra $15 extra al gastar $60 en artículos selectos para bebé con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "lindtlindortruffles", storeId: "kroger", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lindt Lindor Truffles, 8.5 oz — $10.99",
      titleEs: "Lindt Lindor Truffles, 8.5 oz — $10.99",
      terms: "Kroger weekly ad, Dec 2–8. Lindt Lindor Truffles, 8.5 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Lindt Lindor Truffles, 8.5 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmcookies", storeId: "kroger", price: 3.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Cookies, 5-8.6 oz — $3.49 each",
      titleEs: "Pepperidge Farm Cookies, 5-8.6 oz — $3.49 each",
      terms: "Kroger weekly ad, Dec 2–8. Pepperidge Farm Cookies, 5-8.6 oz. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Pepperidge Farm Cookies, 5-8.6 oz. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "simpletruthcranberryblueberryt", storeId: "kroger", price: 10, was: null,
      type: "member", dealType: "weekly",
      title: "Simple Truth Cranberry Blueberry Trail Mix, 28 oz — $10",
      titleEs: "Simple Truth Cranberry Blueberry Trail Mix, 28 oz — $10",
      terms: "Kroger weekly ad, Dec 2–8. Simple Truth Cranberry Blueberry Trail Mix, 28 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Simple Truth Cranberry Blueberry Trail Mix, 28 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "boneinorbonelesschickenwings", storeId: "kroger", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Bone-In or Boneless Chicken Wings — $8.99/lb",
      titleEs: "Bone-In or Boneless Chicken Wings — $8.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Bone-In or Boneless Chicken Wings. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Bone-In or Boneless Chicken Wings. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "bodyarmor", storeId: "kroger", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Body Armor, 16 fl oz — $1",
      titleEs: "Body Armor, 16 fl oz — $1",
      terms: "Kroger weekly ad, Dec 2–8. Body Armor, 16 fl oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Body Armor, 16 fl oz. Con tarjeta. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "leancuisineentre", storeId: "kroger", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Lean Cuisine Entrée, 5-10.5 oz — $1.99 each",
      titleEs: "Lean Cuisine Entrée, 5-10.5 oz — $1.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Lean Cuisine Entrée, 5-10.5 oz. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Lean Cuisine Entrée, 5-10.5 oz. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "nerdssweetartsortrollicandy", storeId: "kroger", price: 3.79, was: null,
      type: "clip", dealType: "weekly",
      title: "Nerds, Sweetarts or Trolli Candy, 7.15-14 oz — $3.79 each",
      titleEs: "Nerds, Sweetarts or Trolli Candy, 7.15-14 oz — $3.79 each",
      terms: "Kroger weekly ad, Dec 2–8. Nerds, Sweetarts or Trolli Candy, 7.15-14 oz. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Nerds, Sweetarts or Trolli Candy, 7.15-14 oz. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogercheese", storeId: "kroger", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Cheese, 12-16 oz — $2.99",
      titleEs: "Kroger Cheese, 12-16 oz — $2.99",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Cheese, 12-16 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Cheese, 12-16 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectiongourmetpotatoe", storeId: "kroger", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Private Selection Gourmet Potatoes, 1.5 lb Bag — $3.49",
      titleEs: "Private Selection Gourmet Potatoes, 1.5 lb Bag — $3.49",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Gourmet Potatoes, 1.5 lb Bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Gourmet Potatoes, 1.5 lb Bag. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "johnsonvillepartypacksmokedsau", storeId: "kroger", price: 9, was: null,
      type: "member", dealType: "weekly",
      title: "Johnsonville Party Pack Smoked Sausage, 28 oz or Kroger 73% Lean Beef Patties Frozen, 2 lb Package — $9",
      titleEs: "Johnsonville Party Pack Smoked Sausage, 28 oz or Kroger 73% Lean Beef Patties Frozen, 2 lb Package — $9",
      terms: "Kroger weekly ad, Dec 2–8. Johnsonville Party Pack Smoked Sausage, 28 oz or Kroger 73% Lean Beef Patties Frozen, 2 lb Package. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Johnsonville Party Pack Smoked Sausage, 28 oz or Kroger 73% Lean Beef Patties Frozen, 2 lb Package. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "starbuckscoffee", storeId: "kroger", price: 7.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Starbucks Coffee, 10-12 oz Bag or K-Cups, 10 ct — $7.99 each",
      titleEs: "Starbucks Coffee, 10-12 oz Bag or K-Cups, 10 ct — $7.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Starbucks Coffee, 10-12 oz Bag or K-Cups, 10 ct. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Starbucks Coffee, 10-12 oz Bag or K-Cups, 10 ct. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "doublelranchbonelessham", storeId: "kroger", price: 80, was: null,
      type: "shelf", dealType: "weekly",
      title: "Double L Ranch Boneless Ham — $80",
      titleEs: "Double L Ranch Boneless Ham — $80",
      terms: "Kroger weekly ad, Dec 2–8. Double L Ranch Boneless Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Double L Ranch Boneless Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "opalormcintoshapples", storeId: "kroger", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Opal or McIntosh Apples — $1.99/lb",
      titleEs: "Opal or McIntosh Apples — $1.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Opal or McIntosh Apples. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Opal or McIntosh Apples. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "doleortaylorfarmssaladkit", storeId: "kroger", price: 2.99, was: null,
      type: "member", dealType: "daily",
      title: "Dole or Taylor Farms Salad Kit, 7.1-13.5 oz — $2.99",
      titleEs: "Dole or Taylor Farms Salad Kit, 7.1-13.5 oz — $2.99",
      terms: "Kroger weekly ad, Dec 2–8. Dole or Taylor Farms Salad Kit, 7.1-13.5 oz. With card. Valid Dec 5–7 only.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Dole or Taylor Farms Salad Kit, 7.1-13.5 oz. Con tarjeta. Válido solo del 5 al 7 de dic.",
      qty: "No limit shown",
      starts: "2026-12-05T00:00:00-05:00", expires: "2026-12-07T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "kettlebrandpartysizepotatochip", storeId: "kroger", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kettle Brand Party Size Potato Chips, 11.25-13 oz — $4.99",
      titleEs: "Kettle Brand Party Size Potato Chips, 11.25-13 oz — $4.99",
      terms: "Kroger weekly ad, Dec 2–8. Kettle Brand Party Size Potato Chips, 11.25-13 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kettle Brand Party Size Potato Chips, 11.25-13 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "nestldrumstickcones", storeId: "kroger", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Nestlé Drumstick Cones, 8-20 ct — $6.99 each",
      titleEs: "Nestlé Drumstick Cones, 8-20 ct — $6.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Nestlé Drumstick Cones, 8-20 ct. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Nestlé Drumstick Cones, 8-20 ct. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "justbarefrozenchicken", storeId: "kroger", price: 9.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Just Bare Frozen Chicken, 19.2-24 oz — $9.99 each",
      titleEs: "Just Bare Frozen Chicken, 19.2-24 oz — $9.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Just Bare Frozen Chicken, 19.2-24 oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Just Bare Frozen Chicken, 19.2-24 oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "hersheyskissesadventcalendar", storeId: "kroger", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey's Kisses Advent Calendar — $9.99",
      titleEs: "Hershey's Kisses Advent Calendar — $9.99",
      terms: "Kroger weekly ad, Dec 2–8. Hershey's Kisses Advent Calendar. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Hershey's Kisses Advent Calendar. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "glazeddonuts", storeId: "kroger", price: 5, was: null,
      type: "member", dealType: "weekly",
      title: "Glazed Donuts, 12 ct or Fritter Bites, , 12-14 oz — $5",
      titleEs: "Glazed Donuts, 12 ct or Fritter Bites, , 12-14 oz — $5",
      terms: "Kroger weekly ad, Dec 2–8. Glazed Donuts, 12 ct or Fritter Bites, , 12-14 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Glazed Donuts, 12 ct or Fritter Bites, , 12-14 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "hormelpepperoniorfullycookedba", storeId: "kroger", price: 4.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Hormel Pepperoni or Fully Cooked Bacon, 2.51-6 oz — $4.49 each",
      titleEs: "Hormel Pepperoni or Fully Cooked Bacon, 2.51-6 oz — $4.49 each",
      terms: "Kroger weekly ad, Dec 2–8. Hormel Pepperoni or Fully Cooked Bacon, 2.51-6 oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Hormel Pepperoni or Fully Cooked Bacon, 2.51-6 oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "honeycrisporsugarbeeapplesorba", storeId: "kroger", price: 1.77, was: null,
      type: "clip", dealType: "weekly",
      title: "Honeycrisp or SugarBee Apples or Bartlett Pears — $1.77/lb",
      titleEs: "Honeycrisp or SugarBee Apples or Bartlett Pears — $1.77/lb",
      terms: "Kroger weekly ad, Dec 2–8. Honeycrisp or SugarBee Apples or Bartlett Pears. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Honeycrisp or SugarBee Apples or Bartlett Pears. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogereggnog", storeId: "kroger", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kroger Egg Nog — $3.99 each",
      titleEs: "Kroger Egg Nog — $3.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Egg Nog. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Egg Nog. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectionfreshbakedchal", storeId: "kroger", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Private Selection Fresh Baked Challah, 16 oz — $4.99",
      titleEs: "Private Selection Fresh Baked Challah, 16 oz — $4.99",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Fresh Baked Challah, 16 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Fresh Baked Challah, 16 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "cocacola", storeId: "kroger", price: 9.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Coca-Cola, 24-Pack, 12 fl oz Cans — $9.99 each",
      titleEs: "Coca-Cola, 24-Pack, 12 fl oz Cans — $9.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Coca-Cola, 24-Pack, 12 fl oz Cans. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Coca-Cola, 24-Pack, 12 fl oz Cans. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "goldenblintzes", storeId: "kroger", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Golden Blintzes, 13 oz — $6.99",
      titleEs: "Golden Blintzes, 13 oz — $6.99",
      terms: "Kroger weekly ad, Dec 2–8. Golden Blintzes, 13 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Golden Blintzes, 13 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "manischewitzmatzomix", storeId: "kroger", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Matzo Mix, 4.5-5 oz — $2.99",
      titleEs: "Manischewitz Matzo Mix, 4.5-5 oz — $2.99",
      terms: "Kroger weekly ad, Dec 2–8. Manischewitz Matzo Mix, 4.5-5 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Manischewitz Matzo Mix, 4.5-5 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "bensoriginalreadyrice", storeId: "kroger", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ben's Original Ready Rice, 8.47-8.8 oz — $1.99 each",
      titleEs: "Ben's Original Ready Rice, 8.47-8.8 oz — $1.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Ben's Original Ready Rice, 8.47-8.8 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Ben's Original Ready Rice, 8.47-8.8 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "chobanigreekyogurt", storeId: "kroger", price: 1, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chobani Greek Yogurt, 4.5-5.3 oz — $1",
      titleEs: "Chobani Greek Yogurt, 4.5-5.3 oz — $1",
      terms: "Kroger weekly ad, Dec 2–8. Chobani Greek Yogurt, 4.5-5.3 oz. Extra $2 off 10 with digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Chobani Greek Yogurt, 4.5-5.3 oz. $2 extra de descuento en 10 con cupón digital. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogerorangejuice", storeId: "kroger", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Orange Juice, 46 fl oz — $3.99",
      titleEs: "Kroger Orange Juice, 46 fl oz — $3.99",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Orange Juice, 46 fl oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Orange Juice, 46 fl oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogerbrownorpowderedsugar", storeId: "kroger", price: 2, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Brown or Powdered Sugar, 2 lb or Flour, 5 lb — $2",
      titleEs: "Kroger Brown or Powdered Sugar, 2 lb or Flour, 5 lb — $2",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Brown or Powdered Sugar, 2 lb or Flour, 5 lb. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Brown or Powdered Sugar, 2 lb or Flour, 5 lb. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "delikitchenfriedorbakedchicken", storeId: "kroger", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Deli Kitchen Fried or Baked Chicken — $8.99",
      titleEs: "Deli Kitchen Fried or Baked Chicken — $8.99",
      terms: "Kroger weekly ad, Dec 2–8. Deli Kitchen Fried or Baked Chicken. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Deli Kitchen Fried or Baked Chicken. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "goldfishcrackersor", storeId: "kroger", price: 7.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Goldfish Crackers or, 26.7-27.3 oz or Annie's Pasta & Cheese Cups, 8 ct — $7.99 each",
      titleEs: "Goldfish Crackers or, 26.7-27.3 oz or Annie's Pasta & Cheese Cups, 8 ct — $7.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Goldfish Crackers or, 26.7-27.3 oz or Annie's Pasta & Cheese Cups, 8 ct. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Goldfish Crackers or, 26.7-27.3 oz or Annie's Pasta & Cheese Cups, 8 ct. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "wholeporkshoulder", storeId: "kroger", price: 0.99, was: null,
      type: "member", dealType: "daily",
      title: "Whole Pork Shoulder — 99¢/lb",
      titleEs: "Whole Pork Shoulder — 99¢/lb",
      terms: "Kroger weekly ad, Dec 2–8. Whole Pork Shoulder. With card. Limit 2. Valid Dec 5–7 only.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Whole Pork Shoulder. Con tarjeta. Límite de 2. Válido solo del 5 al 7 de dic.",
      qty: "Limit 2",
      starts: "2026-12-05T00:00:00-05:00", expires: "2026-12-07T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "manischewitzchocolatecoins", storeId: "kroger", price: 0.79, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Chocolate Coins, 53 oz — 79¢",
      titleEs: "Manischewitz Chocolate Coins, 53 oz — 79¢",
      terms: "Kroger weekly ad, Dec 2–8. Manischewitz Chocolate Coins, 53 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Manischewitz Chocolate Coins, 53 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogeradorbsseedlessmandarins", storeId: "kroger", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Adorbs Seedless Mandarins, 5 lb Bag — $4.99",
      titleEs: "Kroger Adorbs Seedless Mandarins, 5 lb Bag — $4.99",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Adorbs Seedless Mandarins, 5 lb Bag. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Adorbs Seedless Mandarins, 5 lb Bag. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "raospastasauce", storeId: "kroger", price: 7.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Rao's Pasta Sauce, 32 oz — $7.99 each",
      titleEs: "Rao's Pasta Sauce, 32 oz — $7.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Rao's Pasta Sauce, 32 oz. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Rao's Pasta Sauce, 32 oz. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "outshinefruitbar", storeId: "kroger", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Outshine Fruit Bar, 6 ct or Oreo Frozen Dairy Dessert Sandwich, 4 ct — $2.99 each",
      titleEs: "Outshine Fruit Bar, 6 ct or Oreo Frozen Dairy Dessert Sandwich, 4 ct — $2.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Outshine Fruit Bar, 6 ct or Oreo Frozen Dairy Dessert Sandwich, 4 ct. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Outshine Fruit Bar, 6 ct or Oreo Frozen Dairy Dessert Sandwich, 4 ct. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogercosmiccrisporpinkladyapp", storeId: "kroger", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Cosmic Crisp or Pink Lady Apples, 3 lb Bag — $3.99",
      titleEs: "Kroger Cosmic Crisp or Pink Lady Apples, 3 lb Bag — $3.99",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Cosmic Crisp or Pink Lady Apples, 3 lb Bag. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Cosmic Crisp or Pink Lady Apples, 3 lb Bag. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectioncolossalbluebe", storeId: "kroger", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Private Selection Colossal Blueberries, 9.8 oz — $5.99",
      titleEs: "Private Selection Colossal Blueberries, 9.8 oz — $5.99",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Colossal Blueberries, 9.8 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Colossal Blueberries, 9.8 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "naturalblisscreamer", storeId: "kroger", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Natural Bliss Creamer, 32 fl oz or Oatly Oatmilk, 64 fl oz — $3.99 each",
      titleEs: "Natural Bliss Creamer, 32 fl oz or Oatly Oatmilk, 64 fl oz — $3.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Natural Bliss Creamer, 32 fl oz or Oatly Oatmilk, 64 fl oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Natural Bliss Creamer, 32 fl oz or Oatly Oatmilk, 64 fl oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "digiornopizza", storeId: "kroger", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "DiGiorno Pizza, 14.14-30.3 oz — $1",
      titleEs: "DiGiorno Pizza, 14.14-30.3 oz — $1",
      terms: "Kroger weekly ad, Dec 2–8. DiGiorno Pizza, 14.14-30.3 oz. With card. When you buy 2 with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. DiGiorno Pizza, 14.14-30.3 oz. Con tarjeta. Al comprar 2 con tarjeta. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "kingshawaiiandinnerrolls", storeId: "kroger", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "King's Hawaiian Dinner Rolls, 24 ct — $6.99",
      titleEs: "King's Hawaiian Dinner Rolls, 24 ct — $6.99",
      terms: "Kroger weekly ad, Dec 2–8. King's Hawaiian Dinner Rolls, 24 ct. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. King's Hawaiian Dinner Rolls, 24 ct. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "avocados-ad", storeId: "kroger", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Avocados, 4 ct — $4.99",
      titleEs: "Avocados, 4 ct — $4.99",
      terms: "Kroger weekly ad, Dec 2–8. Avocados, 4 ct. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Avocados, 4 ct. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "greenmountainormccafekcups", storeId: "kroger", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Green Mountain or McCafe K-Cups, 10 ct or Peet's Coffee, 10.5 oz Bag or K-Cups, 10 ct — $6.99 each",
      titleEs: "Green Mountain or McCafe K-Cups, 10 ct or Peet's Coffee, 10.5 oz Bag or K-Cups, 10 ct — $6.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Green Mountain or McCafe K-Cups, 10 ct or Peet's Coffee, 10.5 oz Bag or K-Cups, 10 ct. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Green Mountain or McCafe K-Cups, 10 ct or Peet's Coffee, 10.5 oz Bag or K-Cups, 10 ct. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "jifpeanutbutter", storeId: "kroger", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Jif Peanut Butter, 28 oz or Orville Redenbacher's Popcorn 6 ct — $2.99 each",
      titleEs: "Jif Peanut Butter, 28 oz or Orville Redenbacher's Popcorn 6 ct — $2.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Jif Peanut Butter, 28 oz or Orville Redenbacher's Popcorn 6 ct. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Jif Peanut Butter, 28 oz or Orville Redenbacher's Popcorn 6 ct. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "butterballboneinturkey", storeId: "kroger", price: 95, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butterball Bone-In Turkey — $95",
      titleEs: "Butterball Bone-In Turkey — $95",
      terms: "Kroger weekly ad, Dec 2–8. Butterball Bone-In Turkey. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Butterball Bone-In Turkey. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "nestltollhousemorsels", storeId: "kroger", price: 4.49, was: null,
      type: "member", dealType: "weekly",
      title: "Nestlé Toll House Morsels, 9-12 oz or Toll House Cookie Dough, 14-16.5 oz — $4.49",
      titleEs: "Nestlé Toll House Morsels, 9-12 oz or Toll House Cookie Dough, 14-16.5 oz — $4.49",
      terms: "Kroger weekly ad, Dec 2–8. Nestlé Toll House Morsels, 9-12 oz or Toll House Cookie Dough, 14-16.5 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Nestlé Toll House Morsels, 9-12 oz or Toll House Cookie Dough, 14-16.5 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "bettycrockercakeorbrowniemix", storeId: "kroger", price: 0.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Betty Crocker Cake or Brownie Mix, 13.25-16.3 oz — 99¢ each",
      titleEs: "Betty Crocker Cake or Brownie Mix, 13.25-16.3 oz — 99¢ each",
      terms: "Kroger weekly ad, Dec 2–8. Betty Crocker Cake or Brownie Mix, 13.25-16.3 oz. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Betty Crocker Cake or Brownie Mix, 13.25-16.3 oz. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "happybabyorganicsteethers", storeId: "kroger", price: 5.29, was: null,
      type: "member", dealType: "weekly",
      title: "Happy Baby Organics Teethers, 12 ct — $5.29 each",
      titleEs: "Happy Baby Organics Teethers, 12 ct — $5.29 each",
      terms: "Kroger weekly ad, Dec 2–8. Happy Baby Organics Teethers, 12 ct. With card. Save an extra $15 when you spend $60 on select baby items with card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Happy Baby Organics Teethers, 12 ct. Con tarjeta. Ahorra $15 extra al gastar $60 en artículos selectos para bebé con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectionboneinham", storeId: "kroger", price: 85, was: null,
      type: "shelf", dealType: "weekly",
      title: "Private Selection Bone-In Ham — $85",
      titleEs: "Private Selection Bone-In Ham — $85",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Bone-In Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Bone-In Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "ghirardellichocolatesquares", storeId: "kroger", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ghirardelli Chocolate Squares, 5.7-9 oz — $10.99",
      titleEs: "Ghirardelli Chocolate Squares, 5.7-9 oz — $10.99",
      terms: "Kroger weekly ad, Dec 2–8. Ghirardelli Chocolate Squares, 5.7-9 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Ghirardelli Chocolate Squares, 5.7-9 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "hersheyssnacksizecandy", storeId: "kroger", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey's Snack Size Candy, 6.8-9.6 oz — $5.99",
      titleEs: "Hershey's Snack Size Candy, 6.8-9.6 oz — $5.99",
      terms: "Kroger weekly ad, Dec 2–8. Hershey's Snack Size Candy, 6.8-9.6 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Hershey's Snack Size Candy, 6.8-9.6 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "raspberriesorblackberries", storeId: "kroger", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Raspberries or Blackberries, 12 oz — $3.99",
      titleEs: "Raspberries or Blackberries, 12 oz — $3.99",
      terms: "Kroger weekly ad, Dec 2–8. Raspberries or Blackberries, 12 oz. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Raspberries or Blackberries, 12 oz. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectionrockitorwildtw", storeId: "kroger", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Private Selection Rockit or WildTwist Apples, 2 lb Bag — $4.99",
      titleEs: "Private Selection Rockit or WildTwist Apples, 2 lb Bag — $4.99",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Rockit or WildTwist Apples, 2 lb Bag. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Rockit or WildTwist Apples, 2 lb Bag. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "privateselectionangus90leangro", storeId: "kroger", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Private Selection Angus 90% Lean Ground Sirloin, 1 lb Package — $7.99",
      titleEs: "Private Selection Angus 90% Lean Ground Sirloin, 1 lb Package — $7.99",
      terms: "Kroger weekly ad, Dec 2–8. Private Selection Angus 90% Lean Ground Sirloin, 1 lb Package. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Private Selection Angus 90% Lean Ground Sirloin, 1 lb Package. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "krogershrimptray", storeId: "kroger", price: 5, was: null,
      type: "member", dealType: "weekly",
      title: "Kroger Shrimp Tray — $5",
      titleEs: "Kroger Shrimp Tray — $5",
      terms: "Kroger weekly ad, Dec 2–8. Kroger Shrimp Tray. With card. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Kroger Shrimp Tray. Con tarjeta. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "bettycrockercookiemix", storeId: "kroger", price: 2.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Betty Crocker Cookie Mix, 17.5 oz or Voortman Bakery Cookies, 8-11.3 oz — $2.49 each",
      titleEs: "Betty Crocker Cookie Mix, 17.5 oz or Voortman Bakery Cookies, 8-11.3 oz — $2.49 each",
      terms: "Kroger weekly ad, Dec 2–8. Betty Crocker Cookie Mix, 17.5 oz or Voortman Bakery Cookies, 8-11.3 oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Betty Crocker Cookie Mix, 17.5 oz or Voortman Bakery Cookies, 8-11.3 oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "wildcaughtsnowcrabclusters", storeId: "kroger", price: 11.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Wild-Caught Snow Crab Clusters — $11.99/lb",
      titleEs: "Wild-Caught Snow Crab Clusters — $11.99/lb",
      terms: "Kroger weekly ad, Dec 2–8. Wild-Caught Snow Crab Clusters. With digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Wild-Caught Snow Crab Clusters. Con cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "naturevalleybars", storeId: "kroger", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Nature Valley Bars, 5-12 ct or Betty Crocker Fruit Snacks, 6-10 ct — $1.99 each",
      titleEs: "Nature Valley Bars, 5-12 ct or Betty Crocker Fruit Snacks, 6-10 ct — $1.99 each",
      terms: "Kroger weekly ad, Dec 2–8. Nature Valley Bars, 5-12 ct or Betty Crocker Fruit Snacks, 6-10 ct. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Nature Valley Bars, 5-12 ct or Betty Crocker Fruit Snacks, 6-10 ct. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "barillapasta", storeId: "kroger", price: 1.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Barilla Pasta, 12-16 oz — $1.49 each",
      titleEs: "Barilla Pasta, 12-16 oz — $1.49 each",
      terms: "Kroger weekly ad, Dec 2–8. Barilla Pasta, 12-16 oz. With card & digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Barilla Pasta, 12-16 oz. Con tarjeta y cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "doublelranchbonelessturkey", storeId: "kroger", price: 95, was: null,
      type: "shelf", dealType: "weekly",
      title: "Double L Ranch Boneless Turkey — $95",
      titleEs: "Double L Ranch Boneless Turkey — $95",
      terms: "Kroger weekly ad, Dec 2–8. Double L Ranch Boneless Turkey. Ends Dec 8.",
      termsEs: "Anuncio semanal de Kroger, 2–8 de dic. Double L Ranch Boneless Turkey. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-02", src: "https://www.kroger.com/weeklyad"
    },
    {
      itemId: "ruffinoprosecco", storeId: "freshthyme", price: 12.99, was: null, type: "shelf", dealType: "sale",
      title: "Ruffino Prosecco, 750 ml",
      titleEs: "Ruffino Prosecco, 750 ml",
      terms: "Fresh Thyme weekly ad, Dec 9-15. Ends Dec 15.",
      termsEs: "Anuncio semanal de Fresh Thyme, 9-15 de dic. Termina el 15 de dic.",
      qty: "No limit shown", starts: "2026-12-09T00:00:00-05:00", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-08", src: "https://ww2.freshthyme.com/sm/planning/rsid/306/circular", alc: true
    },
  ]
};
