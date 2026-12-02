// Grocery Price Watch — Youngstown seed data
// Same 64 items as Bakersfield + Columbus. Prices start empty (null = not priced yet)
// and fill in from Hank's checks: Giant Eagle, Walmart, Meijer, Aldi, Sparkle,
// Sam's Club + Target online checks (Nov 29–30).
// Store anchors (verified Nov 29, 2026): Giant Eagle 5220 Mahoning Ave, Austintown ·
// Walmart #2063 6001 Mahoning Ave · Meijer 5800 Mahoning Ave · Aldi 5863 Mahoning
// Ave · Sparkle (Cornersburg) 3623 S Meridian Rd, Youngstown (the Western Reserve Rd
// store closed March 2026) · Sam's Club #6322 6361 South Ave, Boardman · Target
// 417 Boardman Poland Rd, Boardman. Marc's (4755 Mahoning Ave) + Save-A-Lot
// (1715 S Raccoon Rd) have no online prices — human check only, phase 2.

const GPW_YOUNGSTOWN = {
  meta: {
    city: "Youngstown, OH",
    kicker: "YOUNGSTOWN, OHIO",
    updated: "2026-11-29",
    updatedLabel: "All 7 stores checked — 63 of 64 items verified Nov 30, 2026; ALDI now priced (shelf prices); whole Sparkle Nov 27–Dec 2 ad added Dec 1 (68 deals incl. non-food, ends Dec 2)",
    updatedLabelEs: "Las 7 tiendas revisadas — 63 de 64 artículos verificados el 30 de nov. de 2026; ALDI ya tiene precio (precios en tienda); todo el anuncio de Sparkle del 27 de nov.–2 de dic. añadido el 1 de dic. (68 ofertas incl. no comestibles, termina el 2 de dic.)",
    // Giant Eagle ads run Thu–Wed, so the rollover is Wed 11:59pm ET.
    adRollover: "2026-12-02T23:59:00-05:00",
    adRolloverLabel: "⏰ DEAL CLOCK — GIANT EAGLE AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE GIANT EAGLE",
    clockSub: "Giant Eagle's weekly ad turns over Wednesdays — new ad drops Thursday. Giant Eagle prices are live; the other 6 stores' checks are landing.",
    clockSubEs: "El anuncio semanal de Giant Eagle cambia los miércoles — el nuevo anuncio sale el jueves. Los precios de Giant Eagle están en vivo; los datos de las otras 6 tiendas están llegando.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 7 stores side by side; blue = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio más barato en grande, toca cualquier tarjeta para comparar todas las tiendas. La vista de tabla tiene las 7 tiendas lado a lado; azul = precio verificado más barato de ese artículo. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. <span class=\"tag tag-online\">EN LÍNEA</span> significa solo en línea — el precio en tienda puede ser diferente.",
    tableNote: "Giant Eagle is 5220 Mahoning Ave, Austintown; Walmart #2063 is 6001 Mahoning Ave; Meijer is 5800 Mahoning Ave; Aldi is 5863 Mahoning Ave; Sparkle (Cornersburg) is 3623 S Meridian Rd, Youngstown — the Western Reserve Rd store closed March 2026; Sam's Club #6322 is 6361 South Ave, Boardman; Target is 417 Boardman Poland Rd. Giant Eagle prices are gianteagle.com pickup prices, verified Nov 29 — online prices can differ from in-store prices. The other 6 stores' checks are in progress. Sparkle has no online prices — its weekly ad (Nov 27–Dec 2) is the source for its 6 prices, all timed deals ending Dec 2. ALDI is now priced (52 items, Nov 30). Meijer rotisserie was out of stock at 7:30 PM Nov 29. Target Boardman #1463 checked Nov 29 (pickup); its bananas are sold per each with no per-lb price, and its salad kit is a Power Kit, not the Chopped kit — both left unpriced there.",
    tableNoteEs: "Giant Eagle está en 5220 Mahoning Ave, Austintown; Walmart #2063 en 6001 Mahoning Ave; Meijer en 5800 Mahoning Ave; Aldi en 5863 Mahoning Ave; Sparkle (Cornersburg) en 3623 S Meridian Rd, Youngstown — la tienda de Western Reserve Rd cerró en marzo de 2026; Sam's Club #6322 en 6361 South Ave, Boardman; Target en 417 Boardman Poland Rd. Los precios de Giant Eagle son precios de recogida de gianteagle.com, verificados el 29 de nov. — los precios en línea pueden diferir de los precios en tienda. Las revisiones de las otras 6 tiendas están en curso. Sparkle no tiene precios en línea — su anuncio semanal (27 de nov.–2 de dic.) es la fuente de sus 6 precios, todas ofertas por tiempo limitado que terminan el 2 de dic. ALDI ya tiene precio (52 artículos, 30 de nov.). El pollo rostizado de Meijer estaba agotado a las 7:30 p. m. del 29 de nov. Target Boardman #1463 se revisó el 29 de nov. (recogida); sus plátanos se venden por pieza sin precio por libra, y su kit de ensalada es un Power Kit, no el Chopped Kit — ambos quedaron sin precio ahí.",
  },

  stores: [
    { id: "gianteagle", name: "Giant Eagle", address: "5220 Mahoning Ave, Austintown", source: "gianteagle.com",     cycle: "Thu–Wed",             member: false },
    { id: "walmart",    name: "Walmart",     address: "6001 Mahoning Ave, Austintown", source: "walmart.com pickup", cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "meijer",     name: "Meijer",      address: "5800 Mahoning Ave, Austintown", source: "meijer.com",         cycle: "Sun–Sat",             member: false },
    { id: "aldi",       name: "Aldi",        address: "5863 Mahoning Ave, Austintown", source: "aldi.us",            cycle: "Wed–Tue",             member: false },
    { id: "sparkle",    name: "Sparkle",     address: "3623 S Meridian Rd, Youngstown", source: "sparklemarkets.com", cycle: "Weekly ad",           member: false },
    { id: "sams",       name: "Sam's Club",  address: "6361 South Ave, Boardman",      source: "samsclub.com",       cycle: "Monthly",             member: true },
    { id: "target",     name: "Target",      address: "417 Boardman Poland Rd, Boardman", source: "target.com pickup", cycle: "Sun–Sat",           member: false }
  ],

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
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", img: "https://live.staticflickr.com/3553/3383312438_821872d273.jpg", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour", img: "https://upload.wikimedia.org/wikipedia/commons/7/74/Corn_tortilla%2C_medium_flour_tortilla%2C_and_large_flour_tortilla%2C_stacked.jpg",       cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn", img: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Stacks_of_corn_tortillas_and_flour_tortillas%2C_with_the_top_one_rolled%2C_side_view_%282%29.jpg",        cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "doritos",   name: "Doritos, party size", aka: "chips", img: "https://i5.walmartimages.com/seo/Doritos-Nacho-Cheese-Tortilla-Snack-Chips-Party-Size-14-5-Ounce-Bag_e5f41929-fd15-43ec-bf70-fe0b4a554257.910461210dd12b19bad6d943cb5a8fac.jpeg",    cat: "Staples", size: "14.5 oz",      unit: 14.5, unitLabel: "oz",   staple: true },
    { id: "funyuns",   name: "Funyuns, party size", img: "https://i5.walmartimages.com/seo/Funyuns-Onion-Flavored-Rings-Original-Snacks-Party-Size-8-25-oz-Bag_c74bacae-304f-4b7f-bcd7-3a4b7638d952.558ffdb346212f946f028db96af2c6a1.jpeg",    cat: "Staples", size: "8.25 oz",      unit: 8.25, unitLabel: "oz",   staple: true },
    // ---- Produce ----
    { id: "bananas",   name: "Bananas", img: "https://i5.walmartimages.com/seo/Fresh-Banana-Each_5939a6fa-a0d6-431c-88c6-b4f21608e4be.f7cd0cc487761d74c69b7731493c1581.jpeg",                cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "tomatoes",  name: "Tomatoes", img: "https://i5.walmartimages.com/seo/Fresh-Roma-Tomato-Each_ecef8a3e-ab96-445e-a16a-d639b40eb5fb.93fcc627f542f02488e5ee9d8e26f152.jpeg",               cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "onions",    name: "Yellow onions", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Yellow-Onion-Each_980c6780-7179-491e-978f-8101cdda6760.60f5a7e656c6aea9d94f732ca795dddf.jpeg",          cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "potatoes",  name: "Russet potatoes", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Russet-Potatoes-5lb-bag_39e383c7-abe5-42fa-9078-5d6d0bb5c0d4.8fc19a526bf85bd640d369c4c85a2bf2.jpeg",        cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "lettuce",   name: "Iceberg lettuce", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Shredded-Iceberg-Lettuce-8-oz-Bag-Fresh_5868cfab-7943-4911-8972-b3fb8e2c31b0.6d4417e2a83151e26c64556d92c6db1f.jpeg",        cat: "Produce", size: "1 head",  unit: 1, unitLabel: "head" },
    { id: "carrots",   name: "Baby carrots", img: "https://i5.walmartimages.com/seo/Fresh-Produce-Baby-Peeled-Carrots-1lb-Bag_617f9288-f283-4bd4-9fc3-a7b94d7921dd.42e63e092f287d858a59ae2dde00917a.jpeg",           cat: "Produce", size: "1 lb bag", unit: 1, unitLabel: "bag" },
    { id: "avocados",  name: "Avocados", img: "https://i5.walmartimages.com/seo/Fresh-Hass-Avocados-Each_af510d27-f416-4691-99fa-0943d730f8d2.8607ec56ce71993860620dc4c8ca9cd6.jpeg",               cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "peppers",   name: "Bell peppers", img: "https://i5.walmartimages.com/seo/Fresh-Color-Bell-Peppers-3-Count_0b51d605-f0eb-49d1-a834-6b93746d180c_3.4063b270d6248fae43f21774f6fe1cfa.jpeg",           cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    // ---- Meat ----
    { id: "chicken",   name: "Chicken breast", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Breasts-2-75-7-0-lb-Tray_4693e429-b926-4913-984c-dd29d4bdd586.780145c264e407b17e86cd4a7106731f.jpeg", cat: "Meat", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "groundbeef", name: "Ground beef, 80/20", img: "https://i5.walmartimages.com/seo/All-Natural-80-Lean-20-Fat-Ground-Beef-Chuck-1-lb-Tray_ff09eee7-7fbf-49e4-8aae-1be2b923e7de.9b1924047389d6cf9017076d1bd1954d.jpeg",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Thighs-2-75-4-0-lb-Tray_8d322aa9-8df3-4777-8ee4-7eab035867dc.8f0b38d12ee415368873227f44d30c6a.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops", img: "https://i5.walmartimages.com/seo/Pork-Loin-Chops-Boneless-Family-Pack-6-count-1-56-2-93-lb-Tray_96a572f3-a9ec-49c6-be70-cd513643827e.f06cc40e67df34a31a804592da1286e8.png",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "NY strip steak", aka: "ny strip", img: "https://i5.walmartimages.com/seo/New-York-Strip-Steak-Choice-Angus-Beef-2-per-Tray-1-25-1-90-lb_a0dcc810-0864-4b47-8cd7-bef86060f050.e40c9f7a839db6011932d240df617101.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon", img: "https://live.staticflickr.com/6142/5930403567_99a845a0b9_b.jpg",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey", img: "https://i5.walmartimages.com/seo/JENNIE-O-Fresh-Lean-Ground-Turkey-Fresh-Meat-93-Lean-7-Fat-All-Natural-16-oz-Plastic-Tray_98193c97-d3b7-4d3e-bdf2-fa63160602ef.e0d7910cd86c1478489360e8f3403f61.jpeg",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "ribeye",    name: "Ribeye steak", aka: "ribeye steak", img: "https://i5.walmartimages.com/seo/Thin-Ribeye-Steak-Choice-Angus-Beef-2-Per-Tray-0-43-1-68-lb_aa5726dc-6f85-434d-a716-9775dd56890a.d80fd414589640972ea180f6d459d4a4.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "sirloin",   name: "Sirloin steak", aka: "sirloin steak", img: "https://i5.walmartimages.com/seo/Sirloin-Tender-Steak-Choice-Angus-Beef-3-4-per-Tray-Fresh-0-6-1-62-lb_035ae12e-3e41-4fd5-9ee3-d13ab054e07f.005db02400a3f05a1afb676d859dff29.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chuckroast", name: "Chuck roast", aka: "chuck roast", img: "https://i5.walmartimages.com/seo/Chuck-Roast-Choice-Angus-Beef-Tray-Fresh-2-00-2-65-lb_c228e3a1-347e-4229-beb8-daa7d22ce8f1.bb7e51cd2465e586d41dee20e35843b2.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wings",     name: "Chicken wings", aka: "chicken wings", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Chicken-Wings-Family-Pack-4-25-5-3-lb-Tray_929bc873-36b5-4696-82a1-968dda21d95d.cb6be3347da6a918dd17c50898f8f198.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wholechicken", name: "Whole chicken", aka: "whole chicken", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Premium-Young-Whole-Chicken-5-0-6-5-lb_748d8fa7-a559-4880-b168-8a752e5ac769.a59168826a86878fbd3d5e8f91dbd8e3.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "rotisserie", name: "Rotisserie chicken", aka: "rotisserie chicken", img: "https://live.staticflickr.com/167/485914710_7359b6efe4.jpg", cat: "Meat", size: "1 chicken", unit: 1, unitLabel: "each" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Whole-Vitamin-D-Milk-Gallon-Plastic-Jug-128-Fl-Oz_6a7b09b4-f51d-4bea-a01c-85767f1b481a.86876244397d83ce6cdedb030abe6e4a.jpeg",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter", img: "https://live.staticflickr.com/7459/16400501775_1bc92608c2_b.jpg",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese", img: "https://i5.walmartimages.com/seo/Sargento-Natural-American-Sliced-Natural-Cheese-12-Slices_8ef96e19-4101-4b6b-9d57-252a506af496.e3bb37c2b3ab4990bff629ded4ef4bf6.jpeg",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf", img: "https://live.staticflickr.com/3102/3116061949_af2181804f_b.jpg",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns", img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Sesame_seed_hamburger_buns.jpg",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice", img: "https://i5.walmartimages.com/seo/Great-Value-Long-Grain-Enriched-Rice-5-lbs_09965949-2682-4387-910f-000a191374eb.ce4065f73a1fd4dd22467bb8b016aad8.jpeg",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti", img: "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzcGlza2Utbm92MTgtbXNwXzA3MTBfOTE0MS5qcGc.jpg",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans", img: "https://live.staticflickr.com/2641/4067657770_d38a140369.jpg",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Pirkka_Sweet_Chili_canned_tuna.jpg",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter", img: "https://live.staticflickr.com/7363/12906446373_b6c8b785fd_b.jpg",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios", img: "https://i5.walmartimages.com/seo/Honey-Nut-Cheerios-Heart-Healthy-Cereal-Limited-Edition-Happy-Heart-Shapes-10-8-oz_8ad02f6d-635b-433f-9240-e5574c6e57a5.23c6667c73725253e3cc8b4cffb65735.jpeg",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar", img: "https://live.staticflickr.com/4123/4905066798_9cc1912239.jpg",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour", img: "https://upload.wikimedia.org/wikipedia/commons/6/64/All-Purpose_Flour_%284107895947%29.jpg",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza", img: "https://live.staticflickr.com/31/201482385_e79d332d5e.jpg",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack", img: "https://live.staticflickr.com/1/128127862_57af5ac93f.jpg",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-PET-1-Gallon-bottle_94c16124-37ca-482f-b65b-180a1dca27de.d6f52b2f4e4ff15b20365d59c51c528d.jpeg",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", aka: "oj", img: "https://i5.walmartimages.com/seo/Great-Value-100-Orange-Juice-from-Concentrate-No-Pulp-64-fl-oz_9977be56-f6c3-441a-bea5-20411022906d.08989268db9d0b308c42355822b3017e.jpeg", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", img: "https://i5.walmartimages.com/seo/Farmer-John-Pork-Shoulder-Butt-Roast-4-9-10lbs-Fresh-20-Grams-of-Protein-per-4-oz-Serving_04b94829-5cd4-48dd-b7d6-9fb168f7e2d9.4ac2c6d2d9729e5f15f246d2fa07f4ba.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", img: "https://i5.walmartimages.com/seo/Marketside-Skinless-Atlantic-Salmon-Fillet-0-95-1-2-lb_770f71e9-d3c1-4070-bf3d-58f9d3d89475.b08f6dc4611d11f630541d4261421cd2.jpeg", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "shrimp",    name: "Shrimp, raw", aka: "shrimp", img: "https://live.staticflickr.com/4034/4526126815_4e1e4dcba5_b.jpg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "tilapia",   name: "Tilapia fillets", aka: "tilapia", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Tilapia-Skinless-Boneless-Fillets-2-lb-Bag_750c9994-5b6e-47d4-9d9a-9ae621552300.fd48420acaf6e3a884951321179d7016.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", img: "https://i5.walmartimages.com/seo/Taylor-Farms-Protein-Caesar-Kit-10-95z_70bb7b2c-94a6-42ed-b6d2-d3324cbc5942.aa8021696c12061a5c738599f6f55f5c.jpeg", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", img: "https://i5.walmartimages.com/seo/Johnsonville-Brats-Original-Pork-Bratwurst-Links-19-oz-5-Count-Triton-Tray_bb20fb32-2976-4295-845f-083c95405fba.7d14a8fb6e40af859184c4690b8ac5c7.jpeg", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Tostitos-Tortilla-Chips-Hint-of-Lime-11-oz-Bag-Snack-Chips_b5028953-f272-4355-a2fc-17c0f0b49598.d8ebc1284892664b8e2b1641173055d8.jpeg", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Cheetos-Crunchy-XXTRA-Flamin-Hot-Cheese-Flavored-Snack-Chips-8-5-Ounce-Bag-Packaging-May-Vary_890fba34-44a0-4d52-899f-b8036234cf6e.af32cc935e22bc896d8a858a5a6a799e.jpeg", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/SIMPLY-RUFFLES-SEA-SALT-6OZ_a2a54c98-d59c-4e26-a54e-e2f1fbd5d51c.f950daf9916a0e07276b95e8a1e4e75a.jpeg", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", img: "https://i5.walmartimages.com/seo/Baskin-Robbins-Pralines-N-Cream-Ice-Cream-14-fl-oz-Cup_a199578f-2e5b-4080-8de8-5496f0bdff45.2a1b9a9b553cba0a42bd872d949809fe.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  prices: {
    eggs12: { gianteagle: { p: 1.99, t: "online", v: "2026-11-29", note: "Crystal Spring" }, walmart: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Great Value Large White Eggs, 12 Count, 12 ct" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", size: "12 ct (Dozen)", note: "Penny Smart Grade A Large Eggs, Dozen, 12 ct (Dozen)" }, aldi: { p: 1.66, t: "shelf", v: "2026-11-30", note: "Goldhen Large Grade A Eggs, 12 ct — Aldi (API.SH)" }, sparkle: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Hillandale Farms Large Eggs, 1 dozen — weekly ad, ends Dec 2" }, target: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Grade A Large Eggs - 12ct/1dz (Packaging May Vary), 12 ct — When purchased online" } },
    eggs18: { gianteagle: { p: 2.69, t: "online", v: "2026-11-29", note: "Crystal Spring" }, walmart: { p: 2.47, t: "shelf", v: "2026-11-29", note: "Great Value Large White Eggs 18 Count, 18 ct" }, meijer: { p: 3.19, t: "shelf", v: "2026-11-29", note: "Meijer Cage Free Grade A Large Eggs, 18 Count, 18 ct" }, sams: { p: 6.42, t: "member", v: "2026-11-29", size: "18 ct (1.5 doz)", note: "Member's Mark Pasture Raised Grade A Large Brown Eggs, 1.5 dozen, 18 ct (1.5 doz)" }, target: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Cage-Free Large White Grade A Eggs (CA SEFS Compliant) - 1.5dz/18ct, 18 ct — Bestseller" } },
    milkhalf: { gianteagle: { p: 1.89, t: "online", v: "2026-11-29", note: "Giant Eagle whole milk" }, walmart: { p: 1.82, t: "shelf", v: "2026-11-29", size: "1/2 gal (64 fl oz)", note: "Great Value Milk Whole Vitamin D, Half Gallon, 64 fl oz, 1/2 gal (64 fl oz)" }, meijer: { p: 2.09, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, 1/2 Gallon, 1/2 gal" }, aldi: { p: 1.81, t: "shelf", v: "2026-11-30", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Good & Gather Organic Whole Milk, 64 fl oz" } },
    musclemilk: { walmart: { p: 6.98, t: "shelf", v: "2026-11-29", size: "4-pack (11 fl oz)", note: "Muscle Milk 26g High Protein Shake, Chocolate, Ultra-Filtered Milk 11 fl oz, 4 pack, 4-pack (11 fl oz) — Rollback" }, meijer: { p: 9.99, t: "shelf", v: "2026-11-29", size: "4-pack (4 x 11 oz)", note: "Muscle Milk UF Pro Chocolate 11oz 4pk, 4-pack (4 x 11 oz)" } },
    coke: { gianteagle: { p: 7.99, t: "online", v: "2026-11-29", note: "6 × 16.9 oz bottles" }, walmart: { p: 4.37, t: "shelf", v: "2026-11-29", size: "6×16.9 fl oz", note: "Coca-Cola Soda Pop Bottles, 16.9 fl oz, 6 Pack, 6×16.9 fl oz" }, meijer: { p: 5.79, t: "shelf", v: "2026-11-29", size: "6 x 16.9 fl oz", note: "Coca-Cola Soda Soft Drink Bottles, 16.9 fl oz, 6 Pack, 6 x 16.9 fl oz — 3/$15 when you mix or match 3 or more" }, target: { p: 5.59, t: "shelf", v: "2026-11-29", size: "6 pk / 16.9 fl oz", note: "Coca-Cola Soda - 6pk/16.9 fl oz Bottles, 6 pk / 16.9 fl oz" } },
    broccoli: { gianteagle: { p: 3.99, t: "online", v: "2026-11-29", note: "Giant Eagle florets, 12 oz" }, walmart: { p: 2.58, t: "shelf", v: "2026-11-29", size: "12 oz fresh precut", note: "Marketside Broccoli Florets, 12 oz, 12 oz fresh precut" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", size: "12 oz (fresh precut)", note: "Fresh from Meijer Broccoli Florets, 12 oz, 12 oz (fresh precut)" }, aldi: { p: 1.15, t: "shelf", v: "2026-11-30", note: "Season's Choice Frozen Steamed Broccoli Florets, 12 oz — Aldi (API.SH)" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "12 oz (fresh)", note: "Good & Gather Fresh Broccoli Florets - 12oz, 12 oz (fresh)" } },
    benjerrys: { walmart: { p: 4.87, t: "shelf", v: "2026-11-29", size: "1 pint (16 fl oz)", note: "Ben & Jerry's Half Baked Chocolate & Vanilla Ice Cream Cookie Dough Ice Cream Pint, 16 fl oz, 1 pint (16 fl oz)" }, meijer: { p: 5.39, t: "shelf", v: "2026-11-29", size: "pint (16 oz)", note: "Ben & Jerry's Half Baked Ice Cream Pint, 16 oz, pint (16 oz)" }, aldi: { p: 4.85, t: "shelf", v: "2026-11-30", note: "Ben & Jerry's Half-Baked Ice Cream, 16 oz — Aldi (API.SH)" }, target: { p: 5.19, t: "shelf", v: "2026-11-29", size: "16 fl oz (1 pt)", note: "Ben & Jerry's Half Baked Chocolate & Vanilla Ice Cream - 16 fl oz, 16 fl oz (1 pt)" } },
    uncrust4: { gianteagle: { p: 4.99, t: "online", v: "2026-11-29", note: "Smucker's strawberry, 4 ct" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Smuckers Uncrustables Peanut Butter & Strawberry Jam Sandwiches, 4 Count, 2 oz Each, Frozen, 4-pack" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", size: "4-pack (4 x 2 oz)", note: "Smucker's Uncrustables Peanut Butter & Strawberry Jam Sandwiches, 2 oz, 4 count, 4-pack (4 x 2 oz)" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "8 oz / 4 ct", note: "Smucker's Uncrustables Whole Wheat Peanut Butter & Strawberry Jam Sandwich - 8oz/4ct, 8 oz / 4 ct" } },
    uncrust8: { walmart: { p: 9.94, t: "shelf", v: "2026-11-29", note: "Smuckers Uncrustables Bright-Eyed Berry Morning Protein Snacks, PB & Strawberry Jam on Wheat Bread, 8 Count, 2.8 oz Each (Frozen), 8-pack" }, target: { p: 9.99, t: "shelf", v: "2026-11-29", size: "22.4 oz / 8 ct", note: "Smucker's Uncrustables Peanut Butter & Strawberry Jam Sandwich - 12g Protein, 22.4 oz / 8 ct" } },
    oil: { gianteagle: { p: 5.99, t: "online", v: "2026-11-29", note: "Giant Eagle, 48 oz — 2 for $10" }, walmart: { p: 3.82, t: "shelf", v: "2026-11-29", size: "48 fl oz", note: "Great Value Vegetable Oil, Heart Healthy and Versatile, 48 fl oz Bottle, 48 fl oz" }, meijer: { p: 4.19, t: "shelf", v: "2026-11-29", note: "Meijer Vegetable Oil, 48 oz, 48 oz" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", note: "Carlini Pure Vegetable Oil, 48 fl oz — Aldi (API.SH)" } },
    bustelo: { gianteagle: { p: 8.99, t: "online", v: "2026-11-29", note: "Café Bustelo, 10 oz brick" }, walmart: { p: 5.96, t: "shelf", v: "2026-11-29", size: "10 oz brick", note: "Cafe Bustelo, Espresso Style Dark Roast Ground Coffee, Vacuum Packed 10 oz Brick, 10 oz brick" }, meijer: { p: 6.49, t: "shelf", v: "2026-11-29", size: "10 oz (brick)", note: "Café Bustelo, Espresso Style Dark Roast Ground Coffee, Vacuum-Packed 10 oz. Brick, 10 oz (brick)" }, target: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo Espresso Dark Roast Ground Coffee Vacuum-Packed Brick, 10 oz" } },
    cheddar: { gianteagle: { p: 2.49, t: "online", v: "2026-11-29", note: "Giant Eagle sharp cheddar, 8 oz" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", note: "Great Value Sharp Cheddar Finely Shredded Cheese, 8 oz Bag, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", note: "Meijer Shredded Sharp Cheddar Cheese, 8 oz, 8 oz" }, aldi: { p: 1.57, t: "shelf", v: "2026-11-30", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 32 oz $6.29; 8 oz equiv $1.57 — Aldi (API.SH)" }, target: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Shredded Sharp Cheddar Cheese - 8oz, 8 oz" } },
    tortflour: { gianteagle: { p: 1.79, t: "online", v: "2026-11-29", note: "Giant Eagle soft flour, 12 ct" }, walmart: { p: 2.12, t: "shelf", v: "2026-11-29", size: "22.5 oz, 20 Count (≈10.6¢/tortilla)", note: "Great Value Small Fajita Flour Tortillas, 22.5 oz, 20 Count (≈10.6¢/tortilla)" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", size: "20 ct", note: "Meijer Fajita Flour Tortillas Family Pack, 20 Count, 20 ct" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH); 10 ct $1.95" }, sams: { p: 5.68, t: "member", v: "2026-11-29", size: "40 ct", note: "Mission Soft Flour Taco Tortillas, 40 ct., 40 ct" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "23 oz / 20 ct", note: "Mission Fajita Size Super Soft Flour Tortillas - 23oz/20ct, 23 oz / 20 ct" } },
    tortcorn: { gianteagle: { p: 2.59, t: "online", v: "2026-11-29", note: "La Banderita yellow corn, 30 ct" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "80 Count (≈3.7¢/tortilla)", note: "Great Value White Corn Tortillas, 80 Count (≈3.7¢/tortilla)" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "30 ct", note: "Meijer Yellow Corn Tortillas, 30 count, 30 ct" }, aldi: { p: 1.95, t: "shelf", v: "2026-11-30", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "25 oz / 30 ct", note: "Mission Super Soft White Corn Tortillas - 25oz/30ct: Gluten-Free, 25 oz / 30 ct" } },
    doritos: { gianteagle: { p: 7.29, t: "online", v: "2026-11-29", note: "Nacho Cheese party size, 14.5 oz" }, walmart: { p: 4.94, t: "shelf", v: "2026-11-29", size: "14.5 oz Bag", note: "Doritos Nacho Cheese Tortilla Snack Chips, Party Size, 14.5 oz Bag — Rollback" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Doritos Tortilla Chips Nacho Cheese Flavored, 14 1/2 Oz, 14.5 oz" }, aldi: { p: 3.97, t: "shelf", v: "2026-11-30", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Aldi (API.SH)" }, target: { p: 6.69, t: "shelf", v: "2026-11-29", note: "Doritos Nacho Cheese Flavored Party Size Tortilla Chips, 14.5 oz" } },
    funyuns: { gianteagle: { p: 7.29, t: "online", v: "2026-11-29", note: "party size, 8.25 oz" }, walmart: { p: 5.94, t: "shelf", v: "2026-11-29", size: "8.25 oz Bag", note: "Funyuns Onion Flavored Rings Original Snacks, Party Size, 8.25 oz Bag" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Funyuns Onion Flavored Rings Original, 8.25 Oz, 8.25 oz" }, target: { p: 6.69, t: "shelf", v: "2026-11-29", note: "Funyuns Onion Flavored Rings Regular Party Size Chips, 8.25 oz" } },
    bananas: { gianteagle: { p: 0.39, t: "online", v: "2026-11-29", note: "sale 39¢/lb" }, walmart: { p: 0.5, t: "shelf", v: "2026-11-29", note: "Fresh Banana, Each, Each (priced by weight)" }, meijer: { p: 0.56, t: "shelf", v: "2026-11-29", note: "Bananas, per lb (Approx. 0.5 lb)" }, aldi: { p: 0.49, t: "shelf", v: "2026-11-30", note: "Bananas, per lb — Aldi (API.SH)" }, sparkle: { p: 0.49, t: "shelf", v: "2026-11-29", note: "Fresh Bananas, per lb — weekly ad, ends Dec 2" }, sams: { p: 0.52, t: "member", v: "2026-11-29", note: "Bananas, 3 lbs. (fresh), 3 lb" } },
    tomatoes: { gianteagle: { p: 2.49, t: "online", v: "2026-11-29", note: "Heirloom, 11 oz avg — sale $2.49/lb (was $2.99/lb)" }, walmart: { p: 1.25, t: "shelf", v: "2026-11-29", note: "Fresh Roma Tomato, Each, Each (priced by weight)" }, meijer: { p: 2.28, t: "shelf", v: "2026-11-29", note: "Roma Tomato Extra Large, per lb (Approx. 0.25 lb)" }, aldi: { p: 1.93, t: "shelf", v: "2026-11-30", size: "24 oz", note: "Tomatoes On the Vine, 24 oz $2.89 ($1.93/lb) — Aldi (API.SH)" }, sams: { p: 1.84, t: "member", v: "2026-11-29", note: "Tomatoes on the Vine, 3 lbs. (fresh), 3 lb" }, target: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Fresh Organic Roma Tomatoes - 1lb, 1 lb" } },
    onions: { sparkle: { p: 0.66, t: "shelf", v: "2026-12-01", note: "3 lb bag $1.99 — Sparkle weekly ad, ends Dec 2" }, gianteagle: { p: 1.2, t: "online", v: "2026-11-29", note: "5 lb bag $5.99" }, walmart: { p: 0.77, t: "shelf", v: "2026-11-29", note: "Fresh Yellow Onions, Bag, 3 lb Bag" }, meijer: { p: 1.13, t: "shelf", v: "2026-11-29", note: "Yellow Onions, 3 lb, 3 lb bag" }, aldi: { p: 2.39, t: "shelf", v: "2026-11-30", size: "3 lb", note: "Fresh Yellow Onions, 3 lb $2.39 — Aldi (API.SH)" }, sams: { p: 0.83, t: "member", v: "2026-11-29", note: "Yellow Onions, 10 lbs., 10 lb" }, target: { p: 2, t: "shelf", v: "2026-11-29", note: "Organic Yellow Onions - 2lb, 2 lb" } },
    potatoes: { gianteagle: { p: 0.7, t: "online", v: "2026-11-29", note: "10 lb bag $6.99" }, walmart: { p: 0.45, t: "shelf", v: "2026-11-29", note: "Fresh Whole Russet Potatoes, Bag, 10 lb Bag — Rollback" }, meijer: { p: 1, t: "shelf", v: "2026-11-29", note: "Russet Potato, per lb (Approx. 0.5 lb)" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "10 lb", note: "Russet Potatoes, 10 lb $3.99 — Aldi (API.SH)" }, sams: { p: 0.65, t: "member", v: "2026-11-29", note: "Russet Potatoes, 10 lbs., 10 lb" }, target: { p: 0.6, t: "shelf", v: "2026-11-29", note: "Good & Gather Fresh Idaho Russet Potatoes - 5lbs (Brand May Vary), 5 lb" } },
    lettuce: { gianteagle: { p: 2.99, t: "online", v: "2026-11-29", note: "whole head" }, walmart: { p: 2.49, t: "shelf", v: "2026-11-29", size: "1 Each (head)", note: "Fresh Iceberg Lettuce, Each, 1 Each (head)" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Iceberg Head Lettuce, 1 head" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Iceberg Lettuce, each — Aldi (API.SH)" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "1 head (each)", note: "Fresh Iceberg Lettuce Head - each, 1 head (each)" } },
    carrots: { gianteagle: { p: 1.79, t: "online", v: "2026-11-29", note: "Giant Eagle baby cut, 1 lb" }, walmart: { p: 0.93, t: "shelf", v: "2026-11-29", note: "Fresh Produce, Baby Peeled Carrots, Bag, 1 lb Bag — Rollback" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", size: "1 lb pkg", note: "Fresh from Meijer Baby-Cut Carrots, 1 lb, 1 lb pkg — Save $0.20" }, aldi: { p: 0.89, t: "shelf", v: "2026-11-30", note: "Baby Peeled Carrots, 16 oz — Aldi (API.SH)" }, target: { p: 1.39, t: "shelf", v: "2026-11-29", size: "1 lb", note: "Good & Gather™ Fresh Baby-Cut Carrots, 1 lb — New lower price" } },
    avocados: { gianteagle: { p: 0.99, t: "online", v: "2026-11-29", note: "sale $0.99 each (was $1.50)" }, walmart: { p: 0.64, t: "shelf", v: "2026-11-29", note: "Fresh Hass Avocados, Each, Each" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Avocado, extra large, each" }, aldi: { p: 0.65, t: "shelf", v: "2026-11-30", note: "Large Avocados, each — Aldi (API.SH)" }, sams: { p: 1.51, t: "member", v: "2026-11-29", size: "5 ct", note: "Avocados, 5 ct $7.57" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "West Pak Large Hass Avocado - each, each" } },
    peppers: { gianteagle: { p: 1.09, t: "online", v: "2026-11-29", note: "green pepper, 5 oz avg, $3.49/lb" }, walmart: { p: 0.86, t: "shelf", v: "2026-11-29", note: "Fresh Green Bell Pepper, Each, Each" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Green Bell Pepper, each" }, aldi: { p: 0.9, t: "shelf", v: "2026-11-30", size: "3 ct", note: "Freshire Farms Green Peppers, 3 ct $2.69 — Aldi (API.SH)" }, sams: { p: 0.83, t: "member", v: "2026-11-29", size: "6 ct", note: "Green Bell Peppers, 6 ct $4.97" }, target: { p: 1.89, t: "shelf", v: "2026-11-29", size: "2 ct", note: "Good & Gather™ Fresh Green Bell Peppers - 2ct, 2 ct" } },
    chicken: { gianteagle: { p: 3.29, t: "online", v: "2026-11-29", note: "Nature's Basket, 1.5 lb avg — sale $3.29/lb (was $6.99/lb)" }, walmart: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Boneless, Skinless Chicken Breasts Mega Pack, Tray, 6.5 - 8.0 lb Tray" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Boneless Skinless Chicken Breasts, Family Pack, Approx. 4.94 lb pkg" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Kirkwood Boneless Skinless Chicken Breasts Family Pack, $1.99/lb — Aldi (API.SH)" }, sams: { p: 2.88, t: "member", v: "2026-11-29", note: "Member's Mark Boneless and Skinless Chicken Breast, priced per pound (fresh), per lb" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh All Natural Boneless & Skinless Chicken Breast Value Pack - 2.5-5.25lbs - price per lb, 2.5–5.25 lb (priced per lb) — Bestseller" } },
    groundbeef: { gianteagle: { p: 4.49, t: "online", v: "2026-11-29", note: "Giant Eagle 80% lean, 10 lb tube, $44.90" }, walmart: { p: 4.98, t: "shelf", v: "2026-11-29", note: "Ground Beef 80% Lean/20% Fat, All Natural*, Tray, 4 lb Tray — Rollback" }, meijer: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer 80/20 Ground Beef Family Pack, Approx. 3 lb pkg — Save $3.00/lb (was $6.79)" }, aldi: { p: 5.29, t: "shelf", v: "2026-11-30", note: "80% Lean 20% Fat Ground Beef, $5.29/lb — Aldi (API.SH)" }, sams: { p: 5.57, t: "member", v: "2026-11-29", note: "Member's Mark 80/20 Ground Chuck Roll, Vacuum Pack, priced per pound, per lb" }, target: { p: 6.89, t: "shelf", v: "2026-11-29", note: "Our Certified 80/20 Ground Chuck Beef - 1lb, 1 lb" } },
    thighs: { gianteagle: { p: 2.49, t: "online", v: "2026-11-29", note: "Market District bone-in, 2.5 lb avg — Pick 5 for $25" }, walmart: { p: 1.77, t: "shelf", v: "2026-11-29", note: "Perdue, No Antibiotics Ever, Fresh Chicken Thighs, Tray, 3.6-7.1 lb Tray" }, meijer: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Bone-In Chicken Thighs, Family Pack, Approx. 4.5 lb pkg" }, aldi: { p: 1.55, t: "shelf", v: "2026-11-30", note: "Family Pack Bone-In Skin-On Chicken Thighs, $1.55/lb — Aldi (API.SH); leg quarters $1.19/lb" }, sparkle: { p: 1.29, t: "shelf", v: "2026-11-29", note: "Chicken Drumsticks Or Thighs, Family Pack, per lb — weekly ad, ends Dec 2" }, sams: { p: 1.38, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Chicken Thighs, priced per pound, per lb" }, target: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ No Antibiotics Ever Air Chilled Boneless Skinless Chicken Thighs - 0.75-1.90lbs - price per lb, 0.75–1.90 lb (priced per lb)" } },
    porkchops: { gianteagle: { p: 1.99, t: "online", v: "2026-11-29", note: "Giant Eagle boneless center cut, 6.5 lb value pack — sale $1.99/lb (was $6.99/lb)" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Pork Assorted Loin Chops, Bone-In, 4 count, Tray, 2.07 - 2.79 lb Tray" }, meijer: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer Bone-In Pork Sirloin Chops, Approx. 1.75 lb pkg — Save $1.70/lb" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Assorted Pork Chops, $2.79/lb — Aldi (API.SH); boneless center cut $3.99/lb" }, sams: { p: 2.12, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Pork Chops, priced per pound, per lb" }, target: { p: 4.29, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Bone-in Thin Cut Center Cut Pork Chops - 1.20-2.00 lbs - price per lb, 1.20–2.00 lb (priced per lb)" } },
    steak: { gianteagle: { p: 12.95, t: "online", v: "2026-11-29", note: "Market District strip boneless, 3 lb value pack — sale $12.95/lb (was $17.99/lb)" }, walmart: { p: 14.87, t: "shelf", v: "2026-11-29", note: "New York Strip Steak, Choice Angus Beef, 1 per Package, Fresh, 0.6 - 1.5 lb" }, meijer: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless New York Strip Steak, Approx. 1 lb pkg" }, aldi: { p: 11.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Boneless New York Strip Steak, $11.99/lb — Aldi (API.SH); Choice Black Angus strip $14.79/lb" }, sams: { p: 13.97, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless NY Strip Steak, priced per pound, per lb" }, target: { p: 17.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Beef New York Strip Steak - 0.63-1.50 lbs - price per lb, 0.63–1.50 lb (priced per lb)" } },
    bacon: { gianteagle: { p: 4.99, t: "online", v: "2026-11-29", note: "Giant Eagle original sliced, 16 oz — sale $4.99 (was $5.99)" }, walmart: { p: 4.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Naturally Hickory Smoked Sliced Bacon, 16 oz" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Hardwood Smoked Bacon, 16 oz, 16 oz" }, aldi: { p: 3.95, t: "shelf", v: "2026-11-30", note: "Appleton Farms Premium Sliced Bacon, 16 oz — Aldi (API.SH)" }, target: { p: 4.39, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Market Pantry™ Hardwood Smoked Thick Cut Bacon - 16oz, 16 oz — Bestseller" } },
    turkey: { gianteagle: { p: 5, t: "online", v: "2026-11-29", note: "Shady Brook 85% lean, 3 lb tray" }, walmart: { p: 1.98, t: "shelf", v: "2026-11-29", note: "FESTIVE Ground Turkey, Frozen, Roll, 1 lb Roll" }, meijer: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Meijer 85/15 Ground Turkey Roll, 16 oz Frozen, 16 oz" }, aldi: { p: 2.19, t: "shelf", v: "2026-11-30", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH)" }, sams: { p: 4.55, t: "member", v: "2026-11-29", note: "Jennie-O 93/7 Ground Turkey, 2.5 lbs., 2 pk., 2 × 2.5 lb" }, target: { p: 5.29, t: "shelf", v: "2026-11-29", note: "Good & Gather 93/7 All Ground Turkey - 16oz: Lean, High Protein, Gluten-Free, 16 oz (1 lb) — Bestseller" } },
    ribeye: { gianteagle: { p: 12.99, t: "online", v: "2026-11-29", note: "Market District lip-on whole ribeye, 18 lb, $233.82" }, walmart: { p: 15.87, t: "shelf", v: "2026-11-29", note: "Ribeye Steak, Choice Angus Beef, 1 per Package, Fresh, 0.9 - 1.6 lb" }, meijer: { p: 21.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless Ribeye Steak, Approx. 0.75 lb pkg" }, aldi: { p: 12.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Ribeye Steak, $12.99/lb — Aldi (API.SH); Choice Black Angus ribeye $15.79/lb" }, sams: { p: 16.47, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Bone In Cowboy Ribeye Steak, priced per pound, per lb" }, target: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Beef Ribeye Steak - 0.62-1.13 lbs - price per lb, 0.62–1.13 lb (priced per lb)" } },
    sirloin: { gianteagle: { p: 13.99, t: "online", v: "2026-11-29", note: "Petite Top Sirloin Value Pack, 3 lb avg — cheapest true top sirloin; the $7.49/lb row is sirloin tip" }, walmart: { p: 11.94, t: "shelf", v: "2026-11-29", note: "Top Sirloin Steak, Choice Angus Beef, 4 or 6 per Tray, Family Pack, Fresh, Family Pack" }, meijer: { p: 14.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Top Sirloin Strip Steak, per lb — cheapest true top sirloin; the $13.99/lb best row is sirloin tip thin sliced" }, aldi: { p: 9.99, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Top Sirloin Steak, $9.99/lb — Aldi (API.SH)" }, sams: { p: 9.97, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless Top Sirloin Steaks, priced per lb — cheapest true top sirloin; the $8.34/lb best row is bottom sirloin ball tip" }, target: { p: 12.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Petite Sirloin Steak - price per lb, 0.60-1.06 lb, sold per lb — New lower price; final price based on weight (was $14.99)" } },
    chuckroast: { gianteagle: { p: 7.99, t: "online", v: "2026-11-29", note: "Market District boneless chuck, 2.4 lb avg — sale $7.99/lb (was $8.99/lb)" }, walmart: { p: 7.97, t: "shelf", v: "2026-11-29", note: "Chuck Roast, Choice Angus Beef, Fresh, 1.6 – 2.85 lb" }, meijer: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Chuck Shoulder Roast, per lb (approx. 2.5 lb/pkg)" }, aldi: { p: 7.89, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Chuck Roast, $7.89/lb — Aldi (API.SH); seasoned chuck $6.99/lb" }, sams: { p: 7.47, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless Chuck Roast, priced per pound, priced per lb" } },
    wings: { gianteagle: { p: 3, t: "online", v: "2026-11-29", note: "Bell & Evans family pack, 2.5 lb" }, walmart: { p: 2.5, t: "shelf", v: "2026-11-29", note: "Great Value All Natural Chicken Wing Sections (Frozen), 8 lb" }, meijer: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Meijer All Natural Bone-In Chicken Wings, Family Pack, per lb (approx. 4.25 lb/pkg)" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Kirkwood Chicken Wings Family Pack, $2.49/lb — Aldi (API.SH)" }, sams: { p: 2.88, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Chicken Wings, priced per pound, priced per lb" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ No Antibiotics Ever Air Chilled Chicken Wings - price per lb, 0.75-1.90 lb, sold per lb — Final price based on weight; Sponsored" } },
    wholechicken: { gianteagle: { p: 2.49, t: "online", v: "2026-11-29", note: "Giant Eagle whole fryer, 6.25 lb avg" }, walmart: { p: 1.64, t: "shelf", v: "2026-11-29", note: "Perdue No Antibiotics Ever Fresh Whole Chicken with Giblets, 3.5 – 7.6 lb bag" }, meijer: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Bone-In Whole Chicken, per lb (approx. 5.59 lb)" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Simply Nature Organic Whole Chicken, $2.79/lb — Aldi (API.SH)" }, sams: { p: 2.47, t: "member", v: "2026-11-29", note: "Member's Mark Organic Whole Chickens, priced per pound, priced per lb" } },
    rotisserie: { walmart: { p: 5.97, t: "shelf", v: "2026-11-29", size: "2.25 lb (1 whole hot chicken)", note: "(Hot) Freshness Guaranteed Traditional Rotisserie Whole Chicken, 2.25 lb (1 whole hot chicken)" }, sams: { p: 4.98, t: "member", v: "2026-11-29", size: "1 whole hot chicken", note: "Member's Mark Seasoned Rotisserie Chicken, 1 whole hot chicken" } },
    milkgal: { gianteagle: { p: 2.99, t: "online", v: "2026-11-29", note: "Giant Eagle whole milk" }, walmart: { p: 3.04, t: "shelf", v: "2026-11-29", size: "1 gal (128 fl oz)", note: "Great Value Whole Vitamin D Milk, Gallon, 1 gal (128 fl oz)" }, meijer: { p: 3.04, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, Gallon, 1 gal" }, aldi: { p: 3.03, t: "shelf", v: "2026-11-30", note: "Friendly Farms Whole Milk, 1 gal — Aldi (API.SH)" }, sams: { p: 3.84, t: "member", v: "2026-11-29", size: "1 gal.", note: "Member's Mark Vitamin D Whole Milk, 1 gal., 1 gal." }, target: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Vitamin D Whole Milk - 1gal, 1 gal" } },
    butter: { gianteagle: { p: 2.99, t: "online", v: "2026-11-29", note: "Giant Eagle salted, 4 sticks" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", size: "1 lb / 4 sticks", note: "Great Value Sweet Cream Salted Butter, 16 oz Box, 4 Sticks, Refrigerated, 1 lb / 4 sticks" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", size: "4 sticks (1 lb)", note: "Meijer Salted Butter Sticks, 4 Count, 4 sticks (1 lb)" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Countryside Creamery Salted Butter Quarters, 16 oz — was $2.89 — Aldi (API.SH)" }, sams: { p: 2.44, t: "member", v: "2026-11-29", note: "Member's Mark Salted Sweet Cream Butter, 1 lb., 4 ct., 1 lb., 4 ct. — 4-pack $9.74" }, target: { p: 3.19, t: "shelf", v: "2026-11-29", size: "1 lb / 4 sticks", note: "Good & Gather™ Salted Stick Butter - 1lb, 1 lb / 4 sticks" } },
    slicedcheese: { gianteagle: { p: 2.69, t: "online", v: "2026-11-29", note: "Giant Eagle Colby Jack, 10 slices" }, walmart: { p: 1.78, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Great Value Colby Jack Deli Style Sliced Cheese, 8 oz, 12 Slices, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Meijer Sliced Colby Jack Cheese, 8 oz, 8 oz" }, aldi: { p: 1.59, t: "shelf", v: "2026-11-30", note: "Happy Farms Deli Sliced Sharp Cheddar, 8 oz — Aldi (API.SH)" }, sparkle: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Sargento Sliced Cheese, 6-8 oz — weekly ad, ends Dec 2" }, target: { p: 1.79, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Good & Gather™ Colby Jack Deli Sliced Cheese - 8oz/12 slices, 8 oz" } },
    whitebread: { gianteagle: { p: 2.69, t: "online", v: "2026-11-29", note: "Bimbo soft white, 20 oz — sale $2.69 (was $3.19)" }, walmart: { p: 1.52, t: "shelf", v: "2026-11-29", size: "1 loaf, 20 oz", note: "Great Value White Sandwich Bread, 20 oz, 1 loaf, 20 oz" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", size: "1 loaf (20 oz)", note: "Meijer Round Top White Bread, 20 oz, 1 loaf (20 oz)" }, aldi: { p: 1.45, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "1 loaf / 20 oz", note: "Market Pantry™ White Sandwich Bread - 20oz, 1 loaf / 20 oz — Sponsored" } },
    buns: { gianteagle: { p: 1.79, t: "online", v: "2026-11-29", note: "Old Home, 8 ct" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Bimbo Bimbollos Hamburger Buns, 8 Count, 15 oz, 8 ct" }, meijer: { p: 1.59, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Meijer Hamburger Buns, 14 oz, 8 ct, 8 ct" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" }, sparkle: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Hamburger Rolls or Hot Dog Buns, 8 ct — weekly ad, ends Dec 2" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "8 ct / 11 oz", note: "Market Pantry™ Hamburger Buns - 11oz/8ct, 8 ct / 11 oz" } },
    rice: { gianteagle: { p: 3.99, t: "online", v: "2026-11-29", note: "Giant Eagle long grain, 5 lb" }, walmart: { p: 3.52, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Great Value Long Grain Enriched Rice, 5 lbs, 5 lb" }, meijer: { p: 7.39, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Mahatma Authentic Aromatic Thai Jasmine White Rice 5 lb, 5 lb" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb $3.99 — Aldi (API.SH); 3 lb long grain $2.65" }, target: { p: 3.79, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Good & Gather™ Enriched Long Grain White Rice - 5lbs, 5 lb" } },
    spaghetti: { gianteagle: { p: 1.99, t: "online", v: "2026-11-29", note: "Barilla, 1 lb — sale $1.99 (was $2.09)" }, walmart: { p: 1.36, t: "shelf", v: "2026-11-29", size: "1 lb (16 oz)", note: "Great Value Spaghetti, 16 oz, 1 lb (16 oz)" }, meijer: { p: 1.29, t: "shelf", v: "2026-11-29", size: "16 oz (1 lb)", note: "Meijer Spaghetti Pasta, 16 oz, 16 oz (1 lb)" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" }, sams: { p: 1.17, t: "member", v: "2026-11-29", note: "Barilla Pasta Thin Spaghetti 1 lb., 6 pk., 1 lb. boxes, 6 pk. — 6-pack $7.02 — Instant Savings" }, target: { p: 1.39, t: "shelf", v: "2026-11-29", size: "16 oz (1 lb)", note: "Good & Gather™ Pot-Size Spaghetti - 16oz, 16 oz (1 lb)" } },
    blackbeans: { gianteagle: { p: 1.39, t: "online", v: "2026-11-29", note: "Joan of Arc, 15 oz" }, walmart: { p: 0.92, t: "shelf", v: "2026-11-29", note: "Great Value Black Beans, 15 oz, 15 oz can" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", size: "15 oz", note: "Meijer Reduced Sodium Black Beans, 15 oz, 15 oz" }, aldi: { p: 0.85, t: "shelf", v: "2026-11-30", note: "ALDI Black Beans, 15 oz — Aldi (API.SH)" }, sams: { p: 1.12, t: "member", v: "2026-11-29", note: "Bush's Black Beans 15 oz., 6 pk., 15 oz. cans, 6 pk. — 6-pack $6.74" }, target: { p: 0.99, t: "shelf", v: "2026-11-29", size: "15.5 oz can", note: "Good & Gather™ Low Sodium Black Beans - 15.5oz, 15.5 oz can" } },
    tuna: { gianteagle: { p: 1.09, t: "online", v: "2026-11-29", note: "Chicken of the Sea, 5 oz — sale $1.09 (was $1.29)" }, walmart: { p: 0.96, t: "shelf", v: "2026-11-29", note: "Great Value Chunk Light Tuna in Water, 5 oz, 5 oz can" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Meijer Chunk Light Tuna In Water Low Sodium, 5 oz, 5 oz can" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", note: "Northern Catch Chunk Light Tuna in Water, 5 oz — Aldi (API.SH)" }, sams: { p: 0.92, t: "member", v: "2026-11-29", note: "StarKist Chunk Light Tuna in Water, 5 oz., 12 pk., 5 oz. cans, 12 pk. — 12-pack $10.98" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Chunk Light Tuna in Water - 5oz, 5 oz can" } },
    peanutbutter: { gianteagle: { p: 2.19, t: "online", v: "2026-11-29", note: "Giant Eagle creamy, 16 oz" }, walmart: { p: 2.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Creamy Peanut Butter 16oz (sponsored), 16 oz" }, meijer: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Creamy Peanut Butter, 16 oz, 16 oz" }, aldi: { p: 1.49, t: "shelf", v: "2026-11-30", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz — Aldi (API.SH); 18 oz $1.59" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Good & Gather™ Creamy Peanut Butter - 16oz, 16 oz — Sponsored" } },
    cheerios: {},
    sugar: { gianteagle: { p: 3.49, t: "online", v: "2026-11-29", note: "Giant Eagle granulated, 4 lb — sale $3.49 (was $3.99)" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Great Value Pure Granulated Sugar, 4 lbs, 4 lb" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Meijer Granulated Sugar, 4 lbs, 4 lb — Save $0.30" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" }, target: { p: 3.19, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Good & Gather™ Granulated Sugar - 4lbs, 4 lb" } },
    flour: { gianteagle: { p: 2.69, t: "online", v: "2026-11-29", note: "Giant Eagle all-purpose, 5 lb — sale $2.69 (was $2.99)" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Great Value All-Purpose Enriched Bleached Wheat Flour, 5 lb Bag (sponsored), 5 lb — Rollback" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Meijer All-Purpose Bleached Flour, 5 lbs, 5 lb — Save $0.60" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", note: "Baker's Corner All Purpose Flour, 5 lb — was $1.95 — Aldi (API.SH)" }, target: { p: 2.69, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Good & Gather™ Unbleached All Purpose Flour - 5lbs, 5 lb — Sponsored" } },
    frozenpizza: { gianteagle: { p: 1.99, t: "online", v: "2026-11-29", note: "Totino's Party Pizza pepperoni — sale $1.99 (was $2.49)" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", size: "18.56 oz (1 pizza)", note: "Tony's Pepperoni Pizzeria Style Crust Frozen Pizza, 18.56 oz (1 pizza)" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "10.2 oz", note: "Totino's Party Pizza, Pepperoni, Frozen Pizza, Game Day Football Snacks, 10.2 oz" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" }, sparkle: { p: 4.99, t: "shelf", v: "2026-11-29", note: "DiGiorno Pizza, assorted, 14.1-29.3 oz — weekly ad, ends Dec 2" }, target: { p: 3.89, t: "shelf", v: "2026-11-29", size: "1 pizza / 14.3 oz", note: "Jack's Original Thin Crust Pepperoni Frozen Pizza - 14.3oz, 1 pizza / 14.3 oz" } },
    water24: { gianteagle: { p: 4.29, t: "online", v: "2026-11-29", note: "Giant Eagle purified, 24 × 16.9 oz — Buy 3 for $10" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "24 x 16.9 fl oz", note: "Great Value Purified Drinking Water, 16.9 fl oz, 24 Count, 24 x 16.9 fl oz" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", size: "24 x 16.9 oz", note: "Meijer Purified Drinking Water Bottles 24-Pack, 16.9 oz, 24 x 16.9 oz — Save $0.50" }, aldi: { p: 3.19, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Water, 24 pack — Aldi (API.SH)" }, target: { p: 4.19, t: "shelf", v: "2026-11-29", size: "24 × 16.9 fl oz", note: "Good & Gather™ Purified Drinking Water - 24pk/16.9 fl oz Bottles, 24 × 16.9 fl oz" } },
    watergal: { gianteagle: { p: 1.79, t: "online", v: "2026-11-29", note: "Giant Eagle spring water, 1 gal" }, walmart: { p: 1.47, t: "shelf", v: "2026-11-29", note: "Great Value Purified Drinking Water, PET 1 Gallon bottle, 1 gal" }, meijer: { p: 1.49, t: "shelf", v: "2026-11-29", size: "128 oz (1 gal)", note: "Meijer Purified Drinking Water Gallon, 128 oz, 128 oz (1 gal)" }, aldi: { p: 1.35, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" }, sams: { p: 0.98, t: "member", v: "2026-11-29", note: "Member's Mark Purified Water, 1 gal., 6 pk., 1 gal., 6 pk. — 6-pack $5.88" }, target: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Purified Water - 128 fl oz (1 gal), 1 gal" } },
    oj: { gianteagle: { p: 3.69, t: "online", v: "2026-11-29", note: "Giant Eagle 100% OJ, 64 oz" }, walmart: { p: 4.27, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Great Value 100% Orange Juice from Concentrate, No Pulp, 64 fl oz (sponsored), 64 fl oz" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" }, target: { p: 4.59, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Good & Gather™ Pulp Free 100% Orange Juice From Concentrate w/ Calcium & Vitamin D - 64 fl oz, 64 fl oz" } },
    porkshoulder: { gianteagle: { p: 2.99, t: "online", v: "2026-11-29", note: "Giant Eagle bone-in butt, whole 7 lb — sale $2.99/lb (was $4.49/lb)" }, walmart: { p: 1.84, t: "shelf", v: "2026-11-29", note: "Tyson All Natural, Fresh Pork Shoulder Butt Roast, Bone in, 6.84 - 8.3 lb (Rollback, sponsored slot), 6.84–8.3 lb — Rollback" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer All-Natural Bone-In Pork Shoulder Butt, Approx. 7 lb (pkg) — Save $1.00 /lb" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "USDA Premium Bone-In Butt Pork Shoulder Steak, $2.99/lb — Aldi (API.SH); boneless half butt $2.99/lb" }, sams: { p: 2.48, t: "member", v: "2026-11-29", note: "Member's Mark Bone In Pork Boston Butt, Vacuum Pack, priced per pound, per pound" } },
    salmon: { aldi: { p: 2.81, t: "shelf", v: "2026-11-30", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" } },
    shrimp: { gianteagle: { p: 7.99, t: "online", v: "2026-11-29", note: "Seamazz raw tail-on, 2 lb — sale $7.99/lb (was $9.99/lb)" }, walmart: { p: 6.58, t: "shelf", v: "2026-11-29", note: "Ecuagold Frozen Raw Shrimp Head-on, 1.5 lb (14-23 Count per lb) (Rollback), 1.5 lb (14–23/lb) — Rollback" }, meijer: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Meijer Raw Shrimp, Peeled & Deveined, Tail-Off, 61-70 per lb, 32oz, 32 oz (2 lb)" }, aldi: { p: 9.49, t: "shelf", v: "2026-11-30", note: "Peeled, Deveined & Tail-Off Raw Shrimp, $9.49/lb — Aldi (API.SH); EZ Peel 12 oz $6.29 ($8.39/lb); Extra Jumbo Raw 32 oz $13.99 ($6.99/lb)" }, sams: { p: 5.99, t: "member", v: "2026-11-29", note: "Member's Mark Farm Raised Jumbo Raw EZ Peel Shrimp, Frozen, 21-30 ct. per pound, 3 lbs., 3 lbs." }, target: { p: 8.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Large Tail Off Peeled & Deveined Raw Shrimp - Frozen - 41-50ct per lb/16oz, 1 lb (16 oz)" } },
    tilapia: { gianteagle: { p: 8.99, t: "online", v: "2026-11-29", note: "Giant Eagle farmed fillet, 1 lb — sale $8.99/lb (was $9.99/lb)" }, walmart: { p: 4.43, t: "shelf", v: "2026-11-29", note: "Great Value Frozen Tilapia Skinless & Boneless Fillets, 2 lb Bag, 2 lb" }, meijer: { p: 5, t: "shelf", v: "2026-11-29", note: "Meijer Tilapia Fillets, 2 lb, 2 lb" }, aldi: { p: 4.43, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH); fresh fillets $6.79/lb" }, sams: { p: 4.21, t: "member", v: "2026-11-29", note: "Member's Mark Farm Raised Skinless and Boneless Tilapia Fillet Portions, Frozen, 3 lbs., 3 lbs." }, target: { p: 6.66, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Tilapia Skinless Fillets - Frozen - 24oz, 24 oz (1.5 lb) — Sponsored" } },
    saladkits: { gianteagle: { p: 3.49, t: "online", v: "2026-11-29", note: "Taylor Farms Sweet Kale, 12 oz" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "1 kit, 12 oz", note: "Taylor Farms Sweet Kale Chopped Salad Kit, 12 oz Bag, Fresh, 1 kit, 12 oz" }, meijer: { p: 4.79, t: "shelf", v: "2026-11-29", size: "11.15 oz", note: "Taylor Farms Caesar Chopped Salad Kit, 11.15 oz, 11.15 oz" } },
    sausage: { gianteagle: { p: 7.99, t: "online", v: "2026-11-29", note: "Johnsonville Original Brats, 5 ct, 19 oz" }, walmart: { p: 1.38, t: "shelf", v: "2026-11-29", note: "Johnsonville Brats Original Pork Bratwurst Links, 19 oz (5 Count) Refrigerated, 19 oz (5 ct) — 5-pack $6.92" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Pork Sausage, 19 oz, 19 oz" }, aldi: { p: 5.45, t: "shelf", v: "2026-11-30", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" }, target: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Johnsonville Mild Italian Fresh Sausage Links - 19oz/5ct, 19 oz — Buy 2 for $10 Johnsonville sausages & bratwurst" } },
    tostitos: { gianteagle: { p: 5.79, t: "online", v: "2026-11-29", note: "Hint of Lime, 11 oz" }, walmart: { p: 4.34, t: "shelf", v: "2026-11-29", note: "Tostitos Tortilla Chips Hint of Lime, 11 oz (sponsored slot), 11 oz" }, meijer: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Tostitos Hint Of Lime Flavored Tortilla Chips, 11 oz, 11 oz" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "17 oz", note: "Tostitos Hint of Lime Bite Size Rounds, 17 oz — Aldi (API.SH)" }, target: { p: 4.59, t: "shelf", v: "2026-11-29", note: "Tostitos Hint Of Lime Tortilla Chips - 11oz, 11 oz — Buy 2 for $8 Tostitos and Lay's chips and dips" } },
    cheetos: { gianteagle: { p: 5.49, t: "online", v: "2026-11-29", note: "Crunchy Flamin' Hot, 8.5 oz — sale $5.49 (was $5.69), Buy 3 for $9" }, meijer: { p: 2, t: "shelf", v: "2026-11-29", note: "Cheetos Flamin' Hot Crunchy Cereal Snack, 8.5 oz, 8.5 oz" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "15 oz", note: "Cheetos Flamin' Hot Crunchy, 15 oz — Aldi (API.SH)" }, target: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Cheetos Crunchy Flamin Hot - 8.5oz, 8.5 oz — Buy 2 for $8 Cheetos snacks" } },
    ruffles: { walmart: { p: 3.47, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt Potato Chips, 6 oz, 6 oz" } },
    bricecream: { meijer: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Baskin Robbins Ice Cream, Vanilla, 14 oz, 14 oz" } },
  },

  deals: [
    {
      itemId: "eggs12", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 12 ct — 99¢ (limit 6)",
      titleEs: "Huevos, 12 uds. — 99¢ (límite de 6)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Hillandale Farms Large Eggs, 1 dozen. Limit 6.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Huevos grandes Hillandale Farms, 1 docena. Límite de 6.",
      qty: "Limit 6", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "onions", storeId: "sparkle", price: 0.66, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yellow onions — 66¢/lb (3 lb bag $1.99)",
      titleEs: "Cebollas amarillas — 66¢/lb (bolsa de 3 lb $1.99)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh onions, 3 lb bag $1.99. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Cebollas frescas, bolsa de 3 lb $1.99. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sirlointiproast", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sirloin tip roast, USDA Choice — $4.99/lb",
      titleEs: "Roast de punta de solomillo, USDA Choice — $4.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Boneless, center cut sirloin tip roast, USDA Choice Angus beef round. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Roast de punta de solomillo deshuesado, USDA Choice Angus. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "porktenderloin", storeId: "sparkle", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole pork tenderloin — $2.49/lb",
      titleEs: "Lomo de cerdo entero — $2.49/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. USDA inspected “All Natural” pork. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Cerdo “All Natural” inspeccionado por USDA. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "brownies", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fudge iced brownies — $4.99/pkg",
      titleEs: "Brownies de chocolate glaseados — $4.99/paq.",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Bakery dept. fudge iced brownies, per package. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Brownies de chocolate glaseados de panadería, por paquete. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "isalysham", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Isaly’s chopped ham — $3.49/lb",
      titleEs: "Jamón picado Isaly’s — $3.49/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Deli fresh Isaly’s chopped ham. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Jamón picado Isaly’s, fresco de deli. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "isalysbbq", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Isaly’s Original BBQ Sauce, 16 oz — $3.49",
      titleEs: "Salsa BBQ Original Isaly’s, 16 oz — $3.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Isaly’s Original BBQ Sauce, 16 oz jar. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Salsa BBQ Original Isaly’s, frasco de 16 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "postcereal", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Cereal, 10–14.75 oz — $2.50 each (2/$5)",
      titleEs: "Cereal Post, 10–14.75 oz — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 10–14.75 oz boxes. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, cajas de 10–14.75 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cardinaltissue", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cardinal Bath Tissue, 12 rolls or Paper Towels, 6 rolls — $3.99",
      titleEs: "Papel higiénico Cardinal, 12 rollos o toallas de papel, 6 rollos — $3.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Cardinal bath tissue 12 rolls or paper towels 6 rolls. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Papel higiénico Cardinal de 12 rollos o toallas de papel de 6 rollos. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "hanoverveg", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hanover Classic Vegetables, 10–14 oz — 99¢",
      titleEs: "Vegetales clásicos Hanover, 10–14 oz — 99¢",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 10–14 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 10–14 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "unclerays", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Uncle Ray’s Potato Chips — $2.50 each (2/$5)",
      titleEs: "Papas fritas Uncle Ray’s — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "faygo", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Faygo, 8 pk — $2.99",
      titleEs: "Faygo, paquete de 8 — $2.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8 pack. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, paquete de 8. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "greatlakescheese", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Great Lakes Shredded Cheese, 2 lb — $5.99",
      titleEs: "Queso rallado Great Lakes, 2 lb — $5.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Shredded cheese, 2 lb bag. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Queso rallado, bolsa de 2 lb. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "carrotswhole", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh carrots, 1 lb bag — 99¢",
      titleEs: "Zanahorias frescas, bolsa de 1 lb — 99¢",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh carrots, 1 lb bag. (Whole carrots — not the baby carrots on the price list.) Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Zanahorias frescas, bolsa de 1 lb. (Zanahorias enteras, no las baby de la lista de precios.) Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "broccolicrowns", storeId: "sparkle", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Broccoli crowns — $1.99/lb",
      titleEs: "Coronas de brócoli — $1.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Large, crisp broccoli crowns, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Coronas de brócoli grandes y frescas, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "naveloranges", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Navel oranges, 4 lb bag — $5.99",
      titleEs: "Naranjas navel, bolsa de 4 lb — $5.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh navel oranges, 4 lb bag. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Naranjas navel frescas, bolsa de 4 lb. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cabbage", storeId: "sparkle", price: 0.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Green cabbage — 59¢/lb",
      titleEs: "Repollo verde — 59¢/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh green cabbage, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Repollo verde fresco, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "grapes", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red or green grapes — $2.99/lb",
      titleEs: "Uvas rojas o verdes — $2.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh red or green grapes, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Uvas frescas rojas o verdes, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cucumbers", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cucumbers — 99¢/lb",
      titleEs: "Pepinos — 99¢/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh cucumbers, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Pepinos frescos, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "squash", storeId: "sparkle", price: 1.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "Squash — $1.19/lb",
      titleEs: "Calabaza — $1.19/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh squash, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Calabaza fresca, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sirlointipsteaks", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sirloin tip steaks, USDA Choice — $5.99/lb",
      titleEs: "Bistecs de punta de solomillo, USDA Choice — $5.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Boneless, center cut sirloin tip steaks, USDA Choice Angus beef round. (Tip steaks — not the top sirloin on the price list.) Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Bistecs de punta de solomillo deshuesados, USDA Choice Angus. (Punta, no el solomillo superior de la lista de precios.) Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kentuckyham", storeId: "sparkle", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kentucky Legend Ham Quarters, 2 lb — $12.99",
      titleEs: "Jamón Kentucky Legend, 2 lb — $12.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Sliced & unsliced ham quarters, assorted variety, 2 lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Jamón en cuartos, rebanado o sin rebanar, variedad surtida, 2 lb. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "sauerkraut", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cortland Valley Sauerkraut, 2 lb — $2.50 each (2/$5)",
      titleEs: "Chucrut Cortland Valley, 2 lb — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Cortland Valley sauerkraut, 2 lb pkg. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Chucrut Cortland Valley, paquete de 2 lb. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "shrimprings", storeId: "sparkle", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cocktail Shrimp Rings with Sauce, 16 oz — $12.99",
      titleEs: "Aros de camarón para cóctel con salsa, 16 oz — $12.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Cocktail shrimp rings with sauce, 16 oz. (Party rings — not the raw shrimp on the price list.) Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Aros de camarón para cóctel con salsa, 16 oz. (Para fiestas, no el camarón crudo de la lista de precios.) Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "guggisberg", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guggisberg Swiss Cheese — $5.99/lb",
      titleEs: "Queso suizo Guggisberg — $5.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Deli fresh Guggisberg Swiss cheese, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Queso suizo Guggisberg, fresco de deli, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chickentenders", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jumbo Chicken Tenders, fully cooked — $5.99/lb",
      titleEs: "Tiras de pollo jumbo, cocidas — $5.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh, hand breaded in store, fully cooked. Available 11AM–6 PM, hot or cold. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Empanizadas a mano en tienda, cocidas. Disponibles 11AM–6 PM, calientes o frías. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cheesypotatoes", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheesy Potatoes — $5.99/lb",
      titleEs: "Papas con queso — $5.99/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Hot foods dept. cheesy potatoes, per lb. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Papas con queso del deli, por libra. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kelloggscereal", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg’s Cereal, 8.8–16 oz — $3.49",
      titleEs: "Cereal Kellogg’s, 8.8–16 oz — $3.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8.8–16 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 8.8–16 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kcup", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Green Mountain K-Cups, 8 or 10 ct — $5.99",
      titleEs: "K-Cups Green Mountain, 8 o 10 uds. — $5.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8 or 10 ct. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 8 o 10 uds. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "foodclubpasta", storeId: "sparkle", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club Pasta, 16 oz — $1.25 each (4/$5)",
      titleEs: "Pasta Food Club, 16 oz — $1.25 c/u (4/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 16 oz. (Assorted shapes — not necessarily spaghetti.) Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 16 oz. (Varias formas, no necesariamente espagueti.) Termina mañana (2 de dic.).",
      qty: "Buy 4 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "banquetbowls", storeId: "sparkle", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Banquet Mega Bowls, 13–14 oz or Marie Callender’s Pot Pies, 10 oz — $3.50 each (2/$7)",
      titleEs: "Banquet Mega Bowls, 13–14 oz o pot pies Marie Callender’s, 10 oz — $3.50 c/u (2/$7)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $7", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "smarticecream", storeId: "sparkle", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "That’s Smart Ice Cream, 1 gallon — $8.99",
      titleEs: "Helado That’s Smart, 1 galón — $8.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 1 gallon. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 1 galón. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "dannonyogurt", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dannon Greek Yogurt, 5.3 oz — $1.67 each (3/$5)",
      titleEs: "Yogur griego Dannon, 5.3 oz — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 5.3 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 5.3 oz. Termina mañana (2 de dic.).",
      qty: "Buy 3 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "quakercereal", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quaker Cereal, Cap’n Crunch or Life, 10.3–13 oz — $3.49",
      titleEs: "Cereal Quaker, Cap’n Crunch o Life, 10.3–13 oz — $3.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 10.3–13 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 10.3–13 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "swissmiss", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Swiss Miss Cocoa Mix, 10 or 11.04 oz — $2.99",
      titleEs: "Chocolate Swiss Miss, 10 u 11.04 oz — $2.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 10 or 11.04 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 10 u 11.04 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "pastasauce", storeId: "sparkle", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club Pasta Sauce, 24 oz — $1.79",
      titleEs: "Salsa para pasta Food Club, 24 oz — $1.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 24 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 24 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "foodclubwaffles", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club Waffles, 12.3 oz — $2.50 each (2/$5)",
      titleEs: "Waffles Food Club, 12.3 oz — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 12.3 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 12.3 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "unitedsourcream", storeId: "sparkle", price: 2.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "United Dairy Sour Cream or French Onion Dip, 16 oz — $2.29",
      titleEs: "Crema agria o dip de cebolla United Dairy, 16 oz — $2.29",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 16 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 16 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "quakeroatmeal", storeId: "sparkle", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quaker Instant Oatmeal, 8.4–14.1 oz or Oats, 18 oz — $3.79",
      titleEs: "Avena instantánea Quaker, 8.4–14.1 oz o avena, 18 oz — $3.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "oldelpaso", storeId: "sparkle", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Old El Paso, 8.28–13.25 oz — $4.49",
      titleEs: "Old El Paso, 8.28–13.25 oz — $4.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8.28–13.25 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 8.28–13.25 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "garlicbread", storeId: "sparkle", price: 2.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club Garlic Bread, Toast, Rolls or Breadsticks, 8–16 oz — $2.79",
      titleEs: "Pan de ajo Food Club, 8–16 oz — $2.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Garlic bread, garlic toast, rolls or breadsticks, assorted variety, 8–16 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Pan de ajo, pan tostado, panecillos o palitos de pan, variedad surtida, 8–16 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "baysmuffins", storeId: "sparkle", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bay’s English Muffins, 6 ct — $3.59",
      titleEs: "Muffins ingleses Bay’s, 6 uds. — $3.59",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 6 ct. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 6 uds. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "totinosrolls", storeId: "sparkle", price: 5.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Totino’s Pizza Rolls, 50 ct — $5.49",
      titleEs: "Rollos de pizza Totino’s, 50 uds. — $5.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 50 ct. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 50 uds. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "logcabin", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Log Cabin Syrup, 24 oz — $2.99",
      titleEs: "Jarabe Log Cabin, 24 oz — $2.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Original or sugar free, 24 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Original o sin azúcar, 24 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tacosauce", storeId: "sparkle", price: 3.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Old El Paso Taco Sauce, 12 oz — $3.29",
      titleEs: "Salsa para tacos Old El Paso, 12 oz — $3.29",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 12 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 12 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftmac", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Mac & Cheese, 5.5 or 7.25 oz — $1.67 each (3/$5)",
      titleEs: "Kraft Mac & Cheese, 5.5 o 7.25 oz — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 5.5 or 7.25 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 5.5 o 7.25 oz. Termina mañana (2 de dic.).",
      qty: "Buy 3 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "greengiantveg", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Green Giant Box Vegetables, 7 or 8 oz — 99¢",
      titleEs: "Vegetales Green Giant, 7 u 8 oz — 99¢",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 7 or 8 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 7 u 8 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "juicyjuice", storeId: "sparkle", price: 4.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Juicy Juice, 8 pk — $4.29",
      titleEs: "Juicy Juice, paquete de 8 — $4.29",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8 pk. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, paquete de 8. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kinders", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kinders Seasoning, 5–6.25 oz — $4.99",
      titleEs: "Sazonador Kinders, 5–6.25 oz — $4.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 5–6.25 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 5–6.25 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chefboyardee", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chef Boyardee Skillet Meals, 5.5 oz — $1.67 each (3/$5)",
      titleEs: "Chef Boyardee Skillet Meals, 5.5 oz — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 5.5 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 5.5 oz. Termina mañana (2 de dic.).",
      qty: "Buy 3 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "campbellssoup", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Campbell’s Condensed Soup, 10.5–11.5 oz — $1.67 each (3/$5)",
      titleEs: "Sopa condensada Campbell’s, 10.5–11.5 oz — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 10.5–11.5 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 10.5–11.5 oz. Termina mañana (2 de dic.).",
      qty: "Buy 3 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "farmrich", storeId: "sparkle", price: 7.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Farm Rich Snacks, 13–22 oz — $7.79",
      titleEs: "Snacks Farm Rich, 13–22 oz — $7.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 13–22 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 13–22 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "cottagecheese", storeId: "sparkle", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "United Dairy Cottage Cheese, 24 oz — $3.59",
      titleEs: "Requesón United Dairy, 24 oz — $3.59",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 24 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 24 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "chexmix", storeId: "sparkle", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chex Mix, 8 oz — $3.00 each (2/$6)",
      titleEs: "Chex Mix, 8 oz — $3.00 c/u (2/$6)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 8 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $6", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "kelloggcrackers", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg’s Snack Crackers, 8–13.8 oz — $3.49",
      titleEs: "Galletas Kellogg’s, 8–13.8 oz — $3.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 8–13.8 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 8–13.8 oz. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "littledebbie", storeId: "sparkle", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Little Debbie Snacks, 9.47–16.2 oz — $3.00 each (2/$6)",
      titleEs: "Snacks Little Debbie, 9.47–16.2 oz — $3.00 c/u (2/$6)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 9.47–16.2 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 9.47–16.2 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $6", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bugles", storeId: "sparkle", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bugles or Gardetto’s, 7.5–8.6 oz — $3.00 each (2/$6)",
      titleEs: "Bugles o Gardetto’s, 7.5–8.6 oz — $3.00 c/u (2/$6)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 7.5–8.6 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 7.5–8.6 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $6", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "quakerbars", storeId: "sparkle", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quaker Bars, 5.6–7.4 oz — $3.00 each (2/$6)",
      titleEs: "Barras Quaker, 5.6–7.4 oz — $3.00 c/u (2/$6)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 5.6–7.4 oz. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 5.6–7.4 oz. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $6", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "poptarts", storeId: "sparkle", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg’s Pop-Tarts, 12 ct — $3.79",
      titleEs: "Pop-Tarts Kellogg’s, 12 uds. — $3.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 12 ct. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 12 uds. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tidepods", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tide Pods, 11 or 14 ct — $5.99",
      titleEs: "Tide Pods, 11 o 14 uds. — $5.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 11 or 14 ct. Non-food. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 11 o 14 uds. No es comida. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "downy", storeId: "sparkle", price: 6.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Downy Fabric Softener, 44 oz — $6.49",
      titleEs: "Suavizante Downy, 44 oz — $6.49",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, 44 oz. Non-food. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, 44 oz. No es comida. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "puffs", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Puffs Facial Tissue, 124 ct — $2.50 each (2/$5)",
      titleEs: "Pañuelos Puffs, 124 uds. — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Plus Lotion or Ultra Soft, 124 ct. Non-food. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Plus Lotion o Ultra Soft, 124 uds. No es comida. Termina mañana (2 de dic.).",
      qty: "Buy 2 for $5", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "heftybags", storeId: "sparkle", price: 4.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hefty Press To Close Bags, 28–110 ct — $4.79",
      titleEs: "Bolsas Hefty Press To Close, 28–110 uds. — $4.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Assorted variety, sandwich, storage or freezer, 28–110 ct. Non-food. Ends tomorrow (Dec 2).",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Variedad surtida, para sándwich, almacenaje o congelador, 28–110 uds. No es comida. Termina mañana (2 de dic.).",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "bananas", storeId: "sparkle", price: 0.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 49¢/lb",
      titleEs: "Plátanos — 49¢/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Fresh Bananas, per lb.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Plátanos frescos, por libra.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "thighs", storeId: "sparkle", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken drumsticks / thighs — $1.29/lb",
      titleEs: "Piernitas / muslos de pollo — $1.29/lb",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Chicken Drumsticks Or Thighs, Family Pack, per lb.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Piernitas o muslos de pollo, paquete familiar, por libra.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "frozenpizza", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "DiGiorno pizza — $4.99",
      titleEs: "Pizza DiGiorno — $4.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. DiGiorno Pizza, assorted, 14.1-29.3 oz.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Pizza DiGiorno, surtida, 14.1–29.3 oz.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "buns", storeId: "sparkle", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hamburger buns, 8 ct — $1.99",
      titleEs: "Panes para hamburguesa, 8 uds. — $1.99",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Hamburger Rolls or Hot Dog Buns, 8 ct.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Panes para hamburguesa o hot dog, 8 uds.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    },
    {
      itemId: "slicedcheese", storeId: "sparkle", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sargento sliced cheese — $3.79",
      titleEs: "Queso Sargento en rebanadas — $3.79",
      terms: "Sparkle weekly ad, Nov 27–Dec 2. Sargento Sliced Cheese, 6-8 oz.",
      termsEs: "Anuncio semanal de Sparkle, 27 de nov.–2 de dic. Queso Sargento en rebanadas, 6–8 oz.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-05:00", verified: "2026-11-29"
    }
  ]
};
