// Grocery Price Watch — v1 seed data
// Every price below is VERIFIED from live human checks.
// No price is ever guessed. null = not priced yet at that store.
// Sources: basket runs (Nov 28) + emailed store CSVs (Nov 28–29) + Orlando's
// Albertsons order/ad/coupon screenshots (Nov 29) + WinCo specials + digital coupons (Nov 29).
// Store anchors: Walmart #2557 8400 Rosedale · Target NW #1384 9100 Rosedale
// (switched from Ming 2901 on Nov 29 — fresh Nov 28 data) · Albertsons
// 1520 Brundage Ln (Orlando's store; gaps filled from Rosedale #377, marked).
// Foods Co 1801 White Ln (Kroger's Food 4 Less banner; prices from kroger.com with the Foods Co store set).

const GPW_BAKERSFIELD = {
  meta: {
    city: "Bakersfield, CA",
    kicker: "BAKERSFIELD, CALIFORNIA",
    updated: "2026-12-01",
    updatedLabel: "Prices last checked Nov 28–30, 2026 — all 64 items have a verified price; Foods Co added Nov 29 (9 meat & seafood prices), Aldi shelf prices added Nov 30; Albertsons/Vons Dec 2–8 ad merged Dec 1 (28 main deals + 52 extra food deals, all staged for Dec 2)",
    updatedLabelEs: "Precios verificados por última vez del 28 al 30 de nov. de 2026 — los 64 artículos tienen precio verificado; Foods Co se añadió el 29 de nov. (9 precios de carne y mariscos), precios de Aldi en tienda añadidos el 30 de nov.; anuncio de Albertsons/Vons del 2–8 de dic. añadido el 1 de dic. (28 ofertas principales + 52 ofertas extra de comida, todas listas para el 2 de dic.)",
    // Albertsons/Vons current ad: Nov 27 – Dec 1, 2026 (short Black Friday ad).
    // Dec 2–8 ad is STAGED in the deals below (starts Dec 2) — entries flip Dec 2.
    // Ads run Wed–Tue, so the rollover is Tue 11:59pm.
    adRollover: "2026-12-01T23:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — ALBERTSONS / VONS AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE ALBERTSONS / VONS",
    clockSub: "Current ad: Nov 27 – Dec 1, 2026 (short Black Friday ad). New ad drops Wednesday. Prices in your cart can go UP Tuesday at midnight — check out before then.",
    clockSubEs: "Anuncio actual: 27 de nov. – 1 de dic. de 2026 (anuncio corto de Black Friday). El nuevo anuncio sale el miércoles. Los precios en tu carrito pueden SUBIR el martes a medianoche — paga antes de eso.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 11 stores side by side; blue = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio más barato en grande, toca cualquier tarjeta para comparar todas las tiendas. La vista de tabla tiene las 11 tiendas lado a lado; azul = precio verificado más barato de ese artículo. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. <span class=\"tag tag-online\">EN LÍNEA</span> significa solo en línea — el precio en tienda puede ser diferente.",
    tableNote: "Albertsons prices are from 1520 Brundage Ln; items Brundage didn't price are filled from Rosedale Hwy #377 (Nov 29) and marked. Target is the NW store, 9100 Rosedale Hwy. Grocery Outlet says its online prices have no markup, but feeds can lag the shelf. Costco prices are costco.com online and can differ from the warehouse shelf — the staples Costco doesn't sell online (eggs, gallon milk, ground beef, bacon, bread) have no Costco price yet. FoodMaxx prices are from shop.foodmaxx.com, an Instacart-powered storefront that says 'No markups'. WinCo has no shelf prices online and no weekly ad — it shows here only for its timed specials and digital coupons (food deals only). Foods Co is 1801 White Ln (Kroger's Food 4 Less banner); its prices are from the Kroger site with the Foods Co store set.",
    tableNoteEs: "Los precios de Albertsons son de 1520 Brundage Ln; los artículos que Brundage no tenía se completaron con Rosedale Hwy #377 (29 de nov.) y están marcados. Target es la tienda del noroeste, 9100 Rosedale Hwy. Grocery Outlet dice que sus precios en línea no tienen recargo, pero los datos pueden ir atrasados respecto a la tienda. Los precios de Costco son de costco.com en línea y pueden diferir de la tienda — los básicos que Costco no vende en línea (huevos, leche en galón, carne molida, tocino, pan) aún no tienen precio de Costco. Los precios de FoodMaxx son de shop.foodmaxx.com, una tienda con tecnología de Instacart que dice 'Sin recargos'. WinCo no tiene precios en línea ni anuncio semanal — aparece aquí solo por sus especiales por tiempo limitado y cupones digitales (solo ofertas de comida). Foods Co está en 1801 White Ln (marca Food 4 Less de Kroger); sus precios son del sitio de Kroger con la tienda Foods Co seleccionada.",
  },

  stores: [
    { id: "walmart",    name: "Walmart",        address: "8400 Rosedale Hwy",  source: "walmart.com pickup",   cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "albertsons", name: "Albertsons",     address: "1520 Brundage Ln",  source: "albertsons.com pickup", cycle: "Wed–Tue",                  member: false },
    { id: "vons",        name: "Vons",           address: "5700 Stockdale Hwy", source: "vons.com",             cycle: "Wed–Tue",                  member: false },
    { id: "target",     name: "Target",         address: "9100 Rosedale Hwy",  source: "target.com pickup",    cycle: "Sun–Sat",                  member: false },
    { id: "costco",     name: "Costco",         address: "3800 Rosedale Hwy",  source: "costco.com online",    cycle: "Monthly coupon book",      member: true },
    { id: "groceryoutlet", name: "Grocery Outlet", address: "11200 Brimhall Rd", source: "shop.groceryoutlet.com", cycle: "Weekly ad",                member: false },
    { id: "sams",       name: "Sam's Club",     address: "5625 Gosford Rd",    source: "samsclub.com",             cycle: "Monthly",                  member: true },
    { id: "aldi",       name: "Aldi",           address: "5190 Stockdale Hwy", source: "aldi.us",              cycle: "Weekly ad",                member: false },
    { id: "foodmaxx",    name: "FoodMaxx",       address: "4400 Ming Ave",      source: "shop.foodmaxx.com",        cycle: "Wed–Tue",                  member: false },
    { id: "smartfinal",  name: "Smart & Final",  address: "2749 Calloway Dr",   source: "smartandfinal.com",        cycle: "Wed–Tue",                  member: false },
    { id: "foodsco",    name: "Foods Co",       address: "1801 White Ln",      source: "kroger.com (Foods Co)",     cycle: "Wed–Tue",                  member: false },
    { id: "winco",       name: "WinCo",          address: "6801 Panama Ln",     source: "wincofoods.com",           cycle: "No weekly ad — specials in store", member: false, dealsOnly: true }
  ],

  // size = the ONE locked standard size per item. unit = what the unit price divides by.
  // unitLabel is what the unit price reads as ($/egg, $/oz, $/lb...).
  items: [
    // ---- His 13 staples (17 rows) ----
    { id: "eggs12",    name: "Eggs, 12 ct", es: "Huevos, 12 uds.", akaEs: "huevos", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Large-White-Eggs-12-Count_22b4f531-750e-41ed-9057-079dc022c618.62b239344db5102e607637e1048a53b9.jpeg",            cat: "Staples", size: "12 ct",        unit: 12,   unitLabel: "egg",  staple: true },
    { id: "eggs18",    name: "Eggs, 18 ct", es: "Huevos, 18 uds.", akaEs: "huevos", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Grade-AA-Extra-Large-White-Eggs-18-Count_7df77bdd-5c32-48bb-8200-3f5dcd984be1.089fd70290fe2f4362fc814f7078361a.jpeg",            cat: "Staples", size: "18 ct",        unit: 18,   unitLabel: "egg",  staple: true },
    { id: "milkhalf",  name: "Milk, whole, half gal", es: "Leche entera, medio galón", akaEs: "leche", img: "https://i5.walmartimages.com/seo/Great-Value-Milk-Whole-Vitamin-D-Half-Gallon-Plastic-Jug-64oz_52ec45c4-586d-42c0-a42c-93218631e277.ec8d19bdf634f97445cbf455eac874a8.jpeg",  cat: "Staples", size: "1/2 gal",      unit: 0.5,  unitLabel: "gal",  staple: true },
    { id: "musclemilk", img: "https://i5.walmartimages.com/seo/Muscle-Milk-26g-High-Protein-Shake-Chocolate-Ultra-Filtered-Milk-11-fl-oz-4-pack_b6774722-8734-4273-8933-c3e84a637ec9.c4314c155db5b3f8cc809d96d9860d13.jpeg", name: "Muscle Milk, choc, 4-pack", es: "Muscle Milk, choc, paquete de 4", aka: "protein shake", akaEs: "batido proteína", cat: "Staples", size: "4-pack",     unit: 1,    unitLabel: "pack", staple: true },
    { id: "coke",      name: "Coca-Cola, 6-pack bottles", es: "Coca-Cola, paquete de 6 botellas", aka: "coke soda", akaEs: "coca cola refresco", img: "https://i5.walmartimages.com/seo/Coca-Cola-Classic-Soda-Pop-16-9-fl-oz-Bottles-6-Pack_00967164-5a41-45c3-a080-e41ca291c90d.49bad260c30c134dad611d4694c9354e.jpeg", cat: "Staples", size: "6 × 16.9 oz", unit: 6,  unitLabel: "bottle", staple: true },
    { id: "broccoli",  name: "Broccoli florets, precut", es: "Brócoli en floretes, precortado", akaEs: "brócoli", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Broccoli-Florets-32-oz_eedb3828-e05e-495f-b4e3-df3b23914be8.bdf3ccde776c1463361eca4bba562b0f.jpeg", cat: "Staples", size: "12 oz",     unit: 12,   unitLabel: "oz",   staple: true },
    { id: "benjerrys", name: "Ben & Jerry's, Half Baked pint", es: "Ben & Jerry's, Half Baked, pinta", aka: "ice cream", akaEs: "helado", img: "https://i5.walmartimages.com/seo/Ben-Jerry-s-Half-Baked-Chocolate-Vanilla-Ice-Cream-Kosher-Milk-Cage-Free-Eggs-1-Pint_8f1befa1-06d1-4793-afea-88f59d185cc4.138269fc826c34cba8291a8382229559.jpeg", cat: "Staples", size: "1 pint", unit: 1, unitLabel: "pint", staple: true },
    { id: "uncrust4",  name: "Uncrustables, strawberry, 4-pack", es: "Uncrustables, fresa, paquete de 4", aka: "pb&j sandwich", akaEs: "sándwich pb&j", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Peanut-Butter-Strawberry-Jam-Sandwiches-4-Count-2-Oz-Each-Frozen_165a2117-fb4f-4409-b880-464f2a6b8a45.8138b3fd2f9f95330b5d719cc2065330.jpeg", cat: "Staples", size: "4-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "uncrust8",  name: "Uncrustables, protein strawberry, 8-pack", es: "Uncrustables, fresa con proteína, paquete de 8", aka: "pb&j sandwich", akaEs: "sándwich pb&j", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Bright-Eyed-Berry-Morning-Protein-Snacks-Peanut-Butter-Strawberry-Jam-Sandwiches-Wheat-Bread-8-Count-2-8-oz-Frozen_77fe4b2b-fef7-4ac0-8f4f-054561f2f47e.ef05343b52281b3bf69b2b4bf9b51a7f.jpeg", cat: "Staples", size: "8-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "oil",       name: "Cooking oil, vegetable, 48 oz", es: "Aceite vegetal para cocinar, 48 oz", akaEs: "aceite", img: "https://i5.walmartimages.com/seo/Great-Value-Vegetable-Oil-48-fl-oz_442d7376-6c1e-437a-b7ff-9a6b7b25210f.08fc3c061a0b9ee2c379f122c98484c5.jpeg", cat: "Staples", size: "48 oz", unit: 48,  unitLabel: "oz",   staple: true },
    { id: "bustelo",   name: "Cafe Bustelo brick", es: "Café Bustelo, ladrillo", aka: "coffee", akaEs: "café", img: "https://i5.walmartimages.com/seo/Cafe-Bustelo-Espresso-Style-Dark-Roast-Ground-Coffee-Vacuum-Packed-10-oz-Brick_4c3fb1f7-6418-4a7f-a5d1-fe1f4f4731b0.eba0f86bcfee48952cc30ca52f971e30.jpeg",     cat: "Staples", size: "10 oz",        unit: 10,   unitLabel: "oz",   staple: true },
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", es: "Queso cheddar rallado, 8 oz", akaEs: "queso cheddar", img: "https://live.staticflickr.com/3553/3383312438_821872d273.jpg", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour", es: "Tortillas de harina", akaEs: "tortillas harina", img: "https://upload.wikimedia.org/wikipedia/commons/7/74/Corn_tortilla%2C_medium_flour_tortilla%2C_and_large_flour_tortilla%2C_stacked.jpg",       cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn", es: "Tortillas de maíz", akaEs: "tortillas maíz", img: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Stacks_of_corn_tortillas_and_flour_tortillas%2C_with_the_top_one_rolled%2C_side_view_%282%29.jpg",        cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "doritos",   name: "Doritos, party size", es: "Doritos, tamaño fiesta", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Doritos-Nacho-Cheese-Tortilla-Snack-Chips-Party-Size-14-5-Ounce-Bag_e5f41929-fd15-43ec-bf70-fe0b4a554257.910461210dd12b19bad6d943cb5a8fac.jpeg",    cat: "Staples", size: "14.5 oz",      unit: 14.5, unitLabel: "oz",   staple: true },
    { id: "funyuns",   name: "Funyuns, party size", es: "Funyuns, tamaño fiesta", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Funyuns-Onion-Flavored-Rings-Original-Snacks-Party-Size-8-25-oz-Bag_c74bacae-304f-4b7f-bcd7-3a4b7638d952.558ffdb346212f946f028db96af2c6a1.jpeg",    cat: "Staples", size: "8.25 oz",      unit: 8.25, unitLabel: "oz",   staple: true },
    // ---- Produce ----
    { id: "bananas",   name: "Bananas", es: "Plátanos", akaEs: "plátano banana", img: "https://i5.walmartimages.com/seo/Fresh-Banana-Each_5939a6fa-a0d6-431c-88c6-b4f21608e4be.f7cd0cc487761d74c69b7731493c1581.jpeg",                cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "tomatoes",  name: "Tomatoes", es: "Tomates", akaEs: "tomate jitomate", img: "https://i5.walmartimages.com/seo/Fresh-Roma-Tomato-Each_ecef8a3e-ab96-445e-a16a-d639b40eb5fb.93fcc627f542f02488e5ee9d8e26f152.jpeg",               cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "onions",    name: "Yellow onions", es: "Cebollas amarillas", akaEs: "cebolla", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Yellow-Onion-Each_980c6780-7179-491e-978f-8101cdda6760.60f5a7e656c6aea9d94f732ca795dddf.jpeg",          cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "potatoes",  name: "Russet potatoes", es: "Papas russet", akaEs: "papa patata", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Russet-Potatoes-5lb-bag_39e383c7-abe5-42fa-9078-5d6d0bb5c0d4.8fc19a526bf85bd640d369c4c85a2bf2.jpeg",        cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "lettuce",   name: "Iceberg lettuce", es: "Lechuga iceberg", akaEs: "lechuga", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Shredded-Iceberg-Lettuce-8-oz-Bag-Fresh_5868cfab-7943-4911-8972-b3fb8e2c31b0.6d4417e2a83151e26c64556d92c6db1f.jpeg",        cat: "Produce", size: "1 head",  unit: 1, unitLabel: "head" },
    { id: "carrots",   name: "Baby carrots", es: "Zanahorias baby", akaEs: "zanahoria", img: "https://i5.walmartimages.com/seo/Fresh-Produce-Baby-Peeled-Carrots-1lb-Bag_617f9288-f283-4bd4-9fc3-a7b94d7921dd.42e63e092f287d858a59ae2dde00917a.jpeg",           cat: "Produce", size: "1 lb bag", unit: 1, unitLabel: "bag" },
    { id: "avocados",  name: "Avocados", es: "Aguacates", akaEs: "aguacate", img: "https://i5.walmartimages.com/seo/Fresh-Hass-Avocados-Each_af510d27-f416-4691-99fa-0943d730f8d2.8607ec56ce71993860620dc4c8ca9cd6.jpeg",               cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "peppers",   name: "Bell peppers", es: "Pimientos morrones", akaEs: "pimiento morrón", img: "https://i5.walmartimages.com/seo/Fresh-Color-Bell-Peppers-3-Count_0b51d605-f0eb-49d1-a834-6b93746d180c_3.4063b270d6248fae43f21774f6fe1cfa.jpeg",           cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    // ---- Meat ----
    { id: "chicken",   name: "Chicken breast", es: "Pechuga de pollo", akaEs: "pollo pechuga", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Breasts-2-75-7-0-lb-Tray_4693e429-b926-4913-984c-dd29d4bdd586.780145c264e407b17e86cd4a7106731f.jpeg", cat: "Meat", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "groundbeef", name: "Ground beef, 80/20", es: "Carne molida de res, 80/20", akaEs: "carne molida", img: "https://i5.walmartimages.com/seo/All-Natural-80-Lean-20-Fat-Ground-Beef-Chuck-1-lb-Tray_ff09eee7-7fbf-49e4-8aae-1be2b923e7de.9b1924047389d6cf9017076d1bd1954d.jpeg",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", es: "Muslos de pollo / piernitas", akaEs: "pollo muslos", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Thighs-2-75-4-0-lb-Tray_8d322aa9-8df3-4777-8ee4-7eab035867dc.8f0b38d12ee415368873227f44d30c6a.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops", es: "Chuletas de puerco", akaEs: "chuleta puerco cerdo", img: "https://i5.walmartimages.com/seo/Pork-Loin-Chops-Boneless-Family-Pack-6-count-1-56-2-93-lb-Tray_96a572f3-a9ec-49c6-be70-cd513643827e.f06cc40e67df34a31a804592da1286e8.png",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "NY strip steak", es: "Bistec NY strip", aka: "ny strip", akaEs: "bistec res", img: "https://i5.walmartimages.com/seo/New-York-Strip-Steak-Choice-Angus-Beef-2-per-Tray-1-25-1-90-lb_a0dcc810-0864-4b47-8cd7-bef86060f050.e40c9f7a839db6011932d240df617101.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon", es: "Tocino", akaEs: "tocino", img: "https://live.staticflickr.com/6142/5930403567_99a845a0b9_b.jpg",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey", es: "Carne molida de pavo", akaEs: "pavo molida", img: "https://i5.walmartimages.com/seo/JENNIE-O-Fresh-Lean-Ground-Turkey-Fresh-Meat-93-Lean-7-Fat-All-Natural-16-oz-Plastic-Tray_98193c97-d3b7-4d3e-bdf2-fa63160602ef.e0d7910cd86c1478489360e8f3403f61.jpeg",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "ribeye",    name: "Ribeye steak", es: "Bistec ribeye", aka: "ribeye steak", akaEs: "ribeye bistec", img: "https://i5.walmartimages.com/seo/Thin-Ribeye-Steak-Choice-Angus-Beef-2-Per-Tray-0-43-1-68-lb_aa5726dc-6f85-434d-a716-9775dd56890a.d80fd414589640972ea180f6d459d4a4.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "sirloin",   name: "Sirloin steak", es: "Bistec sirloin", aka: "sirloin steak", akaEs: "sirloin bistec", img: "https://i5.walmartimages.com/seo/Sirloin-Tender-Steak-Choice-Angus-Beef-3-4-per-Tray-Fresh-0-6-1-62-lb_035ae12e-3e41-4fd5-9ee3-d13ab054e07f.005db02400a3f05a1afb676d859dff29.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chuckroast", name: "Chuck roast", es: "Carne para asar (chuck roast)", aka: "chuck roast", akaEs: "roast res", img: "https://i5.walmartimages.com/seo/Chuck-Roast-Choice-Angus-Beef-Tray-Fresh-2-00-2-65-lb_c228e3a1-347e-4229-beb8-daa7d22ce8f1.bb7e51cd2465e586d41dee20e35843b2.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wings",     name: "Chicken wings", es: "Alitas de pollo", aka: "chicken wings", akaEs: "alitas pollo", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Chicken-Wings-Family-Pack-4-25-5-3-lb-Tray_929bc873-36b5-4696-82a1-968dda21d95d.cb6be3347da6a918dd17c50898f8f198.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wholechicken", name: "Whole chicken", es: "Pollo entero", aka: "whole chicken", akaEs: "pollo entero", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Premium-Young-Whole-Chicken-5-0-6-5-lb_748d8fa7-a559-4880-b168-8a752e5ac769.a59168826a86878fbd3d5e8f91dbd8e3.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "rotisserie", name: "Rotisserie chicken", es: "Pollo rostizado", aka: "rotisserie chicken", akaEs: "pollo rostizado", img: "https://live.staticflickr.com/167/485914710_7359b6efe4.jpg", cat: "Meat", size: "1 chicken", unit: 1, unitLabel: "each" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon", es: "Leche entera, galón", akaEs: "leche", img: "https://i5.walmartimages.com/seo/Great-Value-Whole-Vitamin-D-Milk-Gallon-Plastic-Jug-128-Fl-Oz_6a7b09b4-f51d-4bea-a01c-85767f1b481a.86876244397d83ce6cdedb030abe6e4a.jpeg",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter", es: "Mantequilla", akaEs: "mantequilla", img: "https://live.staticflickr.com/7459/16400501775_1bc92608c2_b.jpg",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese", es: "Queso en rebanadas", akaEs: "queso rebanadas", img: "https://i5.walmartimages.com/seo/Sargento-Natural-American-Sliced-Natural-Cheese-12-Slices_8ef96e19-4101-4b6b-9d57-252a506af496.e3bb37c2b3ab4990bff629ded4ef4bf6.jpeg",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf", es: "Pan blanco (barra)", akaEs: "pan blanco", img: "https://live.staticflickr.com/3102/3116061949_af2181804f_b.jpg",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns", es: "Panes para hamburguesa", akaEs: "pan hamburguesa", img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Sesame_seed_hamburger_buns.jpg",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice", es: "Arroz blanco", akaEs: "arroz", img: "https://i5.walmartimages.com/seo/Great-Value-Long-Grain-Enriched-Rice-5-lbs_09965949-2682-4387-910f-000a191374eb.ce4065f73a1fd4dd22467bb8b016aad8.jpeg",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti", es: "Espagueti", akaEs: "espagueti pasta", img: "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzcGlza2Utbm92MTgtbXNwXzA3MTBfOTE0MS5qcGc.jpg",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans", es: "Frijoles negros enlatados", akaEs: "frijoles", img: "https://live.staticflickr.com/2641/4067657770_d38a140369.jpg",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna", es: "Atún enlatado", akaEs: "atún", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Pirkka_Sweet_Chili_canned_tuna.jpg",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter", es: "Mantequilla de maní", akaEs: "maní cacahuate crema", img: "https://live.staticflickr.com/7363/12906446373_b6c8b785fd_b.jpg",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios", es: "Cereal, Cheerios", akaEs: "cereal", img: "https://i5.walmartimages.com/seo/Honey-Nut-Cheerios-Heart-Healthy-Cereal-Limited-Edition-Happy-Heart-Shapes-10-8-oz_8ad02f6d-635b-433f-9240-e5574c6e57a5.23c6667c73725253e3cc8b4cffb65735.jpeg",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar", es: "Azúcar", akaEs: "azúcar", img: "https://live.staticflickr.com/4123/4905066798_9cc1912239.jpg",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour", es: "Harina", akaEs: "harina", img: "https://upload.wikimedia.org/wikipedia/commons/6/64/All-Purpose_Flour_%284107895947%29.jpg",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza", es: "Pizza congelada", akaEs: "pizza", img: "https://live.staticflickr.com/31/201482385_e79d332d5e.jpg",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack", es: "Agua, paquete de 24", akaEs: "agua", img: "https://live.staticflickr.com/1/128127862_57af5ac93f.jpg",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon", es: "Agua, galón", akaEs: "agua", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-PET-1-Gallon-bottle_94c16124-37ca-482f-b65b-180a1dca27de.d6f52b2f4e4ff15b20365d59c51c528d.jpeg",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", es: "Jugo de naranja, medio galón", aka: "oj", akaEs: "jugo naranja", img: "https://i5.walmartimages.com/seo/Great-Value-100-Orange-Juice-from-Concentrate-No-Pulp-64-fl-oz_9977be56-f6c3-441a-bea5-20411022906d.08989268db9d0b308c42355822b3017e.jpeg", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", es: "Paleta de cerdo con hueso para asar", akaEs: "puerco cerdo paleta", img: "https://i5.walmartimages.com/seo/Farmer-John-Pork-Shoulder-Butt-Roast-4-9-10lbs-Fresh-20-Grams-of-Protein-per-4-oz-Serving_04b94829-5cd4-48dd-b7d6-9fb168f7e2d9.4ac2c6d2d9729e5f15f246d2fa07f4ba.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", es: "Porción de salmón fresco del Atlántico", akaEs: "salmón", img: "https://i5.walmartimages.com/seo/Marketside-Skinless-Atlantic-Salmon-Fillet-0-95-1-2-lb_770f71e9-d3c1-4070-bf3d-58f9d3d89475.b08f6dc4611d11f630541d4261421cd2.jpeg", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "shrimp",    name: "Shrimp, raw", es: "Camarones, crudos", aka: "shrimp", akaEs: "camarón", img: "https://live.staticflickr.com/4034/4526126815_4e1e4dcba5_b.jpg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "tilapia",   name: "Tilapia fillets", es: "Filetes de tilapia", aka: "tilapia", akaEs: "tilapia pescado", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Tilapia-Skinless-Boneless-Fillets-2-lb-Bag_750c9994-5b6e-47d4-9d9a-9ae621552300.fd48420acaf6e3a884951321179d7016.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", es: "Kit de ensalada picada Taylor Farms", akaEs: "ensalada kit", img: "https://i5.walmartimages.com/seo/Taylor-Farms-Protein-Caesar-Kit-10-95z_70bb7b2c-94a6-42ed-b6d2-d3324cbc5942.aa8021696c12061a5c738599f6f55f5c.jpeg", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", es: "Salchicha Johnsonville 19 oz / Nathan's Beef Franks", akaEs: "salchicha", img: "https://i5.walmartimages.com/seo/Johnsonville-Brats-Original-Pork-Bratwurst-Links-19-oz-5-Count-Triton-Tray_bb20fb32-2976-4295-845f-083c95405fba.7d14a8fb6e40af859184c4690b8ac5c7.jpeg", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", es: "Tostitos Hint of Lime, 11 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Tostitos-Tortilla-Chips-Hint-of-Lime-11-oz-Bag-Snack-Chips_b5028953-f272-4355-a2fc-17c0f0b49598.d8ebc1284892664b8e2b1641173055d8.jpeg", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", es: "Cheetos Crunchy Flamin' Hot, 8.5 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Cheetos-Crunchy-XXTRA-Flamin-Hot-Cheese-Flavored-Snack-Chips-8-5-Ounce-Bag-Packaging-May-Vary_890fba34-44a0-4d52-899f-b8036234cf6e.af32cc935e22bc896d8a858a5a6a799e.jpeg", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", es: "Ruffles Sea Salt, 6 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/SIMPLY-RUFFLES-SEA-SALT-6OZ_a2a54c98-d59c-4e26-a54e-e2f1fbd5d51c.f950daf9916a0e07276b95e8a1e4e75a.jpeg", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", es: "Helado Baskin Robbins, 14 oz", akaEs: "helado", img: "https://i5.walmartimages.com/seo/Baskin-Robbins-Pralines-N-Cream-Ice-Cream-14-fl-oz-Cup_a199578f-2e5b-4080-8de8-5496f0bdff45.2a1b9a9b553cba0a42bd872d949809fe.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  // prices[itemId][storeId] = { p: price, t: type, v: verified date, note?, size? }
  // t: shelf | member | clip | online. size overrides the item's locked size (different pack at that store).
  prices: {
    eggs12: {
      walmart:    { p: 1.67, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.49, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.99, t: "online", v: "2026-11-29", note: "pasture-raised, not like-for-like" },
      aldi:       { p: 1.66, t: "shelf", v: "2026-11-30", note: "Goldhen Large Grade A Eggs, 12 ct — Aldi (API.SH)" },
      smartfinal:  { p: 1.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.99, t: "online", v: "2026-11-29", note: "40% off promo in weekly ad, ends Dec 1 — may be lower at checkout" },
      vons:        { p: 2.49, t: "shelf", v: "2026-11-29" }
    },
    eggs18: {
      walmart:    { p: 2.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.69, t: "shelf", v: "2026-11-29", note: "Rosedale #377 + coupon screen; was not listed at Brundage Nov 28" },
      target:     { p: 2.49, t: "shelf", v: "2026-11-28" },
      sams:        { p: 4.82, t: "member", v: "2026-11-29", size: "24 ct", note: "Member's Mark cage free 2 dozen $4.82 — 18ct only pasture-raised organic $6.62" },
      smartfinal:  { p: 2.89, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.98, t: "online", v: "2026-11-29" },
      vons:        { p: 4.39, t: "shelf", v: "2026-11-29", note: "Low price everyday" }
    },
    milkhalf: {
      walmart:    { p: 2.22, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-11-28", note: "$1 off w/ buy Oreo clip avail" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", note: "Crystal" },
      aldi:       { p: 2.08, t: "shelf", v: "2026-11-30", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.69, t: "online", v: "2026-11-29" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29", note: "$1 off w/ buy Oreo clip avail" }
    },
    musclemilk: {
      walmart:    { p: 6.98, t: "shelf", v: "2026-11-28", note: "Rollback, was $7.98" },
      albertsons: { p: 9.99, t: "shelf", v: "2026-11-28", note: "26g, orig $10.99 — Brundage; #377 doesn't carry the 4-pack" },
      target:     { p: 8.79, t: "online", v: "2026-11-28", note: "ships to store, not pickup at #1384" },
      sams:        { p: 7.14, t: "member", v: "2026-11-29", size: "15 ct", note: "33g Pro Chocolate 15 ct $26.78" },
      smartfinal:  { p: 9.99, t: "shelf", v: "2026-11-29", size: "4 ct", note: "4-ct $9.99; 12 ct $24.99" }
    },
    chicken: {
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28", note: "fresh tray, ~$12.85 avg pack; frozen 8 lb bag $2.50/lb Rollback" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28", note: "value pack, ~$17.47 / 3.5 lb" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28", note: "value pack, max $12.95" },
      groceryoutlet: { p: 2.59, t: "online", v: "2026-11-29", note: "Foster Farms family pack ~3.52 lb, $9.12 est" },
      aldi:       { p: 2.69, t: "shelf", v: "2026-11-30", note: "Boneless Skinless Chicken Breasts Family Pack, $2.69/lb — Aldi (API.SH)" },
      costco:     { p: 2.50, t: "online", v: "2026-11-29", note: "thin sliced, 10 lb $24.99 — costco.com online" },
      sams:        { p: 2.88, t: "member", v: "2026-11-29", note: "fresh, ~6.9 lb $19.84; frozen 10 lb $24.97 ($2.50/lb)" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", note: "value pack ~3.89 lb $11.63, sale was $13.58" },
      foodmaxx:    { p: 2.99, t: "online", v: "2026-11-29", note: "Maxx Pack ~4.52 lb $13.51 est" },
      vons:        { p: 4.99, t: "shelf", v: "2026-11-29", note: "value pack 3.5 lb $17.47 approx" }
    },
    coke: {
      walmart:    { p: 4.37, t: "shelf", v: "2026-11-28", note: "was $5.52" },
      albertsons: { p: 7.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 5.59, t: "shelf", v: "2026-11-28" },
      sams:        { p: 4, t: "member", v: "2026-11-29", size: "24 pk", note: "Instant Savings, was $17.78, ends Jan 03" },
      smartfinal:  { p: 6.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.99, t: "online", v: "2026-11-29", note: "was $6.88, ends Dec 1" },
      vons:        { p: 7.99, t: "shelf", v: "2026-11-29", note: "clip: $5.49 ea when you buy 2" }
    },
    broccoli: {
      walmart:    { p: 2.58, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-11-28", note: "sale ended, was $2.50" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", note: "Taylor Farms" },
      aldi:       { p: 1.15, t: "shelf", v: "2026-11-30", note: "Season's Choice Frozen Steamed Broccoli Florets, 12 oz — Aldi (API.SH)" },
      costco:     { p: 1.74, t: "online", v: "2026-11-29", size: "4 × 1 lb", note: "Kirkland organic 4 lb $9.29 — costco.com online" },
      sams:        { p: 1.23, t: "member", v: "2026-11-29", size: "2 lb", note: "2 lb $3.28" },
      smartfinal:  { p: 2.25, t: "shelf", v: "2026-11-29", size: "2 lb", note: "fresh 2 lb $5.99; frozen First Street 32 oz $3.99 sale to Dec 1" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29" },
      vons:        { p: 1.87, t: "shelf", v: "2026-11-29", size: "family size", note: "family size 32 oz $4.99" }
      // Target #1384: no fresh precut — frozen 12 oz $1.29 only. Not the item, so no price.
    },
    benjerrys: {
      walmart:    { p: 5.12, t: "shelf", v: "2026-11-28", note: "all flavors same price" },
      albertsons: { p: 6.49, t: "shelf", v: "2026-11-28", note: "orig $6.99" },
      aldi:       { p: 4.99, t: "shelf", v: "2026-11-30", note: "Ben & Jerry's Half Baked Ice Cream, 16 oz — Aldi (API.SH)" },
      target:     { p: 5.19, t: "shelf", v: "2026-11-28", note: "Buy 2 for $8" },
      smartfinal:  { p: 5.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.79, t: "online", v: "2026-11-29", note: "was $5.99, ends Dec 1" },
      vons:        { p: 6.49, t: "shelf", v: "2026-11-29", note: "sale, was $6.99" }
    },
    uncrust4: {
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 3.99, t: "shelf", v: "2026-11-28", note: "Whole Wheat PB & Grape 4 ct — strawberry not listed at #1384" },
      groceryoutlet: { p: 4.29, t: "online", v: "2026-11-29", note: "PB & Strawberry 4 ct" },
      costco:     { p: 3.06, t: "online", v: "2026-11-29", size: "18 ct", note: "PB & Grape 18 ct $13.79 — costco.com online" },
      sams:        { p: 3.08, t: "member", v: "2026-11-29", size: "18 ct", note: "PB & Grape 18 ct $13.87" },
      smartfinal:  { p: 5.29, t: "shelf", v: "2026-11-29", size: "4 ct", note: "4-ct $5.29; 15 ct $15.99" },
      foodmaxx:    { p: 3.99, t: "online", v: "2026-11-29", note: "10 ct $9.99 also" },
      vons:        { p: 4.99, t: "shelf", v: "2026-11-29" }
    },
    uncrust8: {
      walmart:    { p: 9.94, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 11.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 9.99, t: "shelf", v: "2026-11-28" }
    },
    oil: {
      walmart:    { p: 4.18, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.69, t: "shelf", v: "2026-11-28", note: "orig $5.49" },
      target:     { p: 4.49, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 4.19, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "Carlini Pure Vegetable Oil, 48 fl oz — Aldi (API.SH)" },
      costco:     { p: 3.87, t: "online", v: "2026-11-29", size: "2 × 3 qt", note: "Kirkland 6 qt $15.49; canola 2×3qt $14.99 — costco.com online" },
      sams:        { p: 3.75, t: "member", v: "2026-11-29", size: "192 fl oz", note: "Member's Mark canola 192 oz $14.98" },
      smartfinal:  { p: 4.49, t: "shelf", v: "2026-11-29", note: "canola, sale was $4.99, ends Dec 2" },
      foodmaxx:    { p: 4.66, t: "online", v: "2026-11-29", size: "40 fl oz", note: "Crisco 40 oz $3.88, was $7.99, ends Dec 1" },
      vons:        { p: 4.69, t: "shelf", v: "2026-11-29", note: "Savings Lock sale, was $5.49" }
    },
    bustelo: {
      walmart:    { p: 5.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 8.99, t: "shelf", v: "2026-11-28", note: "orig $10.99" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28" },
      smartfinal:  { p: 7.79, t: "shelf", v: "2026-11-29", note: "sale, was $7.99, ends Dec 1" },
      foodmaxx:    { p: 7.79, t: "online", v: "2026-11-29", note: "was $8.99, ends Dec 1" },
      vons:        { p: 10.99, t: "shelf", v: "2026-11-29" }
    },
    cheddar: {
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.59, t: "shelf", v: "2026-11-28", note: "orig $3.99" },
      target:     { p: 1.99, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.99, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 1.65, t: "shelf", v: "2026-11-30", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 16 oz $3.29; 8 oz equiv $1.65 — Aldi (API.SH)" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29", note: "32 oz $5.99 was $7.99" },
      foodmaxx:    { p: 2.49, t: "online", v: "2026-11-29" },
      vons:        { p: 3.49, t: "shelf", v: "2026-11-29", note: "clip $2.99 ea limit 4, expires Dec 15; was $4.99" }
    },
    tortflour: {
      walmart:    { p: 2.12, t: "shelf", v: "2026-11-28", size: "GV Small Fajita 20 ct", note: "lowest unit price at #2557" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-28", size: "La Comadre 8 ct" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", size: "Mission Taco 10 ct" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", size: "Calidad Burrito 10 ct" },
      aldi:       { p: 1.85, t: "shelf", v: "2026-11-30", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH); 10 ct $1.95" },
      costco:     { p: 5.99, t: "online", v: "2026-11-29", size: "Guerrero 40 ct", note: "costco.com online" },
      sams:        { p: 5.68, t: "member", v: "2026-11-29", size: "40 ct" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", size: "Guerrero 24 ct", note: "sale was $6.39, ends Dec 2" },
      foodmaxx:    { p: 1.69, t: "online", v: "2026-11-29", size: "8 ct" },
      vons:        { p: 4.29, t: "shelf", v: "2026-11-29", size: "20 ct" }
    },
    tortcorn: {
      walmart:    { p: 1.56, t: "shelf", v: "2026-11-28", size: "Romero's whole grain 24 ct", note: "GV 30 ct $1.98 also listed" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-28", size: "La Comadre white corn 24 ct" },
      target:     { p: 2.19, t: "shelf", v: "2026-11-28", size: "Guerrero white corn 18 ct" },
      groceryoutlet: { p: 1.79, t: "online", v: "2026-11-29", size: "Guerrero 18 ct" },
      aldi:       { p: 1.95, t: "shelf", v: "2026-11-30", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" },
      costco:     { p: 5.99, t: "online", v: "2026-11-29", size: "Guerrero 100 ct", note: "costco.com online" },
      sams:        { p: 4.98, t: "member", v: "2026-11-29", size: "110 ct" },
      smartfinal:  { p: 2.79, t: "shelf", v: "2026-11-29", size: "Guerrero King Size 30 ct", note: "sale was $2.99, ends Dec 2" },
      foodmaxx:    { p: 1.49, t: "online", v: "2026-11-29", size: "24 ct" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29", size: "30 ct" }
    },
    doritos: {
      walmart:    { p: 4.94, t: "shelf", v: "2026-11-28", note: "Rollback, was $5.94" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-28", note: "orig $7.29" },
      target:     { p: 6.69, t: "shelf", v: "2026-11-28", note: "Buy 2 for $10" },
      groceryoutlet: { p: 5.49, t: "online", v: "2026-11-29", note: "spend $30 save $6 online promo" },
      aldi:       { p: 3.97, t: "shelf", v: "2026-11-30", size: "9.25 oz", note: "Doritos Nacho Cheese, 9.25 oz — Aldi (API.SH)" },
      costco:     { p: 5.95, t: "online", v: "2026-11-29", size: "64 snack bags", note: "64 × 1.75 oz bags, $45.99 — costco.com online" },
      sams:        { p: 3.53, t: "member", v: "2026-11-29", size: "large bag", note: "18.38 oz $4.48" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", note: "must buy 2, was $6.49, ends Dec 2" },
      foodmaxx:    { p: 4.99, t: "online", v: "2026-11-29", note: "was $7.29, ends Dec 1" },
      vons:        { p: 5.99, t: "shelf", v: "2026-11-29", note: "sale, was $7.29" }
    },
    funyuns: {
      walmart:    { p: 5.94, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28", size: "5.25 oz" },
      target:     { p: 6.69, t: "shelf", v: "2026-11-28", note: "Buy 2 for $10" },
      groceryoutlet: { p: 5.49, t: "online", v: "2026-11-29", note: "spend $30 save $6 online promo" },
      costco:     { p: 5.03, t: "online", v: "2026-11-29", size: "50 snack bags", note: "50 × 0.75 oz bags, $22.99 — costco.com online" },
      sams:        { p: 4.22, t: "member", v: "2026-11-29", size: "large bag", note: "8.75 oz $4.48" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", note: "must buy 2, was $6.49, ends Dec 1" },
      foodmaxx:    { p: 4.99, t: "online", v: "2026-11-29", note: "was $7.29, ends Dec 1" }
    },
    bananas: {
      walmart:    { p: 0.47, t: "shelf", v: "2026-11-28", note: "each ~$0.18, was $0.20" },
      target:     { p: 0.90, t: "shelf", v: "2026-11-28", note: "2 lb organic bag $1.79" },
      groceryoutlet: { p: 0.59, t: "online", v: "2026-11-29", note: "each ~$0.26, ~0.44 lb" },
      aldi:       { p: 0.46, t: "shelf", v: "2026-11-30", note: "Bananas, $0.46/lb — Aldi (API.SH); organic $0.73/lb" },
      costco:     { p: 0.50, t: "online", v: "2026-11-29", note: "3 lb $1.49 — costco.com online" },
      sams:        { p: 0.49, t: "member", v: "2026-11-29", note: "3 lb $1.47" },
      smartfinal:  { p: 0.59, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 0.55, t: "online", v: "2026-11-29", note: "each ~$0.22, was $0.27, ends Dec 1" }
    },
    tomatoes: {
      walmart:    { p: 1.27, t: "shelf", v: "2026-11-28", note: "Roma, each $0.29" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", note: "organic Roma 1 lb" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", note: "Roma per lb" },
      aldi:       { p: 1.93, t: "shelf", v: "2026-11-30", size: "24 oz", note: "Tomatoes On the Vine, 24 oz $2.89 ($1.93/lb) — Aldi (API.SH)" },
      costco:     { p: 3.00, t: "online", v: "2026-11-29", note: "Campari 2 lb — no round tomatoes listed — costco.com online" },
      sams:        { p: 1.66, t: "member", v: "2026-11-29", note: "on the vine, 3 lb $4.97" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.98, t: "online", v: "2026-11-29", note: "Roma $2.98/lb; large tomato $3.69/lb" }
    },
    onions: {
      walmart:    { p: 0.74, t: "shelf", v: "2026-11-28", note: "each $0.56, was $0.71; 3 lb bag $2.04" },
      albertsons: { p: 1.33, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 3 lb bag $3.99" },
      groceryoutlet: { p: 0.83, t: "online", v: "2026-11-29", note: "3 lb bag $2.49" },
      aldi:       { p: 0.8, t: "shelf", v: "2026-11-30", note: "Fresh Yellow Onions, 3 lb bag $2.39 — Aldi (API.SH)" },
      sams:        { p: 0.68, t: "member", v: "2026-11-29", note: "10 lb $6.82" },
      smartfinal:  { p: 1.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.19, t: "online", v: "2026-11-29", note: "3 lb bag $2.99" },
      vons:        { p: 0.74, t: "shelf", v: "2026-11-29", note: "sale, was $0.97" }
    },
    potatoes: {
      walmart:    { p: 0.40, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.00, was $3.84" },
      albertsons: { p: 0.60, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 5 lb bag $2.99, was $3.99" },
      target:     { p: 0.50, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.49, was $3.29" },
      groceryoutlet: { p: 0.35, t: "online", v: "2026-11-29", note: "10 lb bag $3.49; no 5 lb russet" },
      aldi:       { p: 0.36, t: "shelf", v: "2026-11-30", note: "Russet Potatoes, 10 lb bag $3.59 — Aldi (API.SH)" },
      costco:     { p: 0.50, t: "online", v: "2026-11-29", note: "10 lb $4.99 — costco.com online" },
      sams:        { p: 0.5, t: "member", v: "2026-11-29", note: "10 lb $4.98" },
      smartfinal:  { p: 0.6, t: "shelf", v: "2026-11-29", note: "5 lb $2.99; 10 lb $3.99" },
      foodmaxx:    { p: 0.37, t: "online", v: "2026-11-29", size: "bulk bag", note: "russet 10 lb $3.69, was $4.69; Idaho 5 lb $3.79" },
      vons:        { p: 0.6, t: "shelf", v: "2026-11-29", note: "5 lb $2.99, sale was $3.99" }
    },
    lettuce: {
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28" },
      target:     { p: 2.79, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.49, t: "online", v: "2026-11-29" },
      aldi:       { p: 2.19, t: "shelf", v: "2026-11-30", note: "Iceberg Lettuce, each — Aldi (API.SH)" },
      sams:        { p: 1.28, t: "member", v: "2026-11-29", size: "2 heads", note: "2 heads $2.56" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29", note: "was $3.49" },
      foodmaxx:    { p: 2.79, t: "online", v: "2026-11-29" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29" }
    },
    carrots: {
      walmart:    { p: 0.93, t: "shelf", v: "2026-11-28", note: "Rollback, was $1.32" },
      target:     { p: 0.99, t: "shelf", v: "2026-11-28", note: "was $1.39" },
      groceryoutlet: { p: 1.49, t: "online", v: "2026-11-29", note: "Dole 16 oz" },
      aldi:       { p: 0.89, t: "shelf", v: "2026-11-30", note: "Baby Peeled Carrots, 16 oz — Aldi (API.SH)" },
      costco:     { p: 1.32, t: "online", v: "2026-11-29", note: "organic 4 lb $5.29 — costco.com online" },
      sams:        { p: 1.32, t: "member", v: "2026-11-29", note: "organic 3 lb $3.96" },
      smartfinal:  { p: 1.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.49, t: "online", v: "2026-11-29" },
      vons:        { p: 1.99, t: "shelf", v: "2026-11-29", note: "clip: Earn 4X Points, expires Dec 15" }
    },
    avocados: {
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.19, t: "shelf", v: "2026-11-28", note: "West Pak Large Hass" },
      groceryoutlet: { p: 1.99, t: "online", v: "2026-11-29", note: "Hass each; Mission 4 ct $3.99" },
      aldi:       { p: 0.65, t: "shelf", v: "2026-11-30", note: "Large Avocados, each — Aldi (API.SH)" },
      sams:        { p: 1.29, t: "member", v: "2026-11-29", note: "5 ct $6.46" },
      smartfinal:  { p: 0.5, t: "shelf", v: "2026-11-29", note: "was $0.59" },
      foodmaxx:    { p: 0.88, t: "online", v: "2026-11-29", note: "was $0.99, ends Dec 1" },
      vons:        { p: 0.99, t: "shelf", v: "2026-11-29", note: "sale, was $1.67" }
    },
    peppers: {
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28", note: "was $0.94" },
      target:     { p: 0.95, t: "shelf", v: "2026-11-28", note: "sold 2 ct, $1.89" },
      groceryoutlet: { p: 1.29, t: "online", v: "2026-11-29" },
      aldi:       { p: 0.9, t: "shelf", v: "2026-11-30", size: "3 ct", note: "Freshire Farms Green Peppers, 3 ct $2.69 — Aldi (API.SH)" },
      costco:     { p: 1.00, t: "online", v: "2026-11-29", note: "mixed, 6 ct $5.99 — costco.com online" },
      sams:        { p: 0.58, t: "member", v: "2026-11-29", note: "6 ct $3.45" },
      smartfinal:  { p: 0.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 0.99, t: "online", v: "2026-11-29" },
      vons:        { p: 1.19, t: "shelf", v: "2026-11-29", note: "Savings Lock, was $1.29" }
    },
    groundbeef: {
      walmart:    { p: 4.99, t: "shelf", v: "2026-11-28", note: "Rollback, 5 lb roll $24.93; 1 lb roll $6.43" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377 sale, was $8.99 — beats Walmart's 1 lb roll, not the 5 lb roll" },
      target:     { p: 7.39, t: "shelf", v: "2026-11-28", note: "1 lb" },
      groceryoutlet: { p: 5.99, t: "online", v: "2026-11-29", note: "BIR 1 lb" },
      aldi:       { p: 4.69, t: "shelf", v: "2026-11-30", note: "80% Lean 20% Fat Ground Beef, $4.69/lb — Aldi (API.SH)" },
      sams:        { p: 5.92, t: "member", v: "2026-11-29", note: "~3.2 lb $18.94" },
      smartfinal:  { p: 6.99, t: "shelf", v: "2026-11-29", note: "family pack ~3.36 lb $23.49" },
      foodmaxx:    { p: 6.79, t: "online", v: "2026-11-29", note: "Maxx Pack ~3 lb $20.37 est" }
    },
    thighs: {
      walmart:    { p: 1.19, t: "shelf", v: "2026-11-28", note: "drumsticks, 5 lb bag $5.94" },
      albertsons: { p: 2.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377, drumstick value pack 4.5 lb $12.56" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28", note: "Foster Farms drumsticks; G&G drumsticks $2.49/lb, thighs $2.79/lb" },
      groceryoutlet: { p: 1.89, t: "online", v: "2026-11-29", note: "Foster Farms jumbo thighs ~4.69 lb, $8.86 est" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "Family Pack Bone-In Skin-On Chicken Thighs, $1.49/lb — Aldi (API.SH)" },
      sams:        { p: 0.98, t: "member", v: "2026-11-29", note: "drumsticks, ~5.8 lb $5.72 pack" },
      smartfinal:  { p: 1.79, t: "shelf", v: "2026-11-29", note: "drumsticks ~4 lb $7.16" },
      foodmaxx:    { p: 1.59, t: "online", v: "2026-11-29", note: "Maxx Pack ~5.5 lb $8.74 est, was $14.24, ends Dec 1" },
      vons:        { p: 2.29, t: "shelf", v: "2026-11-29", note: "drumsticks service case 2 lb $4.58 approx" }
    },
    porkchops: {
      walmart:    { p: 2.87, t: "shelf", v: "2026-11-28", note: "Rollback, tray avg $13.60" },
      albertsons: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, boneless top loin 1.5 lb $13.49" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28", note: "boneless center, ~1.03 lb max $6.58" },
      groceryoutlet: { p: 5.99, t: "online", v: "2026-11-29", note: "boneless loin ~0.89 lb, $5.33 est" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "Center Cut Pork Chops, $2.99/lb — Aldi (API.SH); assorted $3.89/lb; boneless center cut $5.59/lb" },
      sams:        { p: 2.98, t: "member", v: "2026-11-29", note: "~5.5 lb $16.39" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", note: "~3.12 lb $9.33" },
      foodmaxx:    { p: 9.73, t: "online", v: "2026-11-29", size: "11.5 oz", note: "Smithfield boneless 11.5 oz $6.99" },
      vons:        { p: 9.99, t: "shelf", v: "2026-11-29", note: "thin cut 1 lb approx" }
    },
    steak: {
      foodsco: { p: 15.99, t: "shelf", v: "2026-11-29", note: "thin cut family pack, about 1.07 lb $17.11" },
      walmart: { p: 14.87, t: "shelf", v: "2026-11-29", note: "Choice Angus 1 per pack 0.6–1.5 lb $13.38" },
      aldi:    { p: 13.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Boneless New York Strip Steak, $13.99/lb — Aldi (API.SH)" },
      target:     { p: 17.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Choice Angus NY Strip, priced per lb (thin-sliced $18.49/lb also listed)" },
      vons:        { p: 20.99, t: "shelf", v: "2026-11-29", note: "NY strip 1 lb approx" }
    },
    ribeye: {
      foodsco: { p: 15.99, t: "shelf", v: "2026-11-29", note: "Choice bone-in, about 2.6 lb $41.57" },
      aldi:    { p: 13.99, t: "shelf", v: "2026-11-30", note: "USDA Choice Premium Beef Ribeye Steak, $13.99/lb — Aldi (API.SH); grass-fed ribeye $14.99/lb" },
      target: { p: 19.99, t: "shelf", v: "2026-11-29", note: "Good & Gather Choice Angus ribeye, priced per lb (thin sliced $20.99/lb also listed)" },
      walmart:    { p: 15.87, t: "shelf", v: "2026-11-28", note: "ribeye, 0.9–1.6 lb pack $17.46" },
      albertsons: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, ribeye 1.5 lb $28.49, was $34.49" },
      groceryoutlet: { p: 12.78, t: "online", v: "2026-11-29", note: "Crooked Willow ribeye 10 oz $7.99; NY strip 10 oz $6.99" },
      sams:        { p: 16.87, t: "member", v: "2026-11-29", note: "USDA Choice Angus boneless ribeye ~3.5 lb $59.05" },
      smartfinal:  { p: 14.97, t: "shelf", v: "2026-11-29", note: "Angus boneless ribeye ~1.07 lb $16.02" },
      foodmaxx:    { p: 10.99, t: "online", v: "2026-11-29", note: "Maxx Pack ~2.04 lb $22.36 est, was $30.30, ends Dec 1" }
    },
    sirloin: {
      walmart: { p: 12.94, t: "shelf", v: "2026-11-29", note: "Choice Angus top sirloin 1 per tray 0.65–1.8 lb $12.29" },
      aldi:    { p: 9.99, t: "shelf", v: "2026-11-30", note: "Premium Beef USDA Choice Top Sirloin Steak, $9.99/lb — Aldi (API.SH)" },
      target: { p: 12.99, t: "shelf", v: "2026-11-29", note: "Good & Gather top sirloin, was $14.99/lb, new lower price" }
    },
    chuckroast: {
      foodsco: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Beef Select boneless, about 2.74 lb, sale $19.15 (was $24.63)" },
      walmart: { p: 7.97, t: "shelf", v: "2026-11-29", note: "Choice Angus 1.6–2.85 lb $17.93" },
      aldi:    { p: 6.89, t: "shelf", v: "2026-11-30", note: "USDA Premium Beef Chuck Roast, $6.89/lb — Aldi (API.SH); seasoned chuck roast $5.79/lb" }
    },
    wings: {
      foodsco: { p: 2, t: "shelf", v: "2026-11-29", note: "Championship frozen 40 oz, sale $5.00 (was $7.99)" },
      walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Foster Farms value pack 4.25–4.75 lb $12.86, rollback" },
      aldi:    { p: 2.9, t: "shelf", v: "2026-11-30", size: "64 oz", note: "Kirkwood Chicken Wings, frozen 64 oz $11.59 — Aldi (API.SH); fresh family pack $4.19/lb out of stock" },
      target: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Foster Farms party wings 1–2.5 lb, max $6.74" }
    },
    wholechicken: {
      foodsco: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Sanderson twin pack, about 11 lb $19.78 (single $1.89/lb)" },
      aldi:    { p: 1.49, t: "shelf", v: "2026-11-30", note: "Sanderson Farms Whole Young Chicken, $1.49/lb — Aldi (API.SH)" }
    },
    rotisserie: {
      foodsco: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Private Selection hot, 32 oz" },
      walmart: { p: 5.97, t: "shelf", v: "2026-11-29", note: "hot, 2.25 lb" }
    },
    bacon: {
      walmart:    { p: 4.54, t: "shelf", v: "2026-11-28", size: "16 oz", note: "12 oz $4.28" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Farmer John, was $9.99 — Rosedale #377" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", size: "16 oz" },
      groceryoutlet: { p: 4.99, t: "online", v: "2026-11-29", size: "12 oz", note: "Smithfield" },
      aldi:       { p: 4.15, t: "shelf", v: "2026-11-30", note: "Appleton Farms Thick Cut Bacon, 16 oz — Aldi (API.SH); Premium Sliced $4.49" },
      sams:        { p: 3.49, t: "member", v: "2026-11-29", size: "3 lb", note: "3 lb $10.47" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Bar S, sale was $6.99, ends Dec 2" },
      foodmaxx:    { p: 4.99, t: "online", v: "2026-11-29", size: "12 oz", note: "Farmer John, was $6.99, ends Dec 1" },
      vons:        { p: 5.99, t: "shelf", v: "2026-11-29", size: "16 oz", note: "sale, was $7.99" }
    },
    turkey: {
      walmart:    { p: 1.98, t: "shelf", v: "2026-11-28", note: "FESTIVE frozen 1 lb roll" },
      target:     { p: 5.29, t: "shelf", v: "2026-11-28", note: "93/7, 1 lb" },
      groceryoutlet: { p: 3.99, t: "online", v: "2026-11-29", note: "Butterball 90/10, 16 oz" },
      aldi:       { p: 2.19, t: "shelf", v: "2026-11-30", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH); 19.2 oz $5.49; 48 oz $9.95" },
      sams:        { p: 4.55, t: "member", v: "2026-11-29", note: "Jennie-O 93/7, 5 lb $22.77" },
      smartfinal:  { p: 3.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.99, t: "online", v: "2026-11-29" },
      vons:        { p: 5.99, t: "shelf", v: "2026-11-29" }
    },
    milkgal: {
      walmart:    { p: 3.68, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Rosedale #377; $1 off w/ buy Oreo clip avail" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-29", note: "Good & Gather Vitamin D whole milk" },
      groceryoutlet: { p: 4.19, t: "online", v: "2026-11-29", note: "LadyLee" },
      aldi:       { p: 3.68, t: "shelf", v: "2026-11-30", note: "Friendly Farms Whole Milk, 1 gal — Aldi (API.SH)" },
      sams:        { p: 4.47, t: "member", v: "2026-11-29" },
      smartfinal:  { p: 4.79, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 4.79, t: "online", v: "2026-11-29" },
      vons:        { p: 5.49, t: "shelf", v: "2026-11-29", note: "$1 off w/ buy Oreo clip avail, unlimited, expires Dec 31" }
    },
    butter: {
      walmart:    { p: 2.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, Lucerne" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 1.99, t: "shelf", v: "2026-11-30", note: "Countryside Creamery Salted Butter Quarters, 16 oz — was $2.89 — Aldi (API.SH)" },
      costco:     { p: 5.50, t: "online", v: "2026-11-29", size: "4 × 8 oz", note: "Kirkland grass-fed, 2 lb $10.99 — costco.com online" },
      sams:        { p: 2.24, t: "member", v: "2026-11-29", size: "4 lb", note: "16 sticks, 4 lb $8.94" },
      smartfinal:  { p: 3.99, t: "shelf", v: "2026-11-29", note: "unsalted European style" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29" },
      vons:        { p: 6.49, t: "shelf", v: "2026-11-29", note: "clip avail, unlimited, expires Dec 15" }
    },
    slicedcheese: {
      aldi:       { p: 1.59, t: "shelf", v: "2026-11-30", note: "Happy Farms Deli Sliced Sharp Cheddar, 8 oz — Aldi (API.SH); American singles 12 oz $1.85" },
      walmart:    { p: 2.48, t: "shelf", v: "2026-11-28", size: "16 oz / 24 slices" },
      target:     { p: 3.99, t: "shelf", v: "2026-11-28", size: "12 oz / 16 slices" },
      costco:     { p: 1.50, t: "online", v: "2026-11-29", size: "96 slices / 4 lb", note: "Kraft 4 lb $11.99 — costco.com online" },
      sams:        { p: 1.59, t: "member", v: "2026-11-29", size: "72 ct / 3 lb", note: "Kraft 3 lb $9.54" },
      smartfinal:  { p: 2.86, t: "shelf", v: "2026-11-29", size: "slices", note: "Kraft Singles 12 oz $4.29" },
      foodmaxx:    { p: 3.33, t: "online", v: "2026-11-29", size: "16 ct", note: "Kraft 16 ct (12 oz) $4.99" },
      vons:        { p: 3.75, t: "shelf", v: "2026-11-29", size: "24 ct", note: "Kraft 24 ct $7.49" }
    },
    whitebread: {
      walmart:    { p: 1.52, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 24 oz Country White, was $4.49" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.39, t: "online", v: "2026-11-29", note: "Old Home 20 oz" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" },
      sams:        { p: 2.49, t: "member", v: "2026-11-29", size: "2 × 20 oz", note: "Instant Savings, was $5.38, ends Nov 30" },
      smartfinal:  { p: 2.79, t: "shelf", v: "2026-11-29", note: "Bimbo 20 oz, sale was $3.99, ends Dec 2" },
      foodmaxx:    { p: 1.99, t: "online", v: "2026-11-29", size: "16 oz" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29", note: "2 clip coupons avail, one unlimited expires Dec 31" }
    },
    buns: {
      walmart:    { p: 1.58, t: "shelf", v: "2026-11-28", size: "8 ct" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 14 oz" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28", size: "8 ct" },
      groceryoutlet: { p: 1.59, t: "online", v: "2026-11-29", note: "Old Home 8 ct, 11 oz" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" },
      sams:        { p: 1.92, t: "member", v: "2026-11-29", size: "16 ct", note: "16 ct $3.84" },
      smartfinal:  { p: 2, t: "shelf", v: "2026-11-29", note: "24-ct $4.49 must buy 2" },
      foodmaxx:    { p: 1.49, t: "online", v: "2026-11-29" },
      vons:        { p: 1.99, t: "shelf", v: "2026-11-29" }
    },
    rice: {
      walmart:    { p: 3.52, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 3.79, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.69, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 3.99, t: "shelf", v: "2026-11-30", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb $3.99 — Aldi (API.SH); 3 lb long grain $2.65" },
      costco:     { p: 3.20, t: "online", v: "2026-11-29", size: "bulk bag", note: "Supreme 25 lb $15.99; Homai Calrose 25 lb $17.99 — costco.com online" },
      sams:        { p: 2.3, t: "member", v: "2026-11-29", size: "bulk bag", note: "50 lb $22.98; Minute Instant 72 oz $5.84 sale ends Dec 15" },
      foodmaxx:    { p: 7.45, t: "online", v: "2026-11-29", size: "16 oz", note: "16 oz $1.49" },
      vons:        { p: 24.45, t: "shelf", v: "2026-11-29", size: "8.8 oz pouch", note: "8.8 oz pouch $2.69" }
    },
    spaghetti: {
      walmart:    { p: 1.36, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.39, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.19, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 0.95, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" },
      costco:     { p: 1.59, t: "online", v: "2026-11-29", size: "8 × 17.6 oz", note: "Garofalo organic, 8.8 lb $13.99 — costco.com online" },
      sams:        { p: 0.91, t: "member", v: "2026-11-29", size: "6 × 1 lb", note: "6-pack $5.48" },
      smartfinal:  { p: 1.49, t: "shelf", v: "2026-11-29", note: "sale, was $1.79, ends Dec 2" },
      foodmaxx:    { p: 2.29, t: "online", v: "2026-11-29", note: "Barilla 16 oz $2.29; La Moderna 7 oz $0.99" },
      vons:        { p: 1.69, t: "shelf", v: "2026-11-29" }
    },
    blackbeans: {
      walmart:    { p: 0.92, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 0.99, t: "shelf", v: "2026-11-28", size: "15.5 oz can" },
      groceryoutlet: { p: 1.19, t: "online", v: "2026-11-29", note: "SimplyGO Organic" },
      aldi:       { p: 0.85, t: "shelf", v: "2026-11-30", note: "ALDI Black Beans, 15 oz — Aldi (API.SH)" },
      costco:     { p: 1.31, t: "online", v: "2026-11-29", size: "8 × 15 oz", note: "S&W organic 8-pack $10.49 — costco.com online" },
      sams:        { p: 0.87, t: "member", v: "2026-11-29", size: "8 × 15.5 oz", note: "Instant Savings $1.50 off, was $8.48, ends Dec 14" },
      smartfinal:  { p: 1.29, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.19, t: "online", v: "2026-11-29" },
      vons:        { p: 1.79, t: "shelf", v: "2026-11-29" }
    },
    tuna: {
      walmart:    { p: 0.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 1.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 0.89, t: "online", v: "2026-11-29", note: "Duchess" },
      aldi:       { p: 0.95, t: "shelf", v: "2026-11-30", note: "Northern Catch Chunk Light Tuna in Water, 5 oz — Aldi (API.SH)" },
      costco:     { p: 1.25, t: "online", v: "2026-11-29", size: "12 × 7 oz", note: "Chicken of the Sea 12-pack $20.99; Kirkland albacore 8×7oz $20.99 — costco.com online" },
      smartfinal:  { p: 0.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 0.99, t: "online", v: "2026-11-29", note: "was $1.79, ends Dec 1" },
      vons:        { p: 1.5, t: "shelf", v: "2026-11-29", note: "sale, was $2.49" }
    },
    peanutbutter: {
      walmart:    { p: 2.24, t: "shelf", v: "2026-11-28" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", size: "Skippy 16.3 oz" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz — Aldi (API.SH); 18 oz $1.59" },
      costco:     { p: 2.16, t: "online", v: "2026-11-29", size: "2 × 48 oz", note: "Skippy 96 oz $12.99 — costco.com online" },
      sams:        { p: 1.56, t: "member", v: "2026-11-29", size: "2 × 40 oz", note: "Member's Mark natural creamy 80 oz $7.78" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", size: "18 oz" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29" },
      vons:        { p: 5.99, t: "shelf", v: "2026-11-29" }
    },
    cheerios: {
      walmart:    { p: 2.97, t: "shelf", v: "2026-11-28", size: "8.9 oz", note: "Rollback, was $3.47; Family 18 oz $4.97" },
      target:     { p: 5.29, t: "shelf", v: "2026-11-28", size: "18 oz family" },
      groceryoutlet: { p: 4.99, t: "online", v: "2026-11-29", size: "18.8 oz family", note: "Honey Nut family; Pumpkin Spice $1.99 in the ad" },
      costco:     { p: 2.27, t: "online", v: "2026-11-29", size: "twin pack", note: "2 × 20.35 oz, $8.49 — costco.com online" },
      sams:        { p: 1.83, t: "member", v: "2026-11-29", size: "bulk box", note: "40.7 oz $6.88" },
      smartfinal:  { p: 5.99, t: "shelf", v: "2026-11-29", size: "18 oz family", note: "clip coupon $1.00 off avail" },
      foodmaxx:    { p: 6.29, t: "online", v: "2026-11-29", size: "large box", note: "Large 12 oz $6.99; Honey Nut 10.8 oz $5.99" }
    },
    sugar: {
      walmart:    { p: 2.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377, was $5.39; coupon avail" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.29, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 2.79, t: "shelf", v: "2026-11-30", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" },
      costco:     { p: 5.60, t: "online", v: "2026-11-29", size: "organic bulk", note: "Kirkland organic 10 lb $13.99 — no plain white listed — costco.com online" },
      sams:        { p: 2.99, t: "member", v: "2026-11-29", size: "bulk bag", note: "C&H 10 lb $7.48" },
      smartfinal:  { p: 3.89, t: "shelf", v: "2026-11-29", note: "sale, was $4.59" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29", note: "was $3.89, ends Dec 1" },
      vons:        { p: 3.79, t: "shelf", v: "2026-11-29", note: "Savings Lock, was $5.39" }
    },
    flour: {
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28", note: "Rollback, was $2.38" },
      albertsons: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 2.39, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 1.85, t: "shelf", v: "2026-11-30", note: "Baker's Corner All Purpose Flour, 5 lb — was $1.95 — Aldi (API.SH)" },
      costco:     { p: 5.00, t: "online", v: "2026-11-29", size: "organic bulk", note: "Kirkland organic 2 × 10 lb $19.99 — costco.com online" },
      sams:        { p: 2.08, t: "member", v: "2026-11-29", size: "bulk bag", note: "25 lb $10.38" },
      smartfinal:  { p: 2.69, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.99, t: "online", v: "2026-11-29", note: "was $4.18, ends Dec 1" },
      vons:        { p: 2.75, t: "shelf", v: "2026-11-29", size: "bulk bag", note: "10 lb $5.49, sale was $5.99" }
    },
    frozenpizza: {
      walmart:    { p: 4.46, t: "shelf", v: "2026-11-28", note: "Rollback, was $4.97; Red Baron 17.89 oz $4.82" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", note: "Red Baron 20.61 oz; Circle Buy 1 get 1 25% off select" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", size: "8.5 oz", note: "small DiGiorno; SimplyGO Margherita 15.5 oz $4.99 also" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" },
      costco:     { p: 3.75, t: "online", v: "2026-11-29", size: "4 × 21.52 oz", note: "Kirkland Artisan Crust 4-pack $14.99 — costco.com online" },
      sams:        { p: 4.59, t: "member", v: "2026-11-29", size: "3 pk", note: "3-pack $13.76" },
      smartfinal:  { p: 5.79, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29", note: "Tony's 18.56 oz, was $3.99, ends Dec 1" },
      vons:        { p: 5.99, t: "shelf", v: "2026-11-29", note: "29 oz five cheese" }
    },
    water24: {
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-28" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.49, t: "online", v: "2026-11-29" },
      aldi:       { p: 3.15, t: "shelf", v: "2026-11-30", note: "Puraqua Natural Spring Water, 24 pack — Aldi (API.SH); purified 24 pack $3.19" },
      sams:        { p: 2.57, t: "member", v: "2026-11-29", size: "40 pk", note: "40-pack $4.28" },
      smartfinal:  { p: 5.99, t: "shelf", v: "2026-11-29", note: "Dasani, must buy 2, was $6.99, ends Dec 31" },
      foodmaxx:    { p: 3.78, t: "online", v: "2026-11-29", note: "was $4.49, ends Dec 1" },
      vons:        { p: 3.99, t: "shelf", v: "2026-11-29" }
    },
    watergal: {
      walmart:    { p: 1.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.00, t: "shelf", v: "2026-12-01", note: "Save All Month clip ($0.89) ended Nov 30; shelf $3.00" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.29, t: "online", v: "2026-11-29" },
      aldi:       { p: 1.35, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" },
      sams:        { p: 0.98, t: "member", v: "2026-11-29", size: "6 × 1 gal", note: "6-pack $5.88" },
      smartfinal:  { p: 1.99, t: "shelf", v: "2026-11-29", note: "Arrowhead" },
      foodmaxx:    { p: 1, t: "online", v: "2026-11-29", note: "was $1.29, ends Dec 1" }
    },
    oj: {
      walmart:    { p: 4.27, t: "shelf", v: "2026-11-28" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28", size: "52 fl oz", note: "no 64 oz listed at #1384; Tropicana 46 oz $4.19" },
      groceryoutlet: { p: 5.19, t: "online", v: "2026-11-29", note: "Crystal Creamery" },
      aldi:       { p: 3.75, t: "shelf", v: "2026-11-30", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" },
      sams:        { p: 4.52, t: "member", v: "2026-11-29", size: "2 × 52 fl oz", note: "2-pack $7.34" },
      smartfinal:  { p: 4.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 3.69, t: "online", v: "2026-11-29", note: "Bayview Farms 64 oz $3.69; Sunnyside 16 oz $1.49" }
    },
    porkshoulder: {
      albertsons: { p: 1.99, t: "member", v: "2026-11-29", note: "RED HOT DEAL, bone-in, sold in the bag" }
    },
    salmon: {
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "5 oz portion, farm raised" },
      aldi:       { p: 2.81, t: "shelf", v: "2026-11-30", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" },
      walmart:    { p: 3.43, t: "shelf", v: "2026-11-29", size: "0.95–1.2 lb pack", note: "Marketside fillets $11.81 for ~1.1 lb — 5 oz portion ≈ $3.43 (Walmart connector, ZIP 93309)" }
    },
    shrimp: {
      foodsco: { p: 7.99, t: "shelf", v: "2026-11-29", note: "Kroger P&D 2 lb, sale $15.98 (was $17.98)" },
      walmart: { p: 9.01, t: "shelf", v: "2026-11-29", note: "Great Value small P&D 12 oz $6.76" },
      aldi:    { p: 9.49, t: "shelf", v: "2026-11-30", note: "Peeled, Deveined & Tail-Off Raw Shrimp, $9.49/lb — Aldi (API.SH); EZ Peel 12 oz $6.29 ($8.39/lb); Extra Jumbo Raw 32 oz $13.99 ($6.99/lb)" },
      target: { p: 10.49, t: "shelf", v: "2026-11-29", note: "Good & Gather 31/40 16 oz $10.49" }
    },
    tilapia: {
      foodsco: { p: 5, t: "shelf", v: "2026-11-29", note: "Kroger frozen 2 lb $10.00" },
      walmart: { p: 6.28, t: "shelf", v: "2026-11-29", note: "Great Value frozen 1 lb bag" },
      aldi:    { p: 4.43, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH); fresh fillets $6.79/lb" },
      target: { p: 6.66, t: "shelf", v: "2026-11-29", note: "Good & Gather frozen fillets 24 oz $9.99" }
    },
    saladkits: {
      albertsons: { p: 3.00, t: "member", v: "2026-11-29", note: "2 for $6 when you buy 2 or more" },
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-29", note: "Taylor Farms kit $3.97 — Mediterranean Crunch 10.89 oz (Walmart connector, ZIP 93309)" }
    },
    sausage: {
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "Johnsonville 19 oz or Nathan's Beef Franks" },
      aldi:       { p: 5.45, t: "shelf", v: "2026-11-30", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" },
      walmart:    { p: 6.92, t: "shelf", v: "2026-11-29", note: "Johnsonville Brats 19 oz $6.92 (Walmart connector, ZIP 93309)" }
    },
    tostitos: {
      albertsons: { p: 2.49, t: "clip", v: "2026-11-29", note: "$2.49 ea when you buy 3, limit 2 offers/household — was $5.49" },
      aldi:       { p: 5.94, t: "shelf", v: "2026-11-30", size: "17 oz", note: "Tostitos Hint of Lime Bite Size Rounds, 17 oz — Aldi (API.SH)" },
      walmart:    { p: 4.34, t: "shelf", v: "2026-11-29", note: "Hint of Lime 11 oz $4.34 (Walmart connector, ZIP 93309)" }
    },
    cheetos: {
      albertsons: { p: 5.49, t: "shelf", v: "2026-11-29", note: "8.5 oz Crunchy Flamin' Hot; also Pretzels 10 oz $5.49 (OOS)" },
      aldi:       { p: 5.94, t: "shelf", v: "2026-11-30", size: "15 oz", note: "Cheetos Flamin' Hot Crunchy, 15 oz — Aldi (API.SH); Flamin Hot Limon 8.5 oz $3.97" },
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin' Hot 8.5 oz $3.97 (Walmart connector, ZIP 93309)" }
    },
    ruffles: {
      albertsons: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Sea Salt 6 oz" },
      walmart:    { p: 3.64, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt 6 oz $3.64 (Walmart connector, ZIP 93309)" }
    },
    bricecream: {
      albertsons: { p: 3.00, t: "clip", v: "2026-11-29", note: "with app coupons, was $5.49; Cotton Candy + World Class Chocolate" },
      walmart:    { p: 3.58, t: "shelf", v: "2026-11-29", note: "Pralines n Cream 14 oz $3.58 (Walmart connector, ZIP 93309)" }
    }
    // Everything else: not priced yet anywhere. Rows show as "not priced yet".
  },

  // Timed deals. expires is REQUIRED — a deal never ships without an end.
  // deal types: monthly / weekly / daily. qty = quantity limit / buy requirement.
  deals: [
    {
      itemId: "coke", storeId: "albertsons", price: 5.49, was: 7.99,
      type: "clip", dealType: "weekly",
      title: "Coke 6-pack bottles — $5.49 each when you buy 2",
      titleEs: "Botellas de Coca-Cola, paquete de 6 — $5.49 c/u al comprar 2",
      terms: "Clip the Just For You coupon in the Albertsons app, then buy 2. Single 6-pack $7.99. Verified Nov 28 at Brundage — the Rosedale #377 store doesn't carry 6-pack bottles, so this may be Brundage-only.",
      termsEs: "Recorta el cupón Just For You en la app de Albertsons y compra 2. Un paquete de 6 solo cuesta $7.99. Verificado el 28 de nov. en Brundage — la tienda Rosedale #377 no vende botellas en paquete de 6, así que puede ser solo en Brundage.",
      qty: "Buy 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-28"
    },
    {
      itemId: "benjerrys", storeId: "target", price: 4.00, was: 5.19,
      type: "shelf", dealType: "weekly",
      title: "Ben & Jerry's pint — 2 for $8 ($4.00 each)",
      titleEs: "Pinta de Ben & Jerry's — 2 por $8 ($4.00 c/u)",
      terms: "Buy 2 for $8 at Target. Single pint $5.19. Confirmed Nov 28 at #1384.",
      termsEs: "Compra 2 por $8 en Target. Una pinta sola cuesta $5.19. Confirmado el 28 de nov. en #1384.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-28"
    },
    {
      itemId: "doritos", storeId: "target", price: 5.00, was: 6.69,
      type: "shelf", dealType: "weekly",
      title: "Doritos / Funyuns party size — 2 for $10 ($5.00 each)",
      titleEs: "Doritos / Funyuns tamaño fiesta — 2 por $10 ($5.00 c/u)",
      terms: "Buy 2 for $10 on select chips, snacks & dips at Target. Single bag $6.69. Confirmed Nov 28 at #1384.",
      termsEs: "Compra 2 por $10 en papitas, botanas y dips selectos en Target. Una bolsa sola cuesta $6.69. Confirmado el 28 de nov. en #1384.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-28"
    },
    // ---- Albertsons Dec 2–8 ad (Orlando's screenshots, Dec 1) ----
    {
      itemId: "groundbeef", storeId: "albertsons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Ground beef 80% lean, 3 lb pack — $3.99/lb (RED HOT DEAL)",
      titleEs: "Carne molida de res 80% magra, paquete de 3 lb — $3.99/lb (OFERTA CALIENTE)",
      terms: "RED HOT DEAL, member price. Fresh 80% lean ground beef, sold in a 3 lb pack for $11.97. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Carne molida fresca 80% magra, se vende en paquete de 3 lb por $11.97. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "chicken", storeId: "albertsons", price: 1.99, was: 4.99,
      type: "member", dealType: "weekly",
      title: "Chicken breast, service counter — $1.99/lb",
      titleEs: "Pechuga de pollo, mostrador de servicio — $1.99/lb",
      terms: "Member price, fresh bulk boneless skinless chicken breasts at the full-service meat counter. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, pechugas frescas sin hueso ni piel a granel en el mostrador de servicio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "shrimp", storeId: "albertsons", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Colossal raw shrimp, 16-20 ct, previously frozen — $7.99/lb",
      titleEs: "Camarón crudo colosal, 16-20 uds., previamente congelado — $7.99/lb",
      terms: "Member price, previously frozen. First shrimp price at Albertsons. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, previamente congelado. Primer precio de camarón en Albertsons. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bacon", storeId: "albertsons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Signature SELECT thick sliced bacon, 48 oz+ — $3.99/lb",
      titleEs: "Tocino Signature SELECT de rebanada gruesa, 48 oz o más — $3.99/lb",
      terms: "RED HOT DEAL, member price. Thick sliced bacon 48 oz or more, $11.97 for the 3 lb pack. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Tocino de rebanada gruesa de 48 oz o más, $11.97 por el paquete de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "avocados", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      titleEs: "Aguacates Hass, medianos y maduros — 99¢ c/u",
      terms: "Member price. Same 99¢ as last week's ad. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Los mismos 99¢ del anuncio de la semana pasada. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peppers", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Green bell peppers — 99¢ each",
      titleEs: "Pimientos verdes — 99¢ c/u",
      terms: "Member price. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peanutbutter", storeId: "albertsons", price: 2.49, was: 3.59,
      type: "member", dealType: "weekly",
      title: "Jif peanut butter, 16 oz — $2.49 (Pick 4: buy 4+)",
      titleEs: "Mantequilla de maní Jif, 16 oz — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single jar $3.59. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un frasco solo cuesta $3.59. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "frozenpizza", storeId: "albertsons", price: 4.99, was: 7.99,
      type: "member", dealType: "weekly",
      title: "DiGiorno pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza DiGiorno — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pizza $7.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Una pizza sola cuesta $7.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tortflour", storeId: "albertsons", price: 1.99, was: 2.99,
      type: "member", dealType: "weekly",
      title: "Mission flour tortillas, 10 ct — $1.99 (Pick 4: buy 4+)",
      titleEs: "Tortillas de harina Mission, 10 uds. — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pack $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un paquete solo cuesta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "spaghetti", storeId: "albertsons", price: 1.29, was: 2.49,
      type: "member", dealType: "weekly",
      title: "Barilla pasta, 16 oz — $1.29 (buy 2)",
      titleEs: "Pasta Barilla, 16 oz — $1.29 (compra 2)",
      terms: "Mix or match — buy 2. Single box $2.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 2. Una caja sola cuesta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheddar", storeId: "albertsons", price: 1.99, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Lucerne shredded cheddar, 8 oz — $1.99 (buy 3)",
      titleEs: "Queso cheddar rallado Lucerne, 8 oz — $1.99 (compra 3)",
      terms: "Mix or match — buy 3. Single bag $3.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 3. Una bolsa sola cuesta $3.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "turkey", storeId: "albertsons", price: 3.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Jennie-O 93% lean ground turkey, 16 oz — $3.99 (digital only, limit 2)",
      titleEs: "Pavo molido Jennie-O 93% magro, 16 oz — $3.99 (solo digital, límite de 2)",
      terms: "Digital Only coupon, limit 2. Ends with the ad (Dec 8).",
      termsEs: "Cupón solo digital, límite de 2. Termina con el anuncio (8 de dic.).",
      qty: "Limit 2", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tostitos", storeId: "albertsons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Tostitos Hint of Lime, 11 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Buy 2 get 2 free on Tostitos, Cheetos, Smartfood or Lay's Dip — 4 bags for $10.98. Single bag $5.49. Ends with the ad (Dec 8).",
      termsEs: "Compra 2 y llévate 2 gratis en Tostitos, Cheetos, Smartfood o Lay's Dip — 4 bolsas por $10.98. Una bolsa sola cuesta $5.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "whitebread", storeId: "albertsons", price: 2.00, was: 3.99,
      type: "member", dealType: "weekly",
      title: "Wonder Classic White bread — $2.00/loaf (buy 1 get 1 free)",
      titleEs: "Pan blanco Wonder Classic — $2.00 por barra (compra 1 y llévate 1 gratis)",
      terms: "Buy 1 get 1 free, member price. Single loaf up to $3.99, so two loaves for $3.99. Ends with the ad (Dec 8).",
      termsEs: "Compra 1 y llévate 1 gratis, precio para miembros. Una barra sola cuesta hasta $3.99, así que dos barras por $3.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 1 Get 1 Free", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    // ---- Same 14 deals at Vons (shared weekly ad) ----
    {
      itemId: "groundbeef", storeId: "vons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Ground beef 80% lean, 3 lb pack — $3.99/lb (RED HOT DEAL)",
      titleEs: "Carne molida de res 80% magra, paquete de 3 lb — $3.99/lb (OFERTA CALIENTE)",
      terms: "RED HOT DEAL, member price. Fresh 80% lean ground beef, sold in a 3 lb pack for $11.97. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Carne molida fresca 80% magra, se vende en paquete de 3 lb por $11.97. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "chicken", storeId: "vons", price: 1.99, was: 4.99,
      type: "member", dealType: "weekly",
      title: "Chicken breast, service counter — $1.99/lb",
      titleEs: "Pechuga de pollo, mostrador de servicio — $1.99/lb",
      terms: "Member price, fresh bulk boneless skinless chicken breasts at the full-service meat counter. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, pechugas frescas sin hueso ni piel a granel en el mostrador de servicio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "shrimp", storeId: "vons", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Colossal raw shrimp, 16-20 ct, previously frozen — $7.99/lb",
      titleEs: "Camarón crudo colosal, 16-20 uds., previamente congelado — $7.99/lb",
      terms: "Member price, previously frozen. First shrimp price at Albertsons. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, previamente congelado. Primer precio de camarón en Albertsons. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bacon", storeId: "vons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Signature SELECT thick sliced bacon, 48 oz+ — $3.99/lb",
      titleEs: "Tocino Signature SELECT de rebanada gruesa, 48 oz o más — $3.99/lb",
      terms: "RED HOT DEAL, member price. Thick sliced bacon 48 oz or more, $11.97 for the 3 lb pack. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Tocino de rebanada gruesa de 48 oz o más, $11.97 por el paquete de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "avocados", storeId: "vons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      titleEs: "Aguacates Hass, medianos y maduros — 99¢ c/u",
      terms: "Member price. Same 99¢ as last week's ad. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Los mismos 99¢ del anuncio de la semana pasada. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peppers", storeId: "vons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Green bell peppers — 99¢ each",
      titleEs: "Pimientos verdes — 99¢ c/u",
      terms: "Member price. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peanutbutter", storeId: "vons", price: 2.49, was: 3.59,
      type: "member", dealType: "weekly",
      title: "Jif peanut butter, 16 oz — $2.49 (Pick 4: buy 4+)",
      titleEs: "Mantequilla de maní Jif, 16 oz — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single jar $3.59. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un frasco solo cuesta $3.59. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "frozenpizza", storeId: "vons", price: 4.99, was: 7.99,
      type: "member", dealType: "weekly",
      title: "DiGiorno pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza DiGiorno — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pizza $7.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Una pizza sola cuesta $7.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tortflour", storeId: "vons", price: 1.99, was: 2.99,
      type: "member", dealType: "weekly",
      title: "Mission flour tortillas, 10 ct — $1.99 (Pick 4: buy 4+)",
      titleEs: "Tortillas de harina Mission, 10 uds. — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pack $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un paquete solo cuesta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "spaghetti", storeId: "vons", price: 1.29, was: 2.49,
      type: "member", dealType: "weekly",
      title: "Barilla pasta, 16 oz — $1.29 (buy 2)",
      titleEs: "Pasta Barilla, 16 oz — $1.29 (compra 2)",
      terms: "Mix or match — buy 2. Single box $2.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 2. Una caja sola cuesta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheddar", storeId: "vons", price: 1.99, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Lucerne shredded cheddar, 8 oz — $1.99 (buy 3)",
      titleEs: "Queso cheddar rallado Lucerne, 8 oz — $1.99 (compra 3)",
      terms: "Mix or match — buy 3. Single bag $3.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 3. Una bolsa sola cuesta $3.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "turkey", storeId: "vons", price: 3.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Jennie-O 93% lean ground turkey, 16 oz — $3.99 (digital only, limit 2)",
      titleEs: "Pavo molido Jennie-O 93% magro, 16 oz — $3.99 (solo digital, límite de 2)",
      terms: "Digital Only coupon, limit 2. Ends with the ad (Dec 8).",
      termsEs: "Cupón solo digital, límite de 2. Termina con el anuncio (8 de dic.).",
      qty: "Limit 2", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tostitos", storeId: "vons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Tostitos Hint of Lime, 11 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Buy 2 get 2 free on Tostitos, Cheetos, Smartfood or Lay's Dip — 4 bags for $10.98. Single bag $5.49. Ends with the ad (Dec 8).",
      termsEs: "Compra 2 y llévate 2 gratis en Tostitos, Cheetos, Smartfood o Lay's Dip — 4 bolsas por $10.98. Una bolsa sola cuesta $5.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "whitebread", storeId: "vons", price: 2.00, was: 3.99,
      type: "member", dealType: "weekly",
      title: "Wonder Classic White bread — $2.00/loaf (buy 1 get 1 free)",
      titleEs: "Pan blanco Wonder Classic — $2.00 por barra (compra 1 y llévate 1 gratis)",
      terms: "Buy 1 get 1 free, member price. Single loaf up to $3.99, so two loaves for $3.99. Ends with the ad (Dec 8).",
      termsEs: "Compra 1 y llévate 1 gratis, precio para miembros. Una barra sola cuesta hasta $3.99, así que dos barras por $3.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 1 Get 1 Free", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    // ---- Extra food deals from the Dec 2–8 ad (items NOT on the 64-item list; Albertsons only, no price-table entry) ----
    {
      itemId: "porkspareribs", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Pork spareribs or pork loin end chops, value pack — $1.99/lb (RED HOT DEAL)",
      titleEs: "Costillas de cerdo o chuletas de lomo, paquete familiar — $1.99/lb (OFERTA CALIENTE)",
      terms: "RED HOT DEAL. Pork spareribs, previously frozen, or pork loin assorted end chops, bone-in, value pack. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE. Costillas de cerdo, previamente congeladas, o chuletas de lomo surtidas con hueso, paquete familiar. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "nybonein", storeId: "albertsons", price: 7.99, was: null, type: "member",
      dealType: "weekly",
      title: "New York steak, bone-in, value pack — $7.99/lb",
      titleEs: "Bistec New York con hueso, paquete familiar — $7.99/lb",
      terms: "Bone-in New York steak, value pack. Same $7.99/lb as the colossal shrimp in the ad. Ends with the ad (Dec 8).",
      termsEs: "Bistec New York con hueso, paquete familiar. Mismo $7.99/lb que el camarón colosal del anuncio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mandarins", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Mandarins, 3 lb bag — $2.99 (digital only)",
      titleEs: "Mandarinas, bolsa de 3 lb — $2.99 (solo digital)",
      terms: "Digital coupon only. Mandarins, 3 lb bag. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Mandarinas, bolsa de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "berries", storeId: "albertsons", price: 2.0, was: null, type: "clip",
      dealType: "weekly",
      title: "Blackberries, blueberries or raspberries, 6 oz — $2.00 ea (2 for $4, digital only)",
      titleEs: "Moras, arándanos o frambuesas, 6 oz — $2.00 c/u (2 por $4, solo digital)",
      terms: "Digital coupon only. Blackberries, blueberries or raspberries, 6 oz package, 2 for $4. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Moras, arándanos o frambuesas, paquete de 6 oz, 2 por $4. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $4",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "produce99", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Mangos, eggplant, garden salad or baby carrots — 99¢ ea",
      titleEs: "Mangos, berenjena, ensalada de jardín o zanahorias bebé — 99¢ c/u",
      terms: "Member price. Mangos, eggplant, Signature SELECT garden salad 12 oz, or baby carrots 1 lb package — all 99¢ each. Same 99¢ as the avocados and peppers. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Mangos, berenjena, ensalada de jardín Signature SELECT 12 oz, o zanahorias bebé paquete de 1 lb — todo a 99¢ cada uno. Mismo 99¢ que los aguacates y los pimientos. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "apples99", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Envy apples, navel oranges or onions — 99¢/lb",
      titleEs: "Manzanas Envy, naranjas navel o cebollas — 99¢/lb",
      terms: "Member price. Envy apples, navel oranges, brown or white onions — all 99¢ per pound. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Manzanas Envy, naranjas navel, cebollas morenas o blancas — todo a 99¢ por libra. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "friedchicken8pc", storeId: "albertsons", price: 5.99, was: null, type: "member",
      dealType: "daily",
      title: "8-piece fried, baked or mango habanero chicken — $5.99 (Monday Dec 7 only)",
      titleEs: "Pollo frito, horneado o mango habanero de 8 piezas — $5.99 (solo lunes 7 de dic.)",
      terms: "Monday Dec 7 only. 8 piece chicken (2 breasts, 2 wings, 3 legs, 2 thighs), fried, baked or mango habanero.",
      termsEs: "Solo el lunes 7 de dic. Pollo de 8 piezas (2 pechugas, 2 alas, 3 piernas, 2 muslos), frito, horneado o mango habanero.",
      qty: "No limit shown",
      starts: "2026-12-07T00:00:00-08:00", expires: "2026-12-07T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "coke12pk", storeId: "albertsons", price: 5.77, was: null, type: "clip",
      dealType: "weekly",
      title: "Coke, Pepsi, 7 Up or Dr Pepper, 12-pack cans — $5.77 ea (buy 5+)",
      titleEs: "Coca-Cola, Pepsi, 7 Up o Dr Pepper, paquete de 12 latas — $5.77 c/u (compra 5+)",
      terms: "Digital coupon only, mix or match. Coke, Pepsi, 7 Up or Dr Pepper 12 pack 12 oz; Gold Peak Tea 6 pack 16.9 oz; Topo Chico Sabores 8 pack 12 oz — $5.77 each when you buy 5 or more. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital, mezcla o combina. Coca-Cola, Pepsi, 7 Up o Dr Pepper paquete de 12 latas de 12 oz; té Gold Peak paquete de 6 de 16.9 oz; Topo Chico Sabores paquete de 8 de 12 oz — $5.77 cada uno al comprar 5 o más. Termina con el anuncio (8 de dic.).",
      qty: "Buy 5+",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "postcereal", storeId: "albertsons", price: 1.99, was: 2.99, type: "member",
      dealType: "weekly",
      title: "Post cereal, 9.5-13 oz — $1.99 (buy 3)",
      titleEs: "Cereal Post, 9.5-13 oz — $1.99 (compra 3)",
      terms: "Member price when you buy 3, limit 2 offers per household. Post cereal 9.5-13 oz, selected varieties. Single price up to $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro al comprar 3, límite de 2 ofertas por hogar. Cereal Post 9.5-13 oz, variedades seleccionadas. Precio individual hasta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "progressosoup", storeId: "albertsons", price: 1.49, was: 2.49, type: "member",
      dealType: "weekly",
      title: "Progresso soup, 18-19 oz — $1.49 (buy 4)",
      titleEs: "Sopa Progresso, 18-19 oz — $1.49 (compra 4)",
      terms: "Mix or match, member price when you buy 4, limit 2 offers per household. Progresso soup 18-19 oz, selected varieties. Single price up to $2.49. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 4, límite de 2 ofertas por hogar. Sopa Progresso 18-19 oz, variedades seleccionadas. Precio individual hasta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "raospasta", storeId: "albertsons", price: 5.99, was: 10.99, type: "member",
      dealType: "weekly",
      title: "Rao's pasta sauce — $5.99 (buy 2)",
      titleEs: "Salsa para pasta Rao's — $5.99 (compra 2)",
      terms: "Mix or match, member price when you buy 2, limit 2 offers per household. Rao's pasta sauce, selected varieties. Single price up to $10.99. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 2, límite de 2 ofertas por hogar. Salsa para pasta Rao's, variedades seleccionadas. Precio individual hasta $10.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "delimeat", storeId: "albertsons", price: 8.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Dietz & Watson turkey breast or deli cheddar/provolone — $8.99/lb (digital only)",
      titleEs: "Pechuga de pavo Dietz & Watson o queso cheddar/provolone de deli — $8.99/lb (solo digital)",
      terms: "Digital coupon only. Dietz & Watson turkey breast, or medium cheddar or provolone cheese sliced fresh to order — $8.99 per pound. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Pechuga de pavo Dietz & Watson, o queso cheddar mediano o provolone rebanado fresco al momento — $8.99 por libra. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "entenmanns", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Entenmann's donuts, Pop'ems, Popettes or Little Bites — $2.99 (digital only)",
      titleEs: "Donas, Pop'ems, Popettes o Little Bites de Entenmann's — $2.99 (solo digital)",
      terms: "Digital coupon only. Entenmann's donuts 8 ct, Pop'ems 12-13 oz, Popettes 12 oz, mini cakes 4 ct or Little Bites muffins 7.5 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Donas Entenmann's 8 uds., Pop'ems 12-13 oz, Popettes 12 oz, mini pasteles 4 uds. o muffins Little Bites 7.5 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "gmcereal", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "General Mills cereal, 12-12.8 oz — $2.99 (Pick 4: buy 4+)",
      titleEs: "Cereal General Mills, 12-12.8 oz — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. General Mills cereal 12-12.8 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Cereal General Mills 12-12.8 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "doritos9oz", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "Doritos 9-11 oz, Soleil sparkling water 8-pack — $2.99 (Pick 4: buy 4+)",
      titleEs: "Doritos 9-11 oz, agua mineral Soleil paquete de 8 — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Doritos 9-11 oz or Soleil sparkling water 8 pack 12 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Doritos 9-11 oz o agua mineral Soleil paquete de 8 de 12 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "eggogroup", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "Eggo waffles, Jimmy Dean breakfast bowls or string cheese — $2.99 (Pick 4: buy 4+)",
      titleEs: "Waffles Eggo, tazones de desayuno Jimmy Dean o queso en hebras — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Eggo waffles, pancakes or French toast 4-14.8 oz, Jimmy Dean breakfast bowls 7-9 oz, or string cheese 8-12 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Waffles, pancakes o tostadas francesas Eggo 4-14.8 oz, tazones de desayuno Jimmy Dean 7-9 oz, o queso en hebras 8-12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "maltomeal", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Malt-O-Meal cereal, Chips Ahoy or Ritz crackers — $3.49 (Pick 4: buy 4+)",
      titleEs: "Cereal Malt-O-Meal, Chips Ahoy o galletas Ritz — $3.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Malt-O-Meal family size cereal bags 29-36 oz, Nabisco Chips Ahoy! 7-13 oz, or Ritz crackers 16 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Cereal Malt-O-Meal tamaño familiar 29-36 oz, Chips Ahoy! de Nabisco 7-13 oz, o galletas Ritz 16 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "layschips", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Lay's party size potato chips, 13-16 oz — $3.49 (Pick 4: buy 4+)",
      titleEs: "Papas fritas Lay's tamaño fiesta, 13-16 oz — $3.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Lay's party size potato chips 13-16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Papas fritas Lay's tamaño fiesta 13-16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "freschetta", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Freschetta pizza, El Monterey burritos or Tony's pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza Freschetta, burritos El Monterey o pizza Tony's — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Freschetta pizza 17.35-18.79 oz, El Monterey burritos 8 ct, Signature SELECT garlic bread 16 oz, or Tony's pizza 18.56-20.6 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Pizza Freschetta 17.35-18.79 oz, burritos El Monterey 8 uds., pan de ajo Signature SELECT 16 oz, o pizza Tony's 18.56-20.6 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "sanpellegrino", storeId: "albertsons", price: 5.99, was: null, type: "member",
      dealType: "weekly",
      title: "San Pellegrino fruit drinks or Zevia soda — $5.99 (Pick 4: buy 4+)",
      titleEs: "Bebidas de fruta San Pellegrino o refresco Zevia — $5.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. San Pellegrino fruit drinks 6 pack 11.15 oz or Zevia natural soda 6 pack 12 oz cans. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Bebidas de fruta San Pellegrino paquete de 6 de 11.15 oz o refresco natural Zevia paquete de 6 latas de 12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "floridasnatural", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "Florida's Natural OJ 52 oz or LaVazza coffee — $6.99 (Pick 4: buy 4+)",
      titleEs: "Jugo de naranja Florida's Natural 52 oz o café LaVazza — $6.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Florida's Natural 100% orange juice 52 oz or LaVazza coffee 10 oz bags. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Jugo de naranja 100% Florida's Natural 52 oz o café LaVazza bolsas de 10 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cocojune", storeId: "albertsons", price: 2.0, was: null, type: "member",
      dealType: "weekly",
      title: "Cocojune yogurt, 5-6 oz — $2.00 ea (2 for $4)",
      titleEs: "Yogur Cocojune, 5-6 oz — $2.00 c/u (2 por $4)",
      terms: "Member price. Cocojune yogurt 5-6 oz, selected varieties, 2 for $4. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Yogur Cocojune 5-6 oz, variedades seleccionadas, 2 por $4. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $4",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "pillsbury", storeId: "albertsons", price: 2.5, was: null, type: "member",
      dealType: "weekly",
      title: "Pillsbury rolls, biscuits or Chobani Yogurt Flip — $2.50 ea (2 for $5)",
      titleEs: "Panecillos, galletas Pillsbury o Yogurt Flip de Chobani — $2.50 c/u (2 por $5)",
      terms: "Member price. Pillsbury rolls 8-13.9 oz, biscuits 16.3 oz, or Chobani Yogurt Flip 4.6 oz, 2 for $5. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Panecillos Pillsbury 8-13.9 oz, galletas 16.3 oz, o Yogurt Flip de Chobani 4.6 oz, 2 por $5. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $5",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "oncor", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "On-Cor entrées, 24-28 oz frozen — $3.99",
      titleEs: "Platillos On-Cor, 24-28 oz congelados — $3.99",
      terms: "Member price. On-Cor entrées 24-28 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Platillos On-Cor 24-28 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mccain", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "McCain potatoes or onion rings, 15-19 oz frozen — $3.99",
      titleEs: "Papas u aros de cebolla McCain, 15-19 oz congelados — $3.99",
      terms: "Member price. McCain potatoes or onion rings 15-19 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Papas o aros de cebolla McCain 15-19 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "lifeway", storeId: "albertsons", price: 3.5, was: null, type: "member",
      dealType: "weekly",
      title: "Lifeway kefir or Daisy sour cream — $3.50 ea (2 for $7)",
      titleEs: "Kéfir Lifeway o crema agria Daisy — $3.50 c/u (2 por $7)",
      terms: "Member price. Lifeway kefir or smoothie 32 oz, or Daisy sour cream 24 oz, 2 for $7. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Kéfir o licuado Lifeway 32 oz, o crema agria Daisy 24 oz, 2 por $7. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $7",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "starbuckscoffee", storeId: "albertsons", price: 8.99, was: null, type: "member",
      dealType: "weekly",
      title: "Starbucks coffee, 10-12 oz bags or 10 ct K-cups — $8.99",
      titleEs: "Café Starbucks, bolsas de 10-12 oz o 10 K-cups — $8.99",
      terms: "Member price. Starbucks coffee 10-12 oz bags or 10 ct K-cups, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Café Starbucks bolsas de 10-12 oz o 10 K-cups, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "coffeemate", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Coffee-mate creamer or Galbani string cheese — $4.99",
      titleEs: "Crema Coffee-mate o queso en hebras Galbani — $4.99",
      terms: "Member price. Coffee-mate creamer 64 oz or Galbani string cheese 12 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Crema Coffee-mate 64 oz o queso en hebras Galbani 12 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alexia", storeId: "albertsons", price: 5.49, was: null, type: "member",
      dealType: "weekly",
      title: "Alexia potatoes or onion rings, 13.5-28 oz frozen — $5.49",
      titleEs: "Papas o aros de cebolla Alexia, 13.5-28 oz congelados — $5.49",
      terms: "Member price. Alexia potatoes or onion rings 13.5-28 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Papas o aros de cebolla Alexia 13.5-28 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "wowbao", storeId: "albertsons", price: 5.99, was: null, type: "member",
      dealType: "weekly",
      title: "Wow Bao, 10 oz frozen — $5.99",
      titleEs: "Wow Bao, 10 oz congelado — $5.99",
      terms: "Member price. Wow Bao 10 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Wow Bao 10 oz, congelado, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tgifridays", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "TGI Fridays appetizers, 12.5-17.4 oz — $6.99",
      titleEs: "Aperitivos TGI Fridays, 12.5-17.4 oz — $6.99",
      terms: "Member price. TGI Fridays appetizers 12.5-17.4 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Aperitivos TGI Fridays 12.5-17.4 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mahatma", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Mahatma jasmine rice, 2 lb — $3.49",
      titleEs: "Arroz jazmín Mahatma, 2 lb — $3.49",
      terms: "Member price. Mahatma jasmine rice, 2 lb bag. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Arroz jazmín Mahatma, bolsa de 2 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "geishamandarin", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Geisha mandarin oranges, 15 oz — $1.99",
      titleEs: "Mandarinas en lata Geisha, 15 oz — $1.99",
      terms: "Member price. Geisha mandarin oranges, 15 oz can. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Mandarinas en lata Geisha, 15 oz. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "fairlife", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Fairlife or a2 milk, 59 oz — $4.99",
      titleEs: "Leche Fairlife o a2, 59 oz — $4.99",
      terms: "Member price. Fairlife or a2 milk, 59 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Leche Fairlife o a2, 59 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alani", storeId: "albertsons", price: 2.49, was: null, type: "member",
      dealType: "weekly",
      title: "Alani Nu energy, La Colombe coffee or pasta sauce — $2.49 (Pick 4: buy 4+)",
      titleEs: "Energizante Alani Nu, café La Colombe o salsa para pasta — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Alani Nu energy 12 oz, La Colombe coffee 11 oz, pasta sauce 15-24 oz, or Toffifay. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Energizante Alani Nu 12 oz, café La Colombe 11 oz, salsa para pasta 15-24 oz, o Toffifay. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "toasterstrudel", storeId: "albertsons", price: 2.49, was: null, type: "member",
      dealType: "weekly",
      title: "Pillsbury Toaster Strudel, Green Giant veggies or Stouffer's — $2.49 (Pick 4: buy 4+)",
      titleEs: "Toaster Strudel de Pillsbury, vegetales Green Giant o Stouffer's — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Pillsbury Toaster Strudel, Green Giant riced veggies, or Stouffer's Lean Cuisine entrées. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Toaster Strudel de Pillsbury, vegetales de arroz Green Giant, o platillos Lean Cuisine de Stouffer's. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bertolli", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Bertolli appetizer, pot pies or P.F. Chang's — $3.99 (Pick 4: buy 4+)",
      titleEs: "Aperitivo Bertolli, empanadas o P.F. Chang's — $3.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Bertolli appetizer 11 oz, pot pies or dinners 10 oz, Healthy Choice Simply, P.F. Chang's bowls, rice or mini egg rolls, or broth or stock 48 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Aperitivo Bertolli 11 oz, empanadas o cenas 10 oz, Healthy Choice Simply, tazones, arroz o mini rollos de huevo P.F. Chang's, o caldo 48 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "sigoj", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Signature SELECT OJ 52 oz, fries or Smucker's jams — $3.99 (Pick 4: buy 4+)",
      titleEs: "Jugo de naranja Signature SELECT 52 oz, papas fritas o mermeladas Smucker's — $3.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Signature SELECT orange juice 52 oz, restaurant brand fries 16-28 oz frozen, cookies 5-8 oz, or Smucker's jams or preserves 17.25-18 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Jugo de naranja Signature SELECT 52 oz, papas fritas de restaurante 16-28 oz congeladas, galletas 5-8 oz, o mermeladas o conservas Smucker's 17.25-18 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "hotpockets", storeId: "albertsons", price: 4.49, was: null, type: "member",
      dealType: "weekly",
      title: "Hot Pockets, O Organics milk or honey — $4.49 (Pick 4: buy 4+)",
      titleEs: "Hot Pockets, leche O Organics o miel — $4.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Hot Pockets 8.6-9.5 oz, O Organics milk 64 oz, or Arrowhead or O Organics honey 12 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Hot Pockets 8.6-9.5 oz, leche O Organics 64 oz, o miel Arrowhead u O Organics 12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "hersheyholiday", storeId: "albertsons", price: 15.99, was: 19.99, type: "member",
      dealType: "weekly",
      title: "Hershey's holiday stand-up bags — $15.99 (Pick 4: buy 4+)",
      titleEs: "Bolsas navideñas Hershey's — $15.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Holiday Hershey's bags 14.3-15.5 oz, selected varieties. Single member price up to $19.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Bolsas navideñas Hershey's 14.3-15.5 oz, variedades seleccionadas. Precio individual de miembro hasta $19.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "missionchips", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Mission tortilla chips, 9-11 oz — $1.99 (buy 2)",
      titleEs: "Totopos Mission, 9-11 oz — $1.99 (compra 2)",
      terms: "Mix or match, member price when you buy 2. Mission tortilla chips 9-11 oz. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 2. Totopos Mission 9-11 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bodyarmor", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "Bodyarmor, 6-16 oz — $6.99",
      titleEs: "Bodyarmor, 6-16 oz — $6.99",
      terms: "Member price. Bodyarmor 6-16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Bodyarmor 6-16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "kelloggscereal", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Kellogg's cereal, 22.6-24 oz — $3.99 (buy 2)",
      titleEs: "Cereal Kellogg's, 22.6-24 oz — $3.99 (compra 2)",
      terms: "Member price when you buy 2. Kellogg's cereal 22.6-24 oz or Kashi, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro al comprar 2. Cereal Kellogg's 22.6-24 oz o Kashi, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "yoplait", storeId: "albertsons", price: 0.39, was: null, type: "clip",
      dealType: "weekly",
      title: "Yoplait Original yogurt, 6 oz — 39¢ (digital only)",
      titleEs: "Yogur Original Yoplait, 6 oz — 39¢ (solo digital)",
      terms: "Digital coupon only. Yoplait Original yogurt 6 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Yogur Original Yoplait 6 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alfarosbread", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Alfaro's Artesano bread, 20 oz — $2.99 (digital only)",
      titleEs: "Pan Artesano de Alfaro's, 20 oz — $2.99 (solo digital)",
      terms: "Digital coupon only. Alfaro's Artesano bread 20 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Pan Artesano de Alfaro's 20 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "haagendazs", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Häagen-Dazs, Outshine or Dreyer's ice cream — $2.99 (digital only)",
      titleEs: "Helado Häagen-Dazs, Outshine o Dreyer's — $2.99 (solo digital)",
      terms: "Digital coupon only. Häagen-Dazs 14 oz or 3 ct, Outshine fruit bars 6 ct, Dreyer's 1.5 qt or Halo Top 1 pint, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Häagen-Dazs 14 oz o 3 uds., barras de fruta Outshine 6 uds., Dreyer's 1.5 qt o Halo Top 1 pinta, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "sweetvalues", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Celebration cupcakes or cookie platter — $4.99",
      titleEs: "Cupcakes de celebración o bandeja de galletas — $4.99",
      terms: "Sweet Values. Celebration cupcakes or cookie platter, bakery. Ends with the ad (Dec 8).",
      termsEs: "Valores dulces. Cupcakes de celebración o bandeja de galletas, panadería. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "michelinas", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Michelina's entrées, box veggies or Greek Gods yogurt — 99¢ (Pick 4: buy 4+)",
      titleEs: "Platillos Michelina's, vegetales en caja o yogur Greek Gods — 99¢ (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Michelina's entrées or pizza 4.5-9 oz, box vegetables 7-8 oz, The Greek Gods yogurt 5.3 oz, or Bumble Bee tuna. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Platillos o pizza Michelina's 4.5-9 oz, vegetales en caja 7-8 oz, yogur The Greek Gods 5.3 oz, o atún Bumble Bee. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftmac", storeId: "albertsons", price: 1.49, was: null, type: "member",
      dealType: "weekly",
      title: "Kraft mac & cheese or Bush's baked beans — $1.49 (Pick 4: buy 4+)",
      titleEs: "Macarrones con queso Kraft o frijoles horneados Bush's — $1.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Kraft macaroni & cheese 5.5-7.25 oz or Bush's Best baked beans 16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Macarrones con queso Kraft 5.5-7.25 oz o frijoles horneados Bush's Best 16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "pringles", storeId: "albertsons", price: 1.49, was: null, type: "member",
      dealType: "weekly",
      title: "Pringles, pot pies or Pillsbury cake mix — $1.49 (Pick 4: buy 4+)",
      titleEs: "Pringles, empanadas o mezcla para pastel Pillsbury — $1.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Pringles 5.2-5.57 oz, frozen pot pies 7 oz, Greek yogurt 5.3 oz, Pillsbury cake mix 15.25 oz or frosting 16 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Pringles 5.2-5.57 oz, empanadas congeladas 7 oz, yogur griego 5.3 oz, mezcla para pastel Pillsbury 15.25 oz o glaseado 16 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "albanese", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Albanese gummies, roasted peanuts or Cape Cod chips — $1.99 (Pick 4: buy 4+)",
      titleEs: "Gomitas Albanese, cacahuates tostados o papas Cape Cod — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Albanese gummies 18 oz, Signature SELECT roasted peanuts 16 oz, or Cape Cod chips 6.5-8 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Gomitas Albanese 18 oz, cacahuates tostados Signature SELECT 16 oz, o papas Cape Cod 6.5-8 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "celsius", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Celsius, O Organics cereal or Top Ramen — $1.99 (Pick 4: buy 4+)",
      titleEs: "Celsius, cereal O Organics o Top Ramen — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Celsius 12 oz, O Organics cereal bags 12.7 oz, chili with beans, or Nissin Top Ramen noodles 6 pack 3 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Celsius 12 oz, cereal O Organics 12.7 oz, chili con frijoles, o fideos Nissin Top Ramen paquete de 6 de 3 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    // ---- Albertsons Nov 27–Dec 1 ad + clipped coupons (Orlando's screenshots, Nov 29) ----
    {
      itemId: "chicken", storeId: "albertsons", price: 1.39, was: 4.99,
      type: "clip", dealType: "monthly",
      title: "Chicken breast, service counter — $1.39/lb",
      titleEs: "Pechuga de pollo, mostrador de servicio — $1.39/lb",
      terms: "Save All Month clipped deal, service counter only. From a Nov 29 order — paid $5.35 for a ~3.5 lb pack with this clip. DIES TOMORROW (Nov 30).",
      termsEs: "Oferta recortada de Save All Month, solo en mostrador de servicio. De un pedido del 29 de nov. — pagué $5.35 por un paquete de ~3.5 lb con este cupón. SE ACABA MAÑANA (30 de nov.).",
      qty: "No limit shown", expires: "2026-11-30T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "eggs18", storeId: "albertsons", price: 1.99, was: 3.69,
      type: "clip", dealType: "weekly",
      title: "Lucerne Cage Free Eggs, 18-ct — $1.99 each",
      titleEs: "Huevos Lucerne Cage Free, 18 uds. — $1.99 c/u",
      terms: "Clipped deal, Grade AA. Shelf price $3.69. Ends with the ad.",
      termsEs: "Oferta recortada, Grado AA. Precio en tienda $3.69. Termina con el anuncio.",
      qty: "Limit 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "groundbeef", storeId: "albertsons", price: 4.99, was: 9.99,
      type: "clip", dealType: "weekly",
      title: "Ground beef 85% lean, 1 lb — $4.99",
      titleEs: "Carne molida de res 85% magra, 1 lb — $4.99",
      terms: "Digital Only coupon, 16 oz packs. Paid $9.98 for 2 packs on Nov 29. Ends with the ad.",
      termsEs: "Cupón solo digital, paquetes de 16 oz. Pagué $9.98 por 2 paquetes el 29 de nov. Termina con el anuncio.",
      qty: "Limit 4", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "porkshoulder", storeId: "albertsons", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pork shoulder butt roast, bone-in — $1.99/lb",
      titleEs: "Paleta de puerco con hueso — $1.99/lb",
      terms: "RED HOT DEAL, member price, sold in the bag. Ends with the ad.",
      termsEs: "OFERTA CALIENTE, precio para miembros, se vende en la bolsa. Termina con el anuncio.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "avocados", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      titleEs: "Aguacates Hass, medianos y maduros — 99¢ c/u",
      terms: "Member price. Ends with the ad.",
      termsEs: "Precio para miembros. Termina con el anuncio.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "salmon", storeId: "albertsons", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion, 5 oz — $4.99",
      titleEs: "Porción de salmón fresco del Atlántico, 5 oz — $4.99",
      terms: "Member price, farm raised. Ends with the ad.",
      termsEs: "Precio para miembros, criado en granja. Termina con el anuncio.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "saladkits", storeId: "albertsons", price: 3.00, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kits — 2 for $6 ($3.00 each)",
      titleEs: "Kits de ensalada picada Taylor Farms — 2 por $6 ($3.00 c/u)",
      terms: "Mix or match, member price when you buy 2 or more. Ends with the ad.",
      termsEs: "Combina como quieras, precio para miembros al comprar 2 o más. Termina con el anuncio.",
      qty: "Buy 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "sausage", storeId: "albertsons", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Johnsonville Sausage 19 oz or Nathan's Beef Franks — $4.99",
      titleEs: "Salchicha Johnsonville 19 oz o Nathan's Beef Franks — $4.99",
      terms: "Member price. Ends with the ad.",
      termsEs: "Precio para miembros. Termina con el anuncio.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "watergal", storeId: "albertsons", price: 0.89, was: 3.00,
      type: "clip", dealType: "monthly",
      title: "Water gallon, Signature SELECT refreshe — 89¢",
      titleEs: "Agua en galón, Signature SELECT refreshe — 89¢",
      terms: "Save All Month clipped deal, unlimited, in-store + online. Paid $1.78 for 2 gallons on Nov 29. DIES TOMORROW (Nov 30) — same as the chicken clip.",
      termsEs: "Oferta recortada de Save All Month, sin límite, en tienda y en línea. Pagué $1.78 por 2 galones el 29 de nov. SE ACABA MAÑANA (30 de nov.) — igual que el cupón del pollo.",
      qty: "Unlimited", expires: "2026-11-30T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "tostitos", storeId: "albertsons", price: 2.49, was: 5.49,
      type: "clip", dealType: "weekly",
      title: "Tostitos, Cheetos, Ruffles + more snacks — $2.49 each when you buy 3",
      titleEs: "Tostitos, Cheetos, Ruffles y más botanas — $2.49 c/u al comprar 3",
      terms: "One clipped deal covers the whole snack wall: Tostitos chips + dip, Cheetos (Pretzels, Crunchy, Flamin' Hot Limon), Ruffles and more. $2.49 each when you buy 3 eligible snacks. Ends with the ad.",
      termsEs: "Un solo cupón cubre toda la pared de botanas: papitas y dip Tostitos, Cheetos (Pretzels, Crunchy, Flamin' Hot Limon), Ruffles y más. $2.49 c/u al comprar 3 botanas participantes. Termina con el anuncio.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "cheetos", storeId: "albertsons", price: 2.49, was: 5.49,
      type: "clip", dealType: "weekly",
      title: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.49 when you buy 3",
      titleEs: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.49 al comprar 3",
      terms: "Same $2.49 buy-3 snack deal as Tostitos. Shelf $5.49. Ends with the ad.",
      termsEs: "La misma oferta de $2.49 al comprar 3 botanas que la de Tostitos. Precio en tienda $5.49. Termina con el anuncio.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "ruffles", storeId: "albertsons", price: 2.49, was: 3.99,
      type: "clip", dealType: "weekly",
      title: "Ruffles Sea Salt, 6 oz — $2.49 when you buy 3",
      titleEs: "Ruffles Sea Salt, 6 oz — $2.49 al comprar 3",
      terms: "Same $2.49 buy-3 snack deal as Tostitos. Shelf $3.99. Ends with the ad.",
      termsEs: "La misma oferta de $2.49 al comprar 3 botanas que la de Tostitos. Precio en tienda $3.99. Termina con el anuncio.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    // ---- Grocery Outlet weekly ad Nov 25–Dec 1 (Nov 29 check, in-store only) ----
    {
      itemId: "butter", storeId: "groceryoutlet", price: 1.00, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vital Farms butter, 8 oz — $1.00 each when you buy 2",
      titleEs: "Mantequilla Vital Farms, 8 oz — $1.00 c/u al comprar 2",
      terms: "Weekly ad, in-store only. BOGO — $1.00 each when you buy 2. Ends Dec 1.",
      termsEs: "Anuncio semanal, solo en tienda. BOGO — $1.00 c/u al comprar 2. Termina el 1 de dic.",
      qty: "Buy 2 (BOGO)", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "cheerios", storeId: "groceryoutlet", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pumpkin Spice Cheerios, family size — $1.99",
      titleEs: "Cheerios Pumpkin Spice, tamaño familiar — $1.99",
      terms: "Weekly ad, in-store only. Family size 18.5–18.8 oz. Ends Dec 1.",
      termsEs: "Anuncio semanal, solo en tienda. Tamaño familiar de 18.5–18.8 oz. Termina el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    }
,
    {
      itemId: "coke", storeId: "sams", price: 4, was: 4.45,
      type: "member", dealType: "monthly",
      title: "Coke 16.9 oz bottles, 24-pack — $15.98 ($4.00 per 6-pack)",
      titleEs: "Botellas de Coca-Cola 16.9 oz, paquete de 24 — $15.98 ($4.00 por paquete de 6)",
      terms: "Instant Savings, was $17.78 for the 24-pack. Ends Jan 3.",
      termsEs: "Instant Savings, antes $17.78 por el paquete de 24. Termina el 3 de ene.",
      qty: "No limit shown", expires: "2027-01-03T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "whitebread", storeId: "sams", price: 2.49, was: 2.69,
      type: "member", dealType: "weekly",
      title: "Wonder Classic White, 2-pack — $4.98 ($2.49/loaf)",
      titleEs: "Wonder Classic White, paquete de 2 — $4.98 ($2.49 por barra)",
      terms: "Instant Savings, was $5.38 for the 2-pack. Ends Nov 30.",
      termsEs: "Instant Savings, antes $5.38 por el paquete de 2. Termina el 30 de nov.",
      qty: "No limit shown", expires: "2026-11-30T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "blackbeans", storeId: "sams", price: 0.87, was: 1.06,
      type: "member", dealType: "weekly",
      title: "Goya Black Beans, 8-pack — $6.98 ($0.87/can)",
      titleEs: "Frijoles negros Goya, paquete de 8 — $6.98 ($0.87 por lata)",
      terms: "Instant Savings $1.50 off, was $8.48. Ends Dec 14.",
      termsEs: "Instant Savings de $1.50, antes $8.48. Termina el 14 de dic.",
      qty: "No limit shown", expires: "2026-12-14T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "doritos", storeId: "smartfinal", price: 4.99, was: 6.49,
      type: "shelf", dealType: "weekly",
      title: "Doritos party size — $4.99 when you buy 2",
      titleEs: "Doritos tamaño fiesta — $4.99 al comprar 2",
      terms: "Must buy 2, was $6.49. Ends Dec 2.",
      termsEs: "Hay que comprar 2, antes $6.49. Termina el 2 de dic.",
      qty: "Buy 2", expires: "2026-12-02T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "funyuns", storeId: "smartfinal", price: 4.99, was: 6.49,
      type: "shelf", dealType: "weekly",
      title: "Funyuns party size — $4.99 when you buy 2",
      titleEs: "Funyuns tamaño fiesta — $4.99 al comprar 2",
      terms: "Must buy 2, was $6.49. Ends Dec 1.",
      termsEs: "Hay que comprar 2, antes $6.49. Termina el 1 de dic.",
      qty: "Buy 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "whitebread", storeId: "smartfinal", price: 2.79, was: 3.99,
      type: "shelf", dealType: "weekly",
      title: "Bimbo white bread, 20 oz — $2.79",
      titleEs: "Pan blanco Bimbo, 20 oz — $2.79",
      terms: "Sale, was $3.99. Ends Dec 2.",
      termsEs: "En oferta, antes $3.99. Termina el 2 de dic.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "oil", storeId: "smartfinal", price: 4.49, was: 4.99,
      type: "shelf", dealType: "weekly",
      title: "Canola oil, 48 oz — $4.49",
      titleEs: "Aceite de canola, 48 oz — $4.49",
      terms: "Sale, was $4.99. Ends Dec 2.",
      termsEs: "En oferta, antes $4.99. Termina el 2 de dic.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "spaghetti", storeId: "smartfinal", price: 1.49, was: 1.79,
      type: "shelf", dealType: "weekly",
      title: "Anthony's spaghetti, 16 oz — $1.49",
      titleEs: "Espagueti Anthony's, 16 oz — $1.49",
      terms: "Sale, was $1.79. Ends Dec 2.",
      termsEs: "En oferta, antes $1.79. Termina el 2 de dic.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "bacon", storeId: "smartfinal", price: 4.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Bar S bacon, 12 oz — $4.99",
      titleEs: "Tocino Bar S, 12 oz — $4.99",
      terms: "Sale, was $6.99. Ends Dec 2.",
      termsEs: "En oferta, antes $6.99. Termina el 2 de dic.",
      qty: "No limit shown", expires: "2026-12-02T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "water24", storeId: "smartfinal", price: 5.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Dasani water, 24-pack — $5.99 when you buy 2",
      titleEs: "Agua Dasani, paquete de 24 — $5.99 al comprar 2",
      terms: "Must buy 2, was $6.99. Ends Dec 31.",
      termsEs: "Hay que comprar 2, antes $6.99. Termina el 31 de dic.",
      qty: "Buy 2", expires: "2026-12-31T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "thighs", storeId: "foodmaxx", price: 1.59, was: 2.59,
      type: "online", dealType: "weekly",
      title: "Chicken thighs, Maxx Pack — $1.59/lb",
      titleEs: "Muslos de pollo, Maxx Pack — $1.59/lb",
      terms: "Was $14.24 for the ~5.5 lb pack ($2.59/lb). Ends Dec 1.",
      termsEs: "Antes $14.24 por el paquete de ~5.5 lb ($2.59/lb). Termina el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "ribeye", storeId: "foodmaxx", price: 10.99, was: 14.85,
      type: "online", dealType: "weekly",
      title: "Boneless rib eye, Maxx Pack — $10.99/lb",
      titleEs: "Rib eye sin hueso, Maxx Pack — $10.99/lb",
      terms: "Was $30.30 for the ~2.04 lb pack ($14.85/lb). Ends Dec 1.",
      termsEs: "Antes $30.30 por el paquete de ~2.04 lb ($14.85/lb). Termina el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "tuna", storeId: "foodmaxx", price: 0.99, was: 1.79,
      type: "online", dealType: "weekly",
      title: "Chicken of the Sea tuna, 5 oz — 99¢",
      titleEs: "Atún Chicken of the Sea, 5 oz — 99¢",
      terms: "Was $1.79. Ends Dec 1.",
      termsEs: "Antes $1.79. Termina el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "watergal", storeId: "foodmaxx", price: 1, was: 1.29,
      type: "online", dealType: "weekly",
      title: "Purified water, 1 gallon — $1.00",
      titleEs: "Agua purificada, 1 galón — $1.00",
      terms: "Was $1.29. Ends Dec 1.",
      termsEs: "Antes $1.29. Termina el 1 de dic.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "eggs18", storeId: "vons", price: 1.99, was: 4.39,
      type: "clip", dealType: "weekly",
      title: "Lucerne Cage Free Eggs, 18-ct — $1.99",
      titleEs: "Huevos Lucerne Cage Free, 18 uds. — $1.99",
      terms: "For U clip deal, limit 2. Shelf $4.39. Ends with the ad (Dec 1).",
      termsEs: "Oferta con cupón For U, límite de 2. Precio en tienda $4.39. Termina con el anuncio (1 de dic.).",
      qty: "Limit 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "bacon", storeId: "winco", price: 6.98, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hempler's center cut bacon, 20 oz — $6.98",
      titleEs: "Tocino Hempler's de corte central, 20 oz — $6.98",
      terms: "WinCo Breakfast Special, valid Nov 27 – Dec 8. WinCo has no weekly ad — this is from their online specials list.",
      termsEs: "Especial de desayuno de WinCo, válido del 27 de nov. al 8 de dic. WinCo no tiene anuncio semanal — esto es de su lista de especiales en línea.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-11-29"
    }
  ]
};

if (typeof module !== "undefined") module.exports = GPW;
