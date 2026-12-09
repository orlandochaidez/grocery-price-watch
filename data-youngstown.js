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
    updated: "2026-12-09",
    updatedLabel: "All 8 stores checked — 63 of 64 items verified Nov 30, 2026; ALDI now priced (shelf prices); whole Sparkle Nov 27–Dec 2 ad added Dec 1 (68 deals incl. non-food, ends Dec 2); Marc's Austintown ad Dec 2–8 added Dec 1 (food deals only); 87 more items added Dec 2 (152 total — new items unpriced until Hank's monthly sweep lands); whole Sparkle Dec 3–9 ad added Dec 2 (73 deals incl. non-food, ends Dec 9); Giant Eagle prices refreshed Dec 6 (74 items checked, 13 newly priced there) + Giant Eagle Dec 3–9 ad deals; Marc's Austintown ad Dec 9–15 added Dec 9 (food + alcohol deals)",
    updatedLabelEs: "Las 8 tiendas revisadas — 63 de 64 artículos verificados el 30 de nov. de 2026; ALDI ya tiene precio (precios en tienda); todo el anuncio de Sparkle del 27 de nov.–2 de dic. añadido el 1 de dic. (68 ofertas incl. no comestibles, termina el 2 de dic.); anuncio de Marc's Austintown del 2–8 de dic. añadido el 1 de dic. (solo comida); 87 artículos más añadidos el 2 de dic. (152 en total — los artículos nuevos no tienen precio hasta el próximo chequeo mensual); todo el anuncio de Sparkle del 3–9 de dic. añadido el 2 de dic. (73 ofertas incl. no comestibles, termina el 9 de dic.); precios de Giant Eagle actualizados el 6 de dic. (74 artículos revisados, 13 con precio nuevo ahí) + ofertas del anuncio de Giant Eagle del 3–9 de dic.; anuncio de Marc's Austintown del 9–15 de dic. añadido el 9 de dic. (ofertas de comida y alcohol)",
    // Giant Eagle ads run Thu–Wed, so the rollover is Wed 11:59pm ET.
    adRollover: "2026-12-09T23:59:00-05:00",
    adRolloverLabel: "⏰ DEAL CLOCK — GIANT EAGLE AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE GIANT EAGLE",
    clockSub: "Giant Eagle's weekly ad turns over Wednesdays — new ad drops Thursday. Giant Eagle prices are live; the other 6 stores' checks are landing.",
    clockSubEs: "El anuncio semanal de Giant Eagle cambia los miércoles — el nuevo anuncio sale el jueves. Los precios de Giant Eagle están en vivo; los datos de las otras 6 tiendas están llegando.",
    pricesSub: "Ad view shows the best deals first, like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 8 stores side by side; blue = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra primero las mejores ofertas, como un anuncio semanal — foto, precio más barato en grande, toca cualquier tarjeta para comparar todas las tiendas. La vista de tabla tiene las 8 tiendas lado a lado; azul = precio verificado más barato de ese artículo. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. <span class=\"tag tag-online\">EN LÍNEA</span> significa solo en línea — el precio en tienda puede ser diferente. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Giant Eagle is 5220 Mahoning Ave, Austintown; Walmart #2063 is 6001 Mahoning Ave; Meijer is 5800 Mahoning Ave; Aldi is 5863 Mahoning Ave; Sparkle (Cornersburg) is 3623 S Meridian Rd, Youngstown — the Western Reserve Rd store closed March 2026; Sam's Club #6322 is 6361 South Ave, Boardman; Target is 417 Boardman Poland Rd. Giant Eagle prices are gianteagle.com pickup prices, verified Dec 6 — online prices can differ from in-store prices. The other 6 stores' checks are in progress. Sparkle has no online prices — its weekly ad (Nov 27–Dec 2) is the source for its 6 prices, all timed deals ending Dec 2. ALDI is now priced (52 items, Nov 30). Meijer rotisserie was out of stock at 7:30 PM Nov 29. Target Boardman #1463 checked Nov 29 (pickup); its bananas are sold per each with no per-lb price, and its salad kit is a Power Kit, not the Chopped kit — both left unpriced there. Marc's is 4755 Mahoning Ave, Austintown — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Giant Eagle está en 5220 Mahoning Ave, Austintown; Walmart #2063 en 6001 Mahoning Ave; Meijer en 5800 Mahoning Ave; Aldi en 5863 Mahoning Ave; Sparkle (Cornersburg) en 3623 S Meridian Rd, Youngstown — la tienda de Western Reserve Rd cerró en marzo de 2026; Sam's Club #6322 en 6361 South Ave, Boardman; Target en 417 Boardman Poland Rd. Los precios de Giant Eagle son precios de recogida de gianteagle.com, verificados el 6 de dic. — los precios en línea pueden diferir de los precios en tienda. Las revisiones de las otras 6 tiendas están en curso. Sparkle no tiene precios en línea — su anuncio semanal (27 de nov.–2 de dic.) es la fuente de sus 6 precios, todas ofertas por tiempo limitado que terminan el 2 de dic. ALDI ya tiene precio (52 artículos, 30 de nov.). El pollo rostizado de Meijer estaba agotado a las 7:30 p. m. del 29 de nov. Target Boardman #1463 se revisó el 29 de nov. (recogida); sus plátanos se venden por pieza sin precio por libra, y su kit de ensalada es un Power Kit, no el Chopped Kit — ambos quedaron sin precio ahí. Marc's está en 4755 Mahoning Ave, Austintown — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "gianteagle", name: "Giant Eagle", address: "5220 Mahoning Ave, Austintown", lat: 41.10104, lng: -80.75695, source: "gianteagle.com",     cycle: "Thu–Wed",             member: false },
    { id: "walmart",    name: "Walmart",     address: "6001 Mahoning Ave, Austintown", lat: 41.09764, lng: -80.77403, source: "walmart.com pickup", cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "meijer",     name: "Meijer",      address: "5800 Mahoning Ave, Austintown", lat: 41.10137, lng: -80.76966, source: "meijer.com",         cycle: "Sun–Sat",             member: false },
    { id: "aldi",       name: "Aldi",        address: "5863 Mahoning Ave, Austintown", lat: 41.09875, lng: -80.77223, source: "aldi.us",            cycle: "Wed–Tue",             member: false },
    { id: "sparkle",    name: "Sparkle",     address: "3623 S Meridian Rd, Youngstown", lat: 41.06463, lng: -80.71095, source: "sparklemarkets.com", cycle: "Weekly ad",           member: false },
    { id: "sams",       name: "Sam's Club",  address: "6361 South Ave, Boardman", lat: 41.03458, lng: -80.63360,      source: "samsclub.com",       cycle: "Monthly",             member: true },
    { id: "target",     name: "Target",      address: "417 Boardman Poland Rd, Boardman", lat: 41.02059, lng: -80.64626, source: "target.com pickup", cycle: "Sun–Sat",           member: false },
    { id: "marcs",      name: "Marc's",       address: "4755 Mahoning Ave, Austintown", lat: 41.09962, lng: -80.74267,   source: "marcs.com",         cycle: "Wed–Tue",           member: false }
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
    eggs12: { gianteagle: { p: 1.99, t: "online", v: "2026-12-06", note: "Crystal Spring" }, walmart: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Great Value Large White Eggs, 12 Count, 12 ct" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", size: "12 ct (Dozen)", note: "Penny Smart Grade A Large Eggs, Dozen, 12 ct (Dozen)" }, aldi: { p: 1.66, t: "shelf", v: "2026-11-30", note: "Goldhen Large Grade A Eggs, 12 ct — Aldi (API.SH)" }, sparkle: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Hillandale Farms Large Eggs, 1 dozen — weekly ad, ends Dec 2" }, target: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Grade A Large Eggs - 12ct/1dz (Packaging May Vary), 12 ct — When purchased online" }, marcs: { p: 1.25, t: "shelf", v: "2026-12-09", note: "Hillandale Farms Extra Large Eggs 1 dozen, 4/$5 — weekly ad, Dec 9–15" } },
    eggs18: { gianteagle: { p: 2.69, t: "online", v: "2026-12-06", note: "Crystal Spring" }, walmart: { p: 2.47, t: "shelf", v: "2026-11-29", note: "Great Value Large White Eggs 18 Count, 18 ct" }, meijer: { p: 3.19, t: "shelf", v: "2026-11-29", note: "Meijer Cage Free Grade A Large Eggs, 18 Count, 18 ct" }, sams: { p: 6.42, t: "member", v: "2026-11-29", size: "18 ct (1.5 doz)", note: "Member's Mark Pasture Raised Grade A Large Brown Eggs, 1.5 dozen, 18 ct (1.5 doz)" }, target: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Cage-Free Large White Grade A Eggs (CA SEFS Compliant) - 1.5dz/18ct, 18 ct — Bestseller" } },
    milkhalf: { gianteagle: { p: 1.89, t: "online", v: "2026-12-06", note: "Giant Eagle whole milk" }, walmart: { p: 1.82, t: "shelf", v: "2026-11-29", size: "1/2 gal (64 fl oz)", note: "Great Value Milk Whole Vitamin D, Half Gallon, 64 fl oz, 1/2 gal (64 fl oz)" }, meijer: { p: 2.09, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, 1/2 Gallon, 1/2 gal" }, aldi: { p: 1.81, t: "shelf", v: "2026-11-30", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Good & Gather Organic Whole Milk, 64 fl oz" } },
    musclemilk: { walmart: { p: 6.98, t: "shelf", v: "2026-11-29", size: "4-pack (11 fl oz)", note: "Muscle Milk 26g High Protein Shake, Chocolate, Ultra-Filtered Milk 11 fl oz, 4 pack, 4-pack (11 fl oz) — Rollback" }, meijer: { p: 9.99, t: "shelf", v: "2026-11-29", size: "4-pack (4 x 11 oz)", note: "Muscle Milk UF Pro Chocolate 11oz 4pk, 4-pack (4 x 11 oz)" } },
    coke: { gianteagle: { p: 7.99, t: "member", v: "2026-12-06", note: "6 × 16.9 oz bottles — Buy 3 Get 3 Free, weekly ad Dec 3–9" }, walmart: { p: 4.37, t: "shelf", v: "2026-11-29", size: "6×16.9 fl oz", note: "Coca-Cola Soda Pop Bottles, 16.9 fl oz, 6 Pack, 6×16.9 fl oz" }, meijer: { p: 5.79, t: "shelf", v: "2026-11-29", size: "6 x 16.9 fl oz", note: "Coca-Cola Soda Soft Drink Bottles, 16.9 fl oz, 6 Pack, 6 x 16.9 fl oz — 3/$15 when you mix or match 3 or more" }, target: { p: 5.59, t: "shelf", v: "2026-11-29", size: "6 pk / 16.9 fl oz", note: "Coca-Cola Soda - 6pk/16.9 fl oz Bottles, 6 pk / 16.9 fl oz" } },
    broccoli: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Hanover petite florets, 12 oz" }, walmart: { p: 2.58, t: "shelf", v: "2026-11-29", size: "12 oz fresh precut", note: "Marketside Broccoli Florets, 12 oz, 12 oz fresh precut" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", size: "12 oz (fresh precut)", note: "Fresh from Meijer Broccoli Florets, 12 oz, 12 oz (fresh precut)" }, aldi: { p: 1.15, t: "shelf", v: "2026-11-30", note: "Season's Choice Frozen Steamed Broccoli Florets, 12 oz — Aldi (API.SH)" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "12 oz (fresh)", note: "Good & Gather Fresh Broccoli Florets - 12oz, 12 oz (fresh)" } },
    benjerrys: { walmart: { p: 4.87, t: "shelf", v: "2026-11-29", size: "1 pint (16 fl oz)", note: "Ben & Jerry's Half Baked Chocolate & Vanilla Ice Cream Cookie Dough Ice Cream Pint, 16 fl oz, 1 pint (16 fl oz)" }, meijer: { p: 5.39, t: "shelf", v: "2026-11-29", size: "pint (16 oz)", note: "Ben & Jerry's Half Baked Ice Cream Pint, 16 oz, pint (16 oz)" }, aldi: { p: 4.85, t: "shelf", v: "2026-11-30", note: "Ben & Jerry's Half-Baked Ice Cream, 16 oz — Aldi (API.SH)" }, target: { p: 5.19, t: "shelf", v: "2026-11-29", size: "16 fl oz (1 pt)", note: "Ben & Jerry's Half Baked Chocolate & Vanilla Ice Cream - 16 fl oz, 16 fl oz (1 pt)" } },
    uncrust4: { gianteagle: { p: 4.99, t: "online", v: "2026-12-06", note: "Smucker's strawberry, 4 ct" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Smuckers Uncrustables Peanut Butter & Strawberry Jam Sandwiches, 4 Count, 2 oz Each, Frozen, 4-pack" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", size: "4-pack (4 x 2 oz)", note: "Smucker's Uncrustables Peanut Butter & Strawberry Jam Sandwiches, 2 oz, 4 count, 4-pack (4 x 2 oz)" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "8 oz / 4 ct", note: "Smucker's Uncrustables Whole Wheat Peanut Butter & Strawberry Jam Sandwich - 8oz/4ct, 8 oz / 4 ct" } },
    uncrust8: { walmart: { p: 9.94, t: "shelf", v: "2026-11-29", note: "Smuckers Uncrustables Bright-Eyed Berry Morning Protein Snacks, PB & Strawberry Jam on Wheat Bread, 8 Count, 2.8 oz Each (Frozen), 8-pack" }, target: { p: 9.99, t: "shelf", v: "2026-11-29", size: "22.4 oz / 8 ct", note: "Smucker's Uncrustables Peanut Butter & Strawberry Jam Sandwich - 12g Protein, 22.4 oz / 8 ct" } },
    oil: { gianteagle: { p: 5.99, t: "online", v: "2026-12-06", note: "Giant Eagle vegetable oil, 48 fl oz — 2 for $10" }, walmart: { p: 3.82, t: "shelf", v: "2026-11-29", size: "48 fl oz", note: "Great Value Vegetable Oil, Heart Healthy and Versatile, 48 fl oz Bottle, 48 fl oz" }, meijer: { p: 4.19, t: "shelf", v: "2026-11-29", note: "Meijer Vegetable Oil, 48 oz, 48 oz" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", note: "Carlini Pure Vegetable Oil, 48 fl oz — Aldi (API.SH)" } },
    bustelo: { gianteagle: { p: 8.99, t: "member", v: "2026-12-06", note: "Café Bustelo brick, 10 oz — weekly ad Dec 3–9" }, walmart: { p: 5.96, t: "shelf", v: "2026-11-29", size: "10 oz brick", note: "Cafe Bustelo, Espresso Style Dark Roast Ground Coffee, Vacuum Packed 10 oz Brick, 10 oz brick" }, meijer: { p: 6.49, t: "shelf", v: "2026-11-29", size: "10 oz (brick)", note: "Café Bustelo, Espresso Style Dark Roast Ground Coffee, Vacuum-Packed 10 oz. Brick, 10 oz (brick)" }, target: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo Espresso Dark Roast Ground Coffee Vacuum-Packed Brick, 10 oz" } },
    cheddar: { gianteagle: { p: 2.49, t: "online", v: "2026-12-06", note: "Giant Eagle shredded sharp cheddar, 8 oz" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", note: "Great Value Sharp Cheddar Finely Shredded Cheese, 8 oz Bag, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", note: "Meijer Shredded Sharp Cheddar Cheese, 8 oz, 8 oz" }, aldi: { p: 1.57, t: "shelf", v: "2026-11-30", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 32 oz $6.29; 8 oz equiv $1.57 — Aldi (API.SH)" }, sparkle: { p: 1.79, t: "shelf", v: "2026-12-02", note: "Hillandale Farms Shredded Mild Cheddar, 8 oz — Sparkle weekly ad, Dec 3–9" }, target: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Shredded Sharp Cheddar Cheese - 8oz, 8 oz" }, marcs: { p: 1.5, t: "shelf", v: "2026-12-01", note: "Hillandale Farms Shredded Cheese 8 oz, 2/$3 — weekly ad, Dec 2–8" } },
    tortflour: { gianteagle: { p: 1.89, t: "online", v: "2026-12-06", size: "10 ct", note: "Giant Eagle flour tortillas, 10 ct" }, walmart: { p: 2.12, t: "shelf", v: "2026-11-29", size: "22.5 oz, 20 Count (≈10.6¢/tortilla)", note: "Great Value Small Fajita Flour Tortillas, 22.5 oz, 20 Count (≈10.6¢/tortilla)" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", size: "20 ct", note: "Meijer Fajita Flour Tortillas Family Pack, 20 Count, 20 ct" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH); 10 ct $1.95" }, sams: { p: 5.68, t: "member", v: "2026-11-29", size: "40 ct", note: "Mission Soft Flour Taco Tortillas, 40 ct., 40 ct" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", size: "23 oz / 20 ct", note: "Mission Fajita Size Super Soft Flour Tortillas - 23oz/20ct, 23 oz / 20 ct" } },
    tortcorn: { gianteagle: { p: 1.69, t: "online", v: "2026-12-06", size: "18 ct", note: "Giant Eagle white corn tortillas, 18 ct" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "80 Count (≈3.7¢/tortilla)", note: "Great Value White Corn Tortillas, 80 Count (≈3.7¢/tortilla)" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "30 ct", note: "Meijer Yellow Corn Tortillas, 30 count, 30 ct" }, aldi: { p: 1.95, t: "shelf", v: "2026-11-30", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "25 oz / 30 ct", note: "Mission Super Soft White Corn Tortillas - 25oz/30ct: Gluten-Free, 25 oz / 30 ct" } },
    doritos: { gianteagle: { p: 7.29, t: "online", v: "2026-12-06", note: "Nacho Cheese party size, 14.5 oz" }, walmart: { p: 4.94, t: "shelf", v: "2026-11-29", size: "14.5 oz Bag", note: "Doritos Nacho Cheese Tortilla Snack Chips, Party Size, 14.5 oz Bag — Rollback" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Doritos Tortilla Chips Nacho Cheese Flavored, 14 1/2 Oz, 14.5 oz" }, aldi: { p: 3.97, t: "shelf", v: "2026-11-30", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Aldi (API.SH)" }, target: { p: 6.69, t: "shelf", v: "2026-11-29", note: "Doritos Nacho Cheese Flavored Party Size Tortilla Chips, 14.5 oz" } },
    funyuns: { gianteagle: { p: 7.29, t: "online", v: "2026-12-06", note: "Party size, 8.25 oz — Buy 2 for $8" }, walmart: { p: 5.94, t: "shelf", v: "2026-11-29", size: "8.25 oz Bag", note: "Funyuns Onion Flavored Rings Original Snacks, Party Size, 8.25 oz Bag" }, meijer: { p: 6.39, t: "shelf", v: "2026-11-29", note: "Funyuns Onion Flavored Rings Original, 8.25 Oz, 8.25 oz" }, target: { p: 6.69, t: "shelf", v: "2026-11-29", note: "Funyuns Onion Flavored Rings Regular Party Size Chips, 8.25 oz" } },
    bananas: { gianteagle: { p: 0.59, t: "online", v: "2026-12-06", note: "Per lb" }, walmart: { p: 0.5, t: "shelf", v: "2026-11-29", note: "Fresh Banana, Each, Each (priced by weight)" }, meijer: { p: 0.56, t: "shelf", v: "2026-11-29", note: "Bananas, per lb (Approx. 0.5 lb)" }, aldi: { p: 0.49, t: "shelf", v: "2026-11-30", note: "Bananas, per lb — Aldi (API.SH)" }, sparkle: { p: 0.49, t: "shelf", v: "2026-11-29", note: "Fresh Bananas, per lb — weekly ad, ends Dec 2" }, sams: { p: 0.52, t: "member", v: "2026-11-29", note: "Bananas, 3 lbs. (fresh), 3 lb" }, marcs: { p: 0.49, t: "shelf", v: "2026-12-01", note: "Dole Fresh Bananas — weekly ad, Dec 2–8" } },
    tomatoes: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Stem tomatoes, per lb" }, walmart: { p: 1.25, t: "shelf", v: "2026-11-29", note: "Fresh Roma Tomato, Each, Each (priced by weight)" }, meijer: { p: 2.28, t: "shelf", v: "2026-11-29", note: "Roma Tomato Extra Large, per lb (Approx. 0.25 lb)" }, aldi: { p: 1.93, t: "shelf", v: "2026-11-30", size: "24 oz", note: "Tomatoes On the Vine, 24 oz $2.89 ($1.93/lb) — Aldi (API.SH)" }, sams: { p: 1.84, t: "member", v: "2026-11-29", note: "Tomatoes on the Vine, 3 lbs. (fresh), 3 lb" }, target: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Fresh Organic Roma Tomatoes - 1lb, 1 lb" } },
    onions: { sparkle: { p: 0.76, t: "shelf", v: "2026-12-02", note: "3 lb bag $2.29 — Sparkle weekly ad, Dec 3–9" }, gianteagle: { p: 1.2, t: "online", v: "2026-12-06", note: "Yellow onions, 5 lb bag $5.99 ($1.20/lb); loose organic jumbo $2.99/lb" }, walmart: { p: 0.77, t: "shelf", v: "2026-11-29", note: "Fresh Yellow Onions, Bag, 3 lb Bag" }, meijer: { p: 1.13, t: "shelf", v: "2026-11-29", note: "Yellow Onions, 3 lb, 3 lb bag" }, aldi: { p: 2.39, t: "shelf", v: "2026-11-30", size: "3 lb", note: "Fresh Yellow Onions, 3 lb $2.39 — Aldi (API.SH)" }, sams: { p: 0.83, t: "member", v: "2026-11-29", note: "Yellow Onions, 10 lbs., 10 lb" }, target: { p: 2, t: "shelf", v: "2026-11-29", note: "Organic Yellow Onions - 2lb, 2 lb" }, marcs: { p: 0.6, t: "shelf", v: "2026-12-09", note: "Yellow Onion 2 lb $1.19 — 60¢/lb — weekly ad, Dec 9–15" } },
    potatoes: { gianteagle: { p: 0.8, t: "online", v: "2026-12-06", note: "Russet 5 lb bag $3.99 (80¢/lb); loose baker $1.99/lb" }, walmart: { p: 0.45, t: "shelf", v: "2026-11-29", note: "Fresh Whole Russet Potatoes, Bag, 10 lb Bag — Rollback" }, meijer: { p: 1, t: "shelf", v: "2026-11-29", note: "Russet Potato, per lb (Approx. 0.5 lb)" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "10 lb", note: "Russet Potatoes, 10 lb $3.99 — Aldi (API.SH)" }, sparkle: { p: 0.6, t: "shelf", v: "2026-12-02", note: "5 lb bag $2.99 — Sparkle weekly ad, Dec 3–9" }, sams: { p: 0.65, t: "member", v: "2026-11-29", note: "Russet Potatoes, 10 lbs., 10 lb" }, target: { p: 0.6, t: "shelf", v: "2026-11-29", note: "Good & Gather Fresh Idaho Russet Potatoes - 5lbs (Brand May Vary), 5 lb" } },
    lettuce: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Iceberg head" }, walmart: { p: 2.49, t: "shelf", v: "2026-11-29", size: "1 Each (head)", note: "Fresh Iceberg Lettuce, Each, 1 Each (head)" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Iceberg Head Lettuce, 1 head" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Iceberg Lettuce, each — Aldi (API.SH)" }, sparkle: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Iceberg Head Lettuce — Sparkle weekly ad, Dec 3–9" }, target: { p: 2.79, t: "shelf", v: "2026-11-29", size: "1 head (each)", note: "Fresh Iceberg Lettuce Head - each, 1 head (each)" } },
    carrots: { gianteagle: { p: 1.79, t: "online", v: "2026-12-06", note: "Giant Eagle baby cut, 1 lb" }, walmart: { p: 0.93, t: "shelf", v: "2026-11-29", note: "Fresh Produce, Baby Peeled Carrots, Bag, 1 lb Bag — Rollback" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", size: "1 lb pkg", note: "Fresh from Meijer Baby-Cut Carrots, 1 lb, 1 lb pkg — Save $0.20" }, aldi: { p: 0.89, t: "shelf", v: "2026-11-30", note: "Baby Peeled Carrots, 16 oz — Aldi (API.SH)" }, sparkle: { p: 1.5, t: "shelf", v: "2026-12-02", note: "Shortcuts Baby-Cut Carrots, 1 lb bag, 2/$3 — Sparkle weekly ad, Dec 3–9" }, target: { p: 1.39, t: "shelf", v: "2026-11-29", size: "1 lb", note: "Good & Gather™ Fresh Baby-Cut Carrots, 1 lb — New lower price" } },
    avocados: { gianteagle: { p: 1.5, t: "online", v: "2026-12-06", note: "Each" }, walmart: { p: 0.64, t: "shelf", v: "2026-11-29", note: "Fresh Hass Avocados, Each, Each" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Avocado, extra large, each" }, aldi: { p: 0.65, t: "shelf", v: "2026-11-30", note: "Large Avocados, each — Aldi (API.SH)" }, sams: { p: 1.51, t: "member", v: "2026-11-29", size: "5 ct", note: "Avocados, 5 ct $7.57" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "West Pak Large Hass Avocado - each, each" } },
    peppers: { gianteagle: { p: 1.09, t: "online", v: "2026-12-06", note: "Green pepper, each; red/yellow/orange $2.00 each" }, walmart: { p: 0.86, t: "shelf", v: "2026-11-29", note: "Fresh Green Bell Pepper, Each, Each" }, meijer: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Green Bell Pepper, each" }, aldi: { p: 0.9, t: "shelf", v: "2026-11-30", size: "3 ct", note: "Freshire Farms Green Peppers, 3 ct $2.69 — Aldi (API.SH)" }, sams: { p: 0.83, t: "member", v: "2026-11-29", size: "6 ct", note: "Green Bell Peppers, 6 ct $4.97" }, target: { p: 1.89, t: "shelf", v: "2026-11-29", size: "2 ct", note: "Good & Gather™ Fresh Green Bell Peppers - 2ct, 2 ct" } },
    mushrooms: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Giant Eagle white mushrooms, 8 oz" }, sparkle: { p: 2, t: "shelf", v: "2026-12-02", note: "Fresh Mushrooms, 8 oz, 2/$4 — Sparkle weekly ad, Dec 3–9" } },
    cucumbers: { gianteagle: { p: 0.99, t: "member", v: "2026-12-06", note: "Seeded cucumber, each — weekly ad Dec 3–9" }, sparkle: { p: 1.5, t: "shelf", v: "2026-12-02", note: "Fresh Seedless Cucumbers, 2/$3 — Sparkle weekly ad, Dec 3–9" } },
    grapes: { gianteagle: { p: 1.99, t: "member", v: "2026-12-06", note: "Green seedless grapes, per lb — weekly ad Dec 3–9" }, sparkle: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Red or green seedless grapes, per lb — Sparkle weekly ad, Dec 3–9" } },
    chicken: { gianteagle: { p: 3.33, t: "online", v: "2026-12-06", note: "Boneless skinless breast, 3 lb pack ($3.33/lb); family size $5.99/lb, Market District $4.49/lb" }, walmart: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Boneless, Skinless Chicken Breasts Mega Pack, Tray, 6.5 - 8.0 lb Tray" }, meijer: { p: 2.59, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Boneless Skinless Chicken Breasts, Family Pack, Approx. 4.94 lb pkg" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Kirkwood Boneless Skinless Chicken Breasts Family Pack, $1.99/lb — Aldi (API.SH)" }, sams: { p: 2.88, t: "member", v: "2026-11-29", note: "Member's Mark Boneless and Skinless Chicken Breast, priced per pound (fresh), per lb" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh All Natural Boneless & Skinless Chicken Breast Value Pack - 2.5-5.25lbs - price per lb, 2.5–5.25 lb (priced per lb) — Bestseller" }, marcs: { p: 2.49, t: "shelf", v: "2026-12-01", note: "Tyson Boneless/Skinless Chicken Breasts — weekly ad, Dec 2–8" } },
    groundbeef: { gianteagle: { p: 4.49, t: "online", v: "2026-12-06", note: "80/20 ground beef, 10 lb tube ($4.49/lb); value pack $6.99/lb, regular $7.99/lb" }, walmart: { p: 4.98, t: "shelf", v: "2026-11-29", note: "Ground Beef 80% Lean/20% Fat, All Natural*, Tray, 4 lb Tray — Rollback" }, meijer: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer 80/20 Ground Beef Family Pack, Approx. 3 lb pkg — Save $3.00/lb (was $6.79)" }, aldi: { p: 5.29, t: "shelf", v: "2026-11-30", note: "80% Lean 20% Fat Ground Beef, $5.29/lb — Aldi (API.SH)" }, sams: { p: 5.57, t: "member", v: "2026-11-29", note: "Member's Mark 80/20 Ground Chuck Roll, Vacuum Pack, priced per pound, per lb" }, target: { p: 6.89, t: "shelf", v: "2026-11-29", note: "Our Certified 80/20 Ground Chuck Beef - 1lb, 1 lb" } },
    thighs: { gianteagle: { p: 1.49, t: "member", v: "2026-12-06", note: "Bone-in thighs / drumsticks, per lb — weekly ad Dec 3–9" }, walmart: { p: 1.77, t: "shelf", v: "2026-11-29", note: "Perdue, No Antibiotics Ever, Fresh Chicken Thighs, Tray, 3.6-7.1 lb Tray" }, meijer: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Bone-In Chicken Thighs, Family Pack, Approx. 4.5 lb pkg" }, aldi: { p: 1.55, t: "shelf", v: "2026-11-30", note: "Family Pack Bone-In Skin-On Chicken Thighs, $1.55/lb — Aldi (API.SH); leg quarters $1.19/lb" }, sparkle: { p: 1.29, t: "shelf", v: "2026-11-29", note: "Chicken Drumsticks Or Thighs, Family Pack, per lb — weekly ad, ends Dec 2" }, sams: { p: 1.38, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Chicken Thighs, priced per pound, per lb" }, target: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ No Antibiotics Ever Air Chilled Boneless Skinless Chicken Thighs - 0.75-1.90lbs - price per lb, 0.75–1.90 lb (priced per lb)" } },
    porkchops: { gianteagle: { p: 5.39, t: "online", v: "2026-12-06", note: "Bone-in center cut rib chops, sale $5.39/lb; boneless $7.49/lb" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Pork Assorted Loin Chops, Bone-In, 4 count, Tray, 2.07 - 2.79 lb Tray" }, meijer: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer Bone-In Pork Sirloin Chops, Approx. 1.75 lb pkg — Save $1.70/lb" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Assorted Pork Chops, $2.79/lb — Aldi (API.SH); boneless center cut $3.99/lb" }, sams: { p: 2.12, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Pork Chops, priced per pound, per lb" }, target: { p: 4.29, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Bone-in Thin Cut Center Cut Pork Chops - 1.20-2.00 lbs - price per lb, 1.20–2.00 lb (priced per lb)" }, marcs: { p: 3.99, t: "shelf", v: "2026-12-01", note: "Bone-In Center Cut Pork Chops — weekly ad, Dec 2–8" } },
    steak: { gianteagle: { p: 16.49, t: "online", v: "2026-12-06", note: "Market District Certified Angus semi-boneless strip, per lb" }, walmart: { p: 14.87, t: "shelf", v: "2026-11-29", note: "New York Strip Steak, Choice Angus Beef, 1 per Package, Fresh, 0.6 - 1.5 lb" }, meijer: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless New York Strip Steak, Approx. 1 lb pkg" }, aldi: { p: 11.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Boneless New York Strip Steak, $11.99/lb — Aldi (API.SH); Choice Black Angus strip $14.79/lb" }, sams: { p: 13.97, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless NY Strip Steak, priced per pound, per lb" }, target: { p: 17.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Beef New York Strip Steak - 0.63-1.50 lbs - price per lb, 0.63–1.50 lb (priced per lb)" } },
    bacon: { gianteagle: { p: 5.99, t: "online", v: "2026-12-06", note: "Giant Eagle original sliced, 16 oz; Smithfield 16 oz BOGO in weekly ad" }, walmart: { p: 4.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Naturally Hickory Smoked Sliced Bacon, 16 oz" }, meijer: { p: 4.49, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Hardwood Smoked Bacon, 16 oz, 16 oz" }, aldi: { p: 3.95, t: "shelf", v: "2026-11-30", note: "Appleton Farms Premium Sliced Bacon, 16 oz — Aldi (API.SH)" }, target: { p: 4.39, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Market Pantry™ Hardwood Smoked Thick Cut Bacon - 16oz, 16 oz — Bestseller" }, marcs: { p: 2.65, t: "shelf", v: "2026-12-09", note: "Sugardale Bacon 12 oz $1.99 — $2.65 per 16 oz — weekly ad, Dec 9–15" } },
    turkey: { gianteagle: { p: 6.49, t: "online", v: "2026-12-06", note: "Giant Eagle ground turkey 93% lean, 16 oz ($6.49/lb)" }, walmart: { p: 1.98, t: "shelf", v: "2026-11-29", note: "FESTIVE Ground Turkey, Frozen, Roll, 1 lb Roll" }, meijer: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Meijer 85/15 Ground Turkey Roll, 16 oz Frozen, 16 oz" }, aldi: { p: 2.19, t: "shelf", v: "2026-11-30", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH)" }, sams: { p: 4.55, t: "member", v: "2026-11-29", note: "Jennie-O 93/7 Ground Turkey, 2.5 lbs., 2 pk., 2 × 2.5 lb" }, target: { p: 5.29, t: "shelf", v: "2026-11-29", note: "Good & Gather 93/7 All Ground Turkey - 16oz: Lean, High Protein, Gluten-Free, 16 oz (1 lb) — Bestseller" } },
    ribeye: { gianteagle: { p: 21.99, t: "online", v: "2026-12-06", note: "Market District Certified Angus Delmonico (ribeye), per lb" }, walmart: { p: 15.87, t: "shelf", v: "2026-11-29", note: "Ribeye Steak, Choice Angus Beef, 1 per Package, Fresh, 0.9 - 1.6 lb" }, meijer: { p: 21.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Boneless Ribeye Steak, Approx. 0.75 lb pkg" }, aldi: { p: 12.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Ribeye Steak, $12.99/lb — Aldi (API.SH); Choice Black Angus ribeye $15.79/lb" }, sparkle: { p: 8.99, t: "shelf", v: "2026-12-02", note: "Ribeye Steak, USDA Inspected, per lb — Sparkle weekly ad, Dec 3–9" }, sams: { p: 16.47, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Bone In Cowboy Ribeye Steak, priced per pound, per lb" }, target: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Beef Ribeye Steak - 0.62-1.13 lbs - price per lb, 0.62–1.13 lb (priced per lb)" } },
    sirloin: { gianteagle: { p: 14.99, t: "online", v: "2026-12-06", note: "Market District Certified Angus top sirloin, per lb" }, walmart: { p: 11.94, t: "shelf", v: "2026-11-29", note: "Top Sirloin Steak, Choice Angus Beef, 4 or 6 per Tray, Family Pack, Fresh, Family Pack" }, meijer: { p: 14.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Top Sirloin Strip Steak, per lb — cheapest true top sirloin; the $13.99/lb best row is sirloin tip thin sliced" }, aldi: { p: 9.99, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Top Sirloin Steak, $9.99/lb — Aldi (API.SH)" }, sams: { p: 9.97, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless Top Sirloin Steaks, priced per lb — cheapest true top sirloin; the $8.34/lb best row is bottom sirloin ball tip" }, target: { p: 12.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Fresh USDA Choice Angus Petite Sirloin Steak - price per lb, 0.60-1.06 lb, sold per lb — New lower price; final price based on weight (was $14.99)" } },
    chuckroast: { gianteagle: { p: 10.29, t: "online", v: "2026-12-06", note: "Market District Certified Angus boneless chuck roast, per lb" }, walmart: { p: 7.97, t: "shelf", v: "2026-11-29", note: "Chuck Roast, Choice Angus Beef, Fresh, 1.6 – 2.85 lb" }, meijer: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Certified Angus Beef Chuck Shoulder Roast, per lb (approx. 2.5 lb/pkg)" }, aldi: { p: 7.89, t: "shelf", v: "2026-11-30", note: "USDA Choice Black Angus Chuck Roast, $7.89/lb — Aldi (API.SH); seasoned chuck $6.99/lb" }, sams: { p: 7.47, t: "member", v: "2026-11-29", note: "Member's Mark USDA Choice Angus Beef Boneless Chuck Roast, priced per pound, priced per lb" } },
    wings: { gianteagle: { p: 4.99, t: "online", v: "2026-12-06", note: "Chicken wings family size, per lb" }, walmart: { p: 2.5, t: "shelf", v: "2026-11-29", note: "Great Value All Natural Chicken Wing Sections (Frozen), 8 lb" }, meijer: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Meijer All Natural Bone-In Chicken Wings, Family Pack, per lb (approx. 4.25 lb/pkg)" }, aldi: { p: 2.49, t: "shelf", v: "2026-11-30", note: "Kirkwood Chicken Wings Family Pack, $2.49/lb — Aldi (API.SH)" }, sams: { p: 2.88, t: "member", v: "2026-11-29", note: "Member's Mark Bone-In Chicken Wings, priced per pound, priced per lb" }, target: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ No Antibiotics Ever Air Chilled Chicken Wings - price per lb, 0.75-1.90 lb, sold per lb — Final price based on weight; Sponsored" } },
    wholechicken: { gianteagle: { p: 2.49, t: "online", v: "2026-12-06", note: "Fresh young whole frying chicken, per lb" }, walmart: { p: 1.64, t: "shelf", v: "2026-11-29", note: "Perdue No Antibiotics Ever Fresh Whole Chicken with Giblets, 3.5 – 7.6 lb bag" }, meijer: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Meijer 100% All Natural Bone-In Whole Chicken, per lb (approx. 5.59 lb)" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Simply Nature Organic Whole Chicken, $2.79/lb — Aldi (API.SH)" }, sparkle: { p: 1.49, t: "shelf", v: "2026-12-02", note: "Whole Chicken Fryer, USDA Grade A, per lb — Sparkle weekly ad, Dec 3–9" }, sams: { p: 2.47, t: "member", v: "2026-11-29", note: "Member's Mark Organic Whole Chickens, priced per pound, priced per lb" } },
    rotisserie: { gianteagle: { p: 6.99, t: "online", v: "2026-12-06", note: "Giant Eagle house recipe rotisserie chicken, cold" }, walmart: { p: 5.97, t: "shelf", v: "2026-11-29", size: "2.25 lb (1 whole hot chicken)", note: "(Hot) Freshness Guaranteed Traditional Rotisserie Whole Chicken, 2.25 lb (1 whole hot chicken)" }, sams: { p: 4.98, t: "member", v: "2026-11-29", size: "1 whole hot chicken", note: "Member's Mark Seasoned Rotisserie Chicken, 1 whole hot chicken" } },
    deliham: { gianteagle: { p: 4.99, t: "online", v: "2026-12-06", note: "Isaly's chopped ham, per lb" }, sparkle: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Glen Rock Ham, assorted varieties, per lb — Sparkle weekly ad, Dec 3–9" } },
    milkgal: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Giant Eagle whole milk, 1 gal" }, walmart: { p: 3.04, t: "shelf", v: "2026-11-29", size: "1 gal (128 fl oz)", note: "Great Value Whole Vitamin D Milk, Gallon, 1 gal (128 fl oz)" }, meijer: { p: 3.04, t: "shelf", v: "2026-11-29", note: "Meijer Whole Milk, Gallon, 1 gal" }, aldi: { p: 3.03, t: "shelf", v: "2026-11-30", note: "Friendly Farms Whole Milk, 1 gal — Aldi (API.SH)" }, sams: { p: 3.84, t: "member", v: "2026-11-29", size: "1 gal.", note: "Member's Mark Vitamin D Whole Milk, 1 gal., 1 gal." }, target: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Vitamin D Whole Milk - 1gal, 1 gal" } },
    butter: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Giant Eagle salted, 4 sticks, 16 oz" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", size: "1 lb / 4 sticks", note: "Great Value Sweet Cream Salted Butter, 16 oz Box, 4 Sticks, Refrigerated, 1 lb / 4 sticks" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", size: "4 sticks (1 lb)", note: "Meijer Salted Butter Sticks, 4 Count, 4 sticks (1 lb)" }, aldi: { p: 1.99, t: "shelf", v: "2026-11-30", note: "Countryside Creamery Salted Butter Quarters, 16 oz — was $2.89 — Aldi (API.SH)" }, sparkle: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Hillandale Farms Butter, 1 lb quarters — Sparkle weekly ad, Dec 3–9" }, sams: { p: 2.44, t: "member", v: "2026-11-29", note: "Member's Mark Salted Sweet Cream Butter, 1 lb., 4 ct., 1 lb., 4 ct. — 4-pack $9.74" }, target: { p: 3.19, t: "shelf", v: "2026-11-29", size: "1 lb / 4 sticks", note: "Good & Gather™ Salted Stick Butter - 1lb, 1 lb / 4 sticks" }, marcs: { p: 1.0, t: "shelf", v: "2026-12-01", note: "Essential Everyday Butter Quarters 16 oz — 5/$5 mix & match (also 2/$5) — weekly ad, Dec 2–8" } },
    slicedcheese: { gianteagle: { p: 2.69, t: "online", v: "2026-12-06", note: "Giant Eagle sliced sharp cheddar, 8 oz" }, walmart: { p: 1.78, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Great Value Colby Jack Deli Style Sliced Cheese, 8 oz, 12 Slices, 8 oz" }, meijer: { p: 2.19, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Meijer Sliced Colby Jack Cheese, 8 oz, 8 oz" }, aldi: { p: 1.59, t: "shelf", v: "2026-11-30", note: "Happy Farms Deli Sliced Sharp Cheddar, 8 oz — Aldi (API.SH)" }, sparkle: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Sargento Sliced Cheese, 6-8 oz — weekly ad, ends Dec 2" }, target: { p: 1.79, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Good & Gather™ Colby Jack Deli Sliced Cheese - 8oz/12 slices, 8 oz" }, marcs: { p: 1.99, t: "shelf", v: "2026-12-09", note: "Hillandale Farms Sliced Cheese 8 oz — weekly ad, Dec 9–15" } },
    mozzshred: { gianteagle: { p: 2.49, t: "online", v: "2026-12-06", note: "Giant Eagle shredded mozzarella, 8 oz" }, sparkle: { p: 1.79, t: "shelf", v: "2026-12-02", note: "Hillandale Farms Shredded Mozzarella, 8 oz — Sparkle weekly ad, Dec 3–9" } },
    whitebread: { gianteagle: { p: 3.19, t: "online", v: "2026-12-06", note: "Nickles giant white, 20 oz loaf — sale, Buy 2 for $5" }, walmart: { p: 1.52, t: "shelf", v: "2026-11-29", size: "1 loaf, 20 oz", note: "Great Value White Sandwich Bread, 20 oz, 1 loaf, 20 oz" }, meijer: { p: 1.69, t: "shelf", v: "2026-11-29", size: "1 loaf (20 oz)", note: "Meijer Round Top White Bread, 20 oz, 1 loaf (20 oz)" }, aldi: { p: 1.45, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "1 loaf / 20 oz", note: "Market Pantry™ White Sandwich Bread - 20oz, 1 loaf / 20 oz — Sponsored" }, marcs: { p: 1.79, t: "shelf", v: "2026-12-01", size: "1 loaf, 20 oz", note: "Heiner’s Old Fashioned Bread 20 oz $1.79; Giant White Bread 24 oz also $1.99 (2/$3.98) — weekly ad, Dec 2–8" } },
    buns: { gianteagle: { p: 1.79, t: "online", v: "2026-12-06", note: "Old Home buns, 8 ct" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Bimbo Bimbollos Hamburger Buns, 8 Count, 15 oz, 8 ct" }, meijer: { p: 1.59, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Meijer Hamburger Buns, 14 oz, 8 ct, 8 ct" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" }, sparkle: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Hamburger Rolls or Hot Dog Buns, 8 ct — weekly ad, ends Dec 2" }, target: { p: 1.69, t: "shelf", v: "2026-11-29", size: "8 ct / 11 oz", note: "Market Pantry™ Hamburger Buns - 11oz/8ct, 8 ct / 11 oz" } },
    bagels: { gianteagle: { p: 2.99, t: "online", v: "2026-12-06", note: "Giant Eagle plain bagels, 6 ct — 2 for $5.50" }, sparkle: { p: 1.79, t: "shelf", v: "2026-12-02", note: "Hillandale Farms Bagels, 6 ct (plain incl. in assorted) — Sparkle weekly ad, Dec 3–9" } },
    rice: { gianteagle: { p: 3.99, t: "online", v: "2026-12-06", note: "Giant Eagle long grain white, 5 lb" }, walmart: { p: 3.52, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Great Value Long Grain Enriched Rice, 5 lbs, 5 lb" }, meijer: { p: 7.39, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Mahatma Authentic Aromatic Thai Jasmine White Rice 5 lb, 5 lb" }, aldi: { p: 3.99, t: "shelf", v: "2026-11-30", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb $3.99 — Aldi (API.SH); 3 lb long grain $2.65" }, target: { p: 3.79, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Good & Gather™ Enriched Long Grain White Rice - 5lbs, 5 lb" } },
    spaghetti: { gianteagle: { p: 1.49, t: "online", v: "2026-12-06", note: "Giant Eagle spaghetti, 16 oz" }, walmart: { p: 1.36, t: "shelf", v: "2026-11-29", size: "1 lb (16 oz)", note: "Great Value Spaghetti, 16 oz, 1 lb (16 oz)" }, meijer: { p: 1.29, t: "shelf", v: "2026-11-29", size: "16 oz (1 lb)", note: "Meijer Spaghetti Pasta, 16 oz, 16 oz (1 lb)" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" }, sams: { p: 1.17, t: "member", v: "2026-11-29", note: "Barilla Pasta Thin Spaghetti 1 lb., 6 pk., 1 lb. boxes, 6 pk. — 6-pack $7.02 — Instant Savings" }, target: { p: 1.39, t: "shelf", v: "2026-11-29", size: "16 oz (1 lb)", note: "Good & Gather™ Pot-Size Spaghetti - 16oz, 16 oz (1 lb)" } },
    blackbeans: { gianteagle: { p: 1.05, t: "online", v: "2026-12-06", note: "Giant Eagle 15.5 oz can $1.09, normalized to 15 oz; Bush's 15 oz $1.79" }, walmart: { p: 0.92, t: "shelf", v: "2026-11-29", note: "Great Value Black Beans, 15 oz, 15 oz can" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", size: "15 oz", note: "Meijer Reduced Sodium Black Beans, 15 oz, 15 oz" }, aldi: { p: 0.85, t: "shelf", v: "2026-11-30", note: "ALDI Black Beans, 15 oz — Aldi (API.SH)" }, sams: { p: 1.12, t: "member", v: "2026-11-29", note: "Bush's Black Beans 15 oz., 6 pk., 15 oz. cans, 6 pk. — 6-pack $6.74" }, target: { p: 0.99, t: "shelf", v: "2026-11-29", size: "15.5 oz can", note: "Good & Gather™ Low Sodium Black Beans - 15.5oz, 15.5 oz can" }, marcs: { p: 1.25, t: "shelf", v: "2026-12-01", note: "Ortega Black Beans 15 oz, 4/$5 — weekly ad, Dec 2–8" } },
    tuna: { gianteagle: { p: 1.09, t: "online", v: "2026-12-06", note: "Giant Eagle chunk light in water, 5 oz" }, walmart: { p: 0.96, t: "shelf", v: "2026-11-29", note: "Great Value Chunk Light Tuna in Water, 5 oz, 5 oz can" }, meijer: { p: 0.99, t: "shelf", v: "2026-11-29", note: "Meijer Chunk Light Tuna In Water Low Sodium, 5 oz, 5 oz can" }, aldi: { p: 0.95, t: "shelf", v: "2026-11-30", note: "Northern Catch Chunk Light Tuna in Water, 5 oz — Aldi (API.SH)" }, sparkle: { p: 0.99, t: "shelf", v: "2026-12-02", note: "StarKist Chunk Light Tuna, 5 oz — Sparkle weekly ad, Dec 3–9" }, sams: { p: 0.92, t: "member", v: "2026-11-29", note: "StarKist Chunk Light Tuna in Water, 5 oz., 12 pk., 5 oz. cans, 12 pk. — 12-pack $10.98" }, target: { p: 1.19, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Chunk Light Tuna in Water - 5oz, 5 oz can" } },
    peanutbutter: { gianteagle: { p: 2.19, t: "online", v: "2026-12-06", note: "Giant Eagle creamy, 16 oz" }, walmart: { p: 2.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value Creamy Peanut Butter 16oz (sponsored), 16 oz" }, meijer: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Meijer Creamy Peanut Butter, 16 oz, 16 oz" }, aldi: { p: 1.49, t: "shelf", v: "2026-11-30", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz — Aldi (API.SH); 18 oz $1.59" }, target: { p: 2.29, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Good & Gather™ Creamy Peanut Butter - 16oz, 16 oz — Sponsored" } },
    cheerios: { sparkle: { p: 2.5, t: "shelf", v: "2026-12-02", note: "General Mills Cereal incl. Cheerios 10.8 oz, 2/$5 — Sparkle weekly ad, Dec 3–9" } },
    sugar: { gianteagle: { p: 3.49, t: "online", v: "2026-12-06", note: "Giant Eagle granulated, 4 lb — sale (reg $3.99)" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Great Value Pure Granulated Sugar, 4 lbs, 4 lb" }, meijer: { p: 2.89, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Meijer Granulated Sugar, 4 lbs, 4 lb — Save $0.30" }, aldi: { p: 2.79, t: "shelf", v: "2026-11-30", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" }, target: { p: 3.19, t: "shelf", v: "2026-11-29", size: "4 lb", note: "Good & Gather™ Granulated Sugar - 4lbs, 4 lb" }, marcs: { p: 3.0, t: "shelf", v: "2026-12-09", note: "Domino Sugar 4 lb, 2/$6 — weekly ad, Dec 9–15" } },
    flour: { gianteagle: { p: 2.69, t: "online", v: "2026-12-06", note: "Giant Eagle all-purpose, 5 lb — sale (reg $2.99)" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Great Value All-Purpose Enriched Bleached Wheat Flour, 5 lb Bag (sponsored), 5 lb — Rollback" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Meijer All-Purpose Bleached Flour, 5 lbs, 5 lb — Save $0.60" }, aldi: { p: 1.85, t: "shelf", v: "2026-11-30", note: "Baker's Corner All Purpose Flour, 5 lb — was $1.95 — Aldi (API.SH)" }, target: { p: 2.69, t: "shelf", v: "2026-11-29", size: "5 lb", note: "Good & Gather™ Unbleached All Purpose Flour - 5lbs, 5 lb — Sponsored" }, marcs: { p: 2.0, t: "shelf", v: "2026-12-01", note: "Gold Medal All Purpose Flour 5 lb, 2/$4 — 4-day deal Dec 3–6 — weekly ad, Dec 2–8" } },
    dicedtomatoes: { gianteagle: { p: 1.09, t: "online", v: "2026-12-06", note: "Giant Eagle diced tomatoes, 14.5 oz — 5 for $5" }, sparkle: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Dei Fratelli Petite Diced Tomatoes, 14.5 oz — Sparkle weekly ad, Dec 3–9" } },
    pastasauce: { gianteagle: { p: 1.79, t: "online", v: "2026-12-06", note: "Giant Eagle marinara, 24 oz" }, sparkle: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Del Grosso Marinara Pasta Sauce, 24 oz — Sparkle weekly ad, Dec 3–9" }, marcs: { p: 1.67, t: "shelf", v: "2026-12-09", note: "Del Grosso Pasta Sauce 24 oz, 3/$5 — weekly ad, Dec 9–15" } },
    ketchup: { gianteagle: { p: 2.09, t: "online", v: "2026-12-06", note: "Giant Eagle ketchup, 20 oz; Heinz 20 oz $4.49 sale" }, sparkle: { p: 3.15, t: "shelf", v: "2026-12-02", note: "Heinz Ketchup, 38 oz $5.99 — Sparkle weekly ad, Dec 3–9" }, marcs: { p: 1.5, t: "shelf", v: "2026-12-09", note: "Hunt's Ketchup 20 oz, 2/$3 — weekly ad, Dec 9–15" } },
    frozenpizza: { gianteagle: { p: 4.99, t: "member", v: "2026-12-06", note: "DiGiorno Rising Crust, 1 pizza — weekly ad Dec 3–9" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", size: "18.56 oz (1 pizza)", note: "Tony's Pepperoni Pizzeria Style Crust Frozen Pizza, 18.56 oz (1 pizza)" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", size: "10.2 oz", note: "Totino's Party Pizza, Pepperoni, Frozen Pizza, Game Day Football Snacks, 10.2 oz" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" }, sparkle: { p: 4.99, t: "shelf", v: "2026-11-29", note: "DiGiorno Pizza, assorted, 14.1-29.3 oz — weekly ad, ends Dec 2" }, target: { p: 3.89, t: "shelf", v: "2026-11-29", size: "1 pizza / 14.3 oz", note: "Jack's Original Thin Crust Pepperoni Frozen Pizza - 14.3oz, 1 pizza / 14.3 oz" }, marcs: { p: 3.99, t: "shelf", v: "2026-12-09", note: "DiGiorno Frozen Pizza 15.3–29.3 oz — weekly ad, Dec 9–15" } },
    icecream: { gianteagle: { p: 3.79, t: "online", v: "2026-12-06", note: "Giant Eagle vanilla, 48 oz" }, sparkle: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Breyers Homemade Vanilla Ice Cream, 48 oz — Sparkle weekly ad, Dec 3–9" } },
    water24: { gianteagle: { p: 2.86, t: "member", v: "2026-12-06", note: "Giant Eagle purified water 24-pack $4.29 — Buy 2 Get 1 Free, weekly ad Dec 3–9" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "24 x 16.9 fl oz", note: "Great Value Purified Drinking Water, 16.9 fl oz, 24 Count, 24 x 16.9 fl oz" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", size: "24 x 16.9 oz", note: "Meijer Purified Drinking Water Bottles 24-Pack, 16.9 oz, 24 x 16.9 oz — Save $0.50" }, aldi: { p: 3.19, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Water, 24 pack — Aldi (API.SH)" }, target: { p: 4.19, t: "shelf", v: "2026-11-29", size: "24 × 16.9 fl oz", note: "Good & Gather™ Purified Drinking Water - 24pk/16.9 fl oz Bottles, 24 × 16.9 fl oz" }, marcs: { p: 3.5, t: "shelf", v: "2026-12-01", note: "Niagara Purified Drinking Water .5L 24 pk, 2/$7 — weekly ad, Dec 2–8" } },
    watergal: { gianteagle: { p: 1.79, t: "online", v: "2026-12-06", note: "Giant Eagle spring water, 1 gal" }, walmart: { p: 1.47, t: "shelf", v: "2026-11-29", note: "Great Value Purified Drinking Water, PET 1 Gallon bottle, 1 gal" }, meijer: { p: 1.49, t: "shelf", v: "2026-11-29", size: "128 oz (1 gal)", note: "Meijer Purified Drinking Water Gallon, 128 oz, 128 oz (1 gal)" }, aldi: { p: 1.35, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" }, sams: { p: 0.98, t: "member", v: "2026-11-29", note: "Member's Mark Purified Water, 1 gal., 6 pk., 1 gal., 6 pk. — 6-pack $5.88" }, target: { p: 1.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Purified Water - 128 fl oz (1 gal), 1 gal" } },
    oj: { walmart: { p: 4.27, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Great Value 100% Orange Juice from Concentrate, No Pulp, 64 fl oz (sponsored), 64 fl oz" }, aldi: { p: 3.75, t: "shelf", v: "2026-11-30", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" }, target: { p: 4.59, t: "shelf", v: "2026-11-29", size: "64 fl oz", note: "Good & Gather™ Pulp Free 100% Orange Juice From Concentrate w/ Calcium & Vitamin D - 64 fl oz, 64 fl oz" } },
    porkshoulder: { gianteagle: { p: 2.99, t: "member", v: "2026-12-06", note: "Bone-in pork butt roast, per lb — weekly ad Dec 3–9" }, walmart: { p: 1.84, t: "shelf", v: "2026-11-29", note: "Tyson All Natural, Fresh Pork Shoulder Butt Roast, Bone in, 6.84 - 8.3 lb (Rollback, sponsored slot), 6.84–8.3 lb — Rollback" }, meijer: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Fresh from Meijer All-Natural Bone-In Pork Shoulder Butt, Approx. 7 lb (pkg) — Save $1.00 /lb" }, aldi: { p: 2.99, t: "shelf", v: "2026-11-30", note: "USDA Premium Bone-In Butt Pork Shoulder Steak, $2.99/lb — Aldi (API.SH); boneless half butt $2.99/lb" }, sparkle: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Boston Style Pork Butt Roast, per lb — Sparkle weekly ad, Dec 3–9" }, sams: { p: 2.48, t: "member", v: "2026-11-29", note: "Member's Mark Bone In Pork Boston Butt, Vacuum Pack, priced per pound, per pound" } },
    salmon: { gianteagle: { p: 4.06, t: "online", v: "2026-12-06", note: "Farmed Atlantic salmon $12.99/lb sale, normalized to 5 oz; no 5 oz portion sold" }, aldi: { p: 2.81, t: "shelf", v: "2026-11-30", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" } },
    shrimp: { gianteagle: { p: 7.99, t: "online", v: "2026-12-06", note: "Seamazz raw tail-on, 2 lb bag $15.98 sale ($7.99/lb)" }, walmart: { p: 6.58, t: "shelf", v: "2026-11-29", note: "Ecuagold Frozen Raw Shrimp Head-on, 1.5 lb (14-23 Count per lb) (Rollback), 1.5 lb (14–23/lb) — Rollback" }, meijer: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Meijer Raw Shrimp, Peeled & Deveined, Tail-Off, 61-70 per lb, 32oz, 32 oz (2 lb)" }, aldi: { p: 9.49, t: "shelf", v: "2026-11-30", note: "Peeled, Deveined & Tail-Off Raw Shrimp, $9.49/lb — Aldi (API.SH); EZ Peel 12 oz $6.29 ($8.39/lb); Extra Jumbo Raw 32 oz $13.99 ($6.99/lb)" }, sams: { p: 5.99, t: "member", v: "2026-11-29", note: "Member's Mark Farm Raised Jumbo Raw EZ Peel Shrimp, Frozen, 21-30 ct. per pound, 3 lbs., 3 lbs." }, target: { p: 8.49, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Large Tail Off Peeled & Deveined Raw Shrimp - Frozen - 41-50ct per lb/16oz, 1 lb (16 oz)" } },
    tilapia: { gianteagle: { p: 8.99, t: "online", v: "2026-12-06", note: "Farmed fillet, sale $8.99/lb (reg $9.99/lb)" }, walmart: { p: 4.43, t: "shelf", v: "2026-11-29", note: "Great Value Frozen Tilapia Skinless & Boneless Fillets, 2 lb Bag, 2 lb" }, meijer: { p: 5, t: "shelf", v: "2026-11-29", note: "Meijer Tilapia Fillets, 2 lb, 2 lb" }, aldi: { p: 4.43, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH); fresh fillets $6.79/lb" }, sams: { p: 4.21, t: "member", v: "2026-11-29", note: "Member's Mark Farm Raised Skinless and Boneless Tilapia Fillet Portions, Frozen, 3 lbs., 3 lbs." }, target: { p: 6.66, t: "shelf", v: "2026-11-29", note: "Good & Gather™ Tilapia Skinless Fillets - Frozen - 24oz, 24 oz (1.5 lb) — Sponsored" } },
    saladkits: { gianteagle: { p: 3.49, t: "online", v: "2026-12-06", note: "Taylor Farms Sunflower Crunch chopped kit, 12.85 oz" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "1 kit, 12 oz", note: "Taylor Farms Sweet Kale Chopped Salad Kit, 12 oz Bag, Fresh, 1 kit, 12 oz" }, meijer: { p: 4.79, t: "shelf", v: "2026-11-29", size: "11.15 oz", note: "Taylor Farms Caesar Chopped Salad Kit, 11.15 oz, 11.15 oz" } },
    sausage: { gianteagle: { p: 7.99, t: "online", v: "2026-12-06", note: "Johnsonville Original Brats, 19 oz" }, walmart: { p: 1.38, t: "shelf", v: "2026-11-29", note: "Johnsonville Brats Original Pork Bratwurst Links, 19 oz (5 Count) Refrigerated, 19 oz (5 ct) — 5-pack $6.92" }, meijer: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Pork Sausage, 19 oz, 19 oz" }, aldi: { p: 5.45, t: "shelf", v: "2026-11-30", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" }, target: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Johnsonville Mild Italian Fresh Sausage Links - 19oz/5ct, 19 oz — Buy 2 for $10 Johnsonville sausages & bratwurst" } },
    tostitos: { gianteagle: { p: 2.5, t: "member", v: "2026-12-06", note: "Hint of Lime, 11 oz — Buy 4 for $10, weekly ad Dec 3–9 (reg $5.79)" }, walmart: { p: 4.34, t: "shelf", v: "2026-11-29", note: "Tostitos Tortilla Chips Hint of Lime, 11 oz (sponsored slot), 11 oz" }, meijer: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Tostitos Hint Of Lime Flavored Tortilla Chips, 11 oz, 11 oz" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "17 oz", note: "Tostitos Hint of Lime Bite Size Rounds, 17 oz — Aldi (API.SH)" }, target: { p: 4.59, t: "shelf", v: "2026-11-29", note: "Tostitos Hint Of Lime Tortilla Chips - 11oz, 11 oz — Buy 2 for $8 Tostitos and Lay's chips and dips" } },
    cheetos: { gianteagle: { p: 5.69, t: "online", v: "2026-12-06", note: "Flamin' Hot Crunchy, 8.5 oz" }, meijer: { p: 2, t: "shelf", v: "2026-11-29", note: "Cheetos Flamin' Hot Crunchy Cereal Snack, 8.5 oz, 8.5 oz" }, aldi: { p: 5.94, t: "shelf", v: "2026-11-30", size: "15 oz", note: "Cheetos Flamin' Hot Crunchy, 15 oz — Aldi (API.SH)" }, target: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Cheetos Crunchy Flamin Hot - 8.5oz, 8.5 oz — Buy 2 for $8 Cheetos snacks" } },
    ruffles: { walmart: { p: 3.47, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt Potato Chips, 6 oz, 6 oz" } },
    bricecream: { meijer: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Baskin Robbins Ice Cream, Vanilla, 14 oz, 14 oz" } },
    apples: { gianteagle: { p: 1, t: "member", v: "2026-12-06", note: "Gala apples, per lb — weekly ad Dec 3–9" } },
    gatorade: { marcs: { p: 1.0, t: "shelf", v: "2026-12-09", note: "Gatorade Thirst Quencher 28 oz, 5/$5, limit 10 — weekly ad, Dec 9–15" } },
    oats: { marcs: { p: 4.99, t: "shelf", v: "2026-12-09", note: "Quaker Oats 42 oz — weekly ad, Dec 9–15" } },
    maccheese: { marcs: { p: 1.49, t: "shelf", v: "2026-12-09", note: "Kraft Mac & Cheese 7.25 oz — weekly ad, Dec 9–15" } },
    popcorn: { marcs: { p: 3.49, t: "shelf", v: "2026-12-09", note: "Act II Microwave Popcorn 6 ct — weekly ad, Dec 9–15" } },
    mayo: { marcs: { p: 4.99, t: "shelf", v: "2026-12-09", note: "Duke's Mayonnaise 30 oz — weekly ad, Dec 9–15" } },
    ramen: { marcs: { p: 0.33, t: "shelf", v: "2026-12-09", note: "Maruchan Ramen 3 oz, 3/$1 — weekly ad, Dec 9–15" } },
    soysauce: { marcs: { p: 2.99, t: "shelf", v: "2026-12-09", note: "Kikkoman Soy Sauce 15 oz — weekly ad, Dec 9–15" } },
    ranch: { marcs: { p: 3.99, t: "shelf", v: "2026-12-09", note: "Hidden Valley Ranch Dressing 16 oz — weekly ad, Dec 9–15" } },
    cookspray: { marcs: { p: 3.0, t: "shelf", v: "2026-12-09", note: "Pam No-Stick Spray 6 oz, 2/$6 — weekly ad, Dec 9–15" } },
    oranges: { marcs: { p: 1.0, t: "shelf", v: "2026-12-09", note: "Oranges 4 lb bag $3.99 — $1.00/lb — weekly ad, Dec 9–15" } },
    creamcheese: { marcs: { p: 1.99, t: "shelf", v: "2026-12-09", note: "Essential Everyday Cream Cheese 8 oz block — weekly ad, Dec 9–15" } },
    haagendazs: { marcs: { p: 3.95, t: "shelf", v: "2026-12-09", note: "Häagen-Dazs Ice Cream 14 oz — weekly ad, Dec 9–15" } },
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
      itemId: "sugar", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sugar, 4 lb bag — $2.50 each (2/$5)",
      titleEs: "Azúcar, bolsa de 4 lb — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Pioneer sugar, 4 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Azúcar Pioneer, bolsa de 4 lb. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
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
      terms: "Marc's weekly ad, Dec 2–8. Pepsi 2 liters or Pure Leaf brewed tea, 64 oz. Limit 8; additional at $3.99. 4-day deal, Dec 3\u20136 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pepsi 2 litros o té Pure Leaf, 64 oz. Límite de 8; adicionales a $3.99. Oferta de 4 d\u00edas, solo del 3 al 6 de dic. Termina el 6 de dic.",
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
      terms: "Marc's weekly ad, Dec 2–8. 2 liters, assorted varieties (7-Up, as pictured). Limit 8; additional at $3.49. 4-day deal, Dec 3\u20136 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Botellas de 2 litros, variedad surtida (7-Up, como en la foto). Límite de 8; adicionales a $3.49. Oferta de 4 d\u00edas, solo del 3 al 6 de dic. Termina el 6 de dic.",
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
      terms: "Marc's weekly ad, Dec 2–8. Frito Lay party size, 9.25–18 oz (Doritos, Cheetos, Ruffles, Tostitos, Fritos, Rold Gold, Funyuns or Munchies). 4-day deal, Dec 3\u20136 only. Ends Dec 6.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Frito Lay tamaño fiesta, 9.25–18 oz (Doritos, Cheetos, Ruffles, Tostitos, Fritos, Rold Gold, Funyuns o Munchies). Oferta de 4 d\u00edas, solo del 3 al 6 de dic. Termina el 6 de dic.",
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
      itemId: "filippo", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Filippo Berio Olive Oil, 16.9 oz — $6.99",
      titleEs: "Aceite de oliva Filippo Berio, 16.9 oz — $6.99",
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
      terms: "Marc's weekly ad, Dec 2–8. Marie Callender’s bowls, 11.8–13 oz, or chicken pot pie. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Marie Callender’s Bowls, 11.8–13 oz, o pay de pollo. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "banquetpotpies", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Banquet Pot Pies — $1.50 each (2/$3)",
      titleEs: "Pays Banquet — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2–8. Banquet pot pies. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pays Banquet. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "tysonstuffed", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tyson Stuffed Chicken Breasts — $3.99",
      titleEs: "Pechugas de pollo rellenas Tyson — $3.99",
      terms: "Marc's weekly ad, Dec 2–8. Tyson stuffed chicken breasts. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pechugas de pollo rellenas Tyson. Termina el 8 de dic.",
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
      itemId: "tuttorosso28", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tuttorosso Tomatoes or Tomato Sauce, 28 oz — $1.67 each (3/$5)",
      titleEs: "Tomates o salsa de tomate Tuttorosso, 28 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 2–8. Tuttorosso tomatoes or tomato sauce, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Tomates o salsa de tomate Tuttorosso, 28 oz. Termina el 8 de dic.",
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
      title: "Kretschmar Spicy Pineapple or Spiral Recipe Ham — $6.99/lb",
      titleEs: "Jamón Kretschmar, piña picante o receta espiral — $6.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Kretschmar spicy pineapple or spiral recipe ham, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Jamón Kretschmar, piña picante o receta espiral, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "greatlakescheddarlb", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Great Lakes Mild Cheddar Cheese — $5.99/lb",
      titleEs: "Queso cheddar suave Great Lakes — $5.99/lb",
      terms: "Marc's weekly ad, Dec 2–8. Great Lakes mild cheddar cheese, per lb. (Deli cheddar — not the shredded bag on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Queso cheddar suave Great Lakes, por libra. (Queso de deli, no la bolsa rallada de la lista de precios.) Termina el 8 de dic.",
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
      terms: "Marc's weekly ad, Dec 2–8. De Cecco wheat pasta. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2–8 de dic. Pasta de trigo De Cecco. Termina el 8 de dic.",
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
      itemId: "daisy", storeId: "marcs", price: 1.50, was: null,
      type: "shelf", dealType: "weekly",
      title: "Daisy Brand Sour Cream, 8 oz \u2014 $1.50 each (2/$3)",
      titleEs: "Crema agria Daisy, 8 oz \u2014 $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 2\u20138. Daisy Brand sour cream, original or light, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Marc's, 2\u20138 de dic. Crema agria Daisy, original o light, 8 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-05:00", verified: "2026-12-01"
    },
    {
      itemId: "ribeye", storeId: "sparkle", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ribeye steak — $8.99/lb",
      titleEs: "Bistec ribeye — $8.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. USDA Inspected ribeye steak. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bistec ribeye inspeccionado por USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "lettuce", storeId: "sparkle", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Iceberg lettuce — $1.99 each",
      titleEs: "Lechuga iceberg — $1.99 c/u",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh iceberg head lettuce. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Lechuga iceberg fresca. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "porkshoulder", storeId: "sparkle", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork butt roast — $1.99/lb",
      titleEs: "Paleta de cerdo para asar — $1.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Boston Style Pork Butt Roast, USDA Inspected 'All Natural' pork. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Paleta de cerdo estilo Boston, cerdo 'All Natural' inspeccionado por USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "wholechicken", storeId: "sparkle", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole chicken fryer — $1.49/lb",
      titleEs: "Pollo entero — $1.49/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Whole Chicken Fryer, USDA Grade A. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pollo entero grado A de USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "butter", storeId: "sparkle", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butter, 1 lb — $2.49",
      titleEs: "Mantequilla, 1 lb — $2.49",
      terms: "Sparkle weekly ad, Dec 3–9. Hillandale Farms Butter, salted or unsalted, 1 lb quarters. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Mantequilla Hillandale Farms, con o sin sal, 1 lb en cuartos. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "mozzshred", storeId: "sparkle", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Shredded mozzarella, 8 oz — $1.79",
      titleEs: "Queso mozzarella rallado, 8 oz — $1.79",
      terms: "Sparkle weekly ad, Dec 3–9. Hillandale Farms Shredded Cheese, assorted variety, 8 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Queso rallado Hillandale Farms, variedad surtida, 8 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "cheddar", storeId: "sparkle", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Shredded cheddar, 8 oz — $1.79",
      titleEs: "Queso cheddar rallado, 8 oz — $1.79",
      terms: "Sparkle weekly ad, Dec 3–9. Hillandale Farms Shredded Mild Cheddar, 8 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Queso cheddar suave rallado Hillandale Farms, 8 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "pastasauce", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pasta sauce, 24 oz — 99¢",
      titleEs: "Salsa para pasta, 24 oz — 99¢",
      terms: "Sparkle weekly ad, Dec 3–9. Del Grosso Marinara Pasta Sauce, 24 oz. Also San Giorgio Pasta or Dei Fratelli Tomatoes at 99¢. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Salsa marinara para pasta Del Grosso, 24 oz. También pasta San Giorgio o tomates Dei Fratelli a 99¢. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "dicedtomatoes", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Diced tomatoes, 14.5 oz — 99¢",
      titleEs: "Tomates en cubos, 14.5 oz — 99¢",
      terms: "Sparkle weekly ad, Dec 3–9. Dei Fratelli Petite Diced Tomatoes, 14.5 oz. Also San Giorgio Pasta or Del Grosso Pasta Sauce at 99¢. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Tomates en cubos pequeños Dei Fratelli, 14.5 oz. También pasta San Giorgio o salsa Del Grosso a 99¢. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "cheerios", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheerios, 10.8 oz — $2.50 each (2/$5)",
      titleEs: "Cheerios, 10.8 oz — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. General Mills Cereal, assorted variety, 8.9–12.3 oz, 2/$5. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Cereal General Mills, variedad surtida, 8.9–12.3 oz, 2/$5. Termina el 9 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "carrots", storeId: "sparkle", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Baby carrots, 1 lb bag — $1.50 each (2/$3)",
      titleEs: "Zanahorias bebé, bolsa de 1 lb — $1.50 c/u (2/$3)",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh Shortcuts Carrots, 1 lb bag. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Zanahorias frescas Shortcuts, bolsa de 1 lb. Termina el 9 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "onions", storeId: "sparkle", price: 0.76, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yellow onions — 76¢/lb (3 lb bag $2.29)",
      titleEs: "Cebollas amarillas — 76¢/lb (bolsa de 3 lb $2.29)",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh All Purpose Yellow Onions, 3 lb bag $2.29. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Cebollas amarillas frescas, bolsa de 3 lb $2.29. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "potatoes", storeId: "sparkle", price: 0.6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Russet potatoes — 60¢/lb (5 lb bag $2.99)",
      titleEs: "Papas russet — 60¢/lb (bolsa de 5 lb $2.99)",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh All Purpose Idaho Potatoes, 5 lb bag $2.99. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Papas Idaho frescas, bolsa de 5 lb $2.99. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "grapes", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Grapes — $2.99/lb",
      titleEs: "Uvas — $2.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh, seedless red or green grapes. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Uvas frescas sin semilla, rojas o verdes. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "mushrooms", storeId: "sparkle", price: 2, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mushrooms, 8 oz — $2.00 each (2/$4)",
      titleEs: "Champiñones, 8 oz — $2.00 c/u (2/$4)",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh mushrooms, whole or sliced, 8 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Champiñones frescos, enteros o rebanados, 8 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "cucumbers", storeId: "sparkle", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cucumbers — $1.50 each (2/$3)",
      titleEs: "Pepinos — $1.50 c/u (2/$3)",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh, seedless cucumbers. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pepinos frescos sin semilla. Termina el 9 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "deliham", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sliced deli ham — $4.99/lb",
      titleEs: "Jamón rebanado — $4.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Deli Fresh! Glen Rock Ham, assorted varieties. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Jamón Glen Rock, variedades surtidas. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "tuna", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Canned tuna, 5 oz — 99¢",
      titleEs: "Atún enlatado, 5 oz — 99¢",
      terms: "Sparkle weekly ad, Dec 3–9. StarKist Chunk Light Tuna, in oil or water or 25% less sodium, 5 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Atún StarKist Chunk Light, en aceite o agua o 25% menos sodio, 5 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "ketchup", storeId: "sparkle", price: 3.15, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ketchup, 20 oz — $3.15",
      titleEs: "Kétchup, 20 oz — $3.15",
      terms: "Sparkle weekly ad, Dec 3–9. Heinz Ketchup, 38 oz $5.99. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Kétchup Heinz, 38 oz $5.99. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "bagels", storeId: "sparkle", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bagels, 6 ct — $1.79",
      titleEs: "Bagels, 6 uds. — $1.79",
      terms: "Sparkle weekly ad, Dec 3–9. Hillandale Farms Bagels, assorted variety incl. plain, 6 ct. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bagels Hillandale Farms, variedad surtida incl. natural, 6 uds. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "icecream", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vanilla ice cream, 48 oz — $4.99",
      titleEs: "Helado de vainilla, 48 oz — $4.99",
      terms: "Sparkle weekly ad, Dec 3–9. Breyers Ice Cream, assorted variety incl. Homemade Vanilla, 48 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Helado Breyers, variedad surtida incl. vainilla casera, 48 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "clementines", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Clementines, 3 lb bag — $2.99",
      titleEs: "Clementinas, bolsa de 3 lb — $2.99",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh, sweet clementines, 3 lb bag. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Clementinas frescas y dulces, bolsa de 3 lb. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "toproundroast", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Top round roast — $4.99/lb",
      titleEs: "Asado de round — $4.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Boneless Top Round Roast, USDA Choice Beef Round. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Asado de round sin hueso, res Choice de USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "westernporkribs", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Western style pork ribs, bone-in — $2.99/lb",
      titleEs: "Costillas de cerdo estilo western, con hueso — $2.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Bone In Western Style Pork Ribs, USDA Inspected 'All Natural' pork. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Costillas de cerdo con hueso estilo western, cerdo 'All Natural' inspeccionado por USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "porksteak", storeId: "sparkle", price: 2.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork steak — $2.29/lb",
      titleEs: "Bistec de cerdo — $2.29/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Pork Steak, USDA Inspected All Natural pork. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bistec de cerdo, cerdo All Natural inspeccionado por USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "italiansausage", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Italian sausage, bulk — $3.99/lb",
      titleEs: "Salchicha italiana a granel — $3.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh, store made, rope style Italian sausage or bulk sausage, hot or mild. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Salchicha italiana fresca hecha en tienda, estilo cuerda o a granel, picante o suave. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "friedchicken8pc", storeId: "sparkle", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fried chicken, 8 piece — $9.99/pkg",
      titleEs: "Pollo frito, 8 piezas — $9.99/paq.",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh, hand breaded in store, fully cooked 8 piece fried chicken. Available 11 AM–6 PM, hot or cold. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pollo frito de 8 piezas, recién empanizado en tienda, totalmente cocido. Disponible 11 AM–6 PM, caliente o frío. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "chocchunkcookies", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chocolate chunk cookies, 12 ct — $3.99",
      titleEs: "Galletas con trozos de chocolate, 12 uds. — $3.99",
      terms: "Sparkle weekly ad, Dec 3–9. Premium Chocolate Chunk Cookies, 12 ct, bakery. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Galletas premium con trozos de chocolate, 12 uds., panadería. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "foodclubbroth", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club broth, 32 oz — 99¢",
      titleEs: "Caldo Food Club, 32 oz — 99¢",
      terms: "Sparkle weekly ad, Dec 3–9. Food Club Broth, assorted variety, 32 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Caldo Food Club, variedad surtida, 32 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "sangiorgiopasta99c", storeId: "sparkle", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "San Giorgio pasta, 16 oz — 99¢",
      titleEs: "Pasta San Giorgio, 16 oz — 99¢",
      terms: "Sparkle weekly ad, Dec 3–9. San Giorgio Pasta, assorted variety, 16 oz. Also Del Grosso Pasta Sauce or Dei Fratelli Tomatoes at 99¢. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pasta San Giorgio, variedad surtida, 16 oz. También salsa Del Grosso o tomates Dei Fratelli a 99¢. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "fioratissue", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fiora bath tissue or paper towels — $4.99",
      titleEs: "Papel higiénico o toallas de papel Fiora — $4.99",
      terms: "Sparkle weekly ad, Dec 3–9. Fiora Bath Tissue, 12 Double Plus Rolls, or Paper Towels, 6 Double Plus Rolls. Non-food. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Papel higiénico Fiora, 12 rollos Double Plus, o toallas de papel, 6 rollos Double Plus. No es comida. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "hostessmultipack", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hostess multi-pack or Donettes — $2.50 each (2/$5)",
      titleEs: "Hostess multi-pack o Donettes — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. Hostess Multi-Pack or Donettes, assorted variety, 8.17–13.58 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Hostess multi-pack o Donettes, variedad surtida, 8.17–13.58 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "breyersicecream", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Breyers ice cream, 48 oz — $4.99",
      titleEs: "Helado Breyers, 48 oz — $4.99",
      terms: "Sparkle weekly ad, Dec 3–9. Breyers Ice Cream, assorted variety, 48 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Helado Breyers, variedad surtida, 48 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "shelledwalnuts", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Shelled walnuts, 16 oz — $4.99",
      titleEs: "Nueces peladas, 16 oz — $4.99",
      terms: "Sparkle weekly ad, Dec 3–9. Shelled Walnuts, 16 oz bag. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Nueces peladas, bolsa de 16 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "broccolicrowns", storeId: "sparkle", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Broccoli crowns — $2.49/lb",
      titleEs: "Coronas de brócoli — $2.49/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Fresh broccoli crowns. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Coronas de brócoli frescas. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "toproundsteaks", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Top round steaks — $5.99/lb",
      titleEs: "Bistecs de round — $5.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. Boneless Top Round Steaks, USDA Choice Beef Round. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bistecs de round sin hueso, res Choice de USDA. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "turkeybacon", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butterball turkey bacon, 12 oz — $3.99",
      titleEs: "Tocino de pavo Butterball, 12 oz — $3.99",
      terms: "Sparkle weekly ad, Dec 3–9. Butterball Turkey Bacon, original or lower sodium, 12 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Tocino de pavo Butterball, original o bajo en sodio, 12 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "turkeysausage", storeId: "sparkle", price: 4.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butterball turkey sausage, 13 oz — $4.29",
      titleEs: "Salchicha de pavo Butterball, 13 oz — $4.29",
      terms: "Sparkle weekly ad, Dec 3–9. Butterball Turkey Sausage or Polska Sausage, 13 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Salchicha de pavo o polska Butterball, 13 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "aquastarshrimp", storeId: "sparkle", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Aquastar breaded butterfly shrimp, 24 oz — $9.99",
      titleEs: "Camarón empanizado Aquastar, 24 oz — $9.99",
      terms: "Sparkle weekly ad, Dec 3–9. Oven Ready, Aquastar Crunchy Breaded Butterfly Shrimp, original or coconut, 24 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Camarón mariposa crujiente empanizado Aquastar, original o coco, 24 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "whitecheddarmac", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "White cheddar mac & cheese — $4.99/lb",
      titleEs: "Macarrones con queso cheddar blanco — $4.99/lb",
      terms: "Sparkle weekly ad, Dec 3–9. White Cheddar Mac & Cheese, hot foods. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Macarrones con queso cheddar blanco, comidas calientes. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "calzones", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Calzones — $5.99 each",
      titleEs: "Calzones — $5.99 c/u",
      terms: "Sparkle weekly ad, Dec 3–9. Calzones, hot foods. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Calzones, comidas calientes. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "sausagerolls", storeId: "sparkle", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sausage rolls, 6 ct — $1.99",
      titleEs: "Rollos de salchicha, 6 uds. — $1.99",
      terms: "Sparkle weekly ad, Dec 3–9. Sausage Rolls, 6 ct, bakery. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Rollos de salchicha, 6 uds., panadería. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "strawberrystrudel", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Strawberry cheese mini strudel, 8 ct — $3.99",
      titleEs: "Mini strudel de queso con fresa, 8 uds. — $3.99",
      terms: "Sparkle weekly ad, Dec 3–9. Strawberry Cheese Mini Strudel, 8 ct, bakery. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Mini strudel de queso con fresa, 8 uds., panadería. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "kelloggscereal", storeId: "sparkle", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg's cereal, 12–20.9 oz — $3.99",
      titleEs: "Cereal Kellogg's, 12–20.9 oz — $3.99",
      terms: "Sparkle weekly ad, Dec 3–9. Kellogg's Cereal, assorted variety, 12–20.9 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Cereal Kellogg's, variedad surtida, 12–20.9 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "dunkincoffee", storeId: "sparkle", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dunkin coffee, 11–12 oz — $8.99",
      titleEs: "Café Dunkin, 11–12 oz — $8.99",
      terms: "Sparkle weekly ad, Dec 3–9. Dunkin Coffee, assorted variety, 11 or 12 oz bag or 10 ct K-Cups. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Café Dunkin, variedad surtida, bolsa de 11 o 12 oz o 10 K-Cups. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "layercake", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepperidge Farm layer cake, 19.6 oz — $5.99",
      titleEs: "Pastel de capas Pepperidge Farm, 19.6 oz — $5.99",
      terms: "Sparkle weekly ad, Dec 3–9. Pepperidge Farm Layer Cake, assorted variety, 19.6 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pastel de capas Pepperidge Farm, variedad surtida, 19.6 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "pillsburycakemix", storeId: "sparkle", price: 2.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pillsbury cake mix, 15.25 oz — $2.19",
      titleEs: "Mezcla para pastel Pillsbury, 15.25 oz — $2.19",
      terms: "Sparkle weekly ad, Dec 3–9. Pillsbury Cake Mix, assorted variety, 15.25 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Mezcla para pastel Pillsbury, variedad surtida, 15.25 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "redroseteabags", storeId: "sparkle", price: 3.39, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Rose tea bags, 48–100 ct — $3.39",
      titleEs: "Bolsitas de té Red Rose, 48–100 uds. — $3.39",
      terms: "Sparkle weekly ad, Dec 3–9. Red Rose Tea Bags, assorted variety, 48–100 ct. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bolsitas de té Red Rose, variedad surtida, 48–100 uds. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "banquetdinners", storeId: "sparkle", price: 2.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Banquet dinners, 10 oz — $2.29",
      titleEs: "Cenas Banquet, 10 oz — $2.29",
      terms: "Sparkle weekly ad, Dec 3–9. Banquet Dinners, assorted variety, 10 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Cenas Banquet, variedad surtida, 10 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "toasterstrudel", storeId: "sparkle", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pillsbury Toaster Strudel, 6 ct — $3.49",
      titleEs: "Toaster Strudel Pillsbury, 6 uds. — $3.49",
      terms: "Sparkle weekly ad, Dec 3–9. Pillsbury Toaster Strudel, assorted variety, 6 ct, or Mini-Cinnis, 4 ct. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Toaster Strudel Pillsbury, variedad surtida, 6 uds., o Mini-Cinnis, 4 uds. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "campbellssoup", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Campbell's condensed soup — $1.67 each (3/$5)",
      titleEs: "Sopa condensada Campbell's — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. Campbell's Condensed Soup, assorted variety, 10.5–11.5 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Sopa condensada Campbell's, variedad surtida, 10.5–11.5 oz. Termina el 9 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "faygo2liter", storeId: "sparkle", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Faygo, 2 liter — $1.50 each (2/$3)",
      titleEs: "Faygo, 2 litros — $1.50 c/u (2/$3)",
      terms: "Sparkle weekly ad, Dec 3–9. Faygo, assorted variety, 2 liter. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Faygo, variedad surtida, 2 litros. Termina el 9 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "bertollivoila", storeId: "sparkle", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bertolli, P.F. Chang's or Birds Eye Voila! — $8.99",
      titleEs: "Bertolli, P.F. Chang's o Birds Eye Voila! — $8.99",
      terms: "Sparkle weekly ad, Dec 3–9. Bertolli, P.F. Chang's or Birds Eye Voila!, assorted variety, 18.2–42 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bertolli, P.F. Chang's o Birds Eye Voila!, variedad surtida, 18.2–42 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "foodclubvegblends", storeId: "sparkle", price: 2, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club vegetable blends, 16 oz — $2.00 each (2/$4)",
      titleEs: "Mezclas de verduras Food Club, 16 oz — $2.00 c/u (2/$4)",
      terms: "Sparkle weekly ad, Dec 3–9. Food Club Vegetable Blends, assorted variety, 16 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Mezclas de verduras Food Club, variedad surtida, 16 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "chefboyardeepasta", storeId: "sparkle", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chef Boyardee pasta — $1.50 each (2/$3)",
      titleEs: "Pasta Chef Boyardee — $1.50 c/u (2/$3)",
      terms: "Sparkle weekly ad, Dec 3–9. Chef Boyardee Pasta, assorted variety, 15 oz can or Micro Bowls 7.5 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pasta Chef Boyardee, variedad surtida, lata de 15 oz o Micro Bowls de 7.5 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "royalreadyrice", storeId: "sparkle", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Royal Ready Rice, 8.5 oz — $1.67 each (3/$5)",
      titleEs: "Arroz listo Royal, 8.5 oz — $1.67 c/u (3/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. Royal Ready Rice, assorted variety, 8.5 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Arroz listo Royal, variedad surtida, 8.5 oz. Termina el 9 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "birdseyeveg", storeId: "sparkle", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Birds Eye vegetables — $3.50 each (2/$7)",
      titleEs: "Verduras Birds Eye — $3.50 c/u (2/$7)",
      terms: "Sparkle weekly ad, Dec 3–9. Birds Eye Vegetables, assorted variety, 6–12 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Verduras Birds Eye, variedad surtida, 6–12 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "seapakseafod", storeId: "sparkle", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "SeaPak seafood, 16–22 oz — $9.99",
      titleEs: "Mariscos SeaPak, 16–22 oz — $9.99",
      terms: "Sparkle weekly ad, Dec 3–9. SeaPak Seafood, assorted variety, 16–22 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Mariscos SeaPak, variedad surtida, 16–22 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "kraftdeluxemac", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Deluxe Mac & Cheese, 9.4–14 oz — $5.99",
      titleEs: "Macarrones con queso Kraft Deluxe, 9.4–14 oz — $5.99",
      terms: "Sparkle weekly ad, Dec 3–9. Kraft Deluxe Mac & Cheese or Velveeta Shells & Cheese, assorted variety, 9.4–14 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Macarrones con queso Kraft Deluxe o Velveeta Shells & Cheese, variedad surtida, 9.4–14 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "foodclubgravy", storeId: "sparkle", price: 1.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Food Club gravy, 12 oz — $1.89",
      titleEs: "Salsa gravy Food Club, 12 oz — $1.89",
      terms: "Sparkle weekly ad, Dec 3–9. Food Club Gravy, assorted variety, 12 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Salsa gravy Food Club, variedad surtida, 12 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "hotpockets", storeId: "sparkle", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hot Pockets, 4 ct — $4.99",
      titleEs: "Hot Pockets, 4 uds. — $4.99",
      terms: "Sparkle weekly ad, Dec 3–9. Hot Pockets, assorted variety, 4 ct. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Hot Pockets, variedad surtida, 4 uds. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "heftysliderbags", storeId: "sparkle", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hefty slider bags — $2.50 each (2/$5)",
      titleEs: "Bolsas Hefty con cierre — $2.50 c/u (2/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. Hefty Slider Bags, assorted variety, 15 or 20 ct. Non-food. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Bolsas Hefty con cierre, variedad surtida, 15 o 20 uds. No es comida. Termina el 9 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "kleenextissue", storeId: "sparkle", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kleenex facial tissue, 3 or 4 pack — $7.99",
      titleEs: "Pañuelos Kleenex, paquete de 3 o 4 — $7.99",
      terms: "Sparkle weekly ad, Dec 3–9. Kleenex Facial Tissue, assorted variety, 3 or 4 pack. Non-food. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pañuelos Kleenex, variedad surtida, paquete de 3 o 4. No es comida. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "cookedperfectmeatballs", storeId: "sparkle", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cooked Perfect meatballs, 18–28 oz — $7.99",
      titleEs: "Albóndigas Cooked Perfect, 18–28 oz — $7.99",
      terms: "Sparkle weekly ad, Dec 3–9. Cooked Perfect Meatballs, assorted variety, 18–28 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Albóndigas Cooked Perfect, variedad surtida, 18–28 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "pringles", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pringles, 6.84 or 7.16 oz — $2.99",
      titleEs: "Pringles, 6.84 o 7.16 oz — $2.99",
      terms: "Sparkle weekly ad, Dec 3–9. Pringles, assorted variety, 6.84 or 7.16 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pringles, variedad surtida, 6.84 o 7.16 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "littledebbie", storeId: "sparkle", price: 3, was: null,
      type: "shelf", dealType: "weekly",
      title: "Little Debbie snacks — $3.00 each (2/$6)",
      titleEs: "Snacks Little Debbie — $3.00 c/u (2/$6)",
      terms: "Sparkle weekly ad, Dec 3–9. Little Debbie Snacks, assorted variety, 9.47–16.2 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Snacks Little Debbie, variedad surtida, 9.47–16.2 oz. Termina el 9 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "slimjim", storeId: "sparkle", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Slim Jim, 0.97 oz — $1.25 each (4/$5)",
      titleEs: "Slim Jim, 0.97 oz — $1.25 c/u (4/$5)",
      terms: "Sparkle weekly ad, Dec 3–9. Slim Jim, original or mild, 0.97 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Slim Jim, original o suave, 0.97 oz. Termina el 9 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "poptarts", storeId: "sparkle", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg's Pop-Tarts, 12 ct — $3.79",
      titleEs: "Pop-Tarts Kellogg's, 12 uds. — $3.79",
      terms: "Sparkle weekly ad, Dec 3–9. Kellogg's Pop-Tarts, assorted variety, 12 ct. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Pop-Tarts Kellogg's, variedad surtida, 12 uds. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "unitedmilk96oz", storeId: "sparkle", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "United Dairy milk, 96 oz — $2.99",
      titleEs: "Leche United Dairy, 96 oz — $2.99",
      terms: "Sparkle weekly ad, Dec 3–9. United Dairy Milk, Vitamin D, 2% or 1%, 96 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Leche United Dairy, vitamina D, 2% o 1%, 96 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "unitedeggnog", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "United Dairy egg nog, half gal — $5.99",
      titleEs: "Ponche de huevo United Dairy, medio galón — $5.99",
      terms: "Sparkle weekly ad, Dec 3–9. United Dairy Egg Nog, assorted variety, half gallon. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Ponche de huevo United Dairy, variedad surtida, medio galón. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "cottagecheese", storeId: "sparkle", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "United Dairy cottage cheese, 24 oz — $3.59",
      titleEs: "Requesón United Dairy, 24 oz — $3.59",
      terms: "Sparkle weekly ad, Dec 3–9. United Dairy Cottage Cheese, assorted variety, 24 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Requesón United Dairy, variedad surtida, 24 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "heluvagooddip", storeId: "sparkle", price: 1.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Heluva Good French onion dip, 8 oz — $1.69",
      titleEs: "Dip de cebolla Heluva Good, 8 oz — $1.69",
      terms: "Sparkle weekly ad, Dec 3–9. Heluva Good French Onion Dip, 8 oz. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Dip de cebolla francesa Heluva Good, 8 oz. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "philadelphiacreamcheese", storeId: "sparkle", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kraft Philadelphia cream cheese, 2-pack — $5.99",
      titleEs: "Queso crema Philadelphia Kraft, paquete de 2 — $5.99",
      terms: "Sparkle weekly ad, Dec 3–9. Kraft Philadelphia Cream Cheese, assorted variety, 2 pack. Ends Dec 9.",
      termsEs: "Anuncio semanal de Sparkle, 3–9 de dic. Queso crema Philadelphia Kraft, variedad surtida, paquete de 2. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-02", src: "https://www.sparklemarkets.com/_files/ugd/13e71f_504259d10a494294adc9d83c89036afc.pdf"
    },
    {
      itemId: "coke", storeId: "gianteagle", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola 6-pack bottles — Buy 3 Get 3 Free",
      titleEs: "Coca-Cola paquete de 6 botellas — Compra 3 y llévate 3 gratis",
      terms: "Giant Eagle weekly ad, Dec 3–9. Coca-Cola Products 6 Pack 16.9 oz bottles, mix & match with Pepsi 12-pack cans, Lipton 12-pack, Bubbl'r 6-pack and Dasani 24-pack. Fewer than 6 at regular price. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Coca-Cola paquete de 6 botellas de 16.9 oz, combina con Pepsi paquete de 12 latas, Lipton paquete de 12, Bubbl'r paquete de 6 y Dasani paquete de 24. Menos de 6 al precio regular. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "Buy 3 Get 3 Free", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "bustelo", storeId: "gianteagle", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Café Bustelo coffee, 10 oz — $8.99",
      titleEs: "Café Bustelo, 10 oz — $8.99",
      terms: "Giant Eagle weekly ad, Dec 3–9. Dunkin' or Café Bustelo Coffee, 10 to 12 oz. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Café Dunkin' o Café Bustelo, 10 a 12 oz. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "thighs", storeId: "gianteagle", price: 1.49, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken thighs / drumsticks, bone-in — $1.49/lb",
      titleEs: "Muslos / piernas de pollo con hueso — $1.49/lb",
      terms: "Giant Eagle weekly ad, Dec 3–9. Fresh Chicken Drums or Thighs, bone-in, $1.49/lb. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Piernas o muslos de pollo fresco con hueso, $1.49/lb. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "grapes", storeId: "gianteagle", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Green seedless grapes — $1.99/lb",
      titleEs: "Uvas verdes sin semilla — $1.99/lb",
      terms: "Giant Eagle weekly ad, Dec 3–9. Giant Eagle Premium Green Seedless Grapes, $1.99/lb. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Uvas verdes premium sin semilla Giant Eagle, $1.99/lb. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "cucumbers", storeId: "gianteagle", price: 0.99, was: 1.5,
      type: "member", dealType: "weekly",
      title: "Seeded cucumbers — 99¢ each",
      titleEs: "Pepinos con semilla — 99¢ cada uno",
      terms: "Giant Eagle weekly ad, Dec 3–9. Seeded or Seedless Cucumbers, 99¢ each. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Pepinos con o sin semilla, 99¢ cada uno. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "porkshoulder", storeId: "gianteagle", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pork shoulder butt roast, bone-in — $2.99/lb",
      titleEs: "Paleta de cerdo con hueso — $2.99/lb",
      terms: "Giant Eagle weekly ad, Dec 3–9. Pork Shoulder Butt Roasts, bone-in, $2.99/lb. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Paleta de cerdo con hueso, $2.99/lb. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "water24", storeId: "gianteagle", price: 2.86, was: null,
      type: "member", dealType: "weekly",
      title: "Giant Eagle purified water, 24-pack — Buy 2 Get 1 Free",
      titleEs: "Agua purificada Giant Eagle, paquete de 24 — Compra 2 y llévate 1 gratis",
      terms: "Giant Eagle weekly ad, Dec 3–9. Giant Eagle Purified Water 24 Pack 16.9 oz bottles, $4.29 each, Buy 2 Get 1 Free ($2.86 each when you buy 3). myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Agua purificada Giant Eagle paquete de 24 botellas de 16.9 oz, $4.29 cada uno, compra 2 y llévate 1 gratis ($2.86 cada uno al comprar 3). Tarjeta myPerks. Termina el 9 de dic.",
      qty: "Buy 2 Get 1 Free", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "tostitos", storeId: "gianteagle", price: 2.5, was: 5.79,
      type: "member", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — Buy 4 for $10",
      titleEs: "Tostitos Hint of Lime, 11 oz — Compra 4 por $10",
      terms: "Giant Eagle weekly ad, Dec 3–9. Doritos, Tostitos or Ruffles 7.25 to 14.43 oz, 4 for $10 when you buy 4 ($2.50 each). Tostitos Hint of Lime 11 oz reg $5.79. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Doritos, Tostitos o Ruffles de 7.25 a 14.43 oz, 4 por $10 al comprar 4 ($2.50 cada uno). Tostitos Hint of Lime 11 oz precio regular $5.79. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "Buy 4 for $10", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "frozenpizza", storeId: "gianteagle", price: 4.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "DiGiorno pizza — $4.99",
      titleEs: "Pizza DiGiorno — $4.99",
      terms: "Giant Eagle weekly ad, Dec 3–9. DiGiorno Hand-Tossed, Thin, Rising or Wood Fired Crust Pizza, $4.99. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Pizza DiGiorno de masa clásica, delgada, creciente o a la leña, $4.99. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "apples", storeId: "gianteagle", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Gala apples — $1.00/lb",
      titleEs: "Manzanas Gala — $1.00/lb",
      terms: "Giant Eagle weekly ad, Dec 3–9. Gala Apples or Bosc Pears, $1.00/lb. myPerks card. Ends Dec 9.",
      termsEs: "Anuncio semanal de Giant Eagle, 3–9 de dic. Manzanas Gala o peras Bosc, $1.00/lb. Tarjeta myPerks. Termina el 9 de dic.",
      qty: "No limit shown", expires: "2026-12-09T23:59:00-05:00", verified: "2026-12-06", src: "https://www.gianteagle.com/4078/weekly-flyer"
    },
    {
      itemId: "progressosoup", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Progresso Soup, 18.5–19 oz — $1.00 each (5/$5)",
      titleEs: "Sopa Progresso, 18.5–19 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Progresso soups, assorted types, 18.5–19 oz. Limit 10. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sopas Progresso, tipos surtidos, 18.5–19 oz. Límite de 10. Termina el 15 de dic.",
      qty: "Buy 5 for $5, limit 10", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "nicklesitalian", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nickles Italian Bread, 20 oz — 99¢",
      titleEs: "Pan italiano Nickles, 20 oz — 99¢",
      terms: "Marc's weekly ad, Dec 9–15. Nickles Italian bread, 20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pan italiano Nickles, 20 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bacon", storeId: "marcs", price: 2.65, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bacon, 16 oz pack — $2.65 (Sugardale 12 oz $1.99)",
      titleEs: "Tocino, paquete de 16 oz — $2.65 (Sugardale 12 oz $1.99)",
      terms: "Marc's weekly ad, Dec 9–15. Sugardale bacon, assorted types, 12 oz $1.99 — $2.65 per 16 oz pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Tocino Sugardale, tipos surtidos, 12 oz $1.99 — $2.65 por paquete de 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "pillsburyrolls", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pillsbury Crescent Rolls 8 oz or Grands! Biscuits 16.3 oz — $1.99",
      titleEs: "Rollos crescent Pillsbury 8 oz o biscuits Grands! 16.3 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Pillsbury crescent rolls, 8 oz, or Grands! biscuits, 16.3 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Rollos crescent Pillsbury, 8 oz, o biscuits Grands!, 16.3 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hillandaleshred2lb", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hillandale Farms Shredded Cheese, 2 lb — $4.49",
      titleEs: "Queso rallado Hillandale Farms, 2 lb — $4.49",
      terms: "Marc's weekly ad, Dec 9–15. Hillandale Farms shredded cheese, assorted types, 2 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso rallado Hillandale Farms, tipos surtidos, 2 lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "sugar", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sugar, 4 lb bag — $3.00 each (2/$6)",
      titleEs: "Azúcar, bolsa de 4 lb — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Domino sugar, 4 lb bag. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Azúcar Domino, bolsa de 4 lb. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "pioneersugar2lb", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pioneer Brown or Powdered Sugar, 2 lb — $1.50 each (2/$3)",
      titleEs: "Azúcar morena o en polvo Pioneer, 2 lb — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Pioneer brown or powdered sugar, 2 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Azúcar morena o en polvo Pioneer, 2 lb. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "philadelphiacreamcheese", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Philadelphia Cream Cheese, 8 oz bricks — $2.50 each (2/$5)",
      titleEs: "Queso crema Philadelphia, bloques de 8 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Philadelphia cream cheese, assorted types, 8 oz bricks. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso crema Philadelphia, tipos surtidos, bloques de 8 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "broccolibunch", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Broccoli, bunch — $1.99",
      titleEs: "Brócoli fresco, manojo — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Fresh broccoli, per bunch. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Brócoli fresco, por manojo. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "walnuts", storeId: "marcs", price: 2.97, was: null,
      type: "shelf", dealType: "weekly",
      title: "California Walnut Halves & Pieces, 16 oz — $2.97",
      titleEs: "Mitades y trozos de nuez de California, 16 oz — $2.97",
      terms: "Marc's weekly ad, Dec 9–15. California walnut halves & pieces, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mitades y trozos de nuez de California, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "raspberries", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Driscoll's Fresh Raspberries, 6 oz — $1.99",
      titleEs: "Frambuesas frescas Driscoll's, 6 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Driscoll's fresh raspberries, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Frambuesas frescas Driscoll's, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "sugardaleham", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sugardale Spiral Sliced Ham — $1.99/lb",
      titleEs: "Jamón en espiral Sugardale — $1.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Sugardale spiral sliced ham, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Jamón en espiral Sugardale, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "groundbeef73", storeId: "marcs", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ground Beef 73% lean — $3.49/lb",
      titleEs: "Carne molida 73% magra — $3.49/lb",
      terms: "Marc's weekly ad, Dec 9–15. Ground beef, 73% lean, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Carne molida, 73% magra, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eggs12", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 12 ct extra large — $1.25 each (4/$5)",
      titleEs: "Huevos extra grandes, 12 uds. — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Hillandale Farms extra large eggs, 1 dozen. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Huevos extra grandes Hillandale Farms, 1 docena. Termina el 15 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "pepsi24", storeId: "marcs", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepsi, 24-pack cans — $9.99",
      titleEs: "Pepsi, paquete de 24 latas — $9.99",
      terms: "Marc's weekly ad, Dec 9–15. Pepsi, 24 pack cans. Limit 4, additional at $15.99. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pepsi, paquete de 24 latas. Límite de 4, adicionales a $15.99. Termina el 15 de dic.",
      qty: "Limit 4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "gatorade", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Gatorade, 28 oz — $1.00 each (5/$5)",
      titleEs: "Gatorade, 28 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Gatorade Thirst Quencher, 28 oz bottles. Limit 10, additional at $2.29. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Gatorade Thirst Quencher, botellas de 28 oz. Límite de 10, adicionales a $2.29. Termina el 15 de dic.",
      qty: "Buy 5 for $5, limit 10", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "frozenpizza", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "DiGiorno Frozen Pizza, 15.3–29.3 oz — $3.99",
      titleEs: "Pizza congelada DiGiorno, 15.3–29.3 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. DiGiorno frozen pizza, 15.3–29.3 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pizza congelada DiGiorno, 15.3–29.3 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "fritovariety", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Frito Lay Single Serve Variety Packs, 15–18 ct — $7.99",
      titleEs: "Paquetes surtidos individuales Frito Lay, 15–18 uds. — $7.99",
      terms: "Marc's weekly ad, Dec 9–15. Frito Lay single serve variety packs, 15–18 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Paquetes surtidos individuales Frito Lay, 15–18 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "maxwellcoffee", storeId: "marcs", price: 16.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maxwell House Wake Up Roast Coffee, 28.4 oz — $16.49",
      titleEs: "Café molido Maxwell House Wake Up Roast, 28.4 oz — $16.49",
      terms: "Marc's weekly ad, Dec 9–15. Maxwell House Wake Up Roast ground coffee, 28.4 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Café molido Maxwell House Wake Up Roast, 28.4 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "armhammerbakingsoda", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Arm & Hammer Baking Soda, 14–16 oz — 99¢",
      titleEs: "Bicarbonato de sodio Arm & Hammer, 14–16 oz — 99¢",
      terms: "Marc's weekly ad, Dec 9–15. Arm & Hammer baking soda, 14–16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Bicarbonato de sodio Arm & Hammer, 14–16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "nestlemorsels", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nestlé Toll House Baking Morsels, 10–12 oz — $4.50 each (2/$9)",
      titleEs: "Chispas para hornear Nestlé Toll House, 10–12 oz — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 9–15. Nestlé Toll House baking morsels, 10–12 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Chispas para hornear Nestlé Toll House, 10–12 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "pepsi6pack24", storeId: "marcs", price: 5.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepsi, 24 oz 6-pack bottles — $5.00 each (2/$10)",
      titleEs: "Pepsi, paquete de 6 botellas de 24 oz — $5.00 c/u (2/$10)",
      terms: "Marc's weekly ad, Dec 9–15. Pepsi, 24 oz 6 pack bottles. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pepsi, paquete de 6 botellas de 24 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $10", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "coke2liter", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Coca-Cola, 2 liter — $2.50 each (2/$5)",
      titleEs: "Coca-Cola, 2 litros — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Coca-Cola, 2 liter. Limit 8. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Coca-Cola, 2 litros. Límite de 8. Termina el 15 de dic.",
      qty: "Buy 2 for $5, limit 8", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "sevenup2liter", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "7Up, 2 liter — $1.67 each (3/$5)",
      titleEs: "7Up, 2 litros — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 9–15. 7Up, 2 liters. Limit 9, additional at $3.49. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. 7Up, 2 litros. Límite de 9, adicionales a $3.49. Termina el 15 de dic.",
      qty: "Buy 3 for $5, limit 9", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "carnationmilk", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Carnation Evaporated or Condensed Milk, 12–14 oz — $1.50 each (2/$3)",
      titleEs: "Leche evaporada o condensada Carnation, 12–14 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Carnation evaporated or condensed milk, 12–14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Leche evaporada o condensada Carnation, 12–14 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "libbypumpkin29", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby's Pumpkin 29 oz or Pumpkin Pie Mix 30 oz — $3.50 each (2/$7)",
      titleEs: "Calabaza Libby's 29 oz o mezcla para pay de calabaza 30 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Libby's 100% pure pumpkin, 29 oz, or pumpkin pie mix, 30 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Calabaza 100% pura Libby's, 29 oz, o mezcla para pay de calabaza, 30 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "libbypumpkin15", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Libby's 100% Pure Pumpkin, 15 oz — $2.00 each (2/$4)",
      titleEs: "Calabaza 100% pura Libby's, 15 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Libby's 100% pure pumpkin, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Calabaza 100% pura Libby's, 15 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "michelobultra24", storeId: "marcs", price: 19.99, was: 25.99,
      type: "shelf", dealType: "weekly",
      title: "Michelob Ultra, 24-pack or larger — $19.99",
      titleEs: "Michelob Ultra, paquete de 24 o más — $19.99",
      terms: "Marc's weekly ad, Dec 9–15. Michelob Ultra, 24 pack or larger, $25.99 minus $6 rebate = $19.99 final retail. Rebate offer expires Jan 6, 2027. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Michelob Ultra, paquete de 24 o más, $25.99 menos $6 de reembolso = $19.99 precio final. La oferta de reembolso vence el 6 de ene. de 2027. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd", alc: true
    },
    {
      itemId: "botaboxwine", storeId: "marcs", price: 19.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bota Box Wine, 3 liter — $19.99",
      titleEs: "Vino Bota Box, 3 litros — $19.99",
      terms: "Marc's weekly ad, Dec 9–15. Bota Box wine, 3 liter. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Vino Bota Box, 3 litros. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd", alc: true
    },
    {
      itemId: "joshcellarswine", storeId: "marcs", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Josh Cellars Wine, 750 ml — $12.99",
      titleEs: "Vino Josh Cellars, 750 ml — $12.99",
      terms: "Marc's weekly ad, Dec 9–15. Josh Cellars wine, 750 ml. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Vino Josh Cellars, 750 ml. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd", alc: true
    },
    {
      itemId: "darkhorsewine", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dark Horse California Wine, 750 ml — $7.99",
      titleEs: "Vino Dark Horse de California, 750 ml — $7.99",
      terms: "Marc's weekly ad, Dec 9–15. Dark Horse California wine, 750 ml. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Vino Dark Horse de California, 750 ml. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd", alc: true
    },
    {
      itemId: "highnoon12", storeId: "marcs", price: 24.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "High Noon Vodka Cocktails, 12-pack — $24.99",
      titleEs: "Cócteles de vodka High Noon, paquete de 12 — $24.99",
      terms: "Marc's weekly ad, Dec 9–15. High Noon Sun Sips vodka cocktails, 12 pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cócteles de vodka High Noon Sun Sips, paquete de 12. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd", alc: true
    },
    {
      itemId: "luckyleafcherry", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lucky Leaf Cherry Fruit Filling, 21 oz — $4.99",
      titleEs: "Relleno de cereza Lucky Leaf, 21 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Lucky Leaf fruit filling or topping, cherry, 21 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Relleno o cobertura de fruta Lucky Leaf, cereza, 21 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eaglebrandpet", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eagle Brand Pet Evaporated Milk, 12 oz — $1.67 each (3/$5)",
      titleEs: "Leche evaporada Eagle Brand Pet, 12 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Eagle Brand Pet evaporated milk, 12 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Leche evaporada Eagle Brand Pet, 12 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eaglebrandcondensed", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eagle Brand Condensed Milk, 14 oz — $1.50 each (2/$3)",
      titleEs: "Leche condensada Eagle Brand, 14 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Eagle Brand condensed milk, sweetened or fat free, 14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Leche condensada Eagle Brand, endulzada o sin grasa, 14 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "luckyleaffruit", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lucky Leaf Fruit Filling, 21 oz — $3.99",
      titleEs: "Relleno de fruta Lucky Leaf, 21 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Lucky Leaf fruit filling or topping, peach, blueberry or strawberry, 21 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Relleno o cobertura de fruta Lucky Leaf, durazno, arándano o fresa, 21 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "luckyleaflemonapple", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lucky Leaf Fruit Filling, 21–22 oz — $2.99",
      titleEs: "Relleno de fruta Lucky Leaf, 21–22 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Lucky Leaf fruit filling or topping, lemon or apple, 21–22 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Relleno o cobertura de fruta Lucky Leaf, limón o manzana, 21–22 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bettycrockercookiemix", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Betty Crocker Cookie Mix, 17.5 oz — $3.00 each (2/$6)",
      titleEs: "Mezcla para galletas Betty Crocker, 17.5 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Betty Crocker cookie mix, 17.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mezcla para galletas Betty Crocker, 17.5 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "oldorchardjuice", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Old Orchard Juice, 64 oz — $2.50 each (2/$5)",
      titleEs: "Jugo Old Orchard, 64 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Old Orchard cocktail juice or Healthy Balance, 64 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Jugo Old Orchard o Healthy Balance, 64 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "purelifewater28", storeId: "marcs", price: 4.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pure Life Purified Water, 28-pack — $4.00 each (2/$8)",
      titleEs: "Agua purificada Pure Life, paquete de 28 — $4.00 c/u (2/$8)",
      terms: "Marc's weekly ad, Dec 9–15. Pure Life purified water, 0.5 liter 28 pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Agua purificada Pure Life, paquete de 28 de 0.5 litros. Termina el 15 de dic.",
      qty: "Buy 2 for $8", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "caprisun", storeId: "marcs", price: 4.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Capri Sun Juice Drink, 10 ct — $4.79",
      titleEs: "Jugo Capri Sun, 10 uds. — $4.79",
      terms: "Marc's weekly ad, Dec 9–15. Capri Sun juice drink, 10 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Jugo Capri Sun, 10 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobsalmondflour", storeId: "marcs", price: 10.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill Almond Flour or Meal, 16 oz — $10.50",
      titleEs: "Harina o meal de almendra Bob's Red Mill, 16 oz — $10.50",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill almond flour or almond meal, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Harina o meal de almendra Bob's Red Mill, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobsgfpotato", storeId: "marcs", price: 7.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill Gluten Free Potato, 24 oz — $7.69",
      titleEs: "Papa sin gluten Bob's Red Mill, 24 oz — $7.69",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill gluten free potato, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Papa sin gluten Bob's Red Mill, 24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobsgfbaking", storeId: "marcs", price: 7.85, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill GF Baking or 1-to-1, 44 oz — $7.85",
      titleEs: "Mezcla sin gluten Bob's Red Mill, 44 oz — $7.85",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill gluten free baking or 1-to-1, 44 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mezcla para hornear sin gluten o 1-to-1 Bob's Red Mill, 44 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobssorghum", storeId: "marcs", price: 4.35, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill GF Sweet Sorghum, 22 oz — $4.35",
      titleEs: "Sorgo dulce sin gluten Bob's Red Mill, 22 oz — $4.35",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill gluten free sweet sorghum, 22 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sorgo dulce sin gluten Bob's Red Mill, 22 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobsriceflour", storeId: "marcs", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill White Rice or Semolina, 24 oz — $3.79",
      titleEs: "Arroz blanco o sémola Bob's Red Mill, 24 oz — $3.79",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill white rice or semolina, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Arroz blanco o sémola Bob's Red Mill, 24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bobspolenta", storeId: "marcs", price: 3.39, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bob's Red Mill Yellow Corn Polenta, 24 oz — $3.39",
      titleEs: "Polenta de maíz amarillo Bob's Red Mill, 24 oz — $3.39",
      terms: "Marc's weekly ad, Dec 9–15. Bob's Red Mill yellow corn polenta, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Polenta de maíz amarillo Bob's Red Mill, 24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "coffeepods32", storeId: "marcs", price: 16.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chock Full O' Nuts or Kauai Coffee Pods, 32 ct — $16.99",
      titleEs: "Cápsulas de café Chock Full O' Nuts o Kauai, 32 uds. — $16.99",
      terms: "Marc's weekly ad, Dec 9–15. Chock Full O' Nuts Original Roast or Kauai Garden Isle Medium coffee pods, 32 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cápsulas de café Chock Full O' Nuts Original Roast o Kauai Garden Isle Medium, 32 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "groundcoffee305", storeId: "marcs", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chase & Sanborn, Special Roast or Hills Bros. Coffee, 23–30.5 oz — $9.99",
      titleEs: "Café Chase & Sanborn, Special Roast o Hills Bros., 23–30.5 oz — $9.99",
      terms: "Marc's weekly ad, Dec 9–15. Chase & Sanborn decaf 23 oz, Special Roast, or Hills Bros. High Yield coffee 30.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Chase & Sanborn descafeinado 23 oz, Special Roast, o café Hills Bros. High Yield 30.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "paneracoffee", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Panera Bread K-Cup 10 ct or Ground Coffee 12 oz — $5.99",
      titleEs: "K-Cup Panera Bread 10 uds. o café molido 12 oz — $5.99",
      terms: "Marc's weekly ad, Dec 9–15. Panera Bread K-Cup, 10 ct, or ground coffee, 12 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. K-Cup Panera Bread, 10 uds., o café molido, 12 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "butterballturkeysausage", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butterball Turkey Sausage, 16 oz — $4.99",
      titleEs: "Salchicha de pavo Butterball, 16 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Butterball turkey sausage, sweet or Italian, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salchicha de pavo Butterball, dulce o italiana, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "carandomeatballs", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Carando Fresh Meatballs, 16 oz — $3.99",
      titleEs: "Albóndigas frescas Carando, 16 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Carando fresh meatballs, assorted types, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Albóndigas frescas Carando, tipos surtidos, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hormelbeefentree", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hormel Beef Tips & Gravy or Italian Beef Roast, 15 oz — $7.99",
      titleEs: "Puntas de res con gravy o asado italiano Hormel, 15 oz — $7.99",
      terms: "Marc's weekly ad, Dec 9–15. Hormel beef tips & gravy or Italian beef roast, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Puntas de res con gravy o asado de res italiano Hormel, 15 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "countryribs", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boneless Country Style Ribs — $3.99/lb",
      titleEs: "Costillas estilo country sin hueso — $3.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Boneless country style ribs, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Costillas estilo country sin hueso, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "kingsfordentrees", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kingsford Barbecue Entrees, 16 oz — $4.99",
      titleEs: "Platillos a la barbacoa Kingsford, 16 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Kingsford barbecue entrees, assorted types, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Platillos a la barbacoa Kingsford, tipos surtidos, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hormeldinnerentrees", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hormel Dinner Entrees, 15 oz — $6.99",
      titleEs: "Platillos Hormel, 15 oz — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. Hormel dinner entrees, select types, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Platillos Hormel, tipos selectos, 15 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "chucktendersteak", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Choice Beef Chuck Tender Steak — $7.99/lb",
      titleEs: "Filete chuck tender de res Choice — $7.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Choice beef chuck tender steak, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Filete chuck tender de res Choice, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "cascadeice", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cascade Ice Sparkling Water, 17.2 oz — 99¢",
      titleEs: "Agua con gas Cascade Ice, 17.2 oz — 99¢",
      terms: "Marc's weekly ad, Dec 9–15. Cascade Ice natural flavored sparkling water, 17.2 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Agua con gas de sabores naturales Cascade Ice, 17.2 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "tastykake", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tastykake Single Serve Snacks, 2.75–6 oz — $1.99 each (2/$3.98)",
      titleEs: "Snacks individuales Tastykake, 2.75–6 oz — $1.99 c/u (2/$3.98)",
      terms: "Marc's weekly ad, Dec 9–15. Tastykake single serve snacks, 2.75–6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Snacks individuales Tastykake, 2.75–6 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3.98", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "oats", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Oats, 42 oz — $4.99",
      titleEs: "Avena, 42 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Quaker oats, regular, quick or 1-minute, 42 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Avena Quaker, regular, rápida o de 1 minuto, 42 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "poptarts", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kellogg's Pop-Tarts, 12 ct — $3.50 each (2/$7)",
      titleEs: "Pop-Tarts de Kellogg's, 12 uds. — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Kellogg's Pop-Tarts, 12 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pop-Tarts de Kellogg's, 12 uds. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "andycapps", storeId: "marcs", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Andy Capp's Fries 3 oz or Fire Tots Puffcorn 1.5 oz — 99¢",
      titleEs: "Andy Capp's Fries 3 oz o Fire Tots Puffcorn 1.5 oz — 99¢",
      terms: "Marc's weekly ad, Dec 9–15. Andy Capp's fries, 3 oz, or Fire Tots puffcorn, 1.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Andy Capp's fries, 3 oz, o Fire Tots puffcorn, 1.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "jetpuffed", storeId: "marcs", price: 1.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jet-Puffed Marshmallows, 12 oz — $1.89",
      titleEs: "Malvaviscos Jet-Puffed, 12 oz — $1.89",
      terms: "Marc's weekly ad, Dec 9–15. Jet-Puffed marshmallows, 12 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Malvaviscos Jet-Puffed, 12 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "marianinuts", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Cranberries, Nuts & Yogurt Raisins, 3.5–7 oz — $2.50 each (2/$5)",
      titleEs: "Arándanos, nueces y pasas con yogur Mariani, 3.5–7 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Mariani cranberries, nuts, toppers & yogurt raisins, 3.5–7 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Arándanos, nueces, toppers y pasas con yogur Mariani, 3.5–7 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "marianibananachips", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Banana Chips, 6 oz — $2.00 each (2/$4)",
      titleEs: "Chips de plátano Mariani, 6 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Mariani banana chips, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Chips de plátano Mariani, 6 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "marianimangoprunes", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Mangos 4 oz or Prunes 7 oz — $2.99",
      titleEs: "Mangos Mariani 4 oz o ciruelas pasas 7 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Mariani mangos, 4 oz, or prunes, 7 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mangos Mariani, 4 oz, o ciruelas pasas, 7 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "marianiprunesprobiotic", storeId: "marcs", price: 3.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Probiotic Prunes, 7 oz — $3.29",
      titleEs: "Ciruelas pasas probióticas Mariani, 7 oz — $3.29",
      terms: "Marc's weekly ad, Dec 9–15. Mariani probiotic prunes, 7 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Ciruelas pasas probióticas Mariani, 7 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "marianiprunes32", storeId: "marcs", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mariani Prunes, 32 oz — $9.99",
      titleEs: "Ciruelas pasas Mariani, 32 oz — $9.99",
      terms: "Marc's weekly ad, Dec 9–15. Mariani prunes, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Ciruelas pasas Mariani, 32 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "cheezit", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheez-It Crackers, 21 oz or 12 ct caddy — $4.49",
      titleEs: "Galletas Cheez-It, 21 oz o paquete de 12 — $4.49",
      terms: "Marc's weekly ad, Dec 9–15. Cheez-It crackers, family size 21 oz or caddy pack 12 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Galletas Cheez-It, tamaño familiar 21 oz o paquete de 12. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "scoobygraham", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Scooby Graham Caddy Pack, 12 ct — $4.49",
      titleEs: "Paquete Scooby Graham, 12 uds. — $4.49",
      terms: "Marc's weekly ad, Dec 9–15. Scooby Graham caddy pack, 12 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Paquete Scooby Graham, 12 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "ricekrispiestreats", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Rice Krispies Treats Original, 16 ct — $4.49",
      titleEs: "Rice Krispies Treats Original, 16 uds. — $4.49",
      terms: "Marc's weekly ad, Dec 9–15. Rice Krispies Treats original, 16 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Rice Krispies Treats original, 16 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "nutrigrain", storeId: "marcs", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nutri-Grain Bars, 16 ct — $4.49",
      titleEs: "Barras Nutri-Grain, 16 uds. — $4.49",
      terms: "Marc's weekly ad, Dec 9–15. Nutri-Grain bars, 16 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Barras Nutri-Grain, 16 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "maccheese", storeId: "marcs", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mac & cheese, 7.25 oz — $1.49",
      titleEs: "Macarrones con queso, 7.25 oz — $1.49",
      terms: "Marc's weekly ad, Dec 9–15. Kraft mac & cheese, 7.25 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Macarrones con queso Kraft, 7.25 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "velveetaloaf", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Velveeta Loaf, 32 oz — $7.99",
      titleEs: "Queso Velveeta en barra, 32 oz — $7.99",
      terms: "Marc's weekly ad, Dec 9–15. Velveeta loaf, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso Velveeta en barra, 32 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "velveetaskillets", storeId: "marcs", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Velveeta Skillets, 11.5–13.6 oz — $3.59",
      titleEs: "Velveeta Skillets, 11.5–13.6 oz — $3.59",
      terms: "Marc's weekly ad, Dec 9–15. Velveeta Skillets, 11.5–13.6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Velveeta Skillets, 11.5–13.6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "racinekringle", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Racine Kringle Ring, 14 oz — $6.99",
      titleEs: "Kringle Racine, 14 oz — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. Racine Kringle ring, 14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Kringle Racine, 14 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "cafevalleycakes", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Café Valley Ring Cakes, 20 oz — $2.99",
      titleEs: "Pasteles Café Valley, 20 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Café Valley ring cakes, 20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pasteles Café Valley, 20 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "tabletalkpies", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Table Talk 8\" Pies, 22–24 oz — $3.99",
      titleEs: "Pays Table Talk de 8\", 22–24 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Table Talk 8 inch pies, apple or pumpkin, 22–24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pays Table Talk de 8 pulgadas, manzana o calabaza, 22–24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "englishbaycookies", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "English Bay Cookies, 24 oz — $5.99",
      titleEs: "Galletas English Bay, 24 oz — $5.99",
      terms: "Marc's weekly ad, Dec 9–15. English Bay cookies, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Galletas English Bay, 24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "tabletalkpecan", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Table Talk 8\" Pecan Pies, 22 oz — $6.99",
      titleEs: "Pays de nuez Table Talk de 8\", 22 oz — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. Table Talk 8 inch pecan pies, 22 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pays de nuez Table Talk de 8 pulgadas, 22 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "izziosourdough", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Izzio Sourdough Take and Bake Bread, 14 oz — $1.99",
      titleEs: "Pan de masa madre Izzio para hornear, 14 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Izzio sourdough take and bake bread, 14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pan de masa madre Izzio para hornear en casa, 14 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "popcorn", storeId: "marcs", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Microwave popcorn, 6 ct — $3.49",
      titleEs: "Palomitas para microondas, 6 uds. — $3.49",
      terms: "Marc's weekly ad, Dec 9–15. Act II microwave popcorn, 6 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Palomitas para microondas Act II, 6 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "boomchickapop", storeId: "marcs", price: 3.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boom Chicka Pop Popcorn, 6 oz — $3.19",
      titleEs: "Palomitas Boom Chicka Pop, 6 oz — $3.19",
      terms: "Marc's weekly ad, Dec 9–15. Boom Chicka Pop popcorn, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Palomitas Boom Chicka Pop, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hostesssnacks", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hostess Snacks, 11.6–12.7 oz — $2.50 each (2/$5)",
      titleEs: "Snacks Hostess, 11.6–12.7 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Hostess snacks, 11.6–12.7 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Snacks Hostess, 11.6–12.7 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hostessdonettes", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hostess Mini Donettes, 9.5–10.75 oz — $2.50 each (2/$5)",
      titleEs: "Mini Donettes Hostess, 9.5–10.75 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Hostess mini Donettes, 9.5–10.75 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mini Donettes Hostess, 9.5–10.75 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "postcereal", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Cereal, 10–14.75 oz — $3.00 each (2/$6)",
      titleEs: "Cereal Post, 10–14.75 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Post cereal, 10–14.75 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cereal Post, 10–14.75 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "postfamilycereal", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Family Size Cereal, 18–25 oz — $4.99",
      titleEs: "Cereal Post tamaño familiar, 18–25 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Post family size cereal, 18–25 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cereal Post tamaño familiar, 18–25 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "maltomealcereal", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Malt-O-Meal Family Size Cereal, 22–36 oz — $4.50 each (2/$9)",
      titleEs: "Cereal Malt-O-Meal tamaño familiar, 22–36 oz — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 9–15. Malt-O-Meal family size cereal, 22–36 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cereal Malt-O-Meal tamaño familiar, 22–36 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "fastshakepancake", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fast Shake Pancake Mix, 5–5.3 oz — $1.00 each (5/$5)",
      titleEs: "Mezcla para panqueques Fast Shake, 5–5.3 oz — $1.00 c/u (5/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Fast Shake pancake mix, 5–5.3 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mezcla para panqueques Fast Shake, 5–5.3 oz. Termina el 15 de dic.",
      qty: "Buy 5 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "grandmassalads", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Grandma's Kitchen Classic Salads, 1 lb — $2.99",
      titleEs: "Ensaladas clásicas Grandma's Kitchen, 1 lb — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Grandma's Kitchen classic salads, 1 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Ensaladas clásicas Grandma's Kitchen, 1 lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "belgioiosocups", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "BelGioioso Cheese Cups, 5 oz — $2.50 each (2/$5)",
      titleEs: "Tazas de queso BelGioioso, 5 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. BelGioioso cheese cups, 5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Tazas de queso BelGioioso, 5 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "daisysourcream", storeId: "marcs", price: 2.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Daisy Sour Cream, 14 oz squeeze — $2.69",
      titleEs: "Crema agria Daisy, 14 oz exprimible — $2.69",
      terms: "Marc's weekly ad, Dec 9–15. Daisy Brand sour cream, 14 oz squeeze. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Crema agria Daisy, 14 oz exprimible. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "micelishredded", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Miceli's Shredded Cheese, 8 oz — $1.50 each (2/$3)",
      titleEs: "Queso rallado Miceli's, 8 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Miceli's shredded cheese, 8 oz, original or fancy. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso rallado Miceli's, 8 oz, original o fancy. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "slicedcheese", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sliced cheese, 8 oz — $1.99",
      titleEs: "Queso en rebanadas, 8 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Hillandale Farms sliced cheese, 8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso en rebanadas Hillandale Farms, 8 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "drumstick", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nestlé Drumstick, 8 ct or Mini 20 ct — $6.99",
      titleEs: "Nestlé Drumstick, 8 uds. o mini 20 uds. — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. Nestlé Drumstick original, 8 ct, or mini, 20 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Nestlé Drumstick original, 8 uds., o mini, 20 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "miceliricotta", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Miceli's Ricotta Cheese, 30 oz — $3.99",
      titleEs: "Queso ricotta Miceli's, 30 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Miceli's ricotta cheese, 30 oz, traditional or lite. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso ricotta Miceli's, 30 oz, tradicional o lite. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eebiscuits", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Jumbo Biscuits 8 ct or Crescent Rolls 8 oz — $1.99",
      titleEs: "Biscuits jumbo Essential Everyday 8 uds. o rollos crescent 8 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday jumbo biscuits, 8 ct, or crescent rolls, 8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Biscuits jumbo Essential Everyday, 8 uds., o rollos crescent, 8 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "philadelphiafrosting", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Philadelphia Frosting 16 oz or Cream Cheese Cup 7.5–8 oz — $3.99",
      titleEs: "Betún Philadelphia 16 oz o taza de queso crema 7.5–8 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Philadelphia cream cheese frosting, 16 oz, or cream cheese cup, 7.5–8 oz, original or lite. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Betún de queso crema Philadelphia, 16 oz, o taza de queso crema, 7.5–8 oz, original o lite. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bluebonnetspread", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Blue Bonnet Spread, 45.5 oz — $4.99",
      titleEs: "Untable Blue Bonnet, 45.5 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Blue Bonnet spread, 45.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Untable Blue Bonnet, 45.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bluebonnetmargarine", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Blue Bonnet Margarine Quarters, 16 oz — $1.50 each (2/$3)",
      titleEs: "Cuartos de margarina Blue Bonnet, 16 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Blue Bonnet margarine quarters, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cuartos de margarina Blue Bonnet, 16 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hillandalecottage", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hillandale Farms Cottage Cheese, 24 oz — $3.50 each (2/$7)",
      titleEs: "Queso cottage Hillandale Farms, 24 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Hillandale Farms cottage cheese, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso cottage Hillandale Farms, 24 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hillandalebacon", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hillandale Farms Hickory Sliced Bacon, 16 oz — $3.99",
      titleEs: "Tocino ahumado en rebanadas Hillandale Farms, 16 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Hillandale Farms hickory sliced bacon, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Tocino ahumado en rebanadas Hillandale Farms, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "kensdressing", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ken's Dressing, 16 oz — $3.00 each (2/$6)",
      titleEs: "Aderezo Ken's, 16 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Ken's dressing, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aderezo Ken's, 16 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "mayo", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mayonnaise, 30 oz — $4.99",
      titleEs: "Mayonesa, 30 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Duke's mayonnaise, 30 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mayonesa Duke's, 30 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dukesqueeze", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Duke's Squeeze Mayonnaise, 11.5 oz — $2.99",
      titleEs: "Mayonesa Duke's en botella exprimible, 11.5 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Duke's squeeze mayonnaise, 11.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mayonesa Duke's exprimible, 11.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "frenchonions", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "French's French Fried Onions, 6 oz — $3.99",
      titleEs: "Cebollas fritas French's, 6 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. French's French fried onions, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cebollas fritas French's, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "cranberrysauce", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ocean Spray Cranberry Sauce, 14 oz — $2.00 each (2/$4)",
      titleEs: "Salsa de arándano Ocean Spray, 14 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Ocean Spray cranberry sauce, 14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa de arándano Ocean Spray, 14 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "campbellsoup1075", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Campbell's Soup, 10.75 oz — $1.25 each (4/$5)",
      titleEs: "Sopa Campbell's, 10.75 oz — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Campbell's chicken noodle or tomato soup, 10.75 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sopa Campbell's de pollo con fideos o tomate, 10.75 oz. Termina el 15 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "campbellsoup186", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Campbell's Soup, 18.6–18.8 oz — $2.50 each (2/$5)",
      titleEs: "Sopa Campbell's, 18.6–18.8 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Campbell's soup, 18.6–18.8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sopa Campbell's, 18.6–18.8 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "ramen", storeId: "marcs", price: 0.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ramen noodles, 3 oz — 33¢ each (3/$1)",
      titleEs: "Fideos ramen, 3 oz — 33¢ c/u (3/$1)",
      terms: "Marc's weekly ad, Dec 9–15. Maruchan ramen, 3 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Ramen Maruchan, 3 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $1", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "collegeinnbroth145", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "College Inn Broth, 14.5 oz — $1.50",
      titleEs: "Caldo College Inn, 14.5 oz — $1.50",
      terms: "Marc's weekly ad, Dec 9–15. College Inn broth, 14.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Caldo College Inn, 14.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "collegeinnbonebroth", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "College Inn Bone Broth, 32 oz — $3.50 each (2/$7)",
      titleEs: "Caldo de huesos College Inn, 32 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. College Inn bone broth, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Caldo de huesos College Inn, 32 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "collegeinnbroth32", storeId: "marcs", price: 2.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "College Inn Broth, 32 oz — $2.00 each (2/$4)",
      titleEs: "Caldo College Inn, 32 oz — $2.00 c/u (2/$4)",
      terms: "Marc's weekly ad, Dec 9–15. College Inn broth, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Caldo College Inn, 32 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "soysauce", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Soy sauce, 15 oz — $2.99",
      titleEs: "Salsa de soya, 15 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Kikkoman soy sauce, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa de soya Kikkoman, 15 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "teriyaki", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kikkoman Teriyaki Sauce, 20.5–21.1 oz — $3.50 each (2/$7)",
      titleEs: "Salsa teriyaki Kikkoman, 20.5–21.1 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Kikkoman teriyaki sauce, 20.5–21.1 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa teriyaki Kikkoman, 20.5–21.1 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "frankshotsauce", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Frank's Original RedHot Sauce, 23 oz — $4.99",
      titleEs: "Salsa picante Frank's Original RedHot, 23 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Frank's Original RedHot sauce, 23 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa picante Frank's Original RedHot, 23 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "violioil", storeId: "marcs", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Violi Extra Virgin Olive & Sunflower Oil, 33.8 oz — $4.99",
      titleEs: "Aceite de oliva extra virgen y girasol Violi, 33.8 oz — $4.99",
      terms: "Marc's weekly ad, Dec 9–15. Violi extra virgin olive & sunflower oil, 33.8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceite de oliva extra virgen y girasol Violi, 33.8 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bassooliveoil", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Basso Extra Virgin Olive Oil, 16.9 oz — $6.99",
      titleEs: "Aceite de oliva extra virgen Basso, 16.9 oz — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. Basso extra virgin olive oil, 16.9 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceite de oliva extra virgen Basso, 16.9 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "barillasauce", storeId: "marcs", price: 1.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Barilla Pasta Sauce, 7–16 oz — $1.33 each (3/$4)",
      titleEs: "Salsa para pasta Barilla, 7–16 oz — $1.33 c/u (3/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Barilla pasta sauce, assorted types, 7–16 oz as printed. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa para pasta Barilla, tipos surtidos, 7–16 oz como impreso. Termina el 15 de dic.",
      qty: "Buy 3 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "ranch", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ranch dressing, 16 oz — $3.99",
      titleEs: "Aderezo ranch, 16 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Hidden Valley Ranch dressing, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aderezo ranch Hidden Valley, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "beavermustard", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beaver Mustard or Sauce, 12–13 oz — $2.99",
      titleEs: "Mostaza o salsa Beaver, 12–13 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Beaver mustard or sauce, 12–13 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mostaza o salsa Beaver, 12–13 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "cookspray", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cooking spray, 6 oz — $3.00 each (2/$6)",
      titleEs: "Aceite en aerosol para cocinar, 6 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Pam no-stick spray, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceite en aerosol Pam antiadherente, 6 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "pastasauce", storeId: "marcs", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pasta sauce, 24 oz — $1.67 each (3/$5)",
      titleEs: "Salsa para pasta, 24 oz — $1.67 c/u (3/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Del Grosso pasta sauce, assorted types, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa para pasta Del Grosso, tipos surtidos, 24 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "bertollisauce", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bertolli Pasta Sauce, 15–24 oz — $3.00 each (2/$6)",
      titleEs: "Salsa para pasta Bertolli, 15–24 oz — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Bertolli pasta sauce, 15–24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa para pasta Bertolli, 15–24 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "lindsayblackolives", storeId: "marcs", price: 2.27, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lindsay Organic Black Olives, 6 oz — $2.27",
      titleEs: "Aceitunas negras orgánicas Lindsay, 6 oz — $2.27",
      terms: "Marc's weekly ad, Dec 9–15. Lindsay organic black olives, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceitunas negras orgánicas Lindsay, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "lindsaygreenolives", storeId: "marcs", price: 3.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lindsay Organic Green or Kalamata Olives, 6 oz — $3.75",
      titleEs: "Aceitunas verdes o kalamata orgánicas Lindsay, 6 oz — $3.75",
      terms: "Marc's weekly ad, Dec 9–15. Lindsay organic green or Kalamata olives, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceitunas verdes o kalamata orgánicas Lindsay, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "lindsayslicedolives", storeId: "marcs", price: 1.65, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lindsay Organic Sliced Black Olives, 2.25 oz — $1.65",
      titleEs: "Aceitunas negras orgánicas en rebanadas Lindsay, 2.25 oz — $1.65",
      terms: "Marc's weekly ad, Dec 9–15. Lindsay organic sliced black olives, 2.25 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Aceitunas negras orgánicas en rebanadas Lindsay, 2.25 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "litehouseherbs", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Litehouse Freeze Dried Herbs, 0.28–1.58 oz — $3.50 each (2/$7)",
      titleEs: "Hierbas liofilizadas Litehouse, 0.28–1.58 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Litehouse freeze dried herbs, 0.28–1.58 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Hierbas liofilizadas Litehouse, 0.28–1.58 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hunttomatosauce", storeId: "marcs", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hunt's Tomato Sauce, 15 oz — $1.25 each (4/$5)",
      titleEs: "Salsa de tomate Hunt's, 15 oz — $1.25 c/u (4/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Hunt's tomato sauce, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa de tomate Hunt's, 15 oz. Termina el 15 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "ketchup", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ketchup, 20 oz — $1.50 each (2/$3)",
      titleEs: "Kétchup, 20 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Hunt's ketchup, 20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Kétchup Hunt's, 20 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "delmontetomatoes", storeId: "marcs", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Del Monte Tomatoes, 14.5 oz — $1.49",
      titleEs: "Tomates Del Monte, 14.5 oz — $1.49",
      terms: "Marc's weekly ad, Dec 9–15. Del Monte tomatoes, assorted varieties, 14.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Tomates Del Monte, variedades surtidas, 14.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "oranges", storeId: "marcs", price: 1.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Oranges — $1.00/lb (4 lb bag $3.99)",
      titleEs: "Naranjas — $1.00/lb (bolsa de 4 lb $3.99)",
      terms: "Marc's weekly ad, Dec 9–15. Oranges, 4 lb bag $3.99 — $1.00/lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Naranjas, bolsa de 4 lb $3.99 — $1.00/lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "redgoldpotatoes", storeId: "marcs", price: 3.0, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red or Gold Potatoes, 5 lb — $3.00 each (2/$6)",
      titleEs: "Papas rojas o doradas, 5 lb — $3.00 c/u (2/$6)",
      terms: "Marc's weekly ad, Dec 9–15. Red or gold potatoes, 5 lb bag. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Papas rojas o doradas, bolsa de 5 lb. Termina el 15 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "onions", storeId: "marcs", price: 0.6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yellow onions — 60¢/lb (2 lb $1.19)",
      titleEs: "Cebollas amarillas — 60¢/lb (2 lb $1.19)",
      terms: "Marc's weekly ad, Dec 9–15. Yellow onions, 2 lb $1.19 — 60¢/lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cebollas amarillas, 2 lb $1.19 — 60¢/lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "lemons2lb", storeId: "marcs", price: 2.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lemons, 2 lb — $2.79",
      titleEs: "Limones, 2 lb — $2.79",
      terms: "Marc's weekly ad, Dec 9–15. Lemons, 2 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Limones, 2 lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "mango", storeId: "marcs", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mango, each — $1.79",
      titleEs: "Mango, c/u — $1.79",
      terms: "Marc's weekly ad, Dec 9–15. Mango, each. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mango, cada uno. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "arboriorice", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Casbah Arborio Rice, 32 oz — $5.99",
      titleEs: "Arroz arborio Casbah, 32 oz — $5.99",
      terms: "Marc's weekly ad, Dec 9–15. Casbah arborio rice, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Arroz arborio Casbah, 32 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "minuterice", storeId: "marcs", price: 5.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Minute White Rice, 24 oz — $5.29",
      titleEs: "Arroz blanco Minute, 24 oz — $5.29",
      terms: "Marc's weekly ad, Dec 9–15. Minute white rice, 24 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Arroz blanco Minute, 24 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "waterchestnuts", storeId: "marcs", price: 1.19, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Choy Water Chestnuts, 6 oz — $1.19",
      titleEs: "Castañas de agua La Choy, 6 oz — $1.19",
      terms: "Marc's weekly ad, Dec 9–15. La Choy water chestnuts, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Castañas de agua La Choy, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "thomasbagels", storeId: "marcs", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Thomas' Bagels, 17–20 oz — $2.75 each (BOGO, 2/$5.49)",
      titleEs: "Bagels Thomas', 17–20 oz — $2.75 c/u (compra 1 y lleva 1 gratis, 2/$5.49)",
      terms: "Marc's weekly ad, Dec 9–15. Thomas' bagels, original or protein, 17–20 oz. Buy 1 get 1 free, 2 for $5.49. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Bagels Thomas', original o proteína, 17–20 oz. Compra 1 y lleva 1 gratis, 2 por $5.49. Termina el 15 de dic.",
      qty: "Buy 1 get 1 free (2 for $5.49)", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hurstbeans", storeId: "marcs", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hurst's Dried Lentils & Garbanzo Beans, 1 lb — $1.49",
      titleEs: "Lentejas y garbanzos secos Hurst's, 1 lb — $1.49",
      terms: "Marc's weekly ad, Dec 9–15. Hurst's dried lentils & garbanzo beans, 1 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Lentejas y garbanzos secos Hurst's, 1 lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hurstsplitspea", storeId: "marcs", price: 2.55, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hurst's Split Pea Soup Mix or Lentils, 15.5 oz — $2.55",
      titleEs: "Mezcla de sopa de guisantes o lentejas Hurst's, 15.5 oz — $2.55",
      terms: "Marc's weekly ad, Dec 9–15. Hurst's split pea soup mix or garlic & herb lentils, 15.5 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mezcla de sopa de guisantes partidos o lentejas con ajo y hierbas Hurst's, 15.5 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "hurstdriedsoup", storeId: "marcs", price: 2.95, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hurst's Dried Soup, 15.5–20 oz — $2.95",
      titleEs: "Sopa seca Hurst's, 15.5–20 oz — $2.95",
      terms: "Marc's weekly ad, Dec 9–15. Hurst's dried soup, 15.5–20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sopa seca Hurst's, 15.5–20 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "panko", storeId: "marcs", price: 2.09, was: null,
      type: "shelf", dealType: "weekly",
      title: "4C Panko & Bread Crumbs, 8–15 oz — $2.09",
      titleEs: "Panko y pan rallado 4C, 8–15 oz — $2.09",
      terms: "Marc's weekly ad, Dec 9–15. 4C panko & bread crumbs, 8–15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Panko y pan rallado 4C, 8–15 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "gratedcheese4c", storeId: "marcs", price: 4.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "4C Grated Cheese, 6 oz — $4.29",
      titleEs: "Queso rallado 4C, 6 oz — $4.29",
      terms: "Marc's weekly ad, Dec 9–15. 4C grated cheese, 6 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso rallado 4C, 6 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "drinkmix4c", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "4C Drinking Mix, 20–29 qt — $6.99",
      titleEs: "Mezcla para bebida 4C, 20–29 qt — $6.99",
      terms: "Marc's weekly ad, Dec 9–15. 4C drinking mix, 20–29 qt. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mezcla para bebida 4C, 20–29 qt. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eecheese", storeId: "marcs", price: 2.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Cheese, 6–8 oz — $2.33 each (3/$7)",
      titleEs: "Queso Essential Everyday, 6–8 oz — $2.33 c/u (3/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday cheese, shredded or bars, 6–8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso Essential Everyday, rallado o en barra, 6–8 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eepieshells", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Deep Dish Pie Shells, 2 ct — $2.99",
      titleEs: "Bases para pay hondo Essential Everyday, 2 uds. — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday deep dish frozen pie shells, 2 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Bases congeladas para pay hondo Essential Everyday, 2 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eepiecrust", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Pie Crust, 2 ct — $2.99",
      titleEs: "Masa para pay Essential Everyday, 2 uds. — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday pie crust, 2 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Masa para pay Essential Everyday, 2 uds. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eewhippedtopping", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Whipped Topping, 8 oz — $2.50 each (2/$5)",
      titleEs: "Cobertura batida Essential Everyday, 8 oz — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday whipped topping, 8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cobertura batida Essential Everyday, 8 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eegravy", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Gravy, 12 oz — $1.99",
      titleEs: "Salsa gravy Essential Everyday, 12 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday gravy, 12 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salsa gravy Essential Everyday, 12 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "creamcheese", storeId: "marcs", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cream cheese, 8 oz block — $1.99",
      titleEs: "Queso crema, bloque de 8 oz — $1.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday cream cheese, 8 oz block. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso crema Essential Everyday, bloque de 8 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eefrozenveg32", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Frozen Vegetables, 32 oz — $3.99",
      titleEs: "Vegetales congelados Essential Everyday, 32 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday frozen vegetables, 32 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Vegetales congelados Essential Everyday, 32 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "deliturkey", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kretschmar Turkey Breast — $7.99/lb",
      titleEs: "Pechuga de pavo Kretschmar — $7.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Kretschmar off-the-bone or honey roasted turkey breast, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pechuga de pavo Kretschmar sin hueso o asada con miel, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dolefruitbowls", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Fruit Bowls, 4-pack — $2.50 each (2/$5)",
      titleEs: "Tazones de fruta Dole, paquete de 4 — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Dole fruit bowls, assorted varieties, 4 pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Tazones de fruta Dole, variedades surtidas, paquete de 4. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dolemandarins", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Mandarin Oranges, 11 oz — $1.50 each (2/$3)",
      titleEs: "Mandarinas Dole, 11 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Dole mandarin oranges, 11 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mandarinas Dole, 11 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dolepineapplejuice", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Pineapple Juice, 6-pack — $3.99",
      titleEs: "Jugo de piña Dole, paquete de 6 — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Dole pineapple juice, assorted types, 6 pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Jugo de piña Dole, tipos surtidos, paquete de 6. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "welchsjelly", storeId: "marcs", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Welch's Grape Jelly, 20 oz squeeze — $2.50 each (2/$5)",
      titleEs: "Mermelada de uva Welch's, 20 oz exprimible — $2.50 c/u (2/$5)",
      terms: "Marc's weekly ad, Dec 9–15. Welch's grape jelly, 20 oz squeeze bottle. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Mermelada de uva Welch's, botella exprimible de 20 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dutchgrated8", storeId: "marcs", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dutch Farms Grated Cheese, 8 oz — $2.99",
      titleEs: "Queso rallado Dutch Farms, 8 oz — $2.99",
      terms: "Marc's weekly ad, Dec 9–15. Dutch Farms grated cheese, 8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso rallado Dutch Farms, 8 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dutchgrated16", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dutch Farms Grated Cheese, 16 oz — $5.99",
      titleEs: "Queso rallado Dutch Farms, 16 oz — $5.99",
      terms: "Marc's weekly ad, Dec 9–15. Dutch Farms grated cheese, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso rallado Dutch Farms, 16 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dolepineapple", storeId: "marcs", price: 1.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Pineapple, 8 oz — $1.33 each (3/$4)",
      titleEs: "Piña Dole, 8 oz — $1.33 c/u (3/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Dole pineapple, assorted types, 8 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Piña Dole, tipos surtidos, 8 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "dutchcheesemelt", storeId: "marcs", price: 6.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dutch Farms Cheese Melt, 2 lb — $6.79",
      titleEs: "Queso fundido Dutch Farms, 2 lb — $6.79",
      terms: "Marc's weekly ad, Dec 9–15. Dutch Farms cheese melt, 2 lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso fundido Dutch Farms, 2 lb. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "swisscheese", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guggisberg Swiss Cheese — $5.99/lb",
      titleEs: "Queso suizo Guggisberg — $5.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Guggisberg baby or smoked Swiss cheese, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Queso suizo Guggisberg baby o ahumado, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "spinachdip", storeId: "marcs", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Leon's Spinach Dip — $6.99/lb",
      titleEs: "Dip de espinaca Leon's — $6.99/lb",
      terms: "Marc's weekly ad, Dec 9–15. Leon's spinach dip, per lb. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Dip de espinaca Leon's, por libra. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "redbull4", storeId: "marcs", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Bull Energy Drinks, 4-pack 8.4 oz — $7.99",
      titleEs: "Bebidas energéticas Red Bull, paquete de 4 de 8.4 oz — $7.99",
      terms: "Marc's weekly ad, Dec 9–15. Red Bull energy drinks, 4 pack, 8.4 oz cans. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Bebidas energéticas Red Bull, paquete de 4 latas de 8.4 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "haagendazs", storeId: "marcs", price: 3.95, was: null,
      type: "shelf", dealType: "weekly",
      title: "Häagen-Dazs ice cream, 14 oz — $3.95",
      titleEs: "Helado Häagen-Dazs, 14 oz — $3.95",
      terms: "Marc's weekly ad, Dec 9–15. Häagen-Dazs ice cream, 14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Helado Häagen-Dazs, 14 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "saraleebread", storeId: "marcs", price: 2.97, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sara Lee Bread, 20 oz — $2.97",
      titleEs: "Pan Sara Lee, 20 oz — $2.97",
      terms: "Marc's weekly ad, Dec 9–15. Sara Lee bread, 20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pan Sara Lee, 20 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "coffeedream", storeId: "marcs", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Coffee Dream Coffee Creamer, 16 oz — $1.50 each (2/$3)",
      titleEs: "Crema para café Coffee Dream, 16 oz — $1.50 c/u (2/$3)",
      terms: "Marc's weekly ad, Dec 9–15. Coffee Dream coffee creamer, 16 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Crema para café Coffee Dream, 16 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eckrichsausage", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eckrich Smoked Sausage, 12–14 oz — $3.50 each (2/$7)",
      titleEs: "Salchicha ahumada Eckrich, 12–14 oz — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Eckrich smoked sausage, kielbasa polska or sausage links, 12–14 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salchicha ahumada Eckrich, kielbasa polska o salchichas, 12–14 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "corndogs", storeId: "marcs", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Foster Farms Corn Dogs, 6 ct or Mini's 20 ct — $3.50 each (2/$7)",
      titleEs: "Corn dogs Foster Farms, 6 uds. o mini 20 uds. — $3.50 c/u (2/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Foster Farms corn dogs, original 6 ct or mini's 20 ct. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Corn dogs Foster Farms, original 6 uds. o mini 20 uds. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "eewhippedtub", storeId: "marcs", price: 1.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Whipped Topping Tub, 8 oz — $1.33 each (3/$4)",
      titleEs: "Cobertura batida Essential Everyday en tina, 8 oz — $1.33 c/u (3/$4)",
      terms: "Marc's weekly ad, Dec 9–15. Essential Everyday whipped topping, 8 oz tub. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Cobertura batida Essential Everyday, tina de 8 oz. Termina el 15 de dic.",
      qty: "Buy 3 for $4", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "totinopartypizza", storeId: "marcs", price: 1.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Totino's Party Pizza, 9.8–10.9 oz — $1.75 each (4/$7)",
      titleEs: "Pizza Totino's Party, 9.8–10.9 oz — $1.75 c/u (4/$7)",
      terms: "Marc's weekly ad, Dec 9–15. Totino's party pizza, 9.8–10.9 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Pizza Totino's Party, 9.8–10.9 oz. Termina el 15 de dic.",
      qty: "Buy 4 for $7", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "ballparkfranks", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ball Park Meat Franks, 15 oz — $3.99",
      titleEs: "Salchichas Ball Park, 15 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Ball Park meat franks, 15 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Salchichas Ball Park, 15 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "johnsonvillesummer", storeId: "marcs", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Johnsonville Summer Sausage Slices, 10 oz — $3.99",
      titleEs: "Rebanadas de salchicha de verano Johnsonville, 10 oz — $3.99",
      terms: "Marc's weekly ad, Dec 9–15. Johnsonville summer sausage slices, 10 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Rebanadas de salchicha de verano Johnsonville, 10 oz. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "stouffers", storeId: "marcs", price: 4.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Stouffer's Frozen Meals, 16–20 oz — $4.50 each (2/$9)",
      titleEs: "Comidas congeladas Stouffer's, 16–20 oz — $4.50 c/u (2/$9)",
      terms: "Marc's weekly ad, Dec 9–15. Stouffer's frozen meals, 16–20 oz. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Comidas congeladas Stouffer's, 16–20 oz. Termina el 15 de dic.",
      qty: "Buy 2 for $9", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
    {
      itemId: "jimmydean", storeId: "marcs", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jimmy Dean Breakfast Sandwiches, 4-pack — $5.99",
      titleEs: "Sándwiches de desayuno Jimmy Dean, paquete de 4 — $5.99",
      terms: "Marc's weekly ad, Dec 9–15. Jimmy Dean breakfast sandwiches, 4 pack. Ends Dec 15.",
      termsEs: "Anuncio semanal de Marc's, 9–15 de dic. Sándwiches de desayuno Jimmy Dean, paquete de 4. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-05:00", verified: "2026-12-09", src: "https://www.marcs.com/WeeklyAd"
    },
  ]
};
