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
    updatedLabel: "Prices last checked Nov 28–30, 2026 — all 64 items have a verified price; Foods Co added Nov 29 (9 meat & seafood prices), Aldi shelf prices added Nov 30; Albertsons/Vons Dec 2–8 ad live Dec 1 (28 main deals + 52 extra food deals); Coke Just For You clip extended to Dec 8 ($5.49 buy 2) + refreshe water gallon Save All Month clip $0.99 thru Dec 31 (Albertsons app, Dec 1); Superior Grocers ad Dec 2–8 added Dec 2 (22 main deals + 145 extra food deals); Vallarta Supermarkets ad Dec 2–8 added Dec 2 (23 main deals + 171 extra food deals); 87 more items added Dec 2 (151 total — new items unpriced until Hank's monthly sweep lands); Foods Co full 64-item check Dec 2 (60 priced, Kroger API — broccoli, sirloin, Cheerios 10.8 oz, salmon not carried at the locked size)",
    updatedLabelEs: "Precios verificados por última vez del 28 al 30 de nov. de 2026 — los 64 artículos tienen precio verificado; Foods Co se añadió el 29 de nov. (9 precios de carne y mariscos), precios de Aldi en tienda añadidos el 30 de nov.; anuncio de Albertsons/Vons del 2–8 de dic. en vivo desde el 1 de dic. (28 ofertas principales + 52 ofertas extra de comida); cupón Just For You de Coca-Cola extendido hasta el 8 de dic. ($5.49 al comprar 2) + galón de agua refreshe Save All Month a $0.99 hasta el 31 de dic. (app de Albertsons, 1 de dic.); anuncio de Superior Grocers del 2–8 de dic. añadido el 2 de dic. (22 ofertas principales + 145 ofertas extra de comida); anuncio de Vallarta Supermarkets del 2–8 de dic. añadido el 2 de dic. (23 ofertas principales + 171 ofertas extra de comida); 87 artículos más añadidos el 2 de dic. (151 en total — los artículos nuevos no tienen precio hasta el próximo chequeo mensual); revisión completa de Foods Co de 64 artículos el 2 de dic. (60 con precio, API de Kroger — brócoli, sirloin, Cheerios 10.8 oz y salmón no se venden en ese tamaño)",
    // Albertsons/Vons current ad: Dec 2 – Dec 8, 2026.
    // Ads run Wed–Tue, so the rollover is Tue 11:59pm.
    adRollover: "2026-12-08T23:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — ALBERTSONS / VONS AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE ALBERTSONS / VONS",
    clockSub: "Current ad: Dec 2 – Dec 8, 2026. Prices in your cart can go UP Tuesday at midnight — check out before then.",
    clockSubEs: "Anuncio actual: 2 – 8 de dic. de 2026. Los precios en tu carrito pueden SUBIR el martes a medianoche — paga antes de eso.",
    pricesSub: "Ad view shows the best deals first, like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 13 stores side by side; blue = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra primero las mejores ofertas, como un anuncio semanal — foto, precio más barato en grande, toca cualquier tarjeta para comparar todas las tiendas. La vista de tabla tiene las 13 tiendas lado a lado; azul = precio verificado más barato de ese artículo. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. <span class=\"tag tag-online\">EN LÍNEA</span> significa solo en línea — el precio en tienda puede ser diferente. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Albertsons prices are from 1520 Brundage Ln; items Brundage didn't price are filled from Rosedale Hwy #377 (Nov 29) and marked. Target is the NW store, 9100 Rosedale Hwy. Grocery Outlet says its online prices have no markup, but feeds can lag the shelf. Costco prices are costco.com online and can differ from the warehouse shelf — the staples Costco doesn't sell online (eggs, gallon milk, ground beef, bacon, bread) have no Costco price yet. FoodMaxx prices are from shop.foodmaxx.com, an Instacart-powered storefront that says 'No markups'. WinCo has no shelf prices online and no weekly ad — it shows here only for its timed specials and digital coupons (food deals only). Foods Co is 1801 White Ln (Kroger's Food 4 Less banner); its prices are from the Kroger site with the Foods Co store set; full 64-item check Dec 2 (60 priced — broccoli, sirloin, Cheerios 10.8 oz, salmon not carried at the locked size). Superior Grocers is 1115 Union Ave (a second store is at 2100 White Ln) — its weekly ad (Dec 2–8) is the source for its prices, food deals only; digital-coupon prices need the coupon clipped in the Superior app. Vallarta Supermarkets is 2705 S H St (other Bakersfield stores: 1515 Panama Ln, 5951 Niles St, 2309 Niles St, 8200 Rosedale Hwy) — its weekly ad (Dec 2–8) is the source for its prices, food deals only.",
    tableNoteEs: "Los precios de Albertsons son de 1520 Brundage Ln; los artículos que Brundage no tenía se completaron con Rosedale Hwy #377 (29 de nov.) y están marcados. Target es la tienda del noroeste, 9100 Rosedale Hwy. Grocery Outlet dice que sus precios en línea no tienen recargo, pero los datos pueden ir atrasados respecto a la tienda. Los precios de Costco son de costco.com en línea y pueden diferir de la tienda — los básicos que Costco no vende en línea (huevos, leche en galón, carne molida, tocino, pan) aún no tienen precio de Costco. Los precios de FoodMaxx son de shop.foodmaxx.com, una tienda con tecnología de Instacart que dice 'Sin recargos'. WinCo no tiene precios en línea ni anuncio semanal — aparece aquí solo por sus especiales por tiempo limitado y cupones digitales (solo ofertas de comida). Foods Co está en 1801 White Ln (marca Food 4 Less de Kroger); sus precios son del sitio de Kroger con la tienda Foods Co seleccionada; revisión completa de 64 artículos el 2 de dic. (60 con precio — brócoli, sirloin, Cheerios 10.8 oz y salmón no se venden en ese tamaño). Superior Grocers está en 1115 Union Ave (otra tienda en 2100 White Ln) — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida; los precios con cupón digital requieren recortar el cupón en la app de Superior. Vallarta Supermarkets está en 2705 S H St (otras tiendas en Bakersfield: 1515 Panama Ln, 5951 Niles St, 2309 Niles St, 8200 Rosedale Hwy) — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida.",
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
    { id: "winco",       name: "WinCo",          address: "6801 Panama Ln",     source: "wincofoods.com",           cycle: "No weekly ad — specials in store", member: false, dealsOnly: true },
    { id: "superior", name: "Superior Grocers", address: "1115 Union Ave, Bakersfield", source: "superiorgrocers.com", cycle: "Wed–Tue", member: false },
    { id: "vallarta", name: "Vallarta Supermarkets", address: "2705 S H St, Bakersfield", source: "vallartasupermarkets.com", cycle: "Wed\u2013Tue", member: false }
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
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", es: "Queso cheddar rallado, 8 oz", akaEs: "queso cheddar", img: "https://i5.walmartimages.com/seo/Great-Value-Finely-Shredded-Sharp-Cheddar-Cheese-8-oz_3f490f17-2f67-4e06-9080-4d1c1aa9312e.783aa9b49dcdb9e518be4f97f7a4f158.jpeg", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour", es: "Tortillas de harina", akaEs: "tortillas harina", img: "https://upload.wikimedia.org/wikipedia/commons/7/74/Corn_tortilla%2C_medium_flour_tortilla%2C_and_large_flour_tortilla%2C_stacked.jpg",       cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn", es: "Tortillas de maíz", akaEs: "tortillas maíz", img: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Stacks_of_corn_tortillas_and_flour_tortillas%2C_with_the_top_one_rolled%2C_side_view_%282%29.jpg",        cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "doritos",   name: "Doritos, party size", es: "Doritos, tamaño fiesta", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Doritos-Nacho-Cheese-Tortilla-Snack-Chips-Party-Size-14-5-Ounce-Bag_e5f41929-fd15-43ec-bf70-fe0b4a554257.910461210dd12b19bad6d943cb5a8fac.jpeg",    cat: "Staples", size: "14.5 oz",      unit: 14.5, unitLabel: "oz",   staple: true },
    { id: "funyuns",   name: "Funyuns, party size", es: "Funyuns, tamaño fiesta", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Funyuns-Onion-Flavored-Rings-Original-Snacks-Party-Size-8-25-oz-Bag_c74bacae-304f-4b7f-bcd7-3a4b7638d952.558ffdb346212f946f028db96af2c6a1.jpeg",    cat: "Staples", size: "8.25 oz",      unit: 8.25, unitLabel: "oz",   staple: true },
    { id: "cookspray", name: "Cooking spray", es: "Aceite en aerosol", akaEs: "spray cocina", img: "https://i5.walmartimages.com/seo/PAM-Non-Stick-Original-Cooking-Spray-6-oz_a76ce05f-fcd1-421d-98a8-d688c65cb7f0.a32232ca9104eb19b15571e4d1c7b3b1.jpeg", cat: "Staples", size: "6 oz", unit: 6, unitLabel: "oz" },
    // ---- Produce ----
    { id: "bananas",   name: "Bananas", es: "Plátanos", akaEs: "plátano banana", img: "https://i5.walmartimages.com/seo/Fresh-Banana-Each_5939a6fa-a0d6-431c-88c6-b4f21608e4be.f7cd0cc487761d74c69b7731493c1581.jpeg",                cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "tomatoes",  name: "Tomatoes", es: "Tomates", akaEs: "tomate jitomate", img: "https://i5.walmartimages.com/seo/Fresh-Roma-Tomato-Each_ecef8a3e-ab96-445e-a16a-d639b40eb5fb.93fcc627f542f02488e5ee9d8e26f152.jpeg",               cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "onions",    name: "Yellow onions", es: "Cebollas amarillas", akaEs: "cebolla", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Yellow-Onion-Each_980c6780-7179-491e-978f-8101cdda6760.60f5a7e656c6aea9d94f732ca795dddf.jpeg",          cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "potatoes",  name: "Russet potatoes", es: "Papas russet", akaEs: "papa patata", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Russet-Potatoes-5lb-bag_39e383c7-abe5-42fa-9078-5d6d0bb5c0d4.8fc19a526bf85bd640d369c4c85a2bf2.jpeg",        cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "lettuce",   name: "Iceberg lettuce", es: "Lechuga iceberg", akaEs: "lechuga", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Shredded-Iceberg-Lettuce-8-oz-Bag-Fresh_5868cfab-7943-4911-8972-b3fb8e2c31b0.6d4417e2a83151e26c64556d92c6db1f.jpeg",        cat: "Produce", size: "1 head",  unit: 1, unitLabel: "head" },
    { id: "carrots",   name: "Baby carrots", es: "Zanahorias baby", akaEs: "zanahoria", img: "https://i5.walmartimages.com/seo/Fresh-Produce-Baby-Peeled-Carrots-1lb-Bag_617f9288-f283-4bd4-9fc3-a7b94d7921dd.42e63e092f287d858a59ae2dde00917a.jpeg",           cat: "Produce", size: "1 lb bag", unit: 1, unitLabel: "bag" },
    { id: "avocados",  name: "Avocados", es: "Aguacates", akaEs: "aguacate", img: "https://i5.walmartimages.com/seo/Fresh-Hass-Avocados-Each_af510d27-f416-4691-99fa-0943d730f8d2.8607ec56ce71993860620dc4c8ca9cd6.jpeg",               cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "peppers",   name: "Bell peppers", es: "Pimientos morrones", akaEs: "pimiento morrón", img: "https://i5.walmartimages.com/seo/Fresh-Color-Bell-Peppers-3-Count_0b51d605-f0eb-49d1-a834-6b93746d180c_3.4063b270d6248fae43f21774f6fe1cfa.jpeg",           cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "garlic", name: "Garlic", es: "Ajo", akaEs: "ajo", img: "https://i5.walmartimages.com/seo/Garlic-Bulb-Fresh-Whole-Each_a4f114d9-93ab-4d39-a8d6-9170536f57a9.f9f8e58c8e3e74894050c7c2267437e3.jpeg", cat: "Produce", size: "1 head", unit: 1, unitLabel: "head" },
    { id: "lemons", name: "Lemons", es: "Limones", akaEs: "limón limones", img: "https://i5.walmartimages.com/seo/Fresh-Bulk-Yellow-Lemons_f025c57c-13e1-4a1a-ac81-0695aaf2473d.7f3c9f067735c2730223c9147a646f7c.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "limes", name: "Limes", es: "Limas", akaEs: "lima limas", img: "https://i5.walmartimages.com/seo/Fresh-Lime-Each_12314833-2e54-4739-94a2-7db45b63109d.16ff07e3c111df9be4158853c2e505ef.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "celery", name: "Celery", es: "Apio", akaEs: "apio", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Celery-1ea-Premium-Quality-Rich-in-antioxidants_97952019-44f1-4f75-97c5-92889882a80f.0dee12d64e812ace8e79b1d7fa57695a.jpeg", cat: "Produce", size: "1 bunch", unit: 1, unitLabel: "bunch" },
    { id: "zucchini", name: "Zucchini", es: "Calabacín", akaEs: "calabaza calabacín", img: "https://i5.walmartimages.com/seo/Fresh-Zucchini-Squash-Each_a0a095ec-99b9-49b0-958a-78aae79983ed.c29ff310960450bd0bb3f01a9919f83a.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "mushrooms", name: "White mushrooms", es: "Champiñones", akaEs: "champiñón hongos", img: "https://i5.walmartimages.com/seo/Fresh-Whole-White-Mushrooms-8-oz_b28f70b0-352f-43a0-8628-b146fbe91893.da361e057d3e643632e59d3f753b1910.jpeg", cat: "Produce", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "cabbage", name: "Green cabbage", es: "Repollo verde", akaEs: "repollo col", img: "https://i5.walmartimages.com/seo/Fresh-Green-Cabbage-Each_164666b6-9c50-4505-bc1d-29f4d316f7dc.754a17269329372872578ecaef0c9d99.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "cucumbers", name: "Cucumbers", es: "Pepinos", akaEs: "pepino", img: "https://i5.walmartimages.com/seo/Fresh-Cucumber-Each_5985ccc8-109e-411d-aca7-556ab217e1da.e3770028b0d00b3fa4e6a40c4e630ef9.jpeg", cat: "Produce", size: "each", unit: 1, unitLabel: "each" },
    { id: "sweetpotatoes", name: "Sweet potatoes", es: "Camotes", akaEs: "camote batata", img: "https://i5.walmartimages.com/seo/Fresh-Whole-Sweet-Potato_1696f72c-2214-4f16-9a53-f737b4039260.5059dac4fe3ac4097e944e7e59ac55b9.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "oranges", name: "Navel oranges", es: "Naranjas", akaEs: "naranja", img: "https://i5.walmartimages.com/seo/Fresh-Navel-Oranges-4-lb-Bag_fde3a905-a587-489d-baf8-399c6a685b03.30b341eb36f6f629e51f36434db8015f.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "apples", name: "Gala apples", es: "Manzanas Gala", akaEs: "manzana", img: "https://i5.walmartimages.com/seo/Fresh-Gala-Apples-3-lb-Bag_5486f25e-8797-4f66-96c8-a74e114466da.6602476caa06b99d36fd64a1aff0b866.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "strawberries", name: "Strawberries", es: "Fresas", akaEs: "fresa", img: "https://i5.walmartimages.com/seo/Fresh-Strawberries-1-lb-Container_b54a64ad-e961-46cf-b60c-bc763716fb0b.a481cdfd237c5ab5438d5c9e90bead07.jpeg", cat: "Produce", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "grapes", name: "Grapes", es: "Uvas", akaEs: "uva", img: "https://i5.walmartimages.com/seo/Red-Seedless-Grapes-From-California-Bag-2-25-lbs-Bag-Est_ace8729f-1c79-402e-8e32-a55c8083e4de.8adffa6c612c7353af44b587e61cec04.jpeg", cat: "Produce", size: "per lb", unit: 1, unitLabel: "lb" },
    // ---- Meat ----
    { id: "chicken",   name: "Chicken breast", es: "Pechuga de pollo", akaEs: "pollo pechuga", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Breasts-2-75-7-0-lb-Tray_4693e429-b926-4913-984c-dd29d4bdd586.780145c264e407b17e86cd4a7106731f.jpeg", cat: "Meat", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "groundbeef", name: "Ground beef, 80/20", es: "Carne molida de res, 80/20", akaEs: "carne molida", img: "https://i5.walmartimages.com/seo/All-Natural-80-Lean-20-Fat-Ground-Beef-Chuck-1-lb-Tray_ff09eee7-7fbf-49e4-8aae-1be2b923e7de.9b1924047389d6cf9017076d1bd1954d.jpeg",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", es: "Muslos de pollo / piernitas", akaEs: "pollo muslos", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Thighs-2-75-4-0-lb-Tray_8d322aa9-8df3-4777-8ee4-7eab035867dc.8f0b38d12ee415368873227f44d30c6a.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops", es: "Chuletas de puerco", akaEs: "chuleta puerco cerdo", img: "https://i5.walmartimages.com/seo/Pork-Loin-Chops-Boneless-Family-Pack-6-count-1-56-2-93-lb-Tray_96a572f3-a9ec-49c6-be70-cd513643827e.f06cc40e67df34a31a804592da1286e8.png",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "NY strip steak", es: "Bistec NY strip", aka: "ny strip", akaEs: "bistec res", img: "https://i5.walmartimages.com/seo/New-York-Strip-Steak-Choice-Angus-Beef-2-per-Tray-1-25-1-90-lb_a0dcc810-0864-4b47-8cd7-bef86060f050.e40c9f7a839db6011932d240df617101.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon", es: "Tocino", akaEs: "tocino", img: "https://i5.walmartimages.com/seo/Great-Value-Hickory-Smoked-Bacon-16-oz_bec0a7e1-33b8-474c-b763-3be98ae6b465.c1006c76ccc807894ab50a45c2618299.jpeg",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey", es: "Carne molida de pavo", akaEs: "pavo molida", img: "https://i5.walmartimages.com/seo/JENNIE-O-Fresh-Lean-Ground-Turkey-Fresh-Meat-93-Lean-7-Fat-All-Natural-16-oz-Plastic-Tray_98193c97-d3b7-4d3e-bdf2-fa63160602ef.e0d7910cd86c1478489360e8f3403f61.jpeg",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "ribeye",    name: "Ribeye steak", es: "Bistec ribeye", aka: "ribeye steak", akaEs: "ribeye bistec", img: "https://i5.walmartimages.com/seo/Thin-Ribeye-Steak-Choice-Angus-Beef-2-Per-Tray-0-43-1-68-lb_aa5726dc-6f85-434d-a716-9775dd56890a.d80fd414589640972ea180f6d459d4a4.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "sirloin",   name: "Sirloin steak", es: "Bistec sirloin", aka: "sirloin steak", akaEs: "sirloin bistec", img: "https://i5.walmartimages.com/seo/Sirloin-Tender-Steak-Choice-Angus-Beef-3-4-per-Tray-Fresh-0-6-1-62-lb_035ae12e-3e41-4fd5-9ee3-d13ab054e07f.005db02400a3f05a1afb676d859dff29.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chuckroast", name: "Chuck roast", es: "Carne para asar (chuck roast)", aka: "chuck roast", akaEs: "roast res", img: "https://i5.walmartimages.com/seo/Chuck-Roast-Choice-Angus-Beef-Tray-Fresh-2-00-2-65-lb_c228e3a1-347e-4229-beb8-daa7d22ce8f1.bb7e51cd2465e586d41dee20e35843b2.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wings",     name: "Chicken wings", es: "Alitas de pollo", aka: "chicken wings", akaEs: "alitas pollo", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Chicken-Wings-Family-Pack-4-25-5-3-lb-Tray_929bc873-36b5-4696-82a1-968dda21d95d.cb6be3347da6a918dd17c50898f8f198.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "wholechicken", name: "Whole chicken", es: "Pollo entero", aka: "whole chicken", akaEs: "pollo entero", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Premium-Young-Whole-Chicken-5-0-6-5-lb_748d8fa7-a559-4880-b168-8a752e5ac769.a59168826a86878fbd3d5e8f91dbd8e3.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "rotisserie", name: "Rotisserie chicken", es: "Pollo rostizado", aka: "rotisserie chicken", akaEs: "pollo rostizado", img: "https://i5.walmartimages.com/seo/Hot-Freshness-Guaranteed-Traditional-Rotisserie-Whole-Chicken-2-25-lb_24492fe8-6825-4228-8f16-6615006c86c4.5c70a30e685ec453a13d5eba877529a8.jpeg", cat: "Meat", size: "1 chicken", unit: 1, unitLabel: "each" },
    { id: "porkloin", name: "Pork loin roast", es: "Lomo de puerco", akaEs: "lomo puerco", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-Fresh-Pork-Half-Loin-Roast-Boneless-3-8-6-0-lb_2c373e74-f418-4660-91a1-73b0da58e806.8e11823de57795f8bc2cc69ab5bc1a0f.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "stewmeat", name: "Beef stew meat", es: "Carne para guisar", akaEs: "carne guisar", img: "https://i5.walmartimages.com/seo/Beef-Stew-Meat-Tray-Family-Pack-Fresh-2-15-3-0-lb_ced6b790-0933-46cb-9cfa-71600b5e4e24.dc8e73ae719b9f406538a256970148ff.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "deliham", name: "Sliced deli ham", es: "Jamón rebanado", akaEs: "jamón", img: "https://i5.walmartimages.com/seo/Prima-Della-Black-Forest-Ham-Pre-Sliced_ceb15dde-d74a-41c1-9c53-acc40594bc9f.c1b4654d80cc7ce36c7a8505ea00ecc6.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "groundpork", name: "Ground pork", es: "Carne molida de puerco", akaEs: "puerco molido", img: "https://i5.walmartimages.com/seo/Tyson-All-Natural-85-Lean-15-Fat-Ground-Pork-1-5-lb-Tray_c4291914-9d9f-4ee1-9d22-edba6df22a4b.602c16c3fd56e1b24c0be930b4a044c9.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "chickentenders", name: "Chicken tenders", es: "Tiras de pollo", akaEs: "tiras pollo tenders", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Chicken-Breast-Tenderloins-2-25-3-2-lb-Tray_71631179-1a59-455d-8c15-becbc2dc9ee7.4e8693b1f8abc387ebe752031f49bf72.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon", es: "Leche entera, galón", akaEs: "leche", img: "https://i5.walmartimages.com/seo/Great-Value-Whole-Vitamin-D-Milk-Gallon-Plastic-Jug-128-Fl-Oz_6a7b09b4-f51d-4bea-a01c-85767f1b481a.86876244397d83ce6cdedb030abe6e4a.jpeg",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter", es: "Mantequilla", akaEs: "mantequilla", img: "https://i5.walmartimages.com/seo/Great-Value-Sweet-Cream-Salted-Butter-16-oz-Box-4-Sticks-Refrigerated_13aeac46-d123-4f57-9fc2-661690cb2c56.2f42f6922d0a285a1cb901c7f40bb0a2.jpeg",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese", es: "Queso en rebanadas", akaEs: "queso rebanadas", img: "https://i5.walmartimages.com/seo/Sargento-Natural-American-Sliced-Natural-Cheese-12-Slices_8ef96e19-4101-4b6b-9d57-252a506af496.e3bb37c2b3ab4990bff629ded4ef4bf6.jpeg",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    { id: "creamcheese", name: "Cream cheese", es: "Queso crema", akaEs: "queso crema", img: "https://i5.walmartimages.com/seo/Philadelphia-Cream-Cheese-1-Block-for-Recipes-and-Baking-Original-Style-No-Artificial-Preservatives-Flavors-or-Dye-8-oz_0f902ad1-879d-46e0-9129-28ee3bfc26d5.671df66c7d736ec03286b456d8855d3f.jpeg", cat: "Dairy", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "sourcream", name: "Sour cream", es: "Crema agria", akaEs: "crema agria", img: "https://i5.walmartimages.com/seo/Great-Value-Original-Sour-Cream-16-oz-Tub_1dce8dd9-506d-4ce8-b4d7-f4019f23e635.8b223761c45dfbffa4c361ed7d5abf13.jpeg", cat: "Dairy", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "cottagecheese", name: "Cottage cheese", es: "Requesón", akaEs: "requesón cottage", img: "https://i5.walmartimages.com/seo/Great-Value-4-Milkfat-Minimum-Small-Curd-Cottage-Cheese-16-oz_d31fa92b-1a22-4912-828f-9b0b94bd4f3a.a1b1db86c8e3ceead96c78ef43527156.jpeg", cat: "Dairy", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "yogurt", name: "Yogurt, plain", es: "Yogur natural", akaEs: "yogur yoghurt", img: "https://i5.walmartimages.com/seo/Great-Value-Plain-Nonfat-Yogurt-32-oz_015c769e-4219-4d88-9dda-ffbe573773d1.86e510646bda68ba8db6c9f6aeb187db.jpeg", cat: "Dairy", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "halfhalf", name: "Half & half", es: "Media crema (half & half)", akaEs: "media crema", img: "https://i5.walmartimages.com/seo/Great-Value-Half-Half-32-fl-oz_cf4bb0b3-9aca-41d8-b098-cea5d0fcc207.cbf7f72c066e45179a4ab94d5150ffd8.jpeg", cat: "Dairy", size: "1 quart", unit: 1, unitLabel: "quart" },
    { id: "heavycream", name: "Heavy whipping cream", es: "Crema para batir", akaEs: "crema batir", img: "https://i5.walmartimages.com/seo/Great-Value-Heavy-Whipping-Cream-16-oz-Carton-Refrigerated_1045c3ae-6f22-45df-b271-ac26ee21dff0_2.98baf618acab7c5c605d0b7931ad8e41.jpeg", cat: "Dairy", size: "1 pint", unit: 1, unitLabel: "pint" },
    { id: "stringcheese", name: "String cheese", es: "Queso en hebras", akaEs: "queso hebras string", img: "https://i5.walmartimages.com/seo/Great-Value-String-Low-Moisture-Part-Skim-Mozzarella-Cheese-12-oz-Bag-12-Sticks_d0f6c07d-a358-4bd7-96ec-97a65f0585f1.948a35116c60651cbd2ac66b8fac8a79.jpeg", cat: "Dairy", size: "12 ct", unit: 12, unitLabel: "stick" },
    { id: "mozzshred", name: "Shredded mozzarella", es: "Queso mozzarella rallado", akaEs: "mozzarella", img: "https://i5.walmartimages.com/seo/Great-Value-Finely-Shredded-Low-Moisture-Part-Skim-Mozzarella-Cheese-8-oz-Bag_44660dd0-9402-4b99-89a7-effe4448d607.6804cfbc9e4e8abe7d4b5fd5ffc3c34b.jpeg", cat: "Dairy", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "almondmilk", name: "Almond milk", es: "Leche de almendra", akaEs: "leche almendra", img: "https://i5.walmartimages.com/seo/Almond-Breeze-Unsweetened-Original-Almond-Milk-64-oz_c5f77823-38f3-4e1a-8f19-fb03f9b3d0f0.12d0bb28558dca7f271223e10b970d27.jpeg", cat: "Dairy", size: "1/2 gal", unit: 0.5, unitLabel: "gal" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf", es: "Pan blanco (barra)", akaEs: "pan blanco", img: "https://i5.walmartimages.com/seo/Great-Value-White-Sandwich-Bread-20-oz_b61644ef-cf31-438a-a445-30eb615b8e7b.ab3a9171e3107e8f706412c54fb1a4d4.jpeg",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns", es: "Panes para hamburguesa", akaEs: "pan hamburguesa", img: "https://upload.wikimedia.org/wikipedia/commons/1/10/Sesame_seed_hamburger_buns.jpg",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    { id: "wheatbread", name: "Wheat bread loaf", es: "Pan integral", akaEs: "pan integral trigo", img: "https://i5.walmartimages.com/seo/Great-Value-100-Whole-Wheat-Round-Top-Bread-20-oz_087c7ba1-b2ab-491c-aac1-7a22a7769f27.29dc3af7a24b0acccc6ac7ca57ad9264.jpeg", cat: "Bread", size: "1 loaf", unit: 1, unitLabel: "loaf" },
    { id: "bagels", name: "Bagels, plain", es: "Bagels", akaEs: "bagel", img: "https://i5.walmartimages.com/seo/Great-Value-Pre-Sliced-Plain-Bagels-RTE-20-oz-6-Count_0d29550b-1cb2-4c4e-8b34-e8d4e3ae134f.23ca75533f81e03112ebdda97479fe2c.jpeg", cat: "Bread", size: "6 ct", unit: 6, unitLabel: "bagel" },
    { id: "englishmuffins", name: "English muffins", es: "Muffins ingleses", akaEs: "muffin inglés", img: "https://i5.walmartimages.com/seo/Great-Value-Original-Fork-Split-English-Muffins-12-oz-6-Count_3d19b1a9-412f-4e38-980e-cd24cd405f9d.a5c05f75686493c5fa82d0135f0bffc7.jpeg", cat: "Bread", size: "6 ct", unit: 6, unitLabel: "muffin" },
    { id: "dinnerrolls", name: "Dinner rolls", es: "Panecillos para cena", akaEs: "panecillos bollos", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Yeasty-Dinner-Rolls_fee35397-6ad3-4ba1-8566-ffe31381e60a.1ac9ad071ce0a507872e5d31aeebbbba.png", cat: "Bread", size: "12 ct", unit: 12, unitLabel: "roll" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice", es: "Arroz blanco", akaEs: "arroz", img: "https://i5.walmartimages.com/seo/Great-Value-Long-Grain-Enriched-Rice-5-lbs_09965949-2682-4387-910f-000a191374eb.ce4065f73a1fd4dd22467bb8b016aad8.jpeg",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti", es: "Espagueti", akaEs: "espagueti pasta", img: "https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYTAxMC1tYXJrdXNzcGlza2Utbm92MTgtbXNwXzA3MTBfOTE0MS5qcGc.jpg",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans", es: "Frijoles negros enlatados", akaEs: "frijoles", img: "https://i5.walmartimages.com/seo/Great-Value-Black-Beans-15-oz-Can_eda74fce-1af9-45bc-8f56-05721b6abb52.111c67135274d7670ad44553d567d9d6.jpeg",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna", es: "Atún enlatado", akaEs: "atún", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Pirkka_Sweet_Chili_canned_tuna.jpg",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter", es: "Mantequilla de maní", akaEs: "maní cacahuate crema", img: "https://i5.walmartimages.com/seo/Jif-Creamy-Peanut-Butter-16-Ounce-Jar_d789ab3e-f8b8-4391-869a-32e1a059667e.876f99dfc9f7c529d86bc6af3918ea85.jpeg",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios", es: "Cereal, Cheerios", akaEs: "cereal", img: "https://i5.walmartimages.com/seo/Honey-Nut-Cheerios-Heart-Healthy-Cereal-Limited-Edition-Happy-Heart-Shapes-10-8-oz_8ad02f6d-635b-433f-9240-e5574c6e57a5.23c6667c73725253e3cc8b4cffb65735.jpeg",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar", es: "Azúcar", akaEs: "azúcar", img: "https://i5.walmartimages.com/seo/Great-Value-Pure-Granulated-Sugar-4-lb_0697b95e-eb68-4da1-afce-499793e190ac.267330310c7c523c5f187e59f93d3cd4.jpeg",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour", es: "Harina", akaEs: "harina", img: "https://upload.wikimedia.org/wikipedia/commons/6/64/All-Purpose_Flour_%284107895947%29.jpg",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "cannedcorn", name: "Canned corn", es: "Elote en lata", aka: "corn", akaEs: "maíz elote lata", img: "https://i5.walmartimages.com/seo/Del-Monte-Fresh-Cut-Golden-Sweet-Whole-Kernel-Corn-Canned-Vegetables-15-25-oz-Can_e6203919-e59a-45b1-ab71-75969d0b496e.d0d498ab98f4545f2e5c7e9376c66204.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "greenbeans", name: "Canned green beans", es: "Ejotes en lata", aka: "green beans", akaEs: "ejotes judías verdes", img: "https://i5.walmartimages.com/seo/Great-Value-Cut-Green-Beans-Canned-Green-Beans-14-5-oz-Can_52599de6-2a05-4460-b331-f2c66fcb635a.a5e6cc6c0e96f1e1f1e24aa29f54d1b8.jpeg", cat: "Pantry", size: "14.5 oz", unit: 14.5, unitLabel: "oz" },
    { id: "dicedtomatoes", name: "Canned diced tomatoes", es: "Tomates en cubos en lata", akaEs: "tomate lata", img: "https://i5.walmartimages.com/seo/Great-Value-Diced-Tomatoes-in-Tomato-Juice-14-5-oz-Can_39e84d3f-f0dd-4c35-b004-2def423e136c.7bea3f64d881a1f87c001e140ffc4af8.jpeg", cat: "Pantry", size: "14.5 oz", unit: 14.5, unitLabel: "oz" },
    { id: "tomatosauce", name: "Tomato sauce", es: "Salsa de tomate", akaEs: "salsa tomate", img: "https://i5.walmartimages.com/seo/Hunt-s-Tomato-Sauce-Perfect-for-Soups-Pizza-Pasta-Sauces-8-oz-Can_587d4839-b34c-4331-ae22-66a86e1b9a4e.d49ce3d9f9bc9952a35964bc46158a97.jpeg", cat: "Pantry", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "refriedbeans", name: "Refried beans", es: "Frijoles refritos", akaEs: "frijoles refritos", img: "https://i5.walmartimages.com/seo/Old-El-Paso-Traditional-Canned-Refried-Beans-1-Can-16-oz_a2bc7305-8360-4c5d-b75f-0b86b7c888df.8bc8d811a726c064253979f8abd8df23.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "cannedsoup", name: "Chicken noodle soup", es: "Sopa de pollo con fideos", akaEs: "sopa pollo fideos", img: "https://i5.walmartimages.com/seo/Campbell-s-Condensed-Homestyle-Chicken-Noodle-Soup-10-5-oz-Can_aee28409-2c02-49fa-81ce-7c21701ae75e.5825312a593c19e54476a24bfd6d6982.jpeg", cat: "Pantry", size: "10.5 oz", unit: 10.5, unitLabel: "oz" },
    { id: "maccheese", name: "Mac & cheese", es: "Macarrones con queso", akaEs: "macarrones queso", img: "https://i5.walmartimages.com/seo/Kraft-Mac-and-Cheese-1-Box-for-Easy-Dinner-or-Dinner-Sides-Original-Flavor-No-Artificial-Flavors-Preservatives-or-Dyes-7-25-oz_baf44349-de15-415b-a71a-6b95e91d95b0.f40b65c5bc85d7886c685d426deed12c.jpeg", cat: "Pantry", size: "7.25 oz", unit: 7.25, unitLabel: "oz" },
    { id: "ramen", name: "Ramen noodles", es: "Ramen", akaEs: "ramen fideos instantáneos", img: "https://i5.walmartimages.com/seo/Nissin-Foods-Top-Ramen-The-Original-Ramen-Noodle-Soup-Chicken-Flavor-3-oz-Bag-Shelf-Stable_d37a5486-303e-44db-983a-09199e50be58.1a6284df6eb6d5d010788413886b3c70.jpeg", cat: "Pantry", size: "3 oz", unit: 3, unitLabel: "oz" },
    { id: "pastasauce", name: "Pasta sauce (marinara)", es: "Salsa marinara", akaEs: "salsa marinara pasta", img: "https://i5.walmartimages.com/seo/Ragu-Kettle-Cooked-Marinara-Pasta-Sauce-Slow-Simmered-24-oz_afe7136c-d6c8-4f41-a156-123f3436782a.0c486bc8a5f4b007694cae021de5e63c.jpeg", cat: "Pantry", size: "24 oz", unit: 24, unitLabel: "oz" },
    { id: "alfredo", name: "Alfredo sauce", es: "Salsa Alfredo", akaEs: "salsa alfredo", img: "https://i5.walmartimages.com/seo/Classico-Creamy-Alfredo-Spaghetti-Pasta-Sauce-15-oz-Jar_4d08bf86-9148-41eb-a10f-9f072aff1a1e.8c074ccbc43a01fefcda6277c58479b1.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "soysauce", name: "Soy sauce", es: "Salsa de soya", akaEs: "soya sillao", img: "https://i5.walmartimages.com/seo/Kikkoman-Soy-Sauce-15-0-FL-OZ_bebe857c-3ba0-446a-b019-35aaa727e845.315ccee09c32027b32e06f820788ef3c.jpeg", cat: "Pantry", size: "15 oz", unit: 15, unitLabel: "oz" },
    { id: "bbqsauce", name: "BBQ sauce", es: "Salsa BBQ", akaEs: "salsa barbacoa bbq", img: "https://i5.walmartimages.com/seo/Sweet-Baby-Ray-s-Original-Barbecue-Sauce-18-oz_75466104-925b-41f0-a73b-da742e38a2e4.a363e35a703a58ea8d96ec74ce5f478e.jpeg", cat: "Pantry", size: "18 oz", unit: 18, unitLabel: "oz" },
    { id: "ketchup", name: "Ketchup", es: "Kétchup", akaEs: "kétchup catsup", img: "https://i5.walmartimages.com/seo/Heinz-Tomato-Ketchup-Inverted-Squeeze-Bottle-1-Bottle-for-Easy-Sharing-and-Easy-Serving-Gluten-Free-20-oz_c7b73f58-227e-4bb2-980d-598e30ddc0e5.0cfb16a721b36012047eca84fe5b8545.jpeg", cat: "Pantry", size: "20 oz", unit: 20, unitLabel: "oz" },
    { id: "mayo", name: "Mayonnaise", es: "Mayonesa", akaEs: "mayonesa", img: "https://i5.walmartimages.com/seo/Hellmann-s-Real-Mayonnaise-Sandwich-Spread-Condiments-30-fl-oz-Jar_ceea8ac9-046e-4c80-8f67-5c46768172db.54a2857d0b233bcb2808095bd514ff2d.jpeg", cat: "Pantry", size: "30 oz", unit: 30, unitLabel: "oz" },
    { id: "mustard", name: "Yellow mustard", es: "Mostaza", akaEs: "mostaza", img: "https://i5.walmartimages.com/seo/French-s-Kosher-Classic-Yellow-Mustard-14-0-oz-Squeeze-Bottle_5e9138e3-4af7-4436-9ab8-19ca2ab8334d.32551d40546100e804d3bbb7975de928.jpeg", cat: "Pantry", size: "14 oz", unit: 14, unitLabel: "oz" },
    { id: "hotsauce", name: "Hot sauce", es: "Salsa picante", aka: "tapatio cholula", akaEs: "salsa picante chile", img: "https://i5.walmartimages.com/seo/Cholula-Kosher-Original-Hot-Sauce-12-fl-oz-Bottle_3f4c77ba-d3f4-497d-9d9a-ae3979c2d4ce.1a5b3864bb62206e6616528183df13b2.jpeg", cat: "Pantry", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "ranch", name: "Ranch dressing", es: "Aderezo ranch", akaEs: "ranch aderezo", img: "https://i5.walmartimages.com/seo/Hidden-Valley-Light-Ranch-Salad-Dressing-Condiment-16-fl-oz-Squeeze-Bottle_210388fe-80d1-40f0-a69e-a450216df7f5.184a0272e87bde50cbd75e12753e6221.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "oliveoil", name: "Olive oil", es: "Aceite de oliva", akaEs: "aceite oliva", img: "https://i5.walmartimages.com/seo/Bertolli-Cooking-Olive-Oil-25-4-fl-oz_1471e2a5-69e1-45eb-a813-0abff7e2685e.f52e3c147f0308e43073eb3533605bf4.jpeg", cat: "Pantry", size: "25.5 oz", unit: 25.5, unitLabel: "oz" },
    { id: "coconutoil", name: "Coconut oil", es: "Aceite de coco", akaEs: "aceite coco", img: "https://i5.walmartimages.com/seo/LouAna-100-Pure-Coconut-Oil-14-fl-oz_94a0802d-863d-4ca0-a737-c0d50cf26042_1.2ead9e98a46679247d2ec1d5cd6a3ab9.jpeg", cat: "Pantry", size: "14 oz", unit: 14, unitLabel: "oz" },
    { id: "vinegar", name: "White vinegar", es: "Vinagre blanco", akaEs: "vinagre", img: "https://i5.walmartimages.com/seo/Great-Value-Distilled-White-Vinegar-128-fl-oz_14a3c80b-74ca-4b68-9aac-a00daadbd611.be1cfa0d9e44fc22f7eaade60345e1a5.jpeg", cat: "Pantry", size: "1 gal", unit: 1, unitLabel: "gal" },
    { id: "bakingsoda", name: "Baking soda", es: "Bicarbonato de sodio", akaEs: "bicarbonato", img: "https://i5.walmartimages.com/seo/Great-Value-Baking-Soda-1-Lb_9bc59ac8-e977-4353-ab24-62d86f1ec3ad.2f7be8ebdefb5be933c93eb9b3efb0a0.jpeg", cat: "Pantry", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "oats", name: "Old fashioned oats", es: "Avena", akaEs: "avena", img: "https://i5.walmartimages.com/seo/Quaker-Old-Fashioned-Instant-Whole-Grain-Oatmeal-42-oz-Canister_84985906-ca92-40b6-b105-e04ecf1d73e4.9efc643d2f08be6522f98168e7ced4e2.jpeg", cat: "Pantry", size: "42 oz", unit: 42, unitLabel: "oz" },
    { id: "pancakemix", name: "Pancake mix", es: "Mezcla para hot cakes", akaEs: "hot cakes panqueques", img: "https://i5.walmartimages.com/seo/Great-Value-Complete-Pancake-Waffle-Mix-Buttermilk-32-oz_e9af4372-c3f3-4cc1-a9fb-2c70bf7ab786.5e9bcc5b4c5fdad8d2f585d20a533b5f.jpeg", cat: "Pantry", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "syrup", name: "Pancake syrup", es: "Miel para hot cakes", akaEs: "miel hot cakes jarabe", img: "https://i5.walmartimages.com/seo/Pearl-Milling-Company-Original-Syrup-24-oz-Bottle-24-Servings-Packaging-May-Vary_b1014561-e898-40f3-a5c9-07593f5fd272.36cfd38f6c88aa6cb180a3d8cda8bd1b.png", cat: "Pantry", size: "24 oz", unit: 24, unitLabel: "oz" },
    { id: "honey", name: "Honey", es: "Miel", akaEs: "miel", img: "https://i5.walmartimages.com/seo/Great-Value-Honey-12-oz-Plastic-Bear_c07e5a16-fb71-4313-a8e2-5a5561a9b3d3.9f104c3a50f0a5278dd722c470f6b9a9.jpeg", cat: "Pantry", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "salt", name: "Salt", es: "Sal", akaEs: "sal", img: "https://i5.walmartimages.com/seo/Morton-Iodized-Table-Salt-All-Purpose-Iodized-Salt-for-Cooking-Seasoning-and-Baking-26-OZ-Canister_c58b0d5e-7016-4bbf-a26a-7ac09f1df18f.7d181195ae148742c9dbe1329bb59b22.jpeg", cat: "Pantry", size: "26 oz", unit: 26, unitLabel: "oz" },
    { id: "groundcoffee", name: "Ground coffee", es: "Café molido", aka: "coffee folgers", akaEs: "café", img: "https://i5.walmartimages.com/seo/Folgers-Classic-Roast-Ground-Coffee-Medium-Roast-Coffee-30-5-Ounce-Canister_38803f6d-daf7-40d4-9b90-b9b073f771dd_1.6eb368bfc1cd917d424c6be79df03ed2.jpeg", cat: "Pantry", size: "30 oz", unit: 30, unitLabel: "oz" },
    { id: "teabags", name: "Black tea bags", es: "Bolsas de té negro", akaEs: "té", img: "https://i5.walmartimages.com/seo/Great-Value-Black-Tea-Bags-8-oz-100-Count_19557e7c-3e62-4beb-9b30-57b0ef5eb7d0.57c05521acfb28e96f2832bcbbc6d2a5.jpeg", cat: "Pantry", size: "100 ct", unit: 100, unitLabel: "bag" },
    { id: "instantmash", name: "Instant mashed potatoes", es: "Puré de papa instantáneo", akaEs: "puré papa", img: "https://i5.walmartimages.com/seo/Idahoan-13-75-oz-Original-Mashed-Potatoes-13-75-oz_71a9fa25-8454-4703-8efb-41483d864e7d.810306a071cc6c3e6753bf243a8ed59d.jpeg", cat: "Pantry", size: "13.75 oz", unit: 13.75, unitLabel: "oz" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza", es: "Pizza congelada", akaEs: "pizza", img: "https://i5.walmartimages.com/seo/Red-Baron-Pepperoni-Brick-Oven-Frozen-Pizza-17-89-oz_1e06ab9c-c69c-444f-9670-cc81d5088778.f9ded93d05afed79f4b49c9432956fea.jpeg",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    { id: "frozenveg", name: "Frozen mixed vegetables", es: "Vegetales mixtos congelados", aka: "mixed vegetables", akaEs: "vegetales congelados", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Mixed-Vegetables-12-oz-Steamable-Bag_be5bbcae-3ed8-443b-abc5-07cac8ec48e7_4.bc7a328bba4613224aec09e646e41d05.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "frozenbroccoli", name: "Frozen broccoli florets", es: "Brócoli congelado", akaEs: "brócoli congelado", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Broccoli-Florets-12-oz-Steamable-Bag_c6e47501-d339-4baa-ac33-94518223ff3b.e6736cdc6c8437702d6a2f6db2d243c0.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "frozenfries", name: "Frozen french fries", es: "Papas fritas congeladas", akaEs: "papas fritas congeladas", img: "https://i5.walmartimages.com/seo/Great-Value-Crinkle-Cut-French-Fried-Potatoes-32-oz-Bag-Frozen_0c86403f-0228-408c-8b53-d8fc33657a4c_1.cf80a4df96e7650e3d76e06fbde19539.jpeg", cat: "Frozen", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "frozenberries", name: "Frozen mixed berries", es: "Bayas mixtas congeladas", akaEs: "bayas congeladas", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Whole-Berry-Medley-16-oz_dced2c90-5ad2-4f5d-be72-eb651c54087e.a9ba2d6fa7a3ae402212a6c39bc104a5.jpeg", cat: "Frozen", size: "12 oz", unit: 12, unitLabel: "oz" },
    { id: "nuggets", name: "Frozen chicken nuggets", es: "Nuggets de pollo congelados", akaEs: "nuggets pollo", img: "https://i5.walmartimages.com/seo/Great-Value-Fully-Cooked-Chicken-Nuggets-32-oz-Frozen_58d7566c-77e5-4f87-83c3-23d6c72b89ac.dedf5c12c2c16637141a732f30aff4b7.jpeg", cat: "Frozen", size: "32 oz", unit: 32, unitLabel: "oz" },
    { id: "frozenwaffles", name: "Frozen waffles", es: "Waffles congelados", akaEs: "waffles", img: "https://i5.walmartimages.com/seo/Eggo-Homestyle-Original-Waffles-Frozen-Breakfast-12-3-oz-10-Count-Regular_206fdd46-4ace-4356-8ded-cb225950e9c5.457200cf342284437ad79bb5949d58e3.jpeg", cat: "Frozen", size: "12.3 oz", unit: 12.3, unitLabel: "oz" },
    { id: "icecream", name: "Vanilla ice cream", es: "Helado de vainilla", aka: "vanilla", akaEs: "helado vainilla", img: "https://i5.walmartimages.com/seo/Great-Value-Homestyle-Vanilla-Flavored-Ice-Cream-48-fl-oz_dee31be5-3d2a-432e-9f4e-009d310788ba.1ad7e6f36c9250d755a604031d9f4e23.jpeg", cat: "Frozen", size: "48 oz", unit: 48, unitLabel: "oz" },
    { id: "frozenburritos", name: "Frozen burritos", es: "Burritos congelados", akaEs: "burritos", img: "https://i5.walmartimages.com/seo/El-Monterey-Beef-Bean-Burritos-32-oz-8-Count-Frozen_b0b752f2-e4c0-493e-b753-273036de8137.b8fb63231e7dfa452968bfdfca848801.png", cat: "Frozen", size: "4-pack", unit: 1, unitLabel: "pack" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack", es: "Agua, paquete de 24", akaEs: "agua", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-16-9-fl-oz-24-Count_ccb7a298-8772-4ef2-bf1f-e50b467979ea.77cc0effbfcdfd781b754be92d2d098c.jpeg",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon", es: "Agua, galón", akaEs: "agua", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-PET-1-Gallon-bottle_94c16124-37ca-482f-b65b-180a1dca27de.d6f52b2f4e4ff15b20365d59c51c528d.jpeg",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", es: "Jugo de naranja, medio galón", aka: "oj", akaEs: "jugo naranja", img: "https://i5.walmartimages.com/seo/Great-Value-100-Orange-Juice-from-Concentrate-No-Pulp-64-fl-oz_9977be56-f6c3-441a-bea5-20411022906d.08989268db9d0b308c42355822b3017e.jpeg", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    { id: "gatorade", name: "Gatorade", es: "Gatorade", akaEs: "gatorade", img: "https://i5.walmartimages.com/seo/Gatorade-Cool-Blue-flavor-Thirst-Quencher-28-fl-oz-Bottle_0f50bffd-3294-4032-aa45-e38cd59cb8f8.b41b542c328ba7f2089fefb836b3f988.jpeg", cat: "Drinks", size: "28 oz", unit: 28, unitLabel: "oz" },
    { id: "icedtea", name: "Iced tea", es: "Té helado", akaEs: "té helado", img: "https://i5.walmartimages.com/seo/Great-Value-Unsweet-Brewed-Iced-Tea-128-fl-oz-Bottle_9a3948a4-1262-438f-8fad-20c9fb084bfb.a3c6144fa0e9231303c4e1465593354b.jpeg", cat: "Drinks", size: "1 gal", unit: 1, unitLabel: "gal" },
    { id: "lemonade", name: "Lemonade", es: "Limonada", akaEs: "limonada", img: "https://i5.walmartimages.com/seo/Minute-Maid-Lemonade-Real-Fruit-Juice-2-Liter-Bottle_20a491c5-5608-442a-8f57-08ebb464c03d.f21d3101e6890f5282aec96f7a7a4160.jpeg", cat: "Drinks", size: "59 oz", unit: 59, unitLabel: "oz" },
    { id: "applejuice", name: "Apple juice", es: "Jugo de manzana", akaEs: "jugo manzana", img: "https://i5.walmartimages.com/seo/Great-Value-No-Added-Sweeteners-100-Apple-Juice-64-fl-oz_a943f6cd-7088-40f1-b5a5-7a7654c768e9.ac1a8fc04b6e39f4b5b214c88ba16fa9.jpeg", cat: "Drinks", size: "64 oz", unit: 64, unitLabel: "oz" },
    { id: "soda12", name: "Soda, 12-pack cans", es: "Refrescos, 12 latas", aka: "coke pepsi", akaEs: "refresco soda", img: "https://i5.walmartimages.com/seo/Coca-Cola-Soda-Pop-Fridge-Pack-Cans-12-fl-oz-12-Pack_a5eb2946-3667-49f9-b6ec-e300dce67f7d.a3f39b6fa99d5716bd3878ec6ba2ceb7.jpeg", cat: "Drinks", size: "12 × 12 oz", unit: 12, unitLabel: "can" },
    { id: "sparklingwater", name: "Sparkling water", es: "Agua con gas", akaEs: "agua gas", img: "https://i5.walmartimages.com/seo/LaCroix-Tangerine-Sparkling-Water-12-Fl-Oz-8-Count_3fe1a6da-d82c-419b-9c43-28a6b9d0f094.66946621515fa0bbf3cc1ca8e1ff4edf.jpeg", cat: "Drinks", size: "8 × 12 oz", unit: 8, unitLabel: "can" },
    { id: "energydrink", name: "Energy drink", es: "Bebida energética", akaEs: "energética monster", img: "https://i5.walmartimages.com/seo/Monster-Energy-Original-Energy-Drink-16-fl-oz-Aluminum-Can_a8586f37-c0d8-4fb4-8b50-ccea939973ef.62206eb1f81288a9f1fd0cc7c9ca3789.jpeg", cat: "Drinks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "coffeecreamer", name: "Coffee creamer, liquid", es: "Crema para café", akaEs: "crema café", img: "https://i5.walmartimages.com/seo/Coffee-mate-Original-Flavored-Coffee-Creamer-Non-Dairy-Gluten-Free-63-Servings-32-fl-oz_16d0bcdc-0eea-4ec8-a4ea-bd1d85e64d64.5fb04afb0cfd142a4103851c48bfa853.jpeg", cat: "Drinks", size: "32 oz", unit: 32, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", es: "Paleta de cerdo con hueso para asar", akaEs: "puerco cerdo paleta", img: "https://i5.walmartimages.com/seo/Farmer-John-Pork-Shoulder-Butt-Roast-4-9-10lbs-Fresh-20-Grams-of-Protein-per-4-oz-Serving_04b94829-5cd4-48dd-b7d6-9fb168f7e2d9.4ac2c6d2d9729e5f15f246d2fa07f4ba.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", es: "Porción de salmón fresco del Atlántico", akaEs: "salmón", img: "https://i5.walmartimages.com/seo/Marketside-Skinless-Atlantic-Salmon-Fillet-0-95-1-2-lb_770f71e9-d3c1-4070-bf3d-58f9d3d89475.b08f6dc4611d11f630541d4261421cd2.jpeg", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "shrimp",    name: "Shrimp, raw", es: "Camarones, crudos", aka: "shrimp", akaEs: "camarón", img: "https://i5.walmartimages.com/seo/Frozen-Seafood-26-30-Peeled-and-Deveined-Tail-On-Raw-Shrimp-2-Pound-5-per-case_be30404b-4632-4673-9758-9029c5b42423.a7138701db1ae114dabfa3ff14d97240.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "tilapia",   name: "Tilapia fillets", es: "Filetes de tilapia", aka: "tilapia", akaEs: "tilapia pescado", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Tilapia-Skinless-Boneless-Fillets-2-lb-Bag_750c9994-5b6e-47d4-9d9a-9ae621552300.fd48420acaf6e3a884951321179d7016.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "cod", name: "Cod fillets", es: "Filetes de bacalao", akaEs: "bacalao", img: "https://i5.walmartimages.com/seo/Great-Value-Wild-Caught-Skinless-Cod-Fillets-2-lb-Bag-Frozen-Fish_0db38a79-f3bb-435a-93a9-9e940a36aaf5.9644f87d8d959026a54b5adc172a4f3b.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "catfish", name: "Catfish fillets", es: "Filetes de bagre", akaEs: "bagre", img: "https://i5.walmartimages.com/seo/Great-Value-Frozen-Catfish-Skinless-Fillets-2-lb-Bag_2ae7c883-b9d4-4ddc-8f4b-088cea4ad8eb.3195fd08c3caeba272dad504db520153.jpeg", cat: "Seafood", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", es: "Kit de ensalada picada Taylor Farms", akaEs: "ensalada kit", img: "https://i5.walmartimages.com/seo/Taylor-Farms-Protein-Caesar-Kit-10-95z_70bb7b2c-94a6-42ed-b6d2-d3324cbc5942.aa8021696c12061a5c738599f6f55f5c.jpeg", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", es: "Salchicha Johnsonville 19 oz / Nathan's Beef Franks", akaEs: "salchicha", img: "https://i5.walmartimages.com/seo/Johnsonville-Brats-Original-Pork-Bratwurst-Links-19-oz-5-Count-Triton-Tray_bb20fb32-2976-4295-845f-083c95405fba.7d14a8fb6e40af859184c4690b8ac5c7.jpeg", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", es: "Tostitos Hint of Lime, 11 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Tostitos-Tortilla-Chips-Hint-of-Lime-11-oz-Bag-Snack-Chips_b5028953-f272-4355-a2fc-17c0f0b49598.d8ebc1284892664b8e2b1641173055d8.jpeg", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", es: "Cheetos Crunchy Flamin' Hot, 8.5 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/Cheetos-Crunchy-XXTRA-Flamin-Hot-Cheese-Flavored-Snack-Chips-8-5-Ounce-Bag-Packaging-May-Vary_890fba34-44a0-4d52-899f-b8036234cf6e.af32cc935e22bc896d8a858a5a6a799e.jpeg", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", es: "Ruffles Sea Salt, 6 oz", aka: "chips", akaEs: "papitas chips", img: "https://i5.walmartimages.com/seo/SIMPLY-RUFFLES-SEA-SALT-6OZ_a2a54c98-d59c-4e26-a54e-e2f1fbd5d51c.f950daf9916a0e07276b95e8a1e4e75a.jpeg", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "lays", name: "Lay's Classic potato chips", es: "Papas Lay's Classic", akaEs: "papas lays", img: "https://i5.walmartimages.com/seo/Lay-s-Classic-Potato-Chips-8-oz-Bag_a2b2467f-cfee-4785-8220-bd0dfa344aa9.95165b9fe53a529f7e8ceaa732323e27.jpeg", cat: "Snacks", size: "8 oz", unit: 8, unitLabel: "oz" },
    { id: "pretzels", name: "Pretzels", es: "Pretzels", akaEs: "pretzel", img: "https://i5.walmartimages.com/seo/Rold-Gold-Original-Tiny-Twists-Pretzels-16-oz-Bag_9051f5aa-398b-46e6-90eb-4d9a3f1964fc.dbe7ae2cdef46dcabd2c1ca2ea2cf0cb.jpeg", cat: "Snacks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "popcorn", name: "Microwave popcorn", es: "Palomitas para microondas", akaEs: "palomitas", img: "https://i5.walmartimages.com/seo/Act-II-Butter-Lovers-Microwave-Popcorn-2-75-oz-6-Count_8226bf3b-63d2-4232-b428-6f68f53745c9.c6c705b8ed35097a4b285f72b675f36c.jpeg", cat: "Snacks", size: "6-pack", unit: 1, unitLabel: "pack" },
    { id: "ritz", name: "Ritz crackers", es: "Galletas Ritz", akaEs: "ritz galletas", img: "https://i5.walmartimages.com/seo/RITZ-Original-Crackers-Snacks-for-Kids-and-Adults-Lunch-Snacks-13-7-oz_d248171f-bbbe-42a3-a7b8-3dac4e00e51d.faa12758e657c3722b8d34030a592d19.jpeg", cat: "Snacks", size: "13.7 oz", unit: 13.7, unitLabel: "oz" },
    { id: "saltines", name: "Saltine crackers", es: "Galletas saladas", akaEs: "galletas saladas", img: "https://i5.walmartimages.com/seo/Premium-Original-Saltine-Crackers-Lunch-Snacks-16-oz_866768ee-82d0-4082-8cef-8daa570d13c5.2ab247515d73af5afdc58c5587c9694c.jpeg", cat: "Snacks", size: "16 oz", unit: 16, unitLabel: "oz" },
    { id: "goldfish", name: "Goldfish crackers", es: "Galletas Goldfish", akaEs: "goldfish galletas", img: "https://i5.walmartimages.com/seo/Goldfish-Cheddar-Cheese-Crackers-Baked-Snack-Crackers-6-6-oz-Bag_7a71181d-2ae6-4fe1-b6e5-614bce8af617.a14af24fcdfcac6f6cef5b4d11041a3e.jpeg", cat: "Snacks", size: "6.6 oz", unit: 6.6, unitLabel: "oz" },
    { id: "oreos", name: "Oreos", es: "Oreos", akaEs: "oreo galletas", img: "https://i5.walmartimages.com/seo/OREO-Chocolate-Sandwich-Cookies-13-29-oz_0c0a7e5a-1b55-4295-892e-8000c7e82091.768b59f3877d9bb2c413420259005289.jpeg", cat: "Snacks", size: "14.3 oz", unit: 14.3, unitLabel: "oz" },
    { id: "granolabars", name: "Granola bars", es: "Barras de granola", akaEs: "granola barras", img: "https://i5.walmartimages.com/seo/Nature-Valley-Crunchy-Granola-Bars-Oats-n-Honey-12-Bars-8-94-OZ-6-Pouches_7cee8e8f-a465-49d1-8996-a8b8870c419e.9f9cdbe8d7f0bbbe28eae1c31ee05b2a.jpeg", cat: "Snacks", size: "8 ct", unit: 8, unitLabel: "bar" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", es: "Helado Baskin Robbins, 14 oz", akaEs: "helado", img: "https://i5.walmartimages.com/seo/Baskin-Robbins-Pralines-N-Cream-Ice-Cream-14-fl-oz-Cup_a199578f-2e5b-4080-8de8-5496f0bdff45.2a1b9a9b553cba0a42bd872d949809fe.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" },
    { id: "haagendazs", name: "Häagen-Dazs ice cream, 14 oz", es: "Helado Häagen-Dazs, 14 oz", aka: "ice cream haagen haagen-dazs", akaEs: "helado", img: "https://i5.walmartimages.com/seo/Haagen-Dazs-Vanilla-Bean-Ice-Cream-Gluten-Free-Kosher-14-oz_6afa02b7-76da-4c79-8725-e3c2727f1010.a19aa89ac840d01f27e99502bb4bb2b9.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  // prices[itemId][storeId] = { p: price, t: type, v: verified date, note?, size? }
  // t: shelf | member | clip | online. size overrides the item's locked size (different pack at that store).
  prices: {
    eggs12: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Kroger Cage Free Grade AA Large White" },
      walmart:    { p: 1.67, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.49, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.99, t: "online", v: "2026-11-29", note: "pasture-raised, not like-for-like" },
      aldi:       { p: 1.66, t: "shelf", v: "2026-11-30", note: "Goldhen Large Grade A Eggs, 12 ct — Aldi (API.SH)" },
      smartfinal:  { p: 1.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.99, t: "online", v: "2026-11-29", note: "40% off promo in weekly ad, ends Dec 1 — may be lower at checkout" },
      vons:        { p: 2.49, t: "shelf", v: "2026-11-29" },
      vallarta: { p: 4.49, t: "shelf", v: "2026-12-02", note: "Eggland's Best Organic 1 dozen" },
    },
    eggs18: {
      foodsco: { p: 2.89, t: "shelf", v: "2026-12-02", note: "Kroger Cage Free Grade AA Large White" },
      walmart:    { p: 2.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.69, t: "shelf", v: "2026-11-29", note: "Rosedale #377 + coupon screen; was not listed at Brundage Nov 28" },
      superior: { p: 6.99, t: "clip", v: "2026-12-02", note: "Vital Farms Pasture Raised 18 ct" },
      target:     { p: 2.49, t: "shelf", v: "2026-11-28" },
      sams:        { p: 4.82, t: "member", v: "2026-11-29", size: "24 ct", note: "Member's Mark cage free 2 dozen $4.82 — 18ct only pasture-raised organic $6.62" },
      smartfinal:  { p: 2.89, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.98, t: "online", v: "2026-11-29" },
      vons:        { p: 4.39, t: "shelf", v: "2026-11-29", note: "Low price everyday" }
    },
    milkhalf: {
      foodsco: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Kroger Vitamin D Whole Milk" },
      walmart:    { p: 2.22, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-11-28", note: "$1 off w/ buy Oreo clip avail" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", note: "Crystal" },
      aldi:       { p: 2.08, t: "shelf", v: "2026-11-30", note: "Friendly Farms Vitamin D Whole Milk, 0.5 gal — Aldi (API.SH)" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.69, t: "online", v: "2026-11-29" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29", note: "$1 off w/ buy Oreo clip avail" },
      vallarta: { p: 2.5, t: "shelf", v: "2026-12-02", note: "Crystal Creamery 1/2 gal (mix or match 2/$5)" },
    },
    musclemilk: {
      foodsco: { p: 9, t: "shelf", v: "2026-12-02", note: "Muscle Milk Chocolate, 4-pack" },
      walmart:    { p: 6.98, t: "shelf", v: "2026-11-28", note: "Rollback, was $7.98" },
      albertsons: { p: 9.99, t: "shelf", v: "2026-11-28", note: "26g, orig $10.99 — Brundage; #377 doesn't carry the 4-pack" },
      target:     { p: 8.79, t: "online", v: "2026-11-28", note: "ships to store, not pickup at #1384" },
      sams:        { p: 7.14, t: "member", v: "2026-11-29", size: "15 ct", note: "33g Pro Chocolate 15 ct $26.78" },
      smartfinal:  { p: 9.99, t: "shelf", v: "2026-11-29", size: "4 ct", note: "4-ct $9.99; 12 ct $24.99" }
    },
    chicken: {
      foodsco: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Hand Trimmed Boneless Fresh Chicken Breast" },
      vons: { p: 1.99, t: "member", v: "2026-12-02", note: "Fresh bulk boneless skinless, full-service meat counter, member price" },
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28", note: "fresh tray, ~$12.85 avg pack; frozen 8 lb bag $2.50/lb Rollback" },
            albertsons: { p: 1.99, t: "member", v: "2026-12-02", note: "Fresh bulk boneless skinless, full-service meat counter, member price" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28", note: "value pack, max $12.95" },
      groceryoutlet: { p: 2.59, t: "online", v: "2026-11-29", note: "Foster Farms family pack ~3.52 lb, $9.12 est" },
      aldi:       { p: 2.69, t: "shelf", v: "2026-11-30", note: "Boneless Skinless Chicken Breasts Family Pack, $2.69/lb — Aldi (API.SH)" },
      costco:     { p: 2.50, t: "online", v: "2026-11-29", note: "thin sliced, 10 lb $24.99 — costco.com online" },
      sams:        { p: 2.88, t: "member", v: "2026-11-29", note: "fresh, ~6.9 lb $19.84; frozen 10 lb $24.97 ($2.50/lb)" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", note: "value pack ~3.89 lb $11.63, sale was $13.58" },
      foodmaxx:    { p: 2.99, t: "online", v: "2026-11-29", note: "Maxx Pack ~4.52 lb $13.51 est" },
      vallarta: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Thin sliced fillet $3.49/lb" },
    },
    coke: {
      foodsco: { p: 7.49, t: "shelf", v: "2026-12-02" },
      walmart:    { p: 4.37, t: "shelf", v: "2026-11-28", note: "was $5.52" },
      albertsons: { p: 5.49, t: "clip", v: "2026-12-01", note: "Just For You clip: $5.49 ea when you buy 2; single $7.99; Brundage only (Rosedale doesn't carry 6-pack bottles)" },
      target:     { p: 5.59, t: "shelf", v: "2026-11-28" },
      sams:        { p: 4, t: "member", v: "2026-11-29", size: "24 pk", note: "Instant Savings, was $17.78, ends Jan 03" },
      smartfinal:  { p: 6.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.99, t: "online", v: "2026-11-29", note: "was $6.88, ends Dec 1" },
      vons:        { p: 7.99, t: "shelf", v: "2026-11-29", note: "clip: $5.49 ea when you buy 2" }
    },
    broccoli: {
      walmart:    { p: 2.58, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.50, t: "shelf", v: "2026-12-02", note: "24 oz family pack $4.99" },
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
      foodsco: { p: 5.99, t: "shelf", v: "2026-12-02", note: "Half Baked pint" },
      walmart:    { p: 5.12, t: "shelf", v: "2026-11-28", note: "all flavors same price" },
      albertsons: { p: 6.49, t: "shelf", v: "2026-11-28", note: "orig $6.99" },
      aldi:       { p: 4.99, t: "shelf", v: "2026-11-30", note: "Ben & Jerry's Half Baked Ice Cream, 16 oz — Aldi (API.SH)" },
      target:     { p: 5.19, t: "shelf", v: "2026-11-28", note: "Buy 2 for $8" },
      smartfinal:  { p: 5.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.79, t: "online", v: "2026-11-29", note: "was $5.99, ends Dec 1" },
      vons:        { p: 6.49, t: "shelf", v: "2026-11-29", note: "sale, was $6.99" }
    },
    uncrust4: {
      foodsco: { p: 4.19, t: "shelf", v: "2026-12-02", note: "Smucker's PB & Strawberry, 4 ct" },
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
      foodsco: { p: 9.99, t: "shelf", v: "2026-12-02", note: "Smucker's Bright-Eyed Berry Morning Protein, PB & Strawberry, 8 ct" },
      walmart:    { p: 9.94, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 11.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 9.99, t: "shelf", v: "2026-11-28" }
    },
    oil: {
      foodsco: { p: 3, t: "shelf", v: "2026-12-02", note: "Kroger 100% Pure Vegetable Oil, 48 oz" },
      walmart:    { p: 4.18, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 5.49, t: "shelf", v: "2026-12-02", note: "Member $4.69" },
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
      foodsco: { p: 9.49, t: "shelf", v: "2026-12-02", note: "Café Bustelo Espresso, 10 oz brick" },
      walmart:    { p: 5.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 10.99, t: "shelf", v: "2026-12-02", note: "Member $8.99" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28" },
      smartfinal:  { p: 7.79, t: "shelf", v: "2026-11-29", note: "sale, was $7.99, ends Dec 1" },
      foodmaxx:    { p: 7.79, t: "online", v: "2026-11-29", note: "was $8.99, ends Dec 1" },
      vons:        { p: 10.99, t: "shelf", v: "2026-11-29" }
    },
    cheddar: {
      foodsco: { p: 2.5, t: "shelf", v: "2026-12-02", note: "Kroger Mild Cheddar Shredded, 8 oz" },
      vons: { p: 1.99, t: "member", v: "2026-12-02", note: "Lucerne shredded cheddar 8 oz, mix or match — buy 3; single $3.49" },
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28" },
            albertsons: { p: 1.99, t: "member", v: "2026-12-02", note: "Lucerne shredded cheddar 8 oz, mix or match — buy 3; single $3.49" },
      target:     { p: 1.99, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.99, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 1.65, t: "shelf", v: "2026-11-30", size: "bulk pack", note: "Happy Farms Shredded Mild Cheddar, 16 oz $3.29; 8 oz equiv $1.65 — Aldi (API.SH)" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29", note: "32 oz $5.99 was $7.99" },
      foodmaxx:    { p: 2.49, t: "online", v: "2026-11-29" },
    },
    tortflour: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", size: "Kroger Soft Taco 10 ct" },
      vons: { p: 1.99, t: "member", v: "2026-12-02", size: "Mission 10 ct", note: "Pick 4 price — buy 4+ participating items; single $2.99" },
      walmart:    { p: 2.12, t: "shelf", v: "2026-11-28", size: "GV Small Fajita 20 ct", note: "lowest unit price at #2557" },
            albertsons: { p: 1.99, t: "member", v: "2026-12-02", size: "Mission 10 ct", note: "Pick 4 price — buy 4+ participating items; single $2.99" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", size: "Mission Taco 10 ct" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", size: "Calidad Burrito 10 ct" },
      superior: { p: 2.49, t: "clip", v: "2026-12-02", size: "Guerrero Riquisimas 24 ct", note: "El Comal 14 ct $2.99; Superior 8–10 ct $1.59" },
      aldi:       { p: 1.85, t: "shelf", v: "2026-11-30", size: "20 ct", note: "Pueblo Lindo Small Fajita Flour Tortillas, 20 ct — Aldi (API.SH); 10 ct $1.95" },
      costco:     { p: 5.99, t: "online", v: "2026-11-29", size: "Guerrero 40 ct", note: "costco.com online" },
      sams:        { p: 5.68, t: "member", v: "2026-11-29", size: "40 ct" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", size: "Guerrero 24 ct", note: "sale was $6.39, ends Dec 2" },
      foodmaxx:    { p: 1.69, t: "online", v: "2026-11-29", size: "8 ct" },
      vallarta: { p: 3.49, t: "shelf", v: "2026-12-02", size: "Guerrero Riquisimas 24 ct", note: "Guerrero Sonora 20 ct $3.49; El Comal 20 ct $3.50 (2/$7)" },
    },
    tortcorn: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", size: "Kroger White Corn 30 ct" },
      walmart:    { p: 1.56, t: "shelf", v: "2026-11-28", size: "Romero's whole grain 24 ct", note: "GV 30 ct $1.98 also listed" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-28", size: "La Comadre white corn 24 ct" },
      target:     { p: 2.19, t: "shelf", v: "2026-11-28", size: "Guerrero white corn 18 ct" },
      groceryoutlet: { p: 1.79, t: "online", v: "2026-11-29", size: "Guerrero 18 ct" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02", size: "Guerrero 80 ct" },
      aldi:       { p: 1.95, t: "shelf", v: "2026-11-30", size: "30 ct", note: "Pueblo Lindo White Corn Tortillas, 30 ct — Aldi (API.SH)" },
      costco:     { p: 5.99, t: "online", v: "2026-11-29", size: "Guerrero 100 ct", note: "costco.com online" },
      sams:        { p: 4.98, t: "member", v: "2026-11-29", size: "110 ct" },
      smartfinal:  { p: 2.79, t: "shelf", v: "2026-11-29", size: "Guerrero King Size 30 ct", note: "sale was $2.99, ends Dec 2" },
      foodmaxx:    { p: 1.49, t: "online", v: "2026-11-29", size: "24 ct" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29", size: "30 ct" },
      vallarta: { p: 2.99, t: "shelf", v: "2026-12-02", size: "Guerrero 80 ct", note: "Guerrero Taqueria 60 ct $2.99; La Providencia 30 ct $2.50 (2/$5); El Comal 30 ct $3.50 (2/$7)" },
    },
    doritos: {
      foodsco: { p: 6.49, t: "shelf", v: "2026-12-02", note: "Nacho Cheese Party Size 14.5 oz, sale (was $6.99) thru Dec 8" },
      walmart:    { p: 4.94, t: "shelf", v: "2026-11-28", note: "Rollback, was $5.94" },
      albertsons: { p: 7.29, t: "shelf", v: "2026-12-02", note: "Member $5.99" },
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
      foodsco: { p: 6.49, t: "shelf", v: "2026-12-02", note: "Party Size 8.25 oz, sale (was $6.99) thru Jan 5" },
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
      foodsco: { p: 0.69, t: "shelf", v: "2026-12-02" },
      walmart:    { p: 0.47, t: "shelf", v: "2026-11-28", note: "each ~$0.18, was $0.20" },
      albertsons: { p: 0.69, t: "shelf", v: "2026-12-02" },
      target:     { p: 0.90, t: "shelf", v: "2026-11-28", note: "2 lb organic bag $1.79" },
      groceryoutlet: { p: 0.59, t: "online", v: "2026-11-29", note: "each ~$0.26, ~0.44 lb" },
      aldi:       { p: 0.46, t: "shelf", v: "2026-11-30", note: "Bananas, $0.46/lb — Aldi (API.SH); organic $0.73/lb" },
      costco:     { p: 0.50, t: "online", v: "2026-11-29", note: "3 lb $1.49 — costco.com online" },
      sams:        { p: 0.49, t: "member", v: "2026-11-29", note: "3 lb $1.47" },
      smartfinal:  { p: 0.59, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 0.55, t: "online", v: "2026-11-29", note: "each ~$0.22, was $0.27, ends Dec 1" }
    },
    tomatoes: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02" },
      walmart:    { p: 1.27, t: "shelf", v: "2026-11-28", note: "Roma, each $0.29" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Vine ripe" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", note: "organic Roma 1 lb" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", note: "Roma per lb" },
      aldi:       { p: 1.93, t: "shelf", v: "2026-11-30", size: "24 oz", note: "Tomatoes On the Vine, 24 oz $2.89 ($1.93/lb) — Aldi (API.SH)" },
      costco:     { p: 3.00, t: "online", v: "2026-11-29", note: "Campari 2 lb — no round tomatoes listed — costco.com online" },
      sams:        { p: 1.66, t: "member", v: "2026-11-29", note: "on the vine, 3 lb $4.97" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.98, t: "online", v: "2026-11-29", note: "Roma $2.98/lb; large tomato $3.69/lb" }
    },
    onions: {
      foodsco: { p: 1.29, t: "shelf", v: "2026-12-02", note: "Jumbo Yellow Onions" },
      walmart:    { p: 0.74, t: "shelf", v: "2026-11-28", note: "each $0.56, was $0.71; 3 lb bag $2.04" },
      albertsons: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Member ~$0.74 ea thru Dec 8" },
      groceryoutlet: { p: 0.83, t: "online", v: "2026-11-29", note: "3 lb bag $2.49" },
      superior: { p: 0.99, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 0.8, t: "shelf", v: "2026-11-30", note: "Fresh Yellow Onions, 3 lb bag $2.39 — Aldi (API.SH)" },
      sams:        { p: 0.68, t: "member", v: "2026-11-29", note: "10 lb $6.82" },
      smartfinal:  { p: 1.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 1.19, t: "online", v: "2026-11-29", note: "3 lb bag $2.99" },
      vons:        { p: 0.74, t: "shelf", v: "2026-11-29", note: "sale, was $0.97" },
      vallarta: { p: 0.69, t: "shelf", v: "2026-12-02" },
    },
    potatoes: {
      foodsco: { p: 0.99, t: "shelf", v: "2026-12-02" },
      walmart:    { p: 0.40, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.00, was $3.84" },
      albertsons: { p: 0.60, t: "member", v: "2026-12-02", note: "5 lb bag $2.99 Member thru Dec 15; shelf $3.99" },
      target:     { p: 0.50, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.49, was $3.29" },
      groceryoutlet: { p: 0.35, t: "online", v: "2026-11-29", note: "10 lb bag $3.49; no 5 lb russet" },
      superior: { p: 0.99, t: "shelf", v: "2026-12-02", note: "White or red potatoes" },
      aldi:       { p: 0.36, t: "shelf", v: "2026-11-30", note: "Russet Potatoes, 10 lb bag $3.59 — Aldi (API.SH)" },
      costco:     { p: 0.50, t: "online", v: "2026-11-29", note: "10 lb $4.99 — costco.com online" },
      sams:        { p: 0.5, t: "member", v: "2026-11-29", note: "10 lb $4.98" },
      smartfinal:  { p: 0.6, t: "shelf", v: "2026-11-29", note: "5 lb $2.99; 10 lb $3.99" },
      foodmaxx:    { p: 0.37, t: "online", v: "2026-11-29", size: "bulk bag", note: "russet 10 lb $3.69, was $4.69; Idaho 5 lb $3.79" },
      vons:        { p: 0.6, t: "shelf", v: "2026-11-29", note: "5 lb $2.99, sale was $3.99" },
      vallarta: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Red & white/gold potatoes" },
    },
    lettuce: {
      foodsco: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Wrapped Iceberg" },
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-12-02" },
      target:     { p: 2.79, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.49, t: "online", v: "2026-11-29" },
      aldi:       { p: 2.19, t: "shelf", v: "2026-11-30", note: "Iceberg Lettuce, each — Aldi (API.SH)" },
      sams:        { p: 1.28, t: "member", v: "2026-11-29", size: "2 heads", note: "2 heads $2.56" },
      smartfinal:  { p: 2.49, t: "shelf", v: "2026-11-29", note: "was $3.49" },
      foodmaxx:    { p: 2.79, t: "online", v: "2026-11-29" },
      vons:        { p: 2.99, t: "shelf", v: "2026-11-29" }
    },
    carrots: {
      foodsco: { p: 1.5, t: "shelf", v: "2026-12-02", note: "Kroger Cut and Peeled Baby Carrots, 16 oz" },
      walmart:    { p: 0.93, t: "shelf", v: "2026-11-28", note: "Rollback, was $1.32" },
      albertsons: { p: 0.99, t: "member", v: "2026-12-02", note: "Signature SELECT 1 lb; shelf $3.99" },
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
      foodsco: { p: 1.25, t: "shelf", v: "2026-12-02", note: "Fresh Medium Ripe" },
      vons: { p: 0.99, t: "member", v: "2026-12-02", note: "Member price" },
      albertsons: { p: 0.99, t: "member", v: "2026-12-02", note: "Member price" },
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.19, t: "shelf", v: "2026-11-28", note: "West Pak Large Hass" },
      groceryoutlet: { p: 1.99, t: "online", v: "2026-11-29", note: "Hass each; Mission 4 ct $3.99" },
      superior: { p: 2, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 0.65, t: "shelf", v: "2026-11-30", note: "Large Avocados, each — Aldi (API.SH)" },
      sams:        { p: 1.29, t: "member", v: "2026-11-29", note: "5 ct $6.46" },
      smartfinal:  { p: 0.5, t: "shelf", v: "2026-11-29", note: "was $0.59" },
      foodmaxx:    { p: 0.88, t: "online", v: "2026-11-29", note: "was $0.99, ends Dec 1" },
      vallarta: { p: 2.5, t: "shelf", v: "2026-12-02", note: "Dominican avocado" },
    },
    peppers: {
      foodsco: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Fresh Large Green Bell Pepper" },
      vons: { p: 0.99, t: "member", v: "2026-12-02", note: "Green bell peppers, member price" },
      albertsons: { p: 0.99, t: "member", v: "2026-12-02", note: "Green bell peppers, member price" },
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28", note: "was $0.94" },
      target:     { p: 0.95, t: "shelf", v: "2026-11-28", note: "sold 2 ct, $1.89" },
      groceryoutlet: { p: 1.29, t: "online", v: "2026-11-29" },
      aldi:       { p: 0.9, t: "shelf", v: "2026-11-30", size: "3 ct", note: "Freshire Farms Green Peppers, 3 ct $2.69 — Aldi (API.SH)" },
      costco:     { p: 1.00, t: "online", v: "2026-11-29", note: "mixed, 6 ct $5.99 — costco.com online" },
      sams:        { p: 0.58, t: "member", v: "2026-11-29", note: "6 ct $3.45" },
      smartfinal:  { p: 0.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 0.99, t: "online", v: "2026-11-29" },
    },
    apples: {
      superior: { p: 1.29, t: "shelf", v: "2026-12-02", note: "Fuji, Granny Smith or Gala apples, per lb — Superior weekly ad, Dec 2–8" },
    },
    groundbeef: {
      foodsco: { p: 6.6, t: "shelf", v: "2026-12-02", note: "3 lb roll $19.79 = $6.60/lb (limit 2); 1 lb roll $6.99/lb" },
      vons: { p: 3.99, t: "member", v: "2026-12-02", note: "RED HOT DEAL, member price, 3 lb pack $11.97" },
      walmart:    { p: 4.99, t: "shelf", v: "2026-11-28", note: "Rollback, 5 lb roll $24.93; 1 lb roll $6.43" },
            albertsons: { p: 3.99, t: "member", v: "2026-12-02", note: "RED HOT DEAL, member price, 3 lb pack $11.97" },
      target:     { p: 7.39, t: "shelf", v: "2026-11-28", note: "1 lb" },
      groceryoutlet: { p: 5.99, t: "online", v: "2026-11-29", note: "BIR 1 lb" },
      aldi:       { p: 4.69, t: "shelf", v: "2026-11-30", note: "80% Lean 20% Fat Ground Beef, $4.69/lb — Aldi (API.SH)" },
      sams:        { p: 5.92, t: "member", v: "2026-11-29", note: "~3.2 lb $18.94" },
      smartfinal:  { p: 6.99, t: "shelf", v: "2026-11-29", note: "family pack ~3.36 lb $23.49" },
      foodmaxx:    { p: 6.79, t: "online", v: "2026-11-29", note: "Maxx Pack ~3 lb $20.37 est" }
    },
    thighs: {
      foodsco: { p: 1.49, t: "shelf", v: "2026-12-02", note: "Sanderson Farms Drumstick & Thigh Combo" },
      walmart:    { p: 1.19, t: "shelf", v: "2026-11-28", note: "drumsticks, 5 lb bag $5.94" },
      albertsons: { p: 2.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377, drumstick value pack 4.5 lb $12.56" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28", note: "Foster Farms drumsticks; G&G drumsticks $2.49/lb, thighs $2.79/lb" },
      groceryoutlet: { p: 1.89, t: "online", v: "2026-11-29", note: "Foster Farms jumbo thighs ~4.69 lb, $8.86 est" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "Family Pack Bone-In Skin-On Chicken Thighs, $1.49/lb — Aldi (API.SH)" },
      sams:        { p: 0.98, t: "member", v: "2026-11-29", note: "drumsticks, ~5.8 lb $5.72 pack" },
      smartfinal:  { p: 1.79, t: "shelf", v: "2026-11-29", note: "drumsticks ~4 lb $7.16" },
      foodmaxx:    { p: 1.59, t: "online", v: "2026-11-29", note: "Maxx Pack ~5.5 lb $8.74 est, was $14.24, ends Dec 1" },
      vons:        { p: 2.29, t: "shelf", v: "2026-11-29", note: "drumsticks service case 2 lb $4.58 approx" },
      vallarta: { p: 1.29, t: "shelf", v: "2026-12-02" },
    },
    porkchops: {
      foodsco: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Bone In Center Cut, family pack" },
      walmart:    { p: 2.87, t: "shelf", v: "2026-11-28", note: "Rollback, tray avg $13.60" },
      albertsons: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, boneless top loin 1.5 lb $13.49" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28", note: "boneless center, ~1.03 lb max $6.58" },
      groceryoutlet: { p: 5.99, t: "online", v: "2026-11-29", note: "boneless loin ~0.89 lb, $5.33 est" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "Center Cut Pork Chops, $2.99/lb — Aldi (API.SH); assorted $3.89/lb; boneless center cut $5.59/lb" },
      sams:        { p: 2.98, t: "member", v: "2026-11-29", note: "~5.5 lb $16.39" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", note: "~3.12 lb $9.33" },
      foodmaxx:    { p: 9.73, t: "online", v: "2026-11-29", size: "11.5 oz", note: "Smithfield boneless 11.5 oz $6.99" },
      vons:        { p: 9.99, t: "shelf", v: "2026-11-29", note: "thin cut 1 lb approx" }
    },
    steak: {
      foodsco: { p: 14.99, t: "shelf", v: "2026-12-02", note: "Choice Boneless Beef Strip Steak, family pack" },
      albertsons: { p: 11.99, t: "shelf", v: "2026-12-02", note: "USDA Choice boneless NY strip, 1.5 lb $17.99 — Brundage #336; ad has bone-in value pack $7.99/lb member thru Dec 8 (different cut)" },
      walmart: { p: 14.87, t: "shelf", v: "2026-11-29", note: "Choice Angus 1 per pack 0.6–1.5 lb $13.38" },
      aldi:    { p: 13.99, t: "shelf", v: "2026-11-30", note: "USDA Grass Fed Boneless New York Strip Steak, $13.99/lb — Aldi (API.SH)" },
      target:     { p: 17.49, t: "shelf", v: "2026-11-29", note: "Good & Gather Choice Angus NY Strip, priced per lb (thin-sliced $18.49/lb also listed)" },
      vons:        { p: 20.99, t: "shelf", v: "2026-11-29", note: "NY strip 1 lb approx" }
    },
    ribeye: {
      foodsco: { p: 15.99, t: "shelf", v: "2026-12-02", note: "Choice Bone-In Ribeye, limit 5 at sale price" },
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
      foodsco: { p: 8.99, t: "shelf", v: "2026-12-02", note: "Beef Select Boneless Chuck Roast" },
      walmart: { p: 7.97, t: "shelf", v: "2026-11-29", note: "Choice Angus 1.6–2.85 lb $17.93" },
      superior: { p: 7.99, t: "shelf", v: "2026-12-02" },
      aldi:    { p: 6.89, t: "shelf", v: "2026-11-30", note: "USDA Premium Beef Chuck Roast, $6.89/lb — Aldi (API.SH); seasoned chuck roast $5.79/lb" },
      vallarta: { p: 6.99, t: "shelf", v: "2026-12-02" },
    },
    wings: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Sanderson Farms, sale (was $3.99/lb) thru Dec 8" },
      walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Foster Farms value pack 4.25–4.75 lb $12.86, rollback" },
      aldi:    { p: 2.9, t: "shelf", v: "2026-11-30", size: "64 oz", note: "Kirkwood Chicken Wings, frozen 64 oz $11.59 — Aldi (API.SH); fresh family pack $4.19/lb out of stock" },
      target: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Foster Farms party wings 1–2.5 lb, max $6.74" },
      superior: { p: 2.8, t: "shelf", v: "2026-12-02", note: "Foster Farm Party Wings, 2.5 lb bag $6.99" },
    },
    wholechicken: {
      foodsco: { p: 1.89, t: "shelf", v: "2026-12-02", note: "Sanderson Farms Fresh Whole Young Chicken" },
      aldi:    { p: 1.49, t: "shelf", v: "2026-11-30", note: "Sanderson Farms Whole Young Chicken, $1.49/lb — Aldi (API.SH)" }
    },
    rotisserie: {
      foodsco: { p: 8.99, t: "shelf", v: "2026-12-02", note: "Private Selection Classic Seasoned, hot, 11am–8pm" },
      walmart: { p: 5.97, t: "shelf", v: "2026-11-29", note: "hot, 2.25 lb" }
    },
    bacon: {
      foodsco: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Kroger Hickory Smoked Bacon, 16 oz" },
      vons: { p: 3.99, t: "member", v: "2026-12-02", note: "Signature SELECT Thick Sliced Bacon 48 oz $11.97 ($3.99/lb)" },
      walmart:    { p: 4.54, t: "shelf", v: "2026-11-28", size: "16 oz", note: "12 oz $4.28" },
            albertsons: { p: 3.99, t: "member", v: "2026-12-02", note: "Signature SELECT Thick Sliced Bacon 48 oz $11.97 ($3.99/lb)" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", size: "16 oz" },
      groceryoutlet: { p: 4.99, t: "online", v: "2026-11-29", size: "12 oz", note: "Smithfield" },
      superior: { p: 5.32, t: "shelf", v: "2026-12-02", size: "16 oz pack", note: "Farmer John 12 oz $3.99 (buy 3+) — $5.32 per 16 oz" },
      aldi:       { p: 4.15, t: "shelf", v: "2026-11-30", note: "Appleton Farms Thick Cut Bacon, 16 oz — Aldi (API.SH); Premium Sliced $4.49" },
      sams:        { p: 3.49, t: "member", v: "2026-11-29", size: "3 lb", note: "3 lb $10.47" },
      smartfinal:  { p: 4.99, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Bar S, sale was $6.99, ends Dec 2" },
      foodmaxx:    { p: 4.99, t: "online", v: "2026-11-29", size: "12 oz", note: "Farmer John, was $6.99, ends Dec 1" },
      vallarta: { p: 6.65, t: "shelf", v: "2026-12-02", size: "16 oz pack", note: "Hoffy 12 oz $4.99" },
    },
    turkey: {
      foodsco: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Kroger 85/15 Fresh Ground Turkey, 1 lb" },
      vons: { p: 3.99, t: "clip", v: "2026-12-02", note: "Jennie-O 93% lean 16 oz, digital only, limit 2" },
      albertsons: { p: 3.99, t: "clip", v: "2026-12-02", note: "Jennie-O 93% lean 16 oz, digital only, limit 2" },
      walmart:    { p: 1.98, t: "shelf", v: "2026-11-28", note: "FESTIVE frozen 1 lb roll" },
      target:     { p: 5.29, t: "shelf", v: "2026-11-28", note: "93/7, 1 lb" },
      groceryoutlet: { p: 3.99, t: "online", v: "2026-11-29", note: "Butterball 90/10, 16 oz" },
      aldi:       { p: 2.19, t: "shelf", v: "2026-11-30", note: "Kirkwood Ground Turkey, 16 oz — Aldi (API.SH); 19.2 oz $5.49; 48 oz $9.95" },
      sams:        { p: 4.55, t: "member", v: "2026-11-29", note: "Jennie-O 93/7, 5 lb $22.77" },
      smartfinal:  { p: 3.99, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 5.99, t: "online", v: "2026-11-29" },
    },
    milkgal: {
      foodsco: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Mountain Dairy whole gallon $3.99; Kroger gallon $4.69" },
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
      foodsco: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Land O Lakes Unsalted Butter, 1 lb" },
      walmart:    { p: 2.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, Lucerne" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", note: "SimplyGO" },
      superior: { p: 7.98, t: "shelf", v: "2026-12-02", size: "1 lb (4 sticks)", note: "Danish Creamery 8 oz $3.99" },
      aldi:       { p: 1.99, t: "shelf", v: "2026-11-30", note: "Countryside Creamery Salted Butter Quarters, 16 oz — was $2.89 — Aldi (API.SH)" },
      costco:     { p: 5.50, t: "online", v: "2026-11-29", size: "4 × 8 oz", note: "Kirkland grass-fed, 2 lb $10.99 — costco.com online" },
      sams:        { p: 2.24, t: "member", v: "2026-11-29", size: "4 lb", note: "16 sticks, 4 lb $8.94" },
      smartfinal:  { p: 3.99, t: "shelf", v: "2026-11-29", note: "unsalted European style" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29" },
      vons:        { p: 6.49, t: "shelf", v: "2026-11-29", note: "clip avail, unlimited, expires Dec 15" },
      vallarta: { p: 5.99, t: "shelf", v: "2026-12-02", note: "Challenge 16 oz" },
    },
    slicedcheese: {
      foodsco: { p: 3.5, t: "shelf", v: "2026-12-02", note: "Sargento Sharp Cheddar, 11 slices, 8 oz" },
      aldi:       { p: 1.59, t: "shelf", v: "2026-11-30", note: "Happy Farms Deli Sliced Sharp Cheddar, 8 oz — Aldi (API.SH); American singles 12 oz $1.85" },
      walmart:    { p: 2.48, t: "shelf", v: "2026-11-28", size: "16 oz / 24 slices" },
      albertsons: { p: 7.99, t: "shelf", v: "2026-12-02", size: "12 oz", note: "Kraft Deli Deluxe American, 12 oz / 16 slices" },
      target:     { p: 3.99, t: "shelf", v: "2026-11-28", size: "12 oz / 16 slices" },
      costco:     { p: 1.50, t: "online", v: "2026-11-29", size: "96 slices / 4 lb", note: "Kraft 4 lb $11.99 — costco.com online" },
      sams:        { p: 1.59, t: "member", v: "2026-11-29", size: "72 ct / 3 lb", note: "Kraft 3 lb $9.54" },
      smartfinal:  { p: 2.86, t: "shelf", v: "2026-11-29", size: "slices", note: "Kraft Singles 12 oz $4.29" },
      foodmaxx:    { p: 3.33, t: "online", v: "2026-11-29", size: "16 ct", note: "Kraft 16 ct (12 oz) $4.99" },
      vons:        { p: 3.75, t: "shelf", v: "2026-11-29", size: "24 ct", note: "Kraft 24 ct $7.49" },
      vallarta: { p: 2, t: "shelf", v: "2026-12-02", note: "Essential Everyday chunk or sliced 7–9 oz" },
    },
    whitebread: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Kroger White Bread, 20 oz" },
      vons: { p: 2.00, t: "member", v: "2026-12-02", note: "Wonder Classic White 20-24 oz, buy 1 get 1 free; single up to $3.99" },
      walmart:    { p: 1.52, t: "shelf", v: "2026-11-28" },
            albertsons: { p: 2.00, t: "member", v: "2026-12-02", note: "Wonder Classic White 20-24 oz, buy 1 get 1 free; single up to $3.99" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.39, t: "online", v: "2026-11-29", note: "Old Home 20 oz" },
      superior: { p: 2.49, t: "clip", v: "2026-12-02", note: "Bimbo 21.52–24 oz $2.99 (buy 2+)" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Classic White Bread, 20 oz — Aldi (API.SH)" },
      sams:        { p: 2.49, t: "member", v: "2026-11-29", size: "2 × 20 oz", note: "Instant Savings, was $5.38, ends Nov 30" },
      smartfinal:  { p: 2.79, t: "shelf", v: "2026-11-29", note: "Bimbo 20 oz, sale was $3.99, ends Dec 2" },
      foodmaxx:    { p: 1.99, t: "online", v: "2026-11-29", size: "16 oz" },
      vallarta: { p: 2.99, t: "shelf", v: "2026-12-02" },
    },
    buns: {
      foodsco: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Kroger White Hamburger Buns, 8 ct" },
      walmart:    { p: 1.58, t: "shelf", v: "2026-11-28", size: "8 ct" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 14 oz" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28", size: "8 ct" },
      groceryoutlet: { p: 1.59, t: "online", v: "2026-11-29", note: "Old Home 8 ct, 11 oz" },
      superior: { p: 2.5, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "L'oven Fresh Artisanal Hamburger Buns, 8 count, 18 oz — Aldi (API.SH)" },
      sams:        { p: 1.92, t: "member", v: "2026-11-29", size: "16 ct", note: "16 ct $3.84" },
      smartfinal:  { p: 2, t: "shelf", v: "2026-11-29", note: "24-ct $4.49 must buy 2" },
      foodmaxx:    { p: 1.49, t: "online", v: "2026-11-29" },
      vons:        { p: 1.99, t: "shelf", v: "2026-11-29" },
      vallarta: { p: 2.49, t: "shelf", v: "2026-12-02" },
    },
    rice: {
      foodsco: { p: 9.49, t: "shelf", v: "2026-12-02", note: "Ben's Original Long Grain White, 5 lb, sale (was $10.49) thru Dec 16" },
      walmart:    { p: 3.52, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 3.79, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.69, t: "online", v: "2026-11-29", note: "SimplyGO" },
      superior: { p: 2.5, t: "shelf", v: "2026-12-02", size: "5 lb bag", note: "Long grain rice, 2 lb $1.00" },
      aldi:       { p: 3.99, t: "shelf", v: "2026-11-30", size: "5 lb", note: "Earthly Grains Enriched Parboiled Long Grain Rice, 5 lb $3.99 — Aldi (API.SH); 3 lb long grain $2.65" },
      costco:     { p: 3.20, t: "online", v: "2026-11-29", size: "bulk bag", note: "Supreme 25 lb $15.99; Homai Calrose 25 lb $17.99 — costco.com online" },
      sams:        { p: 2.3, t: "member", v: "2026-11-29", size: "bulk bag", note: "50 lb $22.98; Minute Instant 72 oz $5.84 sale ends Dec 15" },
      vallarta: { p: 2, t: "shelf", v: "2026-12-02", size: "5 lb bag", note: "Goya Jasmine 20 lb $7.99" },
    },
    spaghetti: {
      foodsco: { p: 1, t: "shelf", v: "2026-12-02", note: "Kroger Spaghetti, 16 oz, sale (was $1.33) thru Jan 5" },
      vons: { p: 1.29, t: "member", v: "2026-12-02", note: "Barilla 16 oz, mix or match — buy 2; single $2.49" },
      albertsons: { p: 1.29, t: "member", v: "2026-12-02", note: "Barilla 16 oz, mix or match — buy 2; single $2.49" },
      walmart:    { p: 1.36, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.39, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.19, t: "online", v: "2026-11-29", note: "SimplyGO" },
      superior: { p: 1.25, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 0.95, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Reggano Spaghetti, 32 oz $1.89 — Aldi (API.SH)" },
      costco:     { p: 1.59, t: "online", v: "2026-11-29", size: "8 × 17.6 oz", note: "Garofalo organic, 8.8 lb $13.99 — costco.com online" },
      sams:        { p: 0.91, t: "member", v: "2026-11-29", size: "6 × 1 lb", note: "6-pack $5.48" },
      smartfinal:  { p: 1.49, t: "shelf", v: "2026-11-29", note: "sale, was $1.79, ends Dec 2" },
      foodmaxx:    { p: 2.29, t: "online", v: "2026-11-29", note: "Barilla 16 oz $2.29; La Moderna 7 oz $0.99" },
    },
    blackbeans: {
      foodsco: { p: 1.25, t: "shelf", v: "2026-12-02", note: "Bush's Black Beans, 15 oz, sale (was $1.49) thru Feb 2" },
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
      foodsco: { p: 1, t: "shelf", v: "2026-12-02", note: "Kroger Wild Caught Chunk Light Tuna in Water, 5 oz" },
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
      foodsco: { p: 2.59, t: "shelf", v: "2026-12-02", note: "Kroger Creamy Peanut Butter, 16 oz" },
      vons: { p: 2.49, t: "member", v: "2026-12-02", note: "Jif 16 oz, Pick 4 price — buy 4+ participating items; single $3.59" },
      albertsons: { p: 2.49, t: "member", v: "2026-12-02", note: "Jif 16 oz, Pick 4 price — buy 4+ participating items; single $3.59" },
      walmart:    { p: 2.24, t: "shelf", v: "2026-11-28" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", size: "Skippy 16.3 oz" },
      aldi:       { p: 1.49, t: "shelf", v: "2026-11-30", note: "Peanut Delight No-Stir Creamy Peanut Butter, 16 oz — Aldi (API.SH); 18 oz $1.59" },
      costco:     { p: 2.16, t: "online", v: "2026-11-29", size: "2 × 48 oz", note: "Skippy 96 oz $12.99 — costco.com online" },
      sams:        { p: 1.56, t: "member", v: "2026-11-29", size: "2 × 40 oz", note: "Member's Mark natural creamy 80 oz $7.78" },
      smartfinal:  { p: 2.99, t: "shelf", v: "2026-11-29", size: "18 oz" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29" },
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
      foodsco: { p: 3.49, t: "shelf", v: "2026-12-02", note: "Kroger Pure Cane Granulated Sugar, 4 lb, sale (was $3.79) thru Jan 5" },
      walmart:    { p: 2.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "member", v: "2026-12-02", note: "4 lb; Member $2.99 thru Dec 8; shelf $5.39" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.29, t: "online", v: "2026-11-29", note: "SimplyGO" },
      superior: { p: 3.49, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 2.79, t: "shelf", v: "2026-11-30", note: "Baker's Corner Granulated Sugar, 4 lb — Aldi (API.SH)" },
      costco:     { p: 5.60, t: "online", v: "2026-11-29", size: "organic bulk", note: "Kirkland organic 10 lb $13.99 — no plain white listed — costco.com online" },
      sams:        { p: 2.99, t: "member", v: "2026-11-29", size: "bulk bag", note: "C&H 10 lb $7.48" },
      smartfinal:  { p: 3.89, t: "shelf", v: "2026-11-29", note: "sale, was $4.59" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29", note: "was $3.89, ends Dec 1" },
      vons:        { p: 3.79, t: "shelf", v: "2026-11-29", note: "Savings Lock, was $5.39" },
      vallarta: { p: 2.99, t: "shelf", v: "2026-12-02" },
    },
    flour: {
      foodsco: { p: 2, t: "shelf", v: "2026-12-02", note: "Kroger Bleached All Purpose Flour, 5 lb, sale (was $2.59) thru Dec 15" },
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28", note: "Rollback, was $2.38" },
      albertsons: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 2.39, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 2.49, t: "online", v: "2026-11-29", note: "SimplyGO" },
      aldi:       { p: 1.85, t: "shelf", v: "2026-11-30", note: "Baker's Corner All Purpose Flour, 5 lb — was $1.95 — Aldi (API.SH)" },
      costco:     { p: 5.00, t: "online", v: "2026-11-29", size: "organic bulk", note: "Kirkland organic 2 × 10 lb $19.99 — costco.com online" },
      sams:        { p: 2.08, t: "member", v: "2026-11-29", size: "bulk bag", note: "25 lb $10.38" },
      smartfinal:  { p: 2.69, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 2.99, t: "online", v: "2026-11-29", note: "was $4.18, ends Dec 1" },
      vons:        { p: 2.75, t: "shelf", v: "2026-11-29", size: "bulk bag", note: "10 lb $5.49, sale was $5.99" },
      vallarta: { p: 2.5, t: "shelf", v: "2026-12-02" },
    },
    frozenpizza: {
      foodsco: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Red Baron Pepperoni Classic Crust, 20.61 oz" },
      vons: { p: 4.99, t: "member", v: "2026-12-02", note: "DiGiorno, Pick 4 price — buy 4+ participating items; single $7.99" },
      albertsons: { p: 4.99, t: "member", v: "2026-12-02", note: "DiGiorno, Pick 4 price — buy 4+ participating items; single $7.99" },
      walmart:    { p: 4.46, t: "shelf", v: "2026-11-28", note: "Rollback, was $4.97; Red Baron 17.89 oz $4.82" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", note: "Red Baron 20.61 oz; Circle Buy 1 get 1 25% off select" },
      groceryoutlet: { p: 2.99, t: "online", v: "2026-11-29", size: "8.5 oz", note: "small DiGiorno; SimplyGO Margherita 15.5 oz $4.99 also" },
      aldi:       { p: 2.99, t: "shelf", v: "2026-11-30", note: "Mama Cozzi's Original Thin Crust Pepperoni Pizza — Aldi (API.SH)" },
      costco:     { p: 3.75, t: "online", v: "2026-11-29", size: "4 × 21.52 oz", note: "Kirkland Artisan Crust 4-pack $14.99 — costco.com online" },
      sams:        { p: 4.59, t: "member", v: "2026-11-29", size: "3 pk", note: "3-pack $13.76" },
      smartfinal:  { p: 5.79, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 3.49, t: "online", v: "2026-11-29", note: "Tony's 18.56 oz, was $3.99, ends Dec 1" },
      vallarta: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Chuck E Cheese 22.2–29.3 oz also $4.99" },
    },
    water24: {
      foodsco: { p: 3.89, t: "shelf", v: "2026-12-02", note: "Kroger Purified Bottled Water, 24 × 16.9 oz" },
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT Refreshe" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 3.49, t: "online", v: "2026-11-29" },
      superior: { p: 2.75, t: "shelf", v: "2026-12-02", size: "24 × 16.9 oz", note: "Niagara 32 pk $3.66 (3 for $10.99)" },
      aldi:       { p: 3.15, t: "shelf", v: "2026-11-30", note: "Puraqua Natural Spring Water, 24 pack — Aldi (API.SH); purified 24 pack $3.19" },
      sams:        { p: 2.57, t: "member", v: "2026-11-29", size: "40 pk", note: "40-pack $4.28" },
      smartfinal:  { p: 5.99, t: "shelf", v: "2026-11-29", note: "Dasani, must buy 2, was $6.99, ends Dec 31" },
      foodmaxx:    { p: 3.78, t: "online", v: "2026-11-29", note: "was $4.49, ends Dec 1" },
      vons:        { p: 3.99, t: "shelf", v: "2026-11-29" },
      vallarta: { p: 2.5, t: "shelf", v: "2026-12-02", size: "24 × 16.9 oz", note: "Niagara 32 pk $3.33 (3 for $9.99; single $4.99)" },
    },
    watergal: {
      foodsco: { p: 1.49, t: "shelf", v: "2026-12-02", note: "Kroger Spring Gallon Water" },
      walmart:    { p: 1.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 0.99, t: "clip", v: "2026-12-01", note: "Save All Month clip $0.99/gal through December; shelf $1.50 drinking / $1.39 spring" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" },
      groceryoutlet: { p: 1.29, t: "online", v: "2026-11-29" },
      aldi:       { p: 1.35, t: "shelf", v: "2026-11-30", note: "Puraqua Purified Gallon Water, 1 gal — Aldi (API.SH)" },
      sams:        { p: 0.98, t: "member", v: "2026-11-29", size: "6 × 1 gal", note: "6-pack $5.88" },
      smartfinal:  { p: 1.99, t: "shelf", v: "2026-11-29", note: "Arrowhead" },
      foodmaxx:    { p: 1, t: "online", v: "2026-11-29", note: "was $1.29, ends Dec 1" },
      vallarta: { p: 0.87, t: "shelf", v: "2026-12-02", note: "additional $1.39" },
    },
    oj: {
      foodsco: { p: 5.79, t: "shelf", v: "2026-12-02", note: "Kroger 100% Orange Juice, 64 oz" },
      walmart:    { p: 4.27, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.29, t: "member", v: "2026-12-02", size: "52 oz", note: "Signature SELECT No Pulp 52 oz; shelf $5.29" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28", size: "52 fl oz", note: "no 64 oz listed at #1384; Tropicana 46 oz $4.19" },
      groceryoutlet: { p: 5.19, t: "online", v: "2026-11-29", note: "Crystal Creamery" },
      aldi:       { p: 3.75, t: "shelf", v: "2026-11-30", size: "52 oz", note: "Nature's Nectar Pulp Free Orange Juice, 52 fl oz $3.75 — Aldi (API.SH)" },
      sams:        { p: 4.52, t: "member", v: "2026-11-29", size: "2 × 52 fl oz", note: "2-pack $7.34" },
      smartfinal:  { p: 4.49, t: "shelf", v: "2026-11-29" },
      foodmaxx:    { p: 3.69, t: "online", v: "2026-11-29", note: "Bayview Farms 64 oz $3.69; Sunnyside 16 oz $1.49" }
    },
    porkshoulder: {
      foodsco: { p: 3.59, t: "shelf", v: "2026-12-02", note: "Pork Bone-In Boston Butt Shoulder Roast" },
      albertsons: { p: 1.99, t: "member", v: "2026-11-29", note: "RED HOT DEAL, bone-in, sold in the bag" }
    },
    salmon: {
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "5 oz portion, farm raised" },
      aldi:       { p: 2.81, t: "shelf", v: "2026-11-30", size: "5 oz", note: "Fresh Never Frozen Atlantic Salmon Portion, $8.99/lb; 5 oz portion — Aldi (API.SH)" },
      walmart:    { p: 3.43, t: "shelf", v: "2026-11-29", size: "0.95–1.2 lb pack", note: "Marketside fillets $11.81 for ~1.1 lb — 5 oz portion ≈ $3.43 (Walmart connector, ZIP 93309)" }
    },
    shrimp: {
      vons: { p: 7.99, t: "member", v: "2026-12-02", note: "Colossal raw shrimp 16-20 ct, previously frozen" },
      albertsons: { p: 7.99, t: "member", v: "2026-12-02", note: "Colossal raw shrimp 16-20 ct, previously frozen" },
      foodsco: { p: 10, t: "shelf", v: "2026-12-02", note: "Farm Raised Large P&D Raw Shrimp, 16 oz" },
      walmart: { p: 9.01, t: "shelf", v: "2026-11-29", note: "Great Value small P&D 12 oz $6.76" },
      aldi:    { p: 9.49, t: "shelf", v: "2026-11-30", note: "Peeled, Deveined & Tail-Off Raw Shrimp, $9.49/lb — Aldi (API.SH); EZ Peel 12 oz $6.29 ($8.39/lb); Extra Jumbo Raw 32 oz $13.99 ($6.99/lb)" },
      target: { p: 10.49, t: "shelf", v: "2026-11-29", note: "Good & Gather 31/40 16 oz $10.49" },
      vallarta: { p: 5.99, t: "shelf", v: "2026-12-02", note: "Head on shrimp 36/40 also $5.99/lb; 2 lb bag $11.98" },
    },
    tilapia: {
      foodsco: { p: 8, t: "shelf", v: "2026-12-02", note: "Kroger Fresh Farm Raised Tilapia Fillets, 16 oz" },
      walmart: { p: 6.28, t: "shelf", v: "2026-11-29", note: "Great Value frozen 1 lb bag" },
      aldi:    { p: 4.43, t: "shelf", v: "2026-11-30", size: "32 oz", note: "Fremont Fish Market Tilapia Fillets, 32 oz $8.85 — Aldi (API.SH); fresh fillets $6.79/lb" },
      target: { p: 6.66, t: "shelf", v: "2026-11-29", note: "Good & Gather frozen fillets 24 oz $9.99" },
      superior: { p: 2.69, t: "shelf", v: "2026-12-02" },
      vallarta: { p: 3.99, t: "shelf", v: "2026-12-02", note: "3 lb bag $11.97; fillet $4.49/lb" },
    },
    saladkits: {
      foodsco: { p: 3.67, t: "shelf", v: "2026-12-02", note: "Taylor Farms Caesar Chopped Salad Kit, 11.15 oz, sale (was $4.39) thru Dec 15" },
      albertsons: { p: 3.00, t: "member", v: "2026-11-29", note: "2 for $6 when you buy 2 or more" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Fresh Express 9.7–12.5 oz" },
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-29", note: "Taylor Farms kit $3.97 — Mediterranean Crunch 10.89 oz (Walmart connector, ZIP 93309)" }
    },
    sausage: {
      foodsco: { p: 7.29, t: "shelf", v: "2026-12-02", note: "Johnsonville Mild Italian Sausage Links, 19 oz" },
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "Johnsonville 19 oz or Nathan's Beef Franks" },
      aldi:       { p: 5.45, t: "shelf", v: "2026-11-30", size: "12 oz", note: "Nathan's Bun-Length Beef Franks, 8 pack, 12 oz; Johnsonville 19 oz not carried — Aldi (API.SH)" },
      walmart:    { p: 6.92, t: "shelf", v: "2026-11-29", note: "Johnsonville Brats 19 oz $6.92 (Walmart connector, ZIP 93309)" }
    },
    tostitos: {
      foodsco: { p: 5.49, t: "shelf", v: "2026-12-02", note: "Hint of Lime, 11 oz" },
      vons: { p: 2.75, t: "member", v: "2026-12-02", note: "Buy 2 get 2 free — 4 bags $10.98; single $5.49" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02" },
            albertsons: { p: 2.75, t: "member", v: "2026-12-02", note: "Buy 2 get 2 free — 4 bags $10.98; single $5.49" },
      aldi:       { p: 5.94, t: "shelf", v: "2026-11-30", size: "17 oz", note: "Tostitos Hint of Lime Bite Size Rounds, 17 oz — Aldi (API.SH)" },
      walmart:    { p: 4.34, t: "shelf", v: "2026-11-29", note: "Hint of Lime 11 oz $4.34 (Walmart connector, ZIP 93309)" }
    },
    cheetos: {
      foodsco: { p: 5.49, t: "shelf", v: "2026-12-02", note: "Crunchy Flamin' Hot, 8.5 oz" },
      albertsons: { p: 2.75, t: "member", v: "2026-12-02", note: "Buy 2 get 2 free — 4 bags $10.98; single $5.49" },
      vons: { p: 2.75, t: "member", v: "2026-12-02", note: "Buy 2 get 2 free — 4 bags $10.98; single $5.49" },
      superior: { p: 2.99, t: "shelf", v: "2026-12-02" },
      aldi:       { p: 5.94, t: "shelf", v: "2026-11-30", size: "15 oz", note: "Cheetos Flamin' Hot Crunchy, 15 oz — Aldi (API.SH); Flamin Hot Limon 8.5 oz $3.97" },
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin' Hot 8.5 oz $3.97 (Walmart connector, ZIP 93309)" }
    },
    ruffles: {
      foodsco: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Simply Ruffles Sea Salt, 6 oz" },
      albertsons: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Sea Salt 6 oz" },
      walmart:    { p: 3.64, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt 6 oz $3.64 (Walmart connector, ZIP 93309)" }
    },
    bricecream: {
      foodsco: { p: 4.69, t: "shelf", v: "2026-12-02", note: "Baskin Robbins Mint Chocolate Chip, 14 oz" },
      albertsons: { p: 6.99, t: "shelf", v: "2026-12-02", note: "Member $6.49" },
      walmart:    { p: 3.58, t: "shelf", v: "2026-11-29", note: "Pralines n Cream 14 oz $3.58 (Walmart connector, ZIP 93309)" }
    },
    haagendazs: {
      albertsons: { p: 2.99, t: "clip", v: "2026-12-03", note: "14 oz — $2.99 digital coupon (ad); also 3-ct bars, Outshine 6-ct, Dreyer's 1.5 qt, Halo Top pint; limit 4" }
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
      terms: "Clip the Just For You coupon in the Albertsons app, then buy 2. Single 6-pack $7.99. Clip extended to Dec 8 (was Dec 1), re-verified Dec 1. Rosedale #377 doesn't carry 6-pack bottles, so this may be Brundage-only.",
      termsEs: "Recorta el cupón Just For You en la app de Albertsons y compra 2. Un paquete de 6 solo cuesta $7.99. Cupón extendido hasta el 8 de dic. (antes 1 de dic.), verificado de nuevo el 1 de dic. La tienda Rosedale #377 no vende botellas en paquete de 6, así que puede ser solo en Brundage.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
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
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "chicken", storeId: "albertsons", price: 1.99, was: 4.99,
      type: "member", dealType: "weekly",
      title: "Chicken breast, service counter — $1.99/lb",
      titleEs: "Pechuga de pollo, mostrador de servicio — $1.99/lb",
      terms: "Member price, fresh bulk boneless skinless chicken breasts at the full-service meat counter. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, pechugas frescas sin hueso ni piel a granel en el mostrador de servicio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "shrimp", storeId: "albertsons", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Colossal raw shrimp, 16-20 ct, previously frozen — $7.99/lb",
      titleEs: "Camarón crudo colosal, 16-20 uds., previamente congelado — $7.99/lb",
      terms: "Member price, previously frozen. First shrimp price at Albertsons. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, previamente congelado. Primer precio de camarón en Albertsons. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bacon", storeId: "albertsons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Signature SELECT thick sliced bacon, 48 oz+ — $3.99/lb",
      titleEs: "Tocino Signature SELECT de rebanada gruesa, 48 oz o más — $3.99/lb",
      terms: "RED HOT DEAL, member price. Thick sliced bacon 48 oz or more, $11.97 for the 3 lb pack. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Tocino de rebanada gruesa de 48 oz o más, $11.97 por el paquete de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "avocados", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      titleEs: "Aguacates Hass, medianos y maduros — 99¢ c/u",
      terms: "Member price. Same 99¢ as last week's ad. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Los mismos 99¢ del anuncio de la semana pasada. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peppers", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Green bell peppers — 99¢ each",
      titleEs: "Pimientos verdes — 99¢ c/u",
      terms: "Member price. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peanutbutter", storeId: "albertsons", price: 2.49, was: 3.59,
      type: "member", dealType: "weekly",
      title: "Jif peanut butter, 16 oz — $2.49 (Pick 4: buy 4+)",
      titleEs: "Mantequilla de maní Jif, 16 oz — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single jar $3.59. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un frasco solo cuesta $3.59. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "frozenpizza", storeId: "albertsons", price: 4.99, was: 7.99,
      type: "member", dealType: "weekly",
      title: "DiGiorno pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza DiGiorno — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pizza $7.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Una pizza sola cuesta $7.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tortflour", storeId: "albertsons", price: 1.99, was: 2.99,
      type: "member", dealType: "weekly",
      title: "Mission flour tortillas, 10 ct — $1.99 (Pick 4: buy 4+)",
      titleEs: "Tortillas de harina Mission, 10 uds. — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pack $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un paquete solo cuesta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "spaghetti", storeId: "albertsons", price: 1.29, was: 2.49,
      type: "member", dealType: "weekly",
      title: "Barilla pasta, 16 oz — $1.29 (buy 2)",
      titleEs: "Pasta Barilla, 16 oz — $1.29 (compra 2)",
      terms: "Mix or match — buy 2. Single box $2.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 2. Una caja sola cuesta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheddar", storeId: "albertsons", price: 1.99, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Lucerne shredded cheddar, 8 oz — $1.99 (buy 3)",
      titleEs: "Queso cheddar rallado Lucerne, 8 oz — $1.99 (compra 3)",
      terms: "Mix or match — buy 3. Single bag $3.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 3. Una bolsa sola cuesta $3.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "turkey", storeId: "albertsons", price: 3.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Jennie-O 93% lean ground turkey, 16 oz — $3.99 (digital only, limit 2)",
      titleEs: "Pavo molido Jennie-O 93% magro, 16 oz — $3.99 (solo digital, límite de 2)",
      terms: "Digital Only coupon, limit 2. Ends with the ad (Dec 8).",
      termsEs: "Cupón solo digital, límite de 2. Termina con el anuncio (8 de dic.).",
      qty: "Limit 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tostitos", storeId: "albertsons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Tostitos Hint of Lime, 11 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Buy 2 get 2 free on Tostitos, Cheetos, Smartfood or Lay's Dip — 4 bags for $10.98. Single bag $5.49. Ends with the ad (Dec 8).",
      termsEs: "Compra 2 y llévate 2 gratis en Tostitos, Cheetos, Smartfood o Lay's Dip — 4 bolsas por $10.98. Una bolsa sola cuesta $5.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheetos", storeId: "albertsons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Same buy 2 get 2 free deal as Tostitos. Single bag $5.49. Limit 1 per household. Ends with the ad (Dec 8).",
      termsEs: "La misma oferta de compra 2 y llévate 2 gratis que Tostitos. Una bolsa sola cuesta $5.49. Límite de 1 por hogar. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "whitebread", storeId: "albertsons", price: 2.00, was: 3.99,
      type: "member", dealType: "weekly",
      title: "Wonder Classic White bread — $2.00/loaf (buy 1 get 1 free)",
      titleEs: "Pan blanco Wonder Classic — $2.00 por barra (compra 1 y llévate 1 gratis)",
      terms: "Buy 1 get 1 free, member price. Single loaf up to $3.99, so two loaves for $3.99. Ends with the ad (Dec 8).",
      termsEs: "Compra 1 y llévate 1 gratis, precio para miembros. Una barra sola cuesta hasta $3.99, así que dos barras por $3.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 1 Get 1 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    // ---- Same 14 deals at Vons (shared weekly ad) ----
    {
      itemId: "groundbeef", storeId: "vons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Ground beef 80% lean, 3 lb pack — $3.99/lb (RED HOT DEAL)",
      titleEs: "Carne molida de res 80% magra, paquete de 3 lb — $3.99/lb (OFERTA CALIENTE)",
      terms: "RED HOT DEAL, member price. Fresh 80% lean ground beef, sold in a 3 lb pack for $11.97. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Carne molida fresca 80% magra, se vende en paquete de 3 lb por $11.97. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "chicken", storeId: "vons", price: 1.99, was: 4.99,
      type: "member", dealType: "weekly",
      title: "Chicken breast, service counter — $1.99/lb",
      titleEs: "Pechuga de pollo, mostrador de servicio — $1.99/lb",
      terms: "Member price, fresh bulk boneless skinless chicken breasts at the full-service meat counter. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, pechugas frescas sin hueso ni piel a granel en el mostrador de servicio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "shrimp", storeId: "vons", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Colossal raw shrimp, 16-20 ct, previously frozen — $7.99/lb",
      titleEs: "Camarón crudo colosal, 16-20 uds., previamente congelado — $7.99/lb",
      terms: "Member price, previously frozen. First shrimp price at Albertsons. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros, previamente congelado. Primer precio de camarón en Albertsons. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bacon", storeId: "vons", price: 3.99, was: 5.99,
      type: "member", dealType: "weekly",
      title: "Signature SELECT thick sliced bacon, 48 oz+ — $3.99/lb",
      titleEs: "Tocino Signature SELECT de rebanada gruesa, 48 oz o más — $3.99/lb",
      terms: "RED HOT DEAL, member price. Thick sliced bacon 48 oz or more, $11.97 for the 3 lb pack. Ends with the ad (Dec 8).",
      termsEs: "OFERTA CALIENTE, precio para miembros. Tocino de rebanada gruesa de 48 oz o más, $11.97 por el paquete de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "avocados", storeId: "vons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      titleEs: "Aguacates Hass, medianos y maduros — 99¢ c/u",
      terms: "Member price. Same 99¢ as last week's ad. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Los mismos 99¢ del anuncio de la semana pasada. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peppers", storeId: "vons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Green bell peppers — 99¢ each",
      titleEs: "Pimientos verdes — 99¢ c/u",
      terms: "Member price. Ends with the ad (Dec 8).",
      termsEs: "Precio para miembros. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "peanutbutter", storeId: "vons", price: 2.49, was: 3.59,
      type: "member", dealType: "weekly",
      title: "Jif peanut butter, 16 oz — $2.49 (Pick 4: buy 4+)",
      titleEs: "Mantequilla de maní Jif, 16 oz — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single jar $3.59. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un frasco solo cuesta $3.59. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "frozenpizza", storeId: "vons", price: 4.99, was: 7.99,
      type: "member", dealType: "weekly",
      title: "DiGiorno pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza DiGiorno — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pizza $7.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Una pizza sola cuesta $7.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tortflour", storeId: "vons", price: 1.99, was: 2.99,
      type: "member", dealType: "weekly",
      title: "Mission flour tortillas, 10 ct — $1.99 (Pick 4: buy 4+)",
      titleEs: "Tortillas de harina Mission, 10 uds. — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items in one trip. Single pack $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes en una sola visita. Un paquete solo cuesta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "spaghetti", storeId: "vons", price: 1.29, was: 2.49,
      type: "member", dealType: "weekly",
      title: "Barilla pasta, 16 oz — $1.29 (buy 2)",
      titleEs: "Pasta Barilla, 16 oz — $1.29 (compra 2)",
      terms: "Mix or match — buy 2. Single box $2.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 2. Una caja sola cuesta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheddar", storeId: "vons", price: 1.99, was: 3.49,
      type: "member", dealType: "weekly",
      title: "Lucerne shredded cheddar, 8 oz — $1.99 (buy 3)",
      titleEs: "Queso cheddar rallado Lucerne, 8 oz — $1.99 (compra 3)",
      terms: "Mix or match — buy 3. Single bag $3.49. Ends with the ad (Dec 8).",
      termsEs: "Combina como quieras — compra 3. Una bolsa sola cuesta $3.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "turkey", storeId: "vons", price: 3.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Jennie-O 93% lean ground turkey, 16 oz — $3.99 (digital only, limit 2)",
      titleEs: "Pavo molido Jennie-O 93% magro, 16 oz — $3.99 (solo digital, límite de 2)",
      terms: "Digital Only coupon, limit 2. Ends with the ad (Dec 8).",
      termsEs: "Cupón solo digital, límite de 2. Termina con el anuncio (8 de dic.).",
      qty: "Limit 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tostitos", storeId: "vons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Tostitos Hint of Lime, 11 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Tostitos Hint of Lime, 11 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Buy 2 get 2 free on Tostitos, Cheetos, Smartfood or Lay's Dip — 4 bags for $10.98. Single bag $5.49. Ends with the ad (Dec 8).",
      termsEs: "Compra 2 y llévate 2 gratis en Tostitos, Cheetos, Smartfood o Lay's Dip — 4 bolsas por $10.98. Una bolsa sola cuesta $5.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cheetos", storeId: "vons", price: 2.75, was: 5.49,
      type: "member", dealType: "weekly",
      title: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.75 each (buy 2 get 2 free)",
      titleEs: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.75 c/u (compra 2 y llévate 2 gratis)",
      terms: "Same buy 2 get 2 free deal as Tostitos. Single bag $5.49. Limit 1 per household. Ends with the ad (Dec 8).",
      termsEs: "La misma oferta de compra 2 y llévate 2 gratis que Tostitos. Una bolsa sola cuesta $5.49. Límite de 1 por hogar. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 Get 2 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "whitebread", storeId: "vons", price: 2.00, was: 3.99,
      type: "member", dealType: "weekly",
      title: "Wonder Classic White bread — $2.00/loaf (buy 1 get 1 free)",
      titleEs: "Pan blanco Wonder Classic — $2.00 por barra (compra 1 y llévate 1 gratis)",
      terms: "Buy 1 get 1 free, member price. Single loaf up to $3.99, so two loaves for $3.99. Ends with the ad (Dec 8).",
      termsEs: "Compra 1 y llévate 1 gratis, precio para miembros. Una barra sola cuesta hasta $3.99, así que dos barras por $3.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 1 Get 1 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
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
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "nybonein", storeId: "albertsons", price: 7.99, was: null, type: "member",
      dealType: "weekly",
      title: "New York steak, bone-in, value pack — $7.99/lb",
      titleEs: "Bistec New York con hueso, paquete familiar — $7.99/lb",
      terms: "Bone-in New York steak, value pack. Same $7.99/lb as the colossal shrimp in the ad. Ends with the ad (Dec 8).",
      termsEs: "Bistec New York con hueso, paquete familiar. Mismo $7.99/lb que el camarón colosal del anuncio. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mandarins", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Mandarins, 3 lb bag — $2.99 (digital only)",
      titleEs: "Mandarinas, bolsa de 3 lb — $2.99 (solo digital)",
      terms: "Digital coupon only. Mandarins, 3 lb bag. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Mandarinas, bolsa de 3 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "berries", storeId: "albertsons", price: 2.0, was: null, type: "clip",
      dealType: "weekly",
      title: "Blackberries, blueberries or raspberries, 6 oz — $2.00 ea (2 for $4, digital only)",
      titleEs: "Moras, arándanos o frambuesas, 6 oz — $2.00 c/u (2 por $4, solo digital)",
      terms: "Digital coupon only. Blackberries, blueberries or raspberries, 6 oz package, 2 for $4. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Moras, arándanos o frambuesas, paquete de 6 oz, 2 por $4. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $4",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "produce99", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Mangos, eggplant, garden salad or baby carrots — 99¢ ea",
      titleEs: "Mangos, berenjena, ensalada de jardín o zanahorias bebé — 99¢ c/u",
      terms: "Member price. Mangos, eggplant, Signature SELECT garden salad 12 oz, or baby carrots 1 lb package — all 99¢ each. Same 99¢ as the avocados and peppers. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Mangos, berenjena, ensalada de jardín Signature SELECT 12 oz, o zanahorias bebé paquete de 1 lb — todo a 99¢ cada uno. Mismo 99¢ que los aguacates y los pimientos. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "apples99", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Envy apples, navel oranges or onions — 99¢/lb",
      titleEs: "Manzanas Envy, naranjas navel o cebollas — 99¢/lb",
      terms: "Member price. Envy apples, navel oranges, brown or white onions — all 99¢ per pound. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Manzanas Envy, naranjas navel, cebollas morenas o blancas — todo a 99¢ por libra. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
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
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "postcereal", storeId: "albertsons", price: 1.99, was: 2.99, type: "member",
      dealType: "weekly",
      title: "Post cereal, 9.5-13 oz — $1.99 (buy 3)",
      titleEs: "Cereal Post, 9.5-13 oz — $1.99 (compra 3)",
      terms: "Member price when you buy 3, limit 2 offers per household. Post cereal 9.5-13 oz, selected varieties. Single price up to $2.99. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro al comprar 3, límite de 2 ofertas por hogar. Cereal Post 9.5-13 oz, variedades seleccionadas. Precio individual hasta $2.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 3",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "progressosoup", storeId: "albertsons", price: 1.49, was: 2.49, type: "member",
      dealType: "weekly",
      title: "Progresso soup, 18-19 oz — $1.49 (buy 4)",
      titleEs: "Sopa Progresso, 18-19 oz — $1.49 (compra 4)",
      terms: "Mix or match, member price when you buy 4, limit 2 offers per household. Progresso soup 18-19 oz, selected varieties. Single price up to $2.49. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 4, límite de 2 ofertas por hogar. Sopa Progresso 18-19 oz, variedades seleccionadas. Precio individual hasta $2.49. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "raospasta", storeId: "albertsons", price: 5.99, was: 10.99, type: "member",
      dealType: "weekly",
      title: "Rao's pasta sauce — $5.99 (buy 2)",
      titleEs: "Salsa para pasta Rao's — $5.99 (compra 2)",
      terms: "Mix or match, member price when you buy 2, limit 2 offers per household. Rao's pasta sauce, selected varieties. Single price up to $10.99. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 2, límite de 2 ofertas por hogar. Salsa para pasta Rao's, variedades seleccionadas. Precio individual hasta $10.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "delimeat", storeId: "albertsons", price: 8.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Dietz & Watson turkey breast or deli cheddar/provolone — $8.99/lb (digital only)",
      titleEs: "Pechuga de pavo Dietz & Watson o queso cheddar/provolone de deli — $8.99/lb (solo digital)",
      terms: "Digital coupon only. Dietz & Watson turkey breast, or medium cheddar or provolone cheese sliced fresh to order — $8.99 per pound. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Pechuga de pavo Dietz & Watson, o queso cheddar mediano o provolone rebanado fresco al momento — $8.99 por libra. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "entenmanns", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Entenmann's donuts, Pop'ems, Popettes or Little Bites — $2.99 (digital only)",
      titleEs: "Donas, Pop'ems, Popettes o Little Bites de Entenmann's — $2.99 (solo digital)",
      terms: "Digital coupon only. Entenmann's donuts 8 ct, Pop'ems 12-13 oz, Popettes 12 oz, mini cakes 4 ct or Little Bites muffins 7.5 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Donas Entenmann's 8 uds., Pop'ems 12-13 oz, Popettes 12 oz, mini pasteles 4 uds. o muffins Little Bites 7.5 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "gmcereal", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "General Mills cereal, 12-12.8 oz — $2.99 (Pick 4: buy 4+)",
      titleEs: "Cereal General Mills, 12-12.8 oz — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. General Mills cereal 12-12.8 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Cereal General Mills 12-12.8 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "doritos9oz", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "Doritos 9-11 oz, Soleil sparkling water 8-pack — $2.99 (Pick 4: buy 4+)",
      titleEs: "Doritos 9-11 oz, agua mineral Soleil paquete de 8 — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Doritos 9-11 oz or Soleil sparkling water 8 pack 12 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Doritos 9-11 oz o agua mineral Soleil paquete de 8 de 12 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "eggogroup", storeId: "albertsons", price: 2.99, was: null, type: "member",
      dealType: "weekly",
      title: "Eggo waffles, Jimmy Dean breakfast bowls or string cheese — $2.99 (Pick 4: buy 4+)",
      titleEs: "Waffles Eggo, tazones de desayuno Jimmy Dean o queso en hebras — $2.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Eggo waffles, pancakes or French toast 4-14.8 oz, Jimmy Dean breakfast bowls 7-9 oz, or string cheese 8-12 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Waffles, pancakes o tostadas francesas Eggo 4-14.8 oz, tazones de desayuno Jimmy Dean 7-9 oz, o queso en hebras 8-12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "maltomeal", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Malt-O-Meal cereal, Chips Ahoy or Ritz crackers — $3.49 (Pick 4: buy 4+)",
      titleEs: "Cereal Malt-O-Meal, Chips Ahoy o galletas Ritz — $3.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Malt-O-Meal family size cereal bags 29-36 oz, Nabisco Chips Ahoy! 7-13 oz, or Ritz crackers 16 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Cereal Malt-O-Meal tamaño familiar 29-36 oz, Chips Ahoy! de Nabisco 7-13 oz, o galletas Ritz 16 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "layschips", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Lay's party size potato chips, 13-16 oz — $3.49 (Pick 4: buy 4+)",
      titleEs: "Papas fritas Lay's tamaño fiesta, 13-16 oz — $3.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Lay's party size potato chips 13-16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Papas fritas Lay's tamaño fiesta 13-16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "freschetta", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Freschetta pizza, El Monterey burritos or Tony's pizza — $4.99 (Pick 4: buy 4+)",
      titleEs: "Pizza Freschetta, burritos El Monterey o pizza Tony's — $4.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Freschetta pizza 17.35-18.79 oz, El Monterey burritos 8 ct, Signature SELECT garlic bread 16 oz, or Tony's pizza 18.56-20.6 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Pizza Freschetta 17.35-18.79 oz, burritos El Monterey 8 uds., pan de ajo Signature SELECT 16 oz, o pizza Tony's 18.56-20.6 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "sanpellegrino", storeId: "albertsons", price: 5.99, was: null, type: "member",
      dealType: "weekly",
      title: "San Pellegrino fruit drinks or Zevia soda — $5.99 (Pick 4: buy 4+)",
      titleEs: "Bebidas de fruta San Pellegrino o refresco Zevia — $5.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. San Pellegrino fruit drinks 6 pack 11.15 oz or Zevia natural soda 6 pack 12 oz cans. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Bebidas de fruta San Pellegrino paquete de 6 de 11.15 oz o refresco natural Zevia paquete de 6 latas de 12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "floridasnatural", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "Florida's Natural OJ 52 oz or LaVazza coffee — $6.99 (Pick 4: buy 4+)",
      titleEs: "Jugo de naranja Florida's Natural 52 oz o café LaVazza — $6.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Florida's Natural 100% orange juice 52 oz or LaVazza coffee 10 oz bags. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Jugo de naranja 100% Florida's Natural 52 oz o café LaVazza bolsas de 10 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "cocojune", storeId: "albertsons", price: 2.0, was: null, type: "member",
      dealType: "weekly",
      title: "Cocojune yogurt, 5-6 oz — $2.00 ea (2 for $4)",
      titleEs: "Yogur Cocojune, 5-6 oz — $2.00 c/u (2 por $4)",
      terms: "Member price. Cocojune yogurt 5-6 oz, selected varieties, 2 for $4. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Yogur Cocojune 5-6 oz, variedades seleccionadas, 2 por $4. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $4",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "pillsbury", storeId: "albertsons", price: 2.5, was: null, type: "member",
      dealType: "weekly",
      title: "Pillsbury rolls, biscuits or Chobani Yogurt Flip — $2.50 ea (2 for $5)",
      titleEs: "Panecillos, galletas Pillsbury o Yogurt Flip de Chobani — $2.50 c/u (2 por $5)",
      terms: "Member price. Pillsbury rolls 8-13.9 oz, biscuits 16.3 oz, or Chobani Yogurt Flip 4.6 oz, 2 for $5. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Panecillos Pillsbury 8-13.9 oz, galletas 16.3 oz, o Yogurt Flip de Chobani 4.6 oz, 2 por $5. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $5",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "oncor", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "On-Cor entrées, 24-28 oz frozen — $3.99",
      titleEs: "Platillos On-Cor, 24-28 oz congelados — $3.99",
      terms: "Member price. On-Cor entrées 24-28 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Platillos On-Cor 24-28 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mccain", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "McCain potatoes or onion rings, 15-19 oz frozen — $3.99",
      titleEs: "Papas u aros de cebolla McCain, 15-19 oz congelados — $3.99",
      terms: "Member price. McCain potatoes or onion rings 15-19 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Papas o aros de cebolla McCain 15-19 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "lifeway", storeId: "albertsons", price: 3.5, was: null, type: "member",
      dealType: "weekly",
      title: "Lifeway kefir or Daisy sour cream — $3.50 ea (2 for $7)",
      titleEs: "Kéfir Lifeway o crema agria Daisy — $3.50 c/u (2 por $7)",
      terms: "Member price. Lifeway kefir or smoothie 32 oz, or Daisy sour cream 24 oz, 2 for $7. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Kéfir o licuado Lifeway 32 oz, o crema agria Daisy 24 oz, 2 por $7. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2 for $7",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "starbuckscoffee", storeId: "albertsons", price: 8.99, was: null, type: "member",
      dealType: "weekly",
      title: "Starbucks coffee, 10-12 oz bags or 10 ct K-cups — $8.99",
      titleEs: "Café Starbucks, bolsas de 10-12 oz o 10 K-cups — $8.99",
      terms: "Member price. Starbucks coffee 10-12 oz bags or 10 ct K-cups, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Café Starbucks bolsas de 10-12 oz o 10 K-cups, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "coffeemate", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Coffee-mate creamer or Galbani string cheese — $4.99",
      titleEs: "Crema Coffee-mate o queso en hebras Galbani — $4.99",
      terms: "Member price. Coffee-mate creamer 64 oz or Galbani string cheese 12 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Crema Coffee-mate 64 oz o queso en hebras Galbani 12 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alexia", storeId: "albertsons", price: 5.49, was: null, type: "member",
      dealType: "weekly",
      title: "Alexia potatoes or onion rings, 13.5-28 oz frozen — $5.49",
      titleEs: "Papas o aros de cebolla Alexia, 13.5-28 oz congelados — $5.49",
      terms: "Member price. Alexia potatoes or onion rings 13.5-28 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Papas o aros de cebolla Alexia 13.5-28 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "wowbao", storeId: "albertsons", price: 5.99, was: null, type: "member",
      dealType: "weekly",
      title: "Wow Bao, 10 oz frozen — $5.99",
      titleEs: "Wow Bao, 10 oz congelado — $5.99",
      terms: "Member price. Wow Bao 10 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Wow Bao 10 oz, congelado, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "tgifridays", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "TGI Fridays appetizers, 12.5-17.4 oz — $6.99",
      titleEs: "Aperitivos TGI Fridays, 12.5-17.4 oz — $6.99",
      terms: "Member price. TGI Fridays appetizers 12.5-17.4 oz, frozen, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Aperitivos TGI Fridays 12.5-17.4 oz, congelados, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "mahatma", storeId: "albertsons", price: 3.49, was: null, type: "member",
      dealType: "weekly",
      title: "Mahatma jasmine rice, 2 lb — $3.49",
      titleEs: "Arroz jazmín Mahatma, 2 lb — $3.49",
      terms: "Member price. Mahatma jasmine rice, 2 lb bag. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Arroz jazmín Mahatma, bolsa de 2 lb. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "geishamandarin", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Geisha mandarin oranges, 15 oz — $1.99",
      titleEs: "Mandarinas en lata Geisha, 15 oz — $1.99",
      terms: "Member price. Geisha mandarin oranges, 15 oz can. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Mandarinas en lata Geisha, 15 oz. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "fairlife", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Fairlife or a2 milk, 59 oz — $4.99",
      titleEs: "Leche Fairlife o a2, 59 oz — $4.99",
      terms: "Member price. Fairlife or a2 milk, 59 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Leche Fairlife o a2, 59 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alani", storeId: "albertsons", price: 2.49, was: null, type: "member",
      dealType: "weekly",
      title: "Alani Nu energy, La Colombe coffee or pasta sauce — $2.49 (Pick 4: buy 4+)",
      titleEs: "Energizante Alani Nu, café La Colombe o salsa para pasta — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Alani Nu energy 12 oz, La Colombe coffee 11 oz, pasta sauce 15-24 oz, or Toffifay. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Energizante Alani Nu 12 oz, café La Colombe 11 oz, salsa para pasta 15-24 oz, o Toffifay. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "toasterstrudel", storeId: "albertsons", price: 2.49, was: null, type: "member",
      dealType: "weekly",
      title: "Pillsbury Toaster Strudel, Green Giant veggies or Stouffer's — $2.49 (Pick 4: buy 4+)",
      titleEs: "Toaster Strudel de Pillsbury, vegetales Green Giant o Stouffer's — $2.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Pillsbury Toaster Strudel, Green Giant riced veggies, or Stouffer's Lean Cuisine entrées. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Toaster Strudel de Pillsbury, vegetales de arroz Green Giant, o platillos Lean Cuisine de Stouffer's. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bertolli", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Bertolli appetizer, pot pies or P.F. Chang's — $3.99 (Pick 4: buy 4+)",
      titleEs: "Aperitivo Bertolli, empanadas o P.F. Chang's — $3.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Bertolli appetizer 11 oz, pot pies or dinners 10 oz, Healthy Choice Simply, P.F. Chang's bowls, rice or mini egg rolls, or broth or stock 48 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Aperitivo Bertolli 11 oz, empanadas o cenas 10 oz, Healthy Choice Simply, tazones, arroz o mini rollos de huevo P.F. Chang's, o caldo 48 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "sigoj", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Signature SELECT OJ 52 oz, fries or Smucker's jams — $3.99 (Pick 4: buy 4+)",
      titleEs: "Jugo de naranja Signature SELECT 52 oz, papas fritas o mermeladas Smucker's — $3.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Signature SELECT orange juice 52 oz, restaurant brand fries 16-28 oz frozen, cookies 5-8 oz, or Smucker's jams or preserves 17.25-18 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Jugo de naranja Signature SELECT 52 oz, papas fritas de restaurante 16-28 oz congeladas, galletas 5-8 oz, o mermeladas o conservas Smucker's 17.25-18 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "hotpockets", storeId: "albertsons", price: 4.49, was: null, type: "member",
      dealType: "weekly",
      title: "Hot Pockets, O Organics milk or honey — $4.49 (Pick 4: buy 4+)",
      titleEs: "Hot Pockets, leche O Organics o miel — $4.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Hot Pockets 8.6-9.5 oz, O Organics milk 64 oz, or Arrowhead or O Organics honey 12 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Hot Pockets 8.6-9.5 oz, leche O Organics 64 oz, o miel Arrowhead u O Organics 12 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "hersheyholiday", storeId: "albertsons", price: 15.99, was: 19.99, type: "member",
      dealType: "weekly",
      title: "Hershey's holiday stand-up bags — $15.99 (Pick 4: buy 4+)",
      titleEs: "Bolsas navideñas Hershey's — $15.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Holiday Hershey's bags 14.3-15.5 oz, selected varieties. Single member price up to $19.99. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Bolsas navideñas Hershey's 14.3-15.5 oz, variedades seleccionadas. Precio individual de miembro hasta $19.99. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "missionchips", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Mission tortilla chips, 9-11 oz — $1.99 (buy 2)",
      titleEs: "Totopos Mission, 9-11 oz — $1.99 (compra 2)",
      terms: "Mix or match, member price when you buy 2. Mission tortilla chips 9-11 oz. Ends with the ad (Dec 8).",
      termsEs: "Mezcla o combina, precio de miembro al comprar 2. Totopos Mission 9-11 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "bodyarmor", storeId: "albertsons", price: 6.99, was: null, type: "member",
      dealType: "weekly",
      title: "Bodyarmor, 6-16 oz — $6.99",
      titleEs: "Bodyarmor, 6-16 oz — $6.99",
      terms: "Member price. Bodyarmor 6-16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro. Bodyarmor 6-16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "kelloggscereal", storeId: "albertsons", price: 3.99, was: null, type: "member",
      dealType: "weekly",
      title: "Kellogg's cereal, 22.6-24 oz — $3.99 (buy 2)",
      titleEs: "Cereal Kellogg's, 22.6-24 oz — $3.99 (compra 2)",
      terms: "Member price when you buy 2. Kellogg's cereal 22.6-24 oz or Kashi, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio de miembro al comprar 2. Cereal Kellogg's 22.6-24 oz o Kashi, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 2",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "yoplait", storeId: "albertsons", price: 0.39, was: null, type: "clip",
      dealType: "weekly",
      title: "Yoplait Original yogurt, 6 oz — 39¢ (digital only)",
      titleEs: "Yogur Original Yoplait, 6 oz — 39¢ (solo digital)",
      terms: "Digital coupon only. Yoplait Original yogurt 6 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Yogur Original Yoplait 6 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "alfarosbread", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Alfaro's Artesano bread, 20 oz — $2.99 (digital only)",
      titleEs: "Pan Artesano de Alfaro's, 20 oz — $2.99 (solo digital)",
      terms: "Digital coupon only. Alfaro's Artesano bread 20 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Pan Artesano de Alfaro's 20 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "haagendazs", storeId: "albertsons", price: 2.99, was: null, type: "clip",
      dealType: "weekly",
      title: "Häagen-Dazs, Outshine or Dreyer's ice cream — $2.99 (digital only)",
      titleEs: "Helado Häagen-Dazs, Outshine o Dreyer's — $2.99 (solo digital)",
      terms: "Digital coupon only. Häagen-Dazs 14 oz or 3 ct, Outshine fruit bars 6 ct, Dreyer's 1.5 qt or Halo Top 1 pint, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Solo con cupón digital. Häagen-Dazs 14 oz o 3 uds., barras de fruta Outshine 6 uds., Dreyer's 1.5 qt o Halo Top 1 pinta, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Limit 4",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-03"
    },
    {
      itemId: "sweetvalues", storeId: "albertsons", price: 4.99, was: null, type: "member",
      dealType: "weekly",
      title: "Celebration cupcakes or cookie platter — $4.99",
      titleEs: "Cupcakes de celebración o bandeja de galletas — $4.99",
      terms: "Sweet Values. Celebration cupcakes or cookie platter, bakery. Ends with the ad (Dec 8).",
      termsEs: "Valores dulces. Cupcakes de celebración o bandeja de galletas, panadería. Termina con el anuncio (8 de dic.).",
      qty: "No limit shown",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "michelinas", storeId: "albertsons", price: 0.99, was: null, type: "member",
      dealType: "weekly",
      title: "Michelina's entrées, box veggies or Greek Gods yogurt — 99¢ (Pick 4: buy 4+)",
      titleEs: "Platillos Michelina's, vegetales en caja o yogur Greek Gods — 99¢ (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Michelina's entrées or pizza 4.5-9 oz, box vegetables 7-8 oz, The Greek Gods yogurt 5.3 oz, or Bumble Bee tuna. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Platillos o pizza Michelina's 4.5-9 oz, vegetales en caja 7-8 oz, yogur The Greek Gods 5.3 oz, o atún Bumble Bee. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "kraftmac", storeId: "albertsons", price: 1.49, was: null, type: "member",
      dealType: "weekly",
      title: "Kraft mac & cheese or Bush's baked beans — $1.49 (Pick 4: buy 4+)",
      titleEs: "Macarrones con queso Kraft o frijoles horneados Bush's — $1.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Kraft macaroni & cheese 5.5-7.25 oz or Bush's Best baked beans 16 oz, selected varieties. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Macarrones con queso Kraft 5.5-7.25 oz o frijoles horneados Bush's Best 16 oz, variedades seleccionadas. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "pringles", storeId: "albertsons", price: 1.49, was: null, type: "member",
      dealType: "weekly",
      title: "Pringles, pot pies or Pillsbury cake mix — $1.49 (Pick 4: buy 4+)",
      titleEs: "Pringles, empanadas o mezcla para pastel Pillsbury — $1.49 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Pringles 5.2-5.57 oz, frozen pot pies 7 oz, Greek yogurt 5.3 oz, Pillsbury cake mix 15.25 oz or frosting 16 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Pringles 5.2-5.57 oz, empanadas congeladas 7 oz, yogur griego 5.3 oz, mezcla para pastel Pillsbury 15.25 oz o glaseado 16 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "albanese", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Albanese gummies, roasted peanuts or Cape Cod chips — $1.99 (Pick 4: buy 4+)",
      titleEs: "Gomitas Albanese, cacahuates tostados o papas Cape Cod — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Albanese gummies 18 oz, Signature SELECT roasted peanuts 16 oz, or Cape Cod chips 6.5-8 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Gomitas Albanese 18 oz, cacahuates tostados Signature SELECT 16 oz, o papas Cape Cod 6.5-8 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
    },
    {
      itemId: "celsius", storeId: "albertsons", price: 1.99, was: null, type: "member",
      dealType: "weekly",
      title: "Celsius, O Organics cereal or Top Ramen — $1.99 (Pick 4: buy 4+)",
      titleEs: "Celsius, cereal O Organics o Top Ramen — $1.99 (Pick 4: compra 4+)",
      terms: "Pick 4 price — buy 4 or more participating items. Celsius 12 oz, O Organics cereal bags 12.7 oz, chili with beans, or Nissin Top Ramen noodles 6 pack 3 oz. Ends with the ad (Dec 8).",
      termsEs: "Precio Pick 4 — compra 4 o más artículos participantes. Celsius 12 oz, cereal O Organics 12.7 oz, chili con frijoles, o fideos Nissin Top Ramen paquete de 6 de 3 oz. Termina con el anuncio (8 de dic.).",
      qty: "Buy 4+ Pick 4 items",
      expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-01"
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
      itemId: "watergal", storeId: "albertsons", price: 0.99, was: 1.50,
      type: "clip", dealType: "monthly",
      title: "Water gallon, Signature SELECT refreshe — 99¢ (Save All Month)",
      titleEs: "Agua en galón, Signature SELECT refreshe — 99¢ (Save All Month)",
      terms: "Save All Month clipped deal in the Albertsons app. Drinking, spring, or distilled water gallon, $0.99 each through December (shelf $1.50 drinking / $1.39 spring). Expires Dec 31.",
      termsEs: "Oferta recortada de Save All Month en la app de Albertsons. Galón de agua refreshe (para beber, de manantial o destilada), $0.99 c/u durante diciembre (precio normal $1.50 para beber / $1.39 de manantial). Termina el 31 de dic.",
      qty: "No limit shown", expires: "2026-12-31T23:59:00-08:00", verified: "2026-12-01"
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
    },
    {
      itemId: "eggs18", storeId: "superior", price: 6.99, was: 7.99,
      type: "clip", dealType: "weekly",
      title: "Vital Farms Pasture Raised Large Eggs, 18 ct — $6.99",
      titleEs: "Huevos grandes Vital Farms Pasture Raised, 18 pzas — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Vital Farms pasture raised large eggs, 18 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Huevos grandes Vital Farms Pasture Raised, 18 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bacon", storeId: "superior", price: 5.32, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bacon, 16 oz pack — $5.32 (Farmer John 12 oz $3.99)",
      titleEs: "Tocino, paquete de 16 oz — $5.32 (Farmer John 12 oz $3.99)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Farmer John sliced bacon, selected varieties, 12 oz $3.99 — $5.32 per 16 oz pack. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tocino rebanado Farmer John, variedades selectas, 12 oz $3.99 — $5.32 por paquete de 16 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "butter", storeId: "superior", price: 7.98, was: null,
      type: "shelf", dealType: "weekly",
      title: "Butter, 1 lb — $7.98 (Danish Creamery 8 oz $3.99)",
      titleEs: "Mantequilla, 1 lb — $7.98 (Danish Creamery 8 oz $3.99)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Danish Creamery butter, 8 oz $3.99 — $7.98 per 1 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Mantequilla Danish Creamery, 8 oz $3.99 — $7.98 por 1 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "whitebread", storeId: "superior", price: 2.49, was: 2.99,
      type: "clip", dealType: "weekly",
      title: "Nature's Own Bread, 20 oz — $2.49",
      titleEs: "Pan Nature's Own, 20 oz — $2.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Nature's Own bread, selected varieties, 20 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pan Nature's Own, variedades selectas, 20 oz. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "buns", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hamburger Buns, 8 ct — $2.50 each (2/$5)",
      titleEs: "Panes para hamburguesa, 8 pzas — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Bimbo hot dog or hamburger buns, 8 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Panes Bimbo para hot dog o hamburguesa, 8 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "rice", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "White Rice, 5 lb bag — $2.50 (2 lb $1.00)",
      titleEs: "Arroz blanco, bolsa de 5 lb — $2.50 (2 lb $1.00)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Long grain rice, 2 lb $1.00 — $2.50 per 5 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Arroz de grano largo, 2 lb $1.00 — $2.50 por bolsa de 5 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "spaghetti", storeId: "superior", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Barilla Pasta, 12–16 oz — $1.25 each (4/$5)",
      titleEs: "Pasta Barilla, 12–16 oz — $1.25 c/u (4/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Barilla pasta, selected varieties, 12–16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pasta Barilla, variedades selectas, 12–16 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sugar", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Zulka Pure Cane Sugar, 4 lb — $3.49",
      titleEs: "Azúcar Zulka, 4 lb — $3.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Zulka pure cane sugar, 4 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Azúcar pura de caña Zulka, 4 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "water24", storeId: "superior", price: 2.75, was: null,
      type: "shelf", dealType: "weekly",
      title: "Water, 24-pack — $2.75 (Niagara 32 pk $3.66)",
      titleEs: "Agua, paquete de 24 — $2.75 (Niagara 32 pzas $3.66)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Niagara purified drinking water, 32 pk / 16.9 oz, 3 for $10.99 — $2.75 per 24-pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Agua purificada Niagara, 32 pzas / 16.9 oz, 3 por $10.99 — $2.75 por paquete de 24. Termina el 8 de dic.",
      qty: "Buy 3 for $10.99", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tostitos", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tostitos Chips, 8–12 oz — $2.99",
      titleEs: "Tostitos, 8–12 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cheetos, Fritos or Tostitos chips, selected varieties, 8–12 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cheetos, Fritos o Tostitos, variedades selectas, 8–12 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cheetos", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheetos Chips, 8–12 oz — $2.99",
      titleEs: "Cheetos, 8–12 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cheetos, Fritos or Tostitos chips, selected varieties, 8–12 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cheetos, Fritos o Tostitos, variedades selectas, 8–12 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tilapia", storeId: "superior", price: 2.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole Clean Tilapia — $2.69/lb",
      titleEs: "Tilapia entera limpia — $2.69/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Whole clean tilapia, frozen/defrosted, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tilapia entera limpia, congelada/descongelada, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chuckroast", storeId: "superior", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boneless Beef Chuck Steak or Roast — $7.99/lb",
      titleEs: "Bistec o asado de res sin hueso — $7.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Boneless beef chuck steak or roast, family pack / service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Bistec o asado de res sin hueso, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "wings", storeId: "superior", price: 2.8, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken Wings — $2.80/lb (2.5 lb bag $6.99)",
      titleEs: "Alitas de pollo — $2.80/lb (bolsa de 2.5 lb $6.99)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Foster Farm party wings, 2.5 lb bag $6.99 — $2.80 per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Alitas Foster Farm, bolsa de 2.5 lb $6.99 — $2.80 por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "avocados", storeId: "superior", price: 2, was: null,
      type: "shelf", dealType: "weekly",
      title: "Large Avocado — $2.00 each (2/$4)",
      titleEs: "Aguacate grande — $2.00 c/u (2/$4)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Large avocado. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Aguacate grande. Termina el 8 de dic.",
      qty: "Buy 2 for $4", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "onions", storeId: "superior", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "White Onions — $0.99/lb",
      titleEs: "Cebollas blancas — $0.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. White onions, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cebollas blancas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "saladkits", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Express Salad Kit — $2.99",
      titleEs: "Kit de ensalada Fresh Express — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Fresh Express salad kit, 9.7–12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Kit de ensalada Fresh Express, 9.7–12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tortflour", storeId: "superior", price: 2.49, was: 3.99,
      type: "clip", dealType: "weekly",
      title: "Guerrero Riquisimas Flour Tortillas, 24 ct — $2.49",
      titleEs: "Tortillas de harina Guerrero Riquisimas, 24 pzas — $2.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Guerrero Riquisimas flour tortillas, 24 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tortillas de harina Guerrero Riquisimas, 24 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "Buy 2 · Limit 2 offers/household", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tortcorn", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Corn Tortillas, 80 ct — $2.99",
      titleEs: "Tortillas de maíz Guerrero, 80 pzas — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Guerrero corn tortillas, 80 ct. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tortillas de maíz Guerrero, 80 pzas. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "porkchops", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork Loin Assorted Chops — $2.99/lb",
      titleEs: "Chuletas de lomo de puerco — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pork loin assorted chops, tray pack, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Chuletas de lomo de puerco, bandeja, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "thighs", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken Thigh Fillet — $2.99/lb",
      titleEs: "Filete de muslo de pollo — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Chicken thigh fillet, family pack / service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Filete de muslo de pollo, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "potatoes", storeId: "superior", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "White or Red Potatoes — $0.99/lb",
      titleEs: "Papas blancas o rojas — $0.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. White or red potatoes, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Papas blancas o rojas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "minirosca", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Superior Mini Rosca — $4.99",
      titleEs: "Mini rosca Superior — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Superior mini rosca. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Mini rosca Superior. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "naveloranges", storeId: "superior", price: 0.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Navel Oranges — $0.69/lb",
      titleEs: "Naranjas navel — $0.69/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Navel oranges, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Naranjas navel, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "beeftacomeat", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Taco Meat, Family Pack — $5.99/lb",
      titleEs: "Carne para tacos, paquete familiar — $5.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef taco meat, family pack or service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Carne para tacos, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pintobeansbulk", storeId: "superior", price: 0.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pinto Beans, Bulk — $0.69/lb (50 lb bag $34.50)",
      titleEs: "Frijoles pintos a granel — $0.69/lb (bolsa de 50 lb $34.50)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pinto beans, bulk, per lb. 50 lb bag $34.50, limit 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Frijoles pintos a granel, por libra. Bolsa de 50 lb $34.50, límite de 2. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jarritos15", storeId: "superior", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jarritos Soft Drinks, 1.5 L — $1.25 each (4/$5)",
      titleEs: "Jarritos, 1.5 L — $1.25 c/u (4/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Jarritos soft drinks, selected varieties, 1.5 L. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos Jarritos, variedades selectas, 1.5 L. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "countrycrock", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Shedd's Country Crock Spread, 45 oz — $5.99",
      titleEs: "Country Crock, 45 oz — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Shedd's Country Crock spread, 45 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Crema Country Crock, 45 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fritoschips", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fritos Chips, 8–12 oz — $2.99",
      titleEs: "Fritos, 8–12 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cheetos, Fritos or Tostitos chips, selected varieties, 8–12 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cheetos, Fritos o Tostitos, variedades selectas, 8–12 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mazolaoil", storeId: "superior", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mazola Cooking Oil, 96 oz — $9.99 (BOGO)",
      titleEs: "Aceite Mazola, 96 oz — $9.99 (BOGO)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Mazola cooking oil, 96 oz. Buy one get one free — Guerrero Fresquiricas flour tortillas 10 ct pictured as the free item. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Aceite Mazola, 96 oz. Compra uno y llévate uno gratis — tortillas Guerrero Fresquiricas de 10 pzas en la foto. Termina el 8 de dic.",
      qty: "Buy 1 Get 1 Free", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "abuelita", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nestle Abuelita Mexican Hot Chocolate, 19 oz — $3.99",
      titleEs: "Chocolate Abuelita, 19 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Nestle Abuelita Mexican hot chocolate, 19 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Chocolate mexicano Abuelita, 19 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dryers", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dreyer's Ice Cream, 1.5 Qt — $3.99",
      titleEs: "Helado Dreyer's, 1.5 Qt — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Dreyer's 1.5 Qt, Haagen-Dazs 14 oz, or ice cream bars 3 ct, selected varieties. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Helado Dreyer's 1.5 Qt, Haagen-Dazs 14 oz o barras 3 pzas, variedades selectas. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "flapmeat", storeId: "superior", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Flap Meat, Family Pack — $12.99/lb",
      titleEs: "Carne para asar, paquete familiar — $12.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef flap meat, family pack or service counter, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Carne para asar, paquete familiar, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "largecucumbers", storeId: "superior", price: 0.33, was: null,
      type: "shelf", dealType: "weekly",
      title: "Large Cucumbers — $0.33 each (3/$1)",
      titleEs: "Pepinos grandes — $0.33 c/u (3/$1)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Large cucumbers. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pepinos grandes. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "Buy 3 for $1", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chucktender", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Chuck Tender Steak, Family Pack — $5.99/lb",
      titleEs: "Bistec de res, paquete familiar — $5.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef chuck tender steak, family pack or service counter, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Bistec de res, paquete familiar, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "beeftripe", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Tripe or Feet, Family Pack — $2.99/lb",
      titleEs: "Panza o patas de res — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef tripe or feet, family pack or service counter, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Panza o patas de res, paquete familiar, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "machoplantains", storeId: "superior", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Macho Plantains — $0.79/lb",
      titleEs: "Plátanos machos — $0.79/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Macho plantains, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Plátanos machos, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mexicanpapaya", storeId: "superior", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mexican Papaya — $0.79/lb",
      titleEs: "Papaya mexicana — $0.79/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Mexican papaya, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Papaya mexicana, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sunnyd", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sunny D Citrus Punch, 1 Gallon — $2.99",
      titleEs: "Sunny D, 1 galón — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Sunny D citrus punch, 1 gallon. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Sunny D, 1 galón. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lachona", storeId: "superior", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Chona Shredded Cheese, 32 oz — $7.99",
      titleEs: "Queso rallado La Chona, 32 oz — $7.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. La Chona shredded cheese, 32 oz. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso rallado La Chona, 32 oz. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "carnationmilk", storeId: "superior", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Nestle Carnation Evaporated Milk, 12 oz — $1.50 each (4/$6)",
      titleEs: "Leche evaporada Carnation, 12 oz — $1.50 c/u (4/$6)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Nestle Carnation evaporated milk, 12 oz. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Leche evaporada Carnation, 12 oz. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "Buy 4 for $6", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "maseca22", storeId: "superior", price: 21.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maseca Corn Masa Mix, 22 lbs — $21.99",
      titleEs: "Maseca, 22 lb — $21.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Maseca corn masa mix, 22 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Masa de maíz Maseca, 22 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goldenstarrice", storeId: "superior", price: 21.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Golden Star Jasmine Rice, 20 lbs — $21.99",
      titleEs: "Arroz jazmín Golden Star, 20 lb — $21.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Golden Star jasmine rice, 20 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Arroz jazmín Golden Star, 20 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hormelchili", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hormel Chili with Beans or No Beans, 15 oz — $2.50 each (2/$5)",
      titleEs: "Chili Hormel, 15 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Hormel chili with beans or no beans, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Chili Hormel con o sin frijoles, 15 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "prego", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Prego Pasta Sauce, 14.5–24 oz — $2.50 each (2/$5)",
      titleEs: "Salsa Prego, 14.5–24 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Prego pasta sauce, selected varieties, 14.5–24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Salsa para pasta Prego, variedades selectas, 14.5–24 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caprisun", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Capri Sun Variety Pack, 30 pk / 6 oz — $6.99",
      titleEs: "Capri Sun, 30 pzas — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Capri Sun variety pack or fruit punch drink, selected varieties, 30 pk / 6 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Capri Sun, variedades selectas, 30 pzas / 6 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "maruchan6pk", storeId: "superior", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maruchan Instant Lunch, 6 pk / 2.25 oz — $1.99",
      titleEs: "Maruchan, 6 pzas — $1.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Maruchan Instant Lunch, selected varieties, 6 pk / 2.25 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Maruchan, variedades selectas, 6 pzas / 2.25 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "kerns", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kern's Nectars Fridge Pack, 12 pk / 11.5 oz — $5.99",
      titleEs: "Néctares Kern's, 12 pzas — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Kern's nectars fridge pack, selected varieties, 12 pk / 11.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Néctares Kern's, variedades selectas, 12 pzas / 11.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "quakeroats", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quaker Quick or Old Fashioned Oats, 42 oz — $4.99",
      titleEs: "Avena Quaker, 42 oz — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Quaker quick or old fashioned oats, 42 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Avena Quaker, 42 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "delarosa", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "De La Rosa Giant Marshmallow, 12 oz — $3.49",
      titleEs: "Malvavisco De La Rosa, 12 oz — $3.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. De La Rosa giant marshmallow, 12 oz, or mini marshmallow, 14.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Malvavisco De La Rosa, 12 oz, o mini, 14.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "calidadchips", storeId: "superior", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Calidad Tortilla Chips, 10.5–11 oz — $1.67 each (3/$5)",
      titleEs: "Totopos Calidad, 10.5–11 oz — $1.67 c/u (3/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Calidad tortilla chips, selected varieties, 10.5–11 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Totopos Calidad, variedades selectas, 10.5–11 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "riquitas", storeId: "superior", price: 6.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Riquitas Plantain Strips, 12–12.3 oz — $6.79",
      titleEs: "Platanitos Riquitas, 12–12.3 oz — $6.79",
      terms: "Superior Grocers weekly ad, Dec 2–8. Riquitas plantain strips, selected varieties, 12–12.3 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Platanitos Riquitas, variedades selectas, 12–12.3 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "natura", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Natura's Champurrado Drink Mix, 12 oz — $2.99",
      titleEs: "Champurrado Natura's, 12 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Natura's champurrado drink mix, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Mezcla para champurrado Natura's, 12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sellorojo", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sello Rojo Cafe Espresso, 10 oz — $4.99",
      titleEs: "Café Sello Rojo, 10 oz — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Sello Rojo cafe espresso, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Café espresso Sello Rojo, 10 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sriracha", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Huy Fong Sriracha Hot Chili Sauce, 17 oz — $3.99",
      titleEs: "Salsa Sriracha, 17 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Huy Fong sriracha hot chili sauce, 17 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Salsa picante Sriracha Huy Fong, 17 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyabeans", storeId: "superior", price: 2.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Beans, 29 oz — $2.59",
      titleEs: "Frijoles Goya, 29 oz — $2.59",
      terms: "Superior Grocers weekly ad, Dec 2–8. Goya beans, selected varieties, 29 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Frijoles Goya, variedades selectas, 29 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "perla", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Perla Salvadorian Sour Cream, 12 oz — $3.99",
      titleEs: "Crema Perla, 12 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Perla Salvadorian sour cream, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Crema salvadoreña Perla, 12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "juanj", storeId: "superior", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Juan J's Flan or Rice Pudding, 8.5 oz — $1.50 each (2/$3)",
      titleEs: "Flan Juan J's, 8.5 oz — $1.50 c/u (2/$3)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Juan J's flan or rice pudding, 8.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Flan o arroz con leche Juan J's, 8.5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyauca", storeId: "superior", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Yuca Cassava, 5 lbs — $9.99",
      titleEs: "Yuca Goya, 5 lb — $9.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Goya yuca cassava, 5 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Yuca Goya, 5 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chobanicreamer", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chobani Creamers, 24 oz — $3.99",
      titleEs: "Crema Chobani, 24 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Chobani creamers, 24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Crema para café Chobani, 24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goldpeak", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Gold Peak Sweet Tea, 52 oz — $2.50 each (2/$5)",
      titleEs: "Té Gold Peak, 52 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Gold Peak sweet tea, selected varieties, 52 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Té dulce Gold Peak, variedades selectas, 52 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "minutemaid52", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Minute Maid Zero Sugar, 52 oz — $2.50 each (2/$5)",
      titleEs: "Minute Maid Zero, 52 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Minute Maid zero sugar, selected varieties, 52 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Minute Maid Zero, variedades selectas, 52 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chobaniyogurt", storeId: "superior", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chobani Greek Yogurt, 4 pk / 5.3 oz — $4.49",
      titleEs: "Yogur Chobani, 4 pzas — $4.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Chobani Greek yogurt, 4 pk / 5.3 oz, or Flips, 4 pk / 4.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Yogur griego Chobani, 4 pzas / 5.3 oz, o Flips, 4 pzas / 4.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lactaid96", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lactaid Milk, 96 oz — $6.99",
      titleEs: "Leche Lactaid, 96 oz — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Lactaid milk, selected varieties, 96 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Leche Lactaid, variedades selectas, 96 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "yoplaitsmoothies", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yoplait Yogurt Smoothies, 12 pk / 7 oz — $5.99",
      titleEs: "Yoplait Smoothies, 12 pzas — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Yoplait yogurt smoothies, selected varieties, 12 pk / 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Smoothies Yoplait, variedades selectas, 12 pzas / 7 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "barmlinks", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bar-M Louisiana Hot Links, 32 oz — $4.99",
      titleEs: "Salchichas Bar-M, 32 oz — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Bar-M Louisiana hot links, selected varieties, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Salchichas Bar-M, variedades selectas, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "greengiant", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Green Giant Corn on Cob, 12 ears — $3.99",
      titleEs: "Elotes Green Giant, 12 pzas — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Green Giant corn on cob, 12 ears. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Elotes Green Giant, 12 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jerseymaid", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jersey Maid Ice Cream, 4 Qt — $6.99",
      titleEs: "Helado Jersey Maid, 4 Qt — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Jersey Maid ice cream, selected varieties, 4 Qt. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Helado Jersey Maid, variedades selectas, 4 Qt. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mymochi", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "My Mochi Ice Cream, 6 ct — $5.99",
      titleEs: "Helado My Mochi, 6 pzas — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. My Mochi ice cream, selected varieties, 6 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Helado My Mochi, variedades selectas, 6 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eeveg64", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Vegetables, 64 oz — $5.99",
      titleEs: "Vegetales Essential Everyday, 64 oz — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Essential Everyday vegetables, selected varieties, 64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Vegetales Essential Everyday, variedades selectas, 64 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tinas", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tina's Burritos, 14 pk / 4 oz — $6.99",
      titleEs: "Burritos Tina's, 14 pzas — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Tina's burritos, selected varieties, 14 pk / 4 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Burritos Tina's, variedades selectas, 14 pzas / 4 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "ramonas", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ramonas Burritos, 10 oz — $2.99",
      titleEs: "Burritos Ramonas, 10 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Ramonas burritos, selected varieties, 10 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Burritos Ramonas, variedades selectas, 10 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dinobuddies", storeId: "superior", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yummy Dino Buddies Jumbo Box, 56 oz — $12.99",
      titleEs: "Dino Buddies, 56 oz — $12.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Yummy Dino Buddies jumbo box, 56 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Dino Buddies, caja jumbo, 56 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sevenup2l", storeId: "superior", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "7UP Soft Drinks, 2 Liters — $1.67 each (3/$5)",
      titleEs: "Refrescos 7UP, 2 litros — $1.67 c/u (3/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. 7UP soft drinks, selected varieties, 2 liters. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos 7UP, variedades selectas, 2 litros. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "snapple64", storeId: "superior", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Snapple Tea, 64 oz — $1.67 each (3/$5)",
      titleEs: "Té Snapple, 64 oz — $1.67 c/u (3/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Snapple tea, selected varieties, 64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Té Snapple, variedades selectas, 64 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cokeminis", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Coca-Cola Classic Mini Cans, 10 pk / 7.5 oz — $6.99",
      titleEs: "Coca-Cola mini latas, 10 pzas — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Coca-Cola classic mini cans, selected varieties, 10 pk / 7.5 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Coca-Cola mini latas, variedades selectas, 10 pzas / 7.5 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pepsi24", storeId: "superior", price: 10.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pepsi Cola Soft Drinks, 24 pk / 12 oz — $10.99",
      titleEs: "Pepsi, 24 pzas — $10.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pepsi cola soft drinks, selected varieties, 24 pk / 12 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos Pepsi, variedades selectas, 24 pzas / 12 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jarritos12", storeId: "superior", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jarritos Soft Drinks, 12 pk / 12.5 oz — $12.99",
      titleEs: "Jarritos, 12 pzas — $12.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Jarritos soft drinks, selected varieties, 12 pk / 12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos Jarritos, variedades selectas, 12 pzas / 12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "beefclod", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Clod Steak or Roast, Family Pack — $6.99/lb",
      titleEs: "Bistec o asado de res, paquete familiar — $6.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef clod steak or roast, family pack / service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Bistec o asado de res, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "beeftendons", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Tendons or Book Tripe — $4.99/lb",
      titleEs: "Tendones o libro de res — $4.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef tendons or book tripe, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tendones o libro de res, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "beefstew", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Stew Meat, Family Pack — $5.99/lb",
      titleEs: "Carne para guisar, paquete familiar — $5.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Beef stew meat, family pack / service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Carne para guisar, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "porkpicnic", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork Picnic Cut-Up — $2.99/lb",
      titleEs: "Puerco picnic en trozos — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pork picnic cut-up, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Puerco picnic en trozos, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "porkfeet", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork Feet or Neck Bones, Family Pack — $2.99/lb",
      titleEs: "Patas o espinazo de puerco — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pork feet or neck bones, family pack / service counter, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Patas o espinazo de puerco, paquete familiar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "catfish", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole Catfish — $3.99/lb",
      titleEs: "Bagre entero — $3.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Whole catfish, frozen/defrosted, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Bagre entero, congelado/descongelado, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "squid", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cooked Sliced Squid–Octopus Style — $6.99/lb",
      titleEs: "Calamar cocido estilo pulpo — $6.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cooked sliced squid–octopus style, frozen/defrosted, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Calamar cocido estilo pulpo, congelado/descongelado, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bluecrab", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Blue Crab — $3.99/lb",
      titleEs: "Jaiba azul — $3.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Blue crab, frozen/defrosted, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Jaiba azul, congelada/descongelada, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "losaltos14", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Los Altos Queso Fresco or Panela, 14 oz — $4.99",
      titleEs: "Queso fresco Los Altos, 14 oz — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Los Altos queso fresco or panela, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso fresco o panela Los Altos, 14 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cotijamolido", storeId: "superior", price: 5.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Queso Cotija Molido — $5.79/lb",
      titleEs: "Cotija molido — $5.79/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Queso cotija molido, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cotija molido, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "quesillo", storeId: "superior", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quesillo Oaxaqueño Artesanal — $7.99/lb",
      titleEs: "Quesillo oaxaqueño — $7.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Quesillo oaxaqueño artesanal, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Quesillo oaxaqueño artesanal, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudturkeyham", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "FUD Turkey Ham — $4.99/lb",
      titleEs: "Jamón de pavo FUD — $4.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. FUD turkey ham, regular or low sodium, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Jamón de pavo FUD, regular o bajo en sodio, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudselecto", storeId: "superior", price: 5.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "FUD Selecto Ham, Sliced to Order — $5.79/lb",
      titleEs: "Jamón FUD Selecto — $5.79/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. FUD selecto ham, sliced to order, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Jamón FUD Selecto, rebanado al momento, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cookedham", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Kruse, FUD or Smithfield Cooked Ham — $2.99/lb",
      titleEs: "Jamón cocido — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Kruse, FUD or Smithfield cooked ham, sliced to order, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Jamón cocido Kruse, FUD o Smithfield, rebanado al momento, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elmonterey", storeId: "superior", price: 5.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Monterey Burritos, 30–32 oz — $5.69",
      titleEs: "Burritos El Monterey, 30–32 oz — $5.69",
      terms: "Superior Grocers weekly ad, Dec 2–8. El Monterey burritos, selected varieties, 30–32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Burritos El Monterey, variedades selectas, 30–32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "groundbeef85", storeId: "superior", price: 7.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Superior Ranch Ground Beef 85%, 1 lb — $7.69",
      titleEs: "Carne molida 85%, 1 lb — $7.69",
      terms: "Superior Grocers weekly ad, Dec 2–8. Superior Ranch ground beef 85%, 1 lb. (85% — not the 80/20 on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Carne molida Superior Ranch 85%, 1 lb. (85%, no la 80/20 de la lista.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fosternuggets", storeId: "superior", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Foster Farm Chicken Nuggets, 64 oz — $12.99",
      titleEs: "Nuggets Foster Farm, 64 oz — $12.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Foster Farm chicken nuggets, 64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Nuggets de pollo Foster Farm, 64 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "simplot", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simplot Hashbrowns, 20 ct — $5.99",
      titleEs: "Hashbrowns Simplot, 20 pzas — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Simplot hashbrowns, 20 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Hashbrowns Simplot, 20 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "auntbessie", storeId: "superior", price: 11.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Aunt Bessie Maws, 3 lb — $11.99",
      titleEs: "Aunt Bessie Maws, 3 lb — $11.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Aunt Bessie maws, 3 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Aunt Bessie Maws, 3 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "friedchicken", storeId: "superior", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fried Chicken, leg or thigh — $1.50 each (2/$3)",
      titleEs: "Pollo frito, pierna o muslo — $1.50 c/u (2/$3)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Fried chicken, leg or thigh. Monday only, Dec 7. Ends Dec 7.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pollo frito, pierna o muslo. Solo lunes, 7 de dic. Termina el 7 de dic.",
      qty: "Buy 2 for $3", starts: "2026-12-07T00:00:00-08:00", expires: "2026-12-07T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "wholetilapia5", storeId: "superior", price: 5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole Tilapia — $5.00 each",
      titleEs: "Tilapia entera — $5.00 c/u",
      terms: "Superior Grocers weekly ad, Dec 2–8. Whole tilapia, hot foods. Tuesday only, Dec 8. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tilapia entera, comida caliente. Solo martes, 8 de dic. Termina el 8 de dic.",
      qty: "No limit shown", starts: "2026-12-08T00:00:00-08:00", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hotwings", storeId: "superior", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Wings or Tenders, hot foods — $7.99/lb",
      titleEs: "Alitas o tenders — $7.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Wings or tenders, hot foods, per lb. Wednesday only, Dec 2. Ends Dec 2.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Alitas o tenders, comida caliente, por libra. Solo miércoles, 2 de dic. Termina el 2 de dic.",
      qty: "No limit shown", starts: "2026-12-02T00:00:00-08:00", expires: "2026-12-02T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hotburritos", storeId: "superior", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Burritos, hot foods — $7.99 each",
      titleEs: "Burritos — $7.99 c/u",
      terms: "Superior Grocers weekly ad, Dec 2–8. Burritos, hot foods. Thursday only, Dec 3. Ends Dec 3.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Burritos, comida caliente. Solo jueves, 3 de dic. Termina el 3 de dic.",
      qty: "No limit shown", starts: "2026-12-03T00:00:00-08:00", expires: "2026-12-03T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hotchicken", storeId: "superior", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken, Whole or Split, hot foods — $8.99 each",
      titleEs: "Pollo entero o partido — $8.99 c/u",
      terms: "Superior Grocers weekly ad, Dec 2–8. Chicken, whole or split, hot foods. Friday only, Dec 4. Ends Dec 4.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pollo entero o partido, comida caliente. Solo viernes, 4 de dic. Termina el 4 de dic.",
      qty: "No limit shown", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hotcarnitas", storeId: "superior", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pork or Turkey Carnitas — $9.99/lb",
      titleEs: "Carnitas de puerco o pavo — $9.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pork or turkey carnitas, per lb. Saturday & Sunday only, Dec 5–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Carnitas de puerco o pavo, por libra. Solo sábado y domingo, 5–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-05T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tamales", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tamales, assorted flavors — $2.99 each (6 ct $16.99; 12 ct $32.99)",
      titleEs: "Tamales — $2.99 c/u (6 pzas $16.99; 12 pzas $32.99)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Tamales, assorted flavors. 1 ct $2.99, 6 ct $16.99, 12 ct $32.99. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tamales, varios sabores. 1 pza $2.99, 6 pzas $16.99, 12 pzas $32.99. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "champurrado", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Champurrado or Atole — $3.99",
      titleEs: "Champurrado o atole — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Champurrado or atole. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Champurrado o atole. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hotplantains", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas Plantains — $4.99/lb",
      titleEs: "Plátanos — $4.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Bananas plantains, hot foods, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Plátanos, comida caliente, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pupusas", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pupusas — $2.50 each (2/$5)",
      titleEs: "Pupusas — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pupusas. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pupusas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caldoderes", storeId: "superior", price: 10.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Caldo de Res, 32 oz — $10.99",
      titleEs: "Caldo de res, 32 oz — $10.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Caldo de res, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Caldo de res, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chicharronbot", storeId: "superior", price: 10.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicharron de Botanero — $10.99/lb",
      titleEs: "Chicharrón botanero — $10.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Chicharron de botanero, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Chicharrón botanero, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "familychicken", storeId: "superior", price: 19.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "One Chicken Family Pack — $19.99",
      titleEs: "Paquete familiar de pollo — $19.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. One chicken family pack: 1 chicken, 1 lb rice, 1 lb beans, 2 L Coke, 16 oz salsa, 40 tortillas. Serves 6. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Paquete familiar de pollo: 1 pollo, 1 lb arroz, 1 lb frijoles, 2 L Coca-Cola, 16 oz salsa, 40 tortillas. Para 6. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "familycarnitas", storeId: "superior", price: 19.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "1 lb Carnitas Family Pack — $19.99",
      titleEs: "Paquete familiar de carnitas — $19.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. 1 lb carnitas family pack: 1 lb carnitas, 1 lb rice, 1 lb beans, 2 L Coke, 16 oz salsa, 40 tortillas. Serves 6. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Paquete familiar de carnitas: 1 lb carnitas, 1 lb arroz, 1 lb frijoles, 2 L Coca-Cola, 16 oz salsa, 40 tortillas. Para 6. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elmichoacano", storeId: "superior", price: 29.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Michoacano Family Pack — $29.99",
      titleEs: "Paquete El Michoacano — $29.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. El Michoacano family pack: 3 lbs pork carnitas, 1 lb rice, 1 lb beans, 6 pk Mini Coke, 16 oz salsa, 40 tortillas. Serves 6. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Paquete El Michoacano: 3 lb carnitas, 1 lb arroz, 1 lb frijoles, 6 pzas Mini Coca-Cola, 16 oz salsa, 40 tortillas. Para 6. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cokecola24digital", storeId: "superior", price: 10.99, was: 15.99,
      type: "clip", dealType: "weekly",
      title: "Coca-Cola Soft Drinks, 24 pk / 12 oz — $10.99",
      titleEs: "Coca-Cola, 24 pzas — $10.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Coca-Cola soft drinks, selected varieties, 24 pk / 12 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos Coca-Cola, variedades selectas, 24 pzas / 12 oz. Cupón digital. Termina el 8 de dic.",
      qty: "Buy 2 · Limit 2 offers/household", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hostess", storeId: "superior", price: 2.49, was: 2.99,
      type: "clip", dealType: "weekly",
      title: "Hostess Multipacks, 8 ct — $2.49",
      titleEs: "Hostess multipack, 8 pzas — $2.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Hostess multipacks, selected varieties, 8 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Multipack Hostess, variedades selectas, 8 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hominy", storeId: "superior", price: 2.99, was: 3.99,
      type: "clip", dealType: "weekly",
      title: "El Mexicano White Hominy, 108 oz — $2.99",
      titleEs: "Maíz pozolero El Mexicano, 108 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. El Mexicano white hominy, 108 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Maíz pozolero El Mexicano, 108 oz. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eggs24digital", storeId: "superior", price: 3.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Superior Extra Large Eggs, 24 ct — $3.99",
      titleEs: "Huevos Superior, 24 pzas — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Superior extra large eggs, 24 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Huevos Superior extra grandes, 24 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "frootloops", storeId: "superior", price: 3.99, was: 6.99,
      type: "clip", dealType: "weekly",
      title: "Kellogg's Giant Froot Loops or Frosted Flakes, 25–28.5 oz — $3.99",
      titleEs: "Froot Loops o Frosted Flakes, 25–28.5 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Kellogg's giant Froot Loops or Frosted Flakes, 25–28.5 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Froot Loops o Frosted Flakes gigantes, 25–28.5 oz. Cupón digital. Termina el 8 de dic.",
      qty: "Buy 2 · Limit 2 offers/household", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "juanitas", storeId: "superior", price: 3.99, was: 4.99,
      type: "clip", dealType: "weekly",
      title: "Juanita's Hot & Spicy Menudito or Pozole, 25 oz — $3.99",
      titleEs: "Menudito o pozole Juanita's, 25 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Juanita's hot & spicy menudito or pozole, selected varieties, 25 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Menudito o pozole Juanita's, variedades selectas, 25 oz. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "coke8pk", storeId: "superior", price: 4.99, was: 9.99,
      type: "clip", dealType: "weekly",
      title: "Coca-Cola Soft Drinks, 8 pk / 7.5 oz — $4.99",
      titleEs: "Coca-Cola, 8 pzas — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Coca-Cola soft drinks, 8 pk / 7.5 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Refrescos Coca-Cola, 8 pzas / 7.5 oz. Cupón digital. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "donfrancisco", storeId: "superior", price: 4.99, was: 5.99,
      type: "clip", dealType: "weekly",
      title: "Don Francisco Single Serve Pods, 12 ct — $4.99",
      titleEs: "Cápsulas Don Francisco, 12 pzas — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Don Francisco single serve pods, selected varieties, 12 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cápsulas Don Francisco, variedades selectas, 12 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "landofrost", storeId: "superior", price: 6.99, was: 7.99,
      type: "clip", dealType: "weekly",
      title: "Land O Frost Sub Sandwich Kits, 20 oz — $6.99",
      titleEs: "Kits Land O Frost, 20 oz — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Land O Frost sub sandwich kits, 20 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Kits para sándwich Land O Frost, 20 oz. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lafiesta", storeId: "superior", price: 7.99, was: 9.99,
      type: "clip", dealType: "weekly",
      title: "La Fiesta Enconchada Corn Husk, 16 oz — $7.99",
      titleEs: "Hoja de maíz La Fiesta, 16 oz — $7.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. La Fiesta enconchada corn husk, 16 oz. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Hoja de maíz La Fiesta, 16 oz. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cacique", storeId: "superior", price: 7.99, was: 9.99,
      type: "clip", dealType: "weekly",
      title: "Cacique Ranchero Queso Fresco, Kilo — $7.99",
      titleEs: "Queso fresco Cacique, 1 kg — $7.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cacique Ranchero queso fresco, kilo. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso fresco Ranchero Cacique, 1 kg. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "ricekrispy", storeId: "superior", price: 9.99, was: 11.99,
      type: "clip", dealType: "weekly",
      title: "Kellogg's Rice Krispy Treats, 40 ct — $9.99",
      titleEs: "Rice Krispy Treats, 40 pzas — $9.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Kellogg's Rice Krispy Treats, 40 ct, or Mini Squares, 52 ct. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Rice Krispy Treats, 40 pzas, o Mini Squares, 52 pzas. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pompeian", storeId: "superior", price: 18.99, was: 21.99,
      type: "clip", dealType: "weekly",
      title: "Pompeian Extra Virgin Olive Oil — $18.99",
      titleEs: "Aceite de oliva Pompeian — $18.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pompeian extra virgin olive oil, smooth or robust. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Aceite de oliva extra virgen Pompeian. Cupón digital. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "josephfarms4lb", storeId: "superior", price: 12.99, was: 14.99,
      type: "clip", dealType: "weekly",
      title: "Joseph Farms Block or Shredded Cheese, 4 lb — $12.99",
      titleEs: "Queso Joseph Farms, 4 lb — $12.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Joseph Farms block or shredded cheese, 4 lb. Digital coupon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso Joseph Farms en bloque o rallado, 4 lb. Cupón digital. Termina el 8 de dic.",
      qty: "Limit 6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "gamesa", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Gamesa Cookies, 14.3–20.3 oz — $3.49",
      titleEs: "Galletas Gamesa, 14.3–20.3 oz — $3.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Gamesa cookies, selected varieties, 14.3–20.3 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Galletas Gamesa, variedades selectas, 14.3–20.3 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dolorestuna", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dolores Yellowfin Tuna, 10 oz — $2.99",
      titleEs: "Atún Dolores, 10 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Dolores yellowfin tuna, in water or oil, 10 oz. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Atún aleta amarilla Dolores, en agua o aceite, 10 oz. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "luckyjasmine", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Super Lucky Elephant Jasmine Rice, 5 lbs — $4.99",
      titleEs: "Arroz jazmín Super Lucky Elephant, 5 lb — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Super Lucky Elephant jasmine rice, 5 lbs. Buy 3+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Arroz jazmín Super Lucky Elephant, 5 lb. Compra 3+. Termina el 8 de dic.",
      qty: "Buy 3+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lacostenabeans", storeId: "superior", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Costeña Beans, 19.75–20.5 oz — $1.25 each (4/$5)",
      titleEs: "Frijoles La Costeña, 19.75–20.5 oz — $1.25 c/u (4/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. La Costeña beans, selected varieties, 19.75–20.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Frijoles La Costeña, variedades selectas, 19.75–20.5 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "viloe", storeId: "superior", price: 0.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Viloe Aloe Drinks Bottle, 16.9 oz — $0.89",
      titleEs: "Viloe Aloe, 16.9 oz — $0.89",
      terms: "Superior Grocers weekly ad, Dec 2–8. Viloe aloe drinks bottle, selected varieties, 16.9 oz. Buy 5+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Bebida de aloe Viloe, variedades selectas, 16.9 oz. Compra 5+. Termina el 8 de dic.",
      qty: "Buy 5+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "postcereal", storeId: "superior", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Post Honey Bunches of Oats or Pebbles Cereal, 18–19.5 oz — $4.49",
      titleEs: "Cereal Post, 18–19.5 oz — $4.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Post Honey Bunches of Oats or Pebbles cereal, selected varieties, 18–19.5 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cereal Post, variedades selectas, 18–19.5 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "clamato", storeId: "superior", price: 4.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Clamato Tomato Cocktail, 64 oz — $4.49",
      titleEs: "Clamato, 64 oz — $4.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Clamato tomato cocktail, selected varieties, 64 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Clamato, variedades selectas, 64 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "coffeemate", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Coffeemate Coffee Creamer, 64 oz — $6.99",
      titleEs: "Crema Coffeemate, 64 oz — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Coffeemate coffee creamer, selected varieties, 64 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Crema para café Coffeemate, variedades selectas, 64 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "philly", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Philly Cream Cheese Brick, 2 pk / 8 oz — $4.99",
      titleEs: "Queso crema Philly, 2 pzas — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Philly cream cheese brick, 2 pk / 8 oz. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso crema Philly, 2 pzas / 8 oz. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "apples", storeId: "superior", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fuji, Granny Smith or Gala Apples — $1.29/lb",
      titleEs: "Manzanas Fuji, Granny Smith o Gala — $1.29/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Fuji, Granny Smith or Gala apples, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Manzanas Fuji, Granny Smith o Gala, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pineapple", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jumbo Pineapple — $3.99",
      titleEs: "Piña jumbo — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Jumbo pineapple, each. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Piña jumbo, cada una. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "redgrapes", storeId: "superior", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Grapes — $2.49/lb",
      titleEs: "Uvas rojas — $2.49/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Red grapes, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Uvas rojas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "persimmons", storeId: "superior", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Persimmons — $1.99/lb",
      titleEs: "Caquis — $1.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Persimmons, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Caquis, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sugarcane", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Peeled Sugar Cane, 16 oz — $2.99",
      titleEs: "Caña de azúcar, 16 oz — $2.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Peeled sugar cane, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Caña de azúcar pelada, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pomegranate", storeId: "superior", price: 1.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Pomegranate — $1.69",
      titleEs: "Granada — $1.69",
      terms: "Superior Grocers weekly ad, Dec 2–8. Pomegranate, each. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Granada, cada una. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tejocotes", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tejocotes or Guava Clamshell, 16 oz — $3.99",
      titleEs: "Tejocotes o guayaba, 16 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Tejocotes or guava clamshell, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tejocotes o guayaba, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "persiancukes", storeId: "superior", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Persians Cucumbers — $1.49/lb",
      titleEs: "Pepinos persas — $1.49/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Persians cucumbers, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pepinos persas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "carrots5lb", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Carrots, 5 lb bag — $3.49",
      titleEs: "Zanahorias, bolsa de 5 lb — $3.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Carrots, 5 lb bag. (Whole carrots — not the baby carrots on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Zanahorias, bolsa de 5 lb. (Zanahorias enteras, no las baby de la lista.) Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "yucca", storeId: "superior", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yucca Roots or Jicama de Agua — $1.29/lb",
      titleEs: "Yuca o jícama — $1.29/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Yucca roots or jicama de agua, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Raíces de yuca o jícama, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "redsedabeans", storeId: "superior", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Seda Beans — $1.79/lb",
      titleEs: "Frijoles seda rojos — $1.79/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Red seda beans, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Frijoles seda rojos, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fruitcocktail", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Cut Fruit Cocktails — $3.49/lb",
      titleEs: "Cóctel de frutas — $3.49/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Fresh cut fruit cocktails, selected varieties, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cóctel de frutas frescas, variedades selectas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tostadaraspada", storeId: "superior", price: 5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Superior Tostada Raspada La Grandota — $5.00",
      titleEs: "Tostada raspada Superior — $5.00",
      terms: "Superior Grocers weekly ad, Dec 2–8. Superior tostada raspada La Grandota. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Tostada raspada Superior La Grandota. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "superiorchips", storeId: "superior", price: 3, was: null,
      type: "shelf", dealType: "weekly",
      title: "Assorted Superior Chips, 14 oz — $3.00 each (2/$6)",
      titleEs: "Totopos Superior, 14 oz — $3.00 c/u (2/$6)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Assorted Superior chips, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Totopos Superior, 14 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "miniconchas", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mini Conchas, 12 ct — $6.99",
      titleEs: "Mini conchas, 12 pzas — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Mini conchas, 12 ct, or assorted mini pan dulce, 16 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Mini conchas, 12 pzas, o pan dulce mini, 16 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bundtcakes", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Assorted Bundt Cakes — $6.99",
      titleEs: "Pasteles bundt — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Assorted bundt cakes. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pasteles bundt variados. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "quesadilla", storeId: "superior", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quesadilla Salvadoreña — $5.99",
      titleEs: "Quesadilla salvadoreña — $5.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Quesadilla salvadoreña. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Quesadilla salvadoreña. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "semas", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Semas de Granillo, 6 ct — $3.99",
      titleEs: "Semas de granillo, 6 pzas — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Semas de granillo, 6 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Semas de granillo, 6 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mosaico", storeId: "superior", price: 11.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mosaico Gelatin — $11.99",
      titleEs: "Gelatina mosaico — $11.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Mosaico gelatin. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Gelatina mosaico. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cocoflan", storeId: "superior", price: 14.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cocoflan With Fruit On Top, 8 inch — $14.99",
      titleEs: "Cocoflan con fruta, 8 pulg — $14.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Cocoflan with fruit on top, 8 inch. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Cocoflan con fruta, 8 pulgadas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "snowberry", storeId: "superior", price: 24.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Snowberry Cake, 8 inch — $24.99",
      titleEs: "Pastel Snowberry, 8 pulg — $24.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Snowberry cake, 8 inch. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Pastel Snowberry, 8 pulgadas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bananaleaves", storeId: "superior", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mexican Banana Leaves — $1.49/lb",
      titleEs: "Hojas de plátano — $1.49/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Mexican banana leaves, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Hojas de plátano, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "masa", storeId: "superior", price: 2.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Superior Masa Preparada Para Tamales — $2.29/lb",
      titleEs: "Masa para tamales Superior — $2.29/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Superior masa preparada para tamales, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Masa preparada Superior para tamales, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dolepineapple", storeId: "superior", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dole Pineapple, 20 oz — $2.49",
      titleEs: "Piña Dole, 20 oz — $2.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Dole pineapple, selected varieties, 20 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Piña Dole, variedades selectas, 20 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lamorena", storeId: "superior", price: 2.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Morena Sliced Jalapeños, 29.2 oz — $2.59",
      titleEs: "Jalapeños La Morena, 29.2 oz — $2.59",
      terms: "Superior Grocers weekly ad, Dec 2–8. La Morena sliced jalapeños, 29.2 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Jalapeños rebanados La Morena, 29.2 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "manteca", storeId: "superior", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Manteca Morena — $2.99/lb",
      titleEs: "Manteca morena — $2.99/lb",
      terms: "Superior Grocers weekly ad, Dec 2–8. Manteca morena, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Manteca morena, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "maseca4lb", storeId: "superior", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maseca Tradicional, Tamal or Nixtamasa, 4 lb — $3.49",
      titleEs: "Maseca, 4 lb — $3.49",
      terms: "Superior Grocers weekly ad, Dec 2–8. Maseca tradicional, tamal or nixtamasa, 4 lb. Buy 2+. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Maseca tradicional, tamal o nixtamasa, 4 lb. Compra 2+. Termina el 8 de dic.",
      qty: "Buy 2+", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyaolives", storeId: "superior", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Olives, 20 oz — $3.99",
      titleEs: "Aceitunas Goya, 20 oz — $3.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Goya olives, 20 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Aceitunas Goya, 20 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lafiestachiles", storeId: "superior", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Fiesta Chiles, 8 oz — $4.99",
      titleEs: "Chiles La Fiesta, 8 oz — $4.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. La Fiesta chiles (California, de Arbol, New Mexico or Japones), 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Chiles La Fiesta, 8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "laspalmas", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Las Palmas Red Chili or Enchilada Sauce, 28 oz — $2.50 each (2/$5)",
      titleEs: "Salsa Las Palmas, 28 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Las Palmas red chili or enchilada sauce, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Salsa Las Palmas, 28 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cornhusk", storeId: "superior", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Corn Husk, 16 oz — $6.99",
      titleEs: "Hoja de maíz, 16 oz — $6.99",
      terms: "Superior Grocers weekly ad, Dec 2–8. Corn husk, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Hoja de maíz, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "losaltos", storeId: "superior", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Los Altos Queso Fresco, 10 oz — $2.50 each (2/$5)",
      titleEs: "Queso fresco Los Altos, 10 oz — $2.50 c/u (2/$5)",
      terms: "Superior Grocers weekly ad, Dec 2–8. Los Altos queso fresco, 10 oz, or cremas, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Superior Grocers, 2–8 de dic. Queso fresco Los Altos, 10 oz, o cremas, 15 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eggs12", storeId: "vallarta", price: 4.49, was: 5.99,
      type: "shelf", dealType: "weekly",
      title: "Eggland's Best Organic Eggs, 1 dozen — $4.49",
      titleEs: "Huevos orgánicos Eggland's Best, 1 docena — $4.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Eggland's Best organic eggs, 1 dozen. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Huevos orgánicos Eggland's Best, 1 docena. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "milkhalf", storeId: "vallarta", price: 2.5, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Crystal Creamery Milk, 1/2 gallon — $2.50 each (2/$5)",
      titleEs: "Leche Crystal Creamery, 1/2 galón — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Crystal Creamery milk, 1/2 gallon. Mix or match 2 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche Crystal Creamery, 1/2 galón. Combina 2 por $5. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tortflour", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Riquisimas Flour Tortillas, 24 ct — $3.49",
      titleEs: "Tortillas de harina Guerrero Riquisimas, 24 pzas — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero Riquisimas flour tortillas, 24 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de harina Guerrero Riquisimas, 24 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tortcorn", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Corn Tortillas, 80 ct — $2.99",
      titleEs: "Tortillas de maíz Guerrero, 80 pzas — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero corn tortillas, 80 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de maíz Guerrero, 80 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "onions", storeId: "vallarta", price: 0.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Brown Onions — $0.69/lb",
      titleEs: "Cebollas morenas — $0.69/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Brown onions, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Cebollas morenas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "potatoes", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red & White/Gold Potatoes — $0.99/lb",
      titleEs: "Papas rojas, blancas o doradas — $0.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Red & white/gold potatoes, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Papas rojas, blancas o doradas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "avocados", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dominican Avocado — $2.50 each (2/$5)",
      titleEs: "Aguacate dominicano — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Dominican avocado. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Aguacate dominicano. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chicken", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Boneless Chicken Breast — $2.99/lb",
      titleEs: "Pechuga de pollo sin hueso — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Boneless chicken breast, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pechuga de pollo sin hueso, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "thighs", storeId: "vallarta", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken Drumsticks — $1.29/lb",
      titleEs: "Piernas de pollo — $1.29/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Chicken drumsticks, marinated and non-marinated, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Piernas de pollo, marinadas y sin marinar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bacon", storeId: "vallarta", price: 6.65, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bacon, 16 oz pack — $6.65 (Hoffy 12 oz $4.99)",
      titleEs: "Tocino, paquete de 16 oz — $6.65 (Hoffy 12 oz $4.99)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Hoffy bacon, selected varieties, 12 oz $4.99 — $6.65 per 16 oz pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tocino Hoffy, variedades selectas, 12 oz $4.99 — $6.65 por paquete de 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chuckroast", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Bone-in Beef Chuck Steak or Roast — $6.99/lb",
      titleEs: "Bistec o asado de res con hueso — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh bone-in beef chuck steak or roast, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Bistec o asado de res con hueso, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "butter", storeId: "vallarta", price: 5.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Challenge Butter, 16 oz — $5.99",
      titleEs: "Mantequilla Challenge, 16 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Challenge salted or unsalted butter, 16 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Mantequilla Challenge con o sin sal, 16 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "slicedcheese", storeId: "vallarta", price: 2, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Cheese, Sliced, 7–9 oz — $2.00 each (3/$6)",
      titleEs: "Queso Essential Everyday, rebanado, 7–9 oz — $2.00 c/u (3/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Essential Everyday cheese, chunk or sliced, 7–9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso Essential Everyday, en trozo o rebanado, 7–9 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "whitebread", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bimbo Sandwich Bread, 20–24 oz — $2.99",
      titleEs: "Pan Bimbo, 20–24 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bimbo sandwich bread, white, wheat, double fiber or Cero Cero, 20–24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pan Bimbo, blanco, integral, doble fibra o Cero Cero, 20–24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "buns", storeId: "vallarta", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bimbo Hot Dog or Hamburger Buns, 8 ct — $2.49",
      titleEs: "Panes Bimbo, 8 pzas — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bimbo hot dog or hamburger buns, 8 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Panes Bimbo para hot dog o hamburguesa, 8 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "rice", storeId: "vallarta", price: 2, was: null,
      type: "shelf", dealType: "weekly",
      title: "White Rice, 5 lb bag — $2.00 (Goya Jasmine 20 lb $7.99)",
      titleEs: "Arroz blanco, bolsa de 5 lb — $2.00 (Goya jazmín 20 lb $7.99)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Goya jasmine rice, 20 lb $7.99 — $2.00 per 5 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Arroz jazmín Goya, 20 lb $7.99 — $2.00 por bolsa de 5 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sugar", storeId: "vallarta", price: 2.99, was: 3.99,
      type: "shelf", dealType: "weekly",
      title: "C&H Pure Cane Granulated Sugar, 4 lb — $2.99",
      titleEs: "Azúcar C&H, 4 lb — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. C&H pure cane granulated sugar, 4 lb. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Azúcar granulada C&H, 4 lb. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "flour", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday All Purpose Flour, 5 lb — $2.50 each (2/$5)",
      titleEs: "Harina Essential Everyday, 5 lb — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Essential Everyday all purpose flour, 5 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Harina Essential Everyday, 5 lb. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "frozenpizza", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Red Baron Pizza — $4.99",
      titleEs: "Pizza Red Baron — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Red Baron pizza, classic or brick oven, 17.82–23.45 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pizza Red Baron, clásica o de horno, 17.82–23.45 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "water24", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Water, 24-pack — $2.50 (Niagara 32 pk $3.33)",
      titleEs: "Agua, paquete de 24 — $2.50 (Niagara 32 pzas $3.33)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Niagara drinking water, 32 pack, .5 liter, 3 for $9.99 — $2.50 per 24-pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Agua Niagara, 32 pzas, .5 litro, 3 por $9.99 — $2.50 por paquete de 24. Termina el 8 de dic.",
      qty: "Buy 3 for $9.99", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "watergal", storeId: "vallarta", price: 0.87, was: 1.39,
      type: "shelf", dealType: "weekly",
      title: "Crystal Geyser Spring Water, Gallon — $0.87",
      titleEs: "Agua Crystal Geyser, 1 galón — $0.87",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Crystal Geyser natural alpine spring water, gallon. Limit 12; additional purchase $1.39. Friday–Sunday only, Dec 4–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Agua Crystal Geyser, 1 galón. Límite de 12; compra adicional $1.39. Solo viernes a domingo, 4–6 de dic. Termina el 6 de dic.",
      qty: "Limit 12", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "shrimp", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Large Headless Shrimp, 26/30 ct — $5.99/lb",
      titleEs: "Camarón grande sin cabeza, 26/30 — $5.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Large headless shrimp, 26/30 count, previously frozen, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Camarón grande sin cabeza, 26/30, previamente congelado, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tilapia", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tilapia Fillet — $3.99/lb (3 lb bag $11.97)",
      titleEs: "Filete de tilapia — $3.99/lb (bolsa de 3 lb $11.97)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Tilapia fillet, previously frozen, per lb. 3 lb bag $11.97. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Filete de tilapia, previamente congelado, por libra. Bolsa de 3 lb $11.97. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "papaya", storeId: "vallarta", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole Mexican Papaya — $0.79/lb",
      titleEs: "Papaya mexicana — $0.79/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Whole Mexican papaya, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Papaya mexicana entera, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "carneasada", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Diced and Marinated Beef Carne Asada Taco Meat — $4.99/lb",
      titleEs: "Carne asada para tacos — $4.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh diced and marinated beef carne asada taco meat, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Carne asada para tacos, en cubos y marinada, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "porkstew", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Pork Stew Meat — $2.99/lb",
      titleEs: "Carne de puerco para guisar — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh pork stew meat, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Carne de puerco para guisar, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bulkbeans", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Black or Peruano Beans (BULK) — $0.99/lb",
      titleEs: "Frijoles negros o peruanos a granel — $0.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Black or Peruano beans, bulk, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Frijoles negros o peruanos a granel, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chickenthin", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Boneless Skinless Chicken Breast Thin Sliced Fillet — $3.49/lb",
      titleEs: "Pechuga de pollo en filete delgado — $3.49/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh boneless skinless chicken breast thin sliced fillet, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Filete delgado de pechuga de pollo sin hueso, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mandarins", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Peelz Mandarin, 3 lb bag — $2.99",
      titleEs: "Mandarinas Peelz, 3 lb — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Peelz mandarin, 3 lb bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Mandarinas Peelz, bolsa de 3 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guacamole", storeId: "vallarta", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Guacamole — $9.99/lb",
      titleEs: "Guacamole fresco — $9.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh guacamole, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Guacamole fresco, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "vallartachips", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vallarta Tortilla Chips — $3.99/lb",
      titleEs: "Totopos Vallarta — $3.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Vallarta tortilla chips, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Totopos Vallarta, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "josephfarms1lb", storeId: "vallarta", price: 3.49, was: 4.99,
      type: "shelf", dealType: "weekly",
      title: "Joseph Farms Cheese, 1 lb — $3.49",
      titleEs: "Queso Joseph Farms, 1 lb — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Joseph Farms cheese, block/shredded/balls, selected varieties, 1 lb. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso Joseph Farms, bloque/rallado/bolas, variedades selectas, 1 lb. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudselecto", storeId: "vallarta", price: 3.49, was: 4.99,
      type: "shelf", dealType: "weekly",
      title: "Fud Selecto Ham or Turkey Breast, 10–12 oz — $3.49",
      titleEs: "Jamón o pechuga Fud Selecto, 10–12 oz — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fud Selecto ham or turkey breast, 10–12 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jamón o pechuga de pavo Fud Selecto, 10–12 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "simplylemonade", storeId: "vallarta", price: 3.49, was: 4.99,
      type: "shelf", dealType: "weekly",
      title: "Simply Lemonade, 76 oz — $3.49",
      titleEs: "Limonada Simply, 76 oz — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Simply Lemonade, selected varieties, 76 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Limonada Simply, variedades selectas, 76 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "kraftshredded", storeId: "vallarta", price: 2.5, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Kraft Shredded Cheese, 7–8 oz — $2.50 each (2/$5)",
      titleEs: "Queso rallado Kraft, 7–8 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Kraft shredded cheese, selected varieties, 7–8 oz. Mix or match 2 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso rallado Kraft, variedades selectas, 7–8 oz. Combina 2 por $5. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "losaltosvall", storeId: "vallarta", price: 2.5, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Los Altos Queso Fresco and Cremas, 10–15 oz — $2.50 each (2/$5)",
      titleEs: "Queso fresco Los Altos, 10–15 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Los Altos queso fresco and assorted cremas, 10–15 oz. Mix or match 2 for $5. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso fresco Los Altos y cremas, 10–15 oz. Combina 2 por $5. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "danimals", storeId: "vallarta", price: 4.99, was: 6.49,
      type: "shelf", dealType: "weekly",
      title: "Danimals Drink, 12 pack, 3.1 oz — $4.99",
      titleEs: "Danimals, 12 pzas — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Danimals drink, selected varieties, 12 pack, 3.1 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Danimals, variedades selectas, 12 pzas, 3.1 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fairlife52", storeId: "vallarta", price: 4.99, was: 6.49,
      type: "shelf", dealType: "weekly",
      title: "Fairlife Milk, 52 oz — $4.99",
      titleEs: "Leche Fairlife, 52 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fairlife milk, selected varieties, 52 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche Fairlife, variedades selectas, 52 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "horizon64", storeId: "vallarta", price: 4.99, was: 6.49,
      type: "shelf", dealType: "weekly",
      title: "Horizon Up Organic Milk, 64 oz — $4.99",
      titleEs: "Leche orgánica Horizon, 64 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Horizon Up organic milk, 64 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche orgánica Horizon, 64 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jarritos", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jarritos, Sidral or Sangria, 11.16–12.5 oz — $0.99",
      titleEs: "Jarritos, Sidral o Sangria — $0.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Jarritos, Sidral or Sangria, 11.16–12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jarritos, Sidral o Sangria, 11.16–12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "parrot", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Parrot Coconut Water, 16.6 oz — $0.99",
      titleEs: "Agua de coco Parrot, 16.6 oz — $0.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Parrot coconut water, 16.6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Agua de coco Parrot, 16.6 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bauducco", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bauducco Wafer, 5 oz — $0.99",
      titleEs: "Wafer Bauducco, 5 oz — $0.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bauducco wafer, 5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Wafer Bauducco, 5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sodas2l", storeId: "vallarta", price: 1.67, was: 2.49,
      type: "shelf", dealType: "weekly",
      title: "Soda, 2 Liter — $1.67 each (3/$5)",
      titleEs: "Refrescos, 2 litros — $1.67 c/u (3/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Squirt, Pepsi, Manzanita Sol, Mtn Dew, Diet Pepsi, Canada Dry, 7up, Sunkist or Cactus Cooler, 2 liter. Buy 3. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Squirt, Pepsi, Manzanita Sol, Mtn Dew, Diet Pepsi, Canada Dry, 7up, Sunkist o Cactus Cooler, 2 litros. Compra 3. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sabritas", storeId: "vallarta", price: 1.99, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Frito Lay Sabritas, 6.5–9.25 oz — $1.99",
      titleEs: "Sabritas, 6.5–9.25 oz — $1.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Frito Lay Sabritas, selected varieties, 6.5–9.25 oz. Buy 3. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Sabritas, variedades selectas, 6.5–9.25 oz. Compra 3. Termina el 8 de dic.",
      qty: "Buy 3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sirlointip", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Choice Fresh Beef Sirloin Tip Steak — $4.99/lb",
      titleEs: "Bistec de res sirloin tip — $4.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Choice fresh beef sirloin tip steak, per lb. Friday–Sunday only, Dec 4–6. (Sirloin tip — not the top sirloin on the price list.) Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Bistec de res sirloin tip, por libra. Solo viernes a domingo, 4–6 de dic. (Sirloin tip, no el sirloin de la lista.) Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chickentacos", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chicken Diced for Tacos, Al Pastor, Fajitas — $2.99/lb",
      titleEs: "Pollo para tacos o fajitas — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Chicken diced for tacos, chicken al pastor, fajitas, per lb. Friday–Sunday only, Dec 4–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pollo para tacos, al pastor o fajitas, por libra. Solo viernes a domingo, 4–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudham", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fud Cocido Pork Ham or Bar-S Pork Ham — $2.99/lb",
      titleEs: "Jamón de puerco Fud o Bar-S — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fud cocido pork ham or Bar-S pork ham, per lb. Friday–Sunday only, Dec 4–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jamón de puerco Fud o Bar-S, por libra. Solo viernes a domingo, 4–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cabbage3day", storeId: "vallarta", price: 0.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Green Cabbage — $0.50/lb (2 lbs $1.00)",
      titleEs: "Repollo verde — $0.50/lb (2 lb $1.00)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh green cabbage, per lb. Friday–Sunday only, Dec 4–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Repollo verde, por libra. Solo viernes a domingo, 4–6 de dic. Termina el 6 de dic.",
      qty: "Buy 2 for $1", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "squash3day", storeId: "vallarta", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Italian & Mexican Squash — $0.79/lb",
      titleEs: "Calabaza italiana y mexicana — $0.79/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Italian & Mexican squash, per lb. Friday–Sunday only, Dec 4–6. Ends Dec 6.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Calabaza italiana y mexicana, por libra. Solo viernes a domingo, 4–6 de dic. Termina el 6 de dic.",
      qty: "No limit shown", starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-06T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "ponche", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ponche Navideño, 24 oz — $5.99",
      titleEs: "Ponche navideño, 24 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Ponche navideño, 24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Ponche navideño, 24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caldovall", storeId: "vallarta", price: 12.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Caldo de Res, Pollo, or Albóndiga, MEDIUM — $12.99",
      titleEs: "Caldo de res, pollo o albóndiga — $12.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Caldo de res, pollo, or albóndiga, medium. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Caldo de res, pollo o albóndiga, mediano. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "huaraches", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vallarta Homestyle Huaraches, 10 ct — $3.99",
      titleEs: "Huaraches Vallarta, 10 pzas — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Vallarta homestyle huaraches, 10 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Huaraches Vallarta, 10 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sopes", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vallarta Sopes, 10 ct — $3.99",
      titleEs: "Sopes Vallarta, 10 pzas — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Vallarta sopes, 10 ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Sopes Vallarta, 10 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bananatart", storeId: "vallarta", price: 20.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Large Chocolate Banana Tart, 32 oz — $20.99",
      titleEs: "Tarta de chocolate y plátano, 32 oz — $20.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Large chocolate banana tart, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tarta grande de chocolate y plátano, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fiestadippers", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fiesta Dippers, 5 oz — $3.99",
      titleEs: "Fiesta Dippers, 5 oz — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fiesta dippers, 5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Fiesta Dippers, 5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chorizo", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vallarta Original Recipe Pork Mexican Chorizo — $5.99/lb",
      titleEs: "Chorizo Vallarta — $5.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Vallarta original recipe pork Mexican chorizo or Sinaloa style, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chorizo Vallarta, receta original o estilo Sinaloa, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudturkeyham", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fud Turkey Ham — $6.99/lb",
      titleEs: "Jamón de pavo Fud — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fud turkey ham, regular or low sodium, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jamón de pavo Fud, regular o bajo en sodio, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chicharron", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Ground Chicharrón — $5.99/lb",
      titleEs: "Chicharrón molido — $5.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Ground chicharrón, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chicharrón molido, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "smokedporkchops", storeId: "vallarta", price: 4.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Smoked Pork Chops — $4.59/lb",
      titleEs: "Chuletas de puerco ahumadas — $4.59/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Smoked pork chops, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chuletas de puerco ahumadas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fudstringcheese", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fud Mexican String Cheese — $6.99/lb",
      titleEs: "Queso Oaxaca Fud — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fud Mexican string cheese, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso Oaxaca Fud, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyacoconut", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Coconut Milk, 13.5 oz — $2.50 each (2/$5)",
      titleEs: "Leche de coco Goya, 13.5 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Goya coconut milk, 13.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche de coco Goya, 13.5 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyatapas", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Tapas/Empanada Dough, 11.6 oz — $2.50 each (2/$5)",
      titleEs: "Masa Goya, 11.6 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Goya tapas/empanada dough, 11.6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Masa para tapas o empanadas Goya, 11.6 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "goyaarepas", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Arepas Blancas or Amarillas, 13.9 oz — $2.99",
      titleEs: "Arepas Goya, 13.9 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Goya arepas blancas or amarillas, 13.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Arepas Goya blancas o amarillas, 13.9 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hojamashan", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Nuestra Hoja de Mashan, 16 oz — $3.49",
      titleEs: "Hoja de mashan, 16 oz — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Nuestra hoja de mashan, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Hoja de mashan La Nuestra, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "especias", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Amazonas Especias Para Pavo O Tamal, 6 oz — $3.99",
      titleEs: "Especias Amazonas, 6 oz — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Amazonas especias para pavo o tamal, 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Especias Amazonas para pavo o tamal, 6 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "papeltamales", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Nuestra Papel Para Tamales, 75 count — $5.99",
      titleEs: "Papel para tamales, 75 pzas — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Nuestra papel para tamales, 75 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Papel para tamales La Nuestra, 75 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tamalitos", storeId: "vallarta", price: 5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Goya Tamalitos de Elote, 30 oz — $5.00",
      titleEs: "Tamalitos de elote Goya, 30 oz — $5.00",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Goya tamalitos de elote, 30 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tamalitos de elote Goya, 30 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jocote", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Nuestra Jocote Rojo, 14 oz — $2.99",
      titleEs: "Jocote rojo, 14 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Nuestra jocote rojo, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jocote rojo La Nuestra, 14 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guayaba", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Nuestra Whole Guayaba, 14 oz — $2.50 each (2/$5)",
      titleEs: "Guayaba entera, 14 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Nuestra whole guayaba, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Guayaba entera La Nuestra, 14 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hilotamales", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Nuestra Hilo Para Tamales, 1 count — $2.50 each (2/$5)",
      titleEs: "Hilo para tamales — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Nuestra hilo para tamales, 1 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Hilo para tamales La Nuestra. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "missionchich", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mission Chicharones, 4 oz — $2.50 each (2/$5)",
      titleEs: "Chicharrones Mission, 4 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mission chicharones, plain or picante, 4 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chicharrones Mission, naturales o picantes, 4 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guerrerotaqueria", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Taqueria Corn Tortillas, 60 ct — $2.99",
      titleEs: "Tortillas Guerrero Taqueria, 60 pzas — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero taqueria corn tortillas, yellow or white, 60 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas Guerrero Taqueria, amarillas o blancas, 60 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "missionsalsa", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mission Salsa, 16 oz — $3.49",
      titleEs: "Salsa Mission, 16 oz — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mission salsa, selected varieties, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salsa Mission, variedades selectas, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "calidad18", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Calidad Tortilla Chips, 18 oz — $2.99",
      titleEs: "Totopos Calidad, 18 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Calidad tortilla chips, selected varieties, 18 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Totopos Calidad, variedades selectas, 18 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guerrerosonora", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Sonora Style Soft Taco Flour Tortillas, 20 ct — $3.49",
      titleEs: "Tortillas Guerrero Sonora, 20 pzas — $3.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero Sonora style soft taco flour tortillas, 20 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de harina Guerrero estilo Sonora, 20 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "calidad11", storeId: "vallarta", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Calidad Tortilla Chips, 10.5–11 oz — $1.99",
      titleEs: "Totopos Calidad, 10.5–11 oz — $1.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Calidad tortilla chips, selected varieties, 10.5–11 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Totopos Calidad, variedades selectas, 10.5–11 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "providencia30", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Providencia Corn Tortillas, 30 ct — $2.50 each (2/$5)",
      titleEs: "Tortillas La Providencia, 30 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Providencia white or yellow corn tortillas, 30 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de maíz La Providencia, blancas o amarillas, 30 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "providentiatost", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Providencia Tostadas, 14 oz — $2.50 each (2/$5)",
      titleEs: "Tostadas La Providencia, 14 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Providencia tostadas, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas La Providencia, 14 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "providentiatot", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Providencia Totopos, 16 oz — $2.50 each (2/$5)",
      titleEs: "Totopos La Providencia, 16 oz — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Providencia totopos, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Totopos La Providencia, 16 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guerrerotost22", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Tostadas, 22 ct — $2.50 each (2/$5)",
      titleEs: "Tostadas Guerrero, 22 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero tostadas, 22 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas Guerrero, 22 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guerrerotost30", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Tostadas, 30 ct — $2.50 each (2/$5)",
      titleEs: "Tostadas Guerrero, 30 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero tostadas, 30 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas Guerrero, 30 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tajintost", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tajin Tostadas, 25 ct — $2.50 each (2/$5)",
      titleEs: "Tostadas Tajin, 25 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Tajin tostadas, 25 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas Tajin, 25 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "hic", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Hi-C Juice Drinks, 8 pack, 6 oz — $2.50 each (2/$5)",
      titleEs: "Hi-C, 8 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Hi-C juice drinks, 8 pack, 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jugos Hi-C, 8 pzas, 6 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jiffy", storeId: "vallarta", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jiffy Corn Muffin Mix, 8.5 oz — $0.79",
      titleEs: "Mezcla Jiffy, 8.5 oz — $0.79",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Jiffy corn muffin mix, 8.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Mezcla para muffins de maíz Jiffy, 8.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elpato", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Pato Vinegar, 128 oz — $2.99",
      titleEs: "Vinagre El Pato, 128 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Pato vinegar, 128 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Vinagre El Pato, 128 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "juanitasnacho", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Juanita's Nacho Cheese, 15 oz — $2.99",
      titleEs: "Queso nacho Juanita's, 15 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Juanita's nacho cheese, selected varieties, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso nacho Juanita's, variedades selectas, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "specialk", storeId: "vallarta", price: 2.49, was: 3.49,
      type: "shelf", dealType: "weekly",
      title: "Kellogg's Special K Cereal, 9.6–12.6 oz — $2.49",
      titleEs: "Cereal Special K, 9.6–12.6 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Kellogg's Special K cereal, 9.6–12.6 oz. Buy 4. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Cereal Special K, 9.6–12.6 oz. Compra 4. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mahatma", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mahatma Jasmine Rice, 5 lb — $5.99",
      titleEs: "Arroz jazmín Mahatma, 5 lb — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mahatma jasmine rice, 5 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Arroz jazmín Mahatma, 5 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "villamaria", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Villa Maria Avocado or Grapeseed Oil Blend, 2 Liter — $5.99",
      titleEs: "Aceite Villa Maria, 2 L — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Villa Maria avocado or grapeseed oil blend, 2 liter. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Aceite Villa Maria de aguacate o uva, 2 L. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "carbone", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Carbone Pasta or Alfredo Sauce, 15–24 oz — $5.99",
      titleEs: "Salsa Carbone, 15–24 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Carbone pasta or Alfredo sauce, selected varieties, 15–24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salsa Carbone, variedades selectas, 15–24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "valvita", storeId: "vallarta", price: 0.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Val Vita Tomato Sauce, 8 oz — $0.50 each (2/$1)",
      titleEs: "Salsa de tomate Val Vita, 8 oz — $0.50 c/u (2/$1)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Val Vita tomato sauce, selected varieties, 8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salsa de tomate Val Vita, variedades selectas, 8 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fleischmann", storeId: "vallarta", price: 1.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fleischmann's Rapid Rise or Dry Yeast, 3 pack — $1.79",
      titleEs: "Levadura Fleischmann's, 3 pzas — $1.79",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fleischmann's rapid rise or dry yeast, 3 pack. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Levadura Fleischmann's, 3 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lacostena19", storeId: "vallarta", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Costeña Whole Pinto or Black Beans, 19.75 oz — $1.67 each (3/$5)",
      titleEs: "Frijoles La Costeña, 19.75 oz — $1.67 c/u (3/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Costeña whole pinto or black beans, 19.75 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Frijoles La Costeña, 19.75 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lacostenarefried", storeId: "vallarta", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Costeña Refried Beans, 20.5 oz — $1.67 each (3/$5)",
      titleEs: "Frijoles refritos La Costeña, 20.5 oz — $1.67 c/u (3/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Costeña refried beans, pinto or black, 20.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Frijoles refritos La Costeña, 20.5 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dennison", storeId: "vallarta", price: 1.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dennison Chili, 15 oz — $1.99",
      titleEs: "Chili Dennison, 15 oz — $1.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Dennison chili, selected varieties, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chili Dennison, variedades selectas, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bimboninos", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bimbo Niños Multipack, 8.76–11.64 oz — $2.99",
      titleEs: "Pan dulce Bimbo, 8.76–11.64 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bimbo Niños, donas azucaradas, mantecadas or rebanadas multipack, 8.76–11.64 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pan dulce Bimbo, 8.76–11.64 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sanmarcos", storeId: "vallarta", price: 2.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "San Marcos Sliced Jalapeños, 26 oz — $2.49",
      titleEs: "Jalapeños San Marcos, 26 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. San Marcos sliced jalapeños, 26 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jalapeños rebanados San Marcos, 26 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fritolaymulti", storeId: "vallarta", price: 15.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Frito-Lay Multipacks, 28 count — $15.99",
      titleEs: "Multipack Frito-Lay, 28 pzas — $15.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Frito-Lay multipacks, selected varieties, 28 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Multipack Frito-Lay, variedades selectas, 28 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "powerade", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Powerade or Powerade Zero, 8 pack, 12 oz — $4.99",
      titleEs: "Powerade, 8 pzas — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Powerade or Powerade Zero, 8 pack, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Powerade, 8 pzas, 12 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "ricearoni", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Rice-A-Roni, 5.6–7.2 oz — $1.50 each (2/$3)",
      titleEs: "Rice-A-Roni, 5.6–7.2 oz — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Rice-A-Roni, selected varieties, 5.6–7.2 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Rice-A-Roni, variedades selectas, 5.6–7.2 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cheetosmac", storeId: "vallarta", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cheetos Mac & Cheese, 5.6–5.9 oz — $1.25 each (4/$5)",
      titleEs: "Mac & Cheese Cheetos, 5.6–5.9 oz — $1.25 c/u (4/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cheetos mac & cheese, selected varieties, 5.6–5.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Mac & Cheese Cheetos, variedades selectas, 5.6–5.9 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mazola40", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mazola Cooking Oil, 40 oz — $4.99",
      titleEs: "Aceite Mazola, 40 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mazola cooking oil, 40 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Aceite Mazola, 40 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tapatio", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tapatio Hot Sauce, 32 oz — $4.99",
      titleEs: "Salsa Tapatio, 32 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Tapatio hot sauce, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salsa picante Tapatio, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "teasdale", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Teasdale Maiz Morado, 108 oz — $4.99",
      titleEs: "Maíz morado Teasdale, 108 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Teasdale maiz morado, 108 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Maíz morado Teasdale, 108 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lacostenajal", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Costeña Whole Jalapeño, 26 oz — $1.50 each (2/$3)",
      titleEs: "Jalapeño La Costeña, 26 oz — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Costeña whole jalapeño, 26 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jalapeño entero La Costeña, 26 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lacostenachip", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Costeña Chipotle Pepper, 7 oz — $1.50 each (2/$3)",
      titleEs: "Chile chipotle La Costeña, 7 oz — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Costeña chipotle pepper, 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chile chipotle La Costeña, 7 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lechera", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "La Lechera Condensed Milk, 14 oz — $2.99",
      titleEs: "Leche condensada La Lechera, 14 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. La Lechera condensed milk, 14 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche condensada La Lechera, 14 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "smartwater", storeId: "vallarta", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Smartwater Drinking Water, 1 Liter — $1.67 each (3/$5)",
      titleEs: "Smartwater, 1 litro — $1.67 c/u (3/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Smartwater drinking water, 1 liter. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Agua Smartwater, 1 litro. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "vitaminwater", storeId: "vallarta", price: 1.67, was: null,
      type: "shelf", dealType: "weekly",
      title: "Vitamin Water, 20 oz — $1.67 each (3/$5)",
      titleEs: "Vitamin Water, 20 oz — $1.67 c/u (3/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Vitamin Water, 20 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Vitamin Water, 20 oz. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "maruchan", storeId: "vallarta", price: 0.4, was: null,
      type: "shelf", dealType: "weekly",
      title: "Maruchan Instant Lunch, 2.25 oz — $0.40 each (5/$2)",
      titleEs: "Maruchan, 2.25 oz — $0.40 c/u (5/$2)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Maruchan Instant Lunch, selected varieties, 2.25 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Maruchan, variedades selectas, 2.25 oz. Termina el 8 de dic.",
      qty: "Buy 5 for $2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "binggrae", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Binggrae Flavored Milk, 6 pack, 6.76 oz — $5.99",
      titleEs: "Leche Binggrae, 6 pzas — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Binggrae flavored milk, selected varieties, 6 pack, 6.76 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche saborizada Binggrae, variedades selectas, 6 pzas, 6.76 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "candybars", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Candy Bars, Single — $1.50 each (2/$3)",
      titleEs: "Chocolates, 1 pza — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Candy bars (M&M's, Snickers, Milky Way, Twix, 3 Musketeers or Skittles), single. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chocolates (M&M's, Snickers, Milky Way, Twix, 3 Musketeers o Skittles), 1 pza. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cafebundt", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cafe Valley Mini Bundt Cake, 3 oz — $1.50 each (2/$3)",
      titleEs: "Mini bundt Cafe Valley, 3 oz — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cafe Valley mini bundt cake, selected varieties, 3 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Mini bundt Cafe Valley, variedades selectas, 3 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "abuelitavall", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Abuelita Chocolate Tablet, 19 oz — $5.99",
      titleEs: "Chocolate Abuelita, 19 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Abuelita chocolate tablet, 19 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tableta de chocolate Abuelita, 19 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elcomalcorn", storeId: "vallarta", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Comal King Size Corn Tortilla, 30 ct — $3.50 each (2/$7)",
      titleEs: "Tortillas El Comal, 30 pzas — $3.50 c/u (2/$7)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Comal king size corn tortilla, 30 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de maíz El Comal, 30 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elcomalflour", storeId: "vallarta", price: 3.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Comal Flour Tortilla, 20 ct — $3.50 each (2/$7)",
      titleEs: "Tortillas de harina El Comal, 20 pzas — $3.50 c/u (2/$7)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Comal flour tortilla, 20 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tortillas de harina El Comal, 20 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "guerrerorasp", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Guerrero Tortillas Raspadas, 20 ct — $2.99",
      titleEs: "Tostadas Guerrero, 20 pzas — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Guerrero tortillas raspadas, 20 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas Guerrero, 20 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pericos", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Los Pericos Tostadas, 10 ct — $1.50 each (2/$3)",
      titleEs: "Tostadas Los Pericos, 10 pzas — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Los Pericos tostadas, 10 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas Los Pericos, 10 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pericoscasera", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Los Pericos Tostadas Casera, 12.5 oz — $2.99",
      titleEs: "Tostadas caseras Los Pericos, 12.5 oz — $2.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Los Pericos tostadas casera, 12.5 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tostadas caseras Los Pericos, 12.5 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "simplyoj", storeId: "vallarta", price: 4.49, was: 5.99,
      type: "shelf", dealType: "weekly",
      title: "Simply Orange Juice, 46 oz — $4.49",
      titleEs: "Jugo Simply, 46 oz — $4.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Simply Orange Juice, selected varieties, 46 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jugo de naranja Simply, variedades selectas, 46 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "barsfranks", storeId: "vallarta", price: 4.49, was: 5.99,
      type: "shelf", dealType: "weekly",
      title: "Bar-S Family Pack Bun Length Meat or Chicken Franks, 3 lb — $4.49",
      titleEs: "Salchichas Bar-S, 3 lb — $4.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bar-S family pack bun length meat or chicken franks, 3 lb. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salchichas Bar-S, 3 lb. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "oikos4", storeId: "vallarta", price: 4.49, was: 5.99,
      type: "shelf", dealType: "weekly",
      title: "Danone Oikos Triple Zero Yogurt, 4 pack — $4.49",
      titleEs: "Yogur Oikos, 4 pzas — $4.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Danone Oikos triple zero yogurt, 4 pack. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur Oikos triple cero, 4 pzas. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "minutemaid59", storeId: "vallarta", price: 2, was: 2.59,
      type: "shelf", dealType: "weekly",
      title: "Minute Maid Punch & Ade, 59 oz — $2.00 each (3/$6)",
      titleEs: "Minute Maid, 59 oz — $2.00 c/u (3/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Minute Maid punch & ade, selected varieties, 59 oz. Buy 3. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Minute Maid, variedades selectas, 59 oz. Compra 3. Termina el 8 de dic.",
      qty: "Buy 3 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "minutemaidzero", storeId: "vallarta", price: 2, was: 2.59,
      type: "shelf", dealType: "weekly",
      title: "Minute Maid Zero Lemonade, 52 oz — $2.00 each (3/$6)",
      titleEs: "Limonada Minute Maid Zero, 52 oz — $2.00 c/u (3/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Minute Maid zero lemonade, 52 oz. Buy 3. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Limonada Minute Maid Zero, 52 oz. Compra 3. Termina el 8 de dic.",
      qty: "Buy 3 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chobani20g", storeId: "vallarta", price: 2, was: 2.59,
      type: "shelf", dealType: "weekly",
      title: "Chobani 20g Protein Drinks, 10 oz — $2.00 each (3/$6)",
      titleEs: "Chobani 20g, 10 oz — $2.00 c/u (3/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Chobani 20g protein drinks, selected varieties, 10 oz. Buy 3. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Bebidas proteicas Chobani 20g, variedades selectas, 10 oz. Compra 3. Termina el 8 de dic.",
      qty: "Buy 3 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caciquefresco", storeId: "vallarta", price: 2.49, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Cacique Queso Fresco, 10 oz — $2.49",
      titleEs: "Queso fresco Cacique, 10 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cacique queso fresco, 10 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso fresco Cacique, 10 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caciquecrema", storeId: "vallarta", price: 2.49, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Cacique Crema Salvadoreña or Crema Mexicana Agria, 15 oz — $2.49",
      titleEs: "Crema Cacique, 15 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cacique crema salvadoreña or crema mexicana agria, 15 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema Cacique, 15 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "caciqueshred", storeId: "vallarta", price: 2.49, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Cacique Shredded Cheese, 7 oz — $2.49",
      titleEs: "Queso rallado Cacique, 7 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cacique shredded cheese, selected flavors, 7 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso rallado Cacique, sabores selectos, 7 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "landofrostshaved", storeId: "vallarta", price: 2.49, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Land O' Frost Deli Shaved, 9 oz — $2.49",
      titleEs: "Jamón Land O' Frost, 9 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Land O' Frost deli shaved, selected varieties, 9 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jamón rebanado Land O' Frost, variedades selectas, 9 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cafecompliments", storeId: "vallarta", price: 2.49, was: 2.99,
      type: "shelf", dealType: "weekly",
      title: "Café Compliments Coffee Creamer, 32 oz — $2.49",
      titleEs: "Crema Café Compliments, 32 oz — $2.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Café Compliments coffee creamer, selected varieties, 32 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema para café Café Compliments, variedades selectas, 32 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "milostea", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Milo's Tea, 128 oz — $4.99",
      titleEs: "Té Milo's, 128 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Milo's tea, selected varieties, 128 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Té Milo's, variedades selectas, 128 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elmexyogurt", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Mexicano Yogurts Drinkable, 28 oz — $4.99",
      titleEs: "Yogur El Mexicano, 28 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Mexicano yogurts drinkable, selected varieties, 28 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur bebible El Mexicano, variedades selectas, 28 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "borden32", storeId: "vallarta", price: 9.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Borden Shredded Cheese, 32 oz — $9.49",
      titleEs: "Queso rallado Borden, 32 oz — $9.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Borden shredded cheese, selected flavors, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso rallado Borden, sabores selectos, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "yocrunch", storeId: "vallarta", price: 9.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yo Crunch Fridge Pack, 8 pack, 6 oz — $9.49",
      titleEs: "Yo Crunch, 8 pzas — $9.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Yo Crunch fridge pack, selected varieties, 8 pack, 6 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yo Crunch, variedades selectas, 8 pzas, 6 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "yoplaitsmooth", storeId: "vallarta", price: 9.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yoplait Smoothies, 12 pack, 7 oz — $9.49",
      titleEs: "Smoothies Yoplait, 12 pzas — $9.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Yoplait smoothies, selected varieties, 12 pack, 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Smoothies Yoplait, variedades selectas, 12 pzas, 7 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tropicana89", storeId: "vallarta", price: 9.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tropicana 100% Premium Orange Juice, 89 oz — $9.49",
      titleEs: "Jugo Tropicana, 89 oz — $9.49",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Tropicana 100% premium orange juice, 89 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jugo de naranja Tropicana, 89 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "josephfarms4lbv", storeId: "vallarta", price: 16.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Joseph Farms Cheese, 4 lb — $16.99",
      titleEs: "Queso Joseph Farms, 4 lb — $16.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Joseph Farms cheese, block or shredded, Monterey Jack or Mozzarella, 4 lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso Joseph Farms en bloque o rallado, 4 lb. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elmexyogurt12", storeId: "vallarta", price: 16.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Mexicano Yogurt, 12 pack, 7 oz — $16.99",
      titleEs: "Yogur El Mexicano, 12 pzas — $16.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Mexicano yogurt, 12 pack, 7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur El Mexicano, 12 pzas, 7 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lactaidvall", storeId: "vallarta", price: 5.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Lactaid Milk, 96 oz — $5.99",
      titleEs: "Leche Lactaid, 96 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lactaid milk, selected varieties, 96 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche Lactaid, variedades selectas, 96 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "almondbreeze", storeId: "vallarta", price: 5.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Almond Breeze Almond Milk, 96 oz — $5.99",
      titleEs: "Leche de almendra Almond Breeze, 96 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Almond Breeze almond milk, selected varieties, 96 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche de almendra Almond Breeze, variedades selectas, 96 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "oikos32", storeId: "vallarta", price: 5.99, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Oikos Triple Zero Yogurt, 32 oz — $5.99",
      titleEs: "Yogur Oikos, 32 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Oikos triple zero yogurt, selected varieties, 32 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur Oikos triple cero, variedades selectas, 32 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tinas4oz", storeId: "vallarta", price: 0.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Tina's Burritos, 4 oz — $0.50 each (2/$1)",
      titleEs: "Burritos Tina's, 4 oz — $0.50 c/u (2/$1)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Tina's burritos, 4 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Burritos Tina's, 4 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "flavrpac", storeId: "vallarta", price: 2.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Flav-R-Pac Corn Cobettes, 6 ct — $2.50 each (2/$5)",
      titleEs: "Elotitos Flav-R-Pac, 6 pzas — $2.50 c/u (2/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Flav-R-Pac corn cobettes, 6 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Elotitos Flav-R-Pac, 6 pzas. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "chuckecheese", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Chuck E Cheese Pizza, 22.2–29.3 oz — $4.99",
      titleEs: "Pizza Chuck E Cheese, 22.2–29.3 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Chuck E Cheese pizza, 22.2–29.3 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pizza Chuck E Cheese, 22.2–29.3 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "melona", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Melona Frozen Dessert, 48 oz — $4.99",
      titleEs: "Helado Melona, 48 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Melona frozen dessert, 48 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Postre congelado Melona, 48 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eeveg12", storeId: "vallarta", price: 1.25, was: null,
      type: "shelf", dealType: "weekly",
      title: "Essential Everyday Vegetables, 12 oz — $1.25 each (4/$5)",
      titleEs: "Vegetales Essential Everyday, 12 oz — $1.25 c/u (4/$5)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Essential Everyday vegetables, 12 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Vegetales Essential Everyday, 12 oz. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eggo", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggo Waffles, 24 ct — $5.99",
      titleEs: "Waffles Eggo, 24 pzas — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Eggo waffles, 24 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Waffles Eggo, 24 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jimmydean", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Jimmy Dean Breakfast Sandwiches, 4 ct — $6.99",
      titleEs: "Sándwiches Jimmy Dean, 4 pzas — $6.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Jimmy Dean breakfast sandwiches, 4 count. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Sándwiches Jimmy Dean, 4 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dinobuddiesvall", storeId: "vallarta", price: 11.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Yummy Dino Buddies, 56 oz — $11.99",
      titleEs: "Dino Buddies, 56 oz — $11.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Yummy Dino Buddies, 56 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Dino Buddies, 56 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "laladrink8", storeId: "vallarta", price: 6.99, was: 8.49,
      type: "shelf", dealType: "weekly",
      title: "Lala Drinkables, 8 pack, 7 oz — $6.99",
      titleEs: "Lala Drinkables, 8 pzas — $6.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala Drinkables, selected varieties, 8 pack, 7 oz. Buy 2. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Lala Drinkables, variedades selectas, 8 pzas, 7 oz. Compra 2. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalapostres", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala Drinkable Yogurts or Postres Autenticos, 4 pack, 6.7 oz — $3.99",
      titleEs: "Yogur Lala, 4 pzas — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala drinkable yogurts or Lala postres autenticos, selected varieties, 4 pack, 6.7 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur bebible Lala o postres auténticos, variedades selectas, 4 pzas, 6.7 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "laladrink32", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala Drinkable Yogurts, 32 oz — $3.99",
      titleEs: "Yogur Lala, 32 oz — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala drinkable yogurts, selected varieties, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur bebible Lala, variedades selectas, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalablended", storeId: "vallarta", price: 2.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala Blended Yogurts, 32 oz — $2.69",
      titleEs: "Yogur licuado Lala, 32 oz — $2.69",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala blended yogurts, selected varieties, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur licuado Lala, variedades selectas, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalayog7", storeId: "vallarta", price: 1, was: 1.59,
      type: "shelf", dealType: "weekly",
      title: "Lala Yogurts & Licuados, 7 oz — $1.00 each (4/$4)",
      titleEs: "Yogur Lala, 7 oz — $1.00 c/u (4/$4)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala yogurts & licuados, selected varieties, 7 oz. Buy 4. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Yogur y licuados Lala, variedades selectas, 7 oz. Compra 4. Termina el 8 de dic.",
      qty: "Buy 4 for $4", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalacrema15", storeId: "vallarta", price: 3.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala Crema Mexicana, 15 oz — $3.59",
      titleEs: "Crema Lala, 15 oz — $3.59",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala crema mexicana, 15 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema mexicana Lala, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalacrema24", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala Crema Mexicana, 24 oz — $4.99",
      titleEs: "Crema Lala, 24 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala crema mexicana, 24 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema mexicana Lala, 24 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "lalauht", storeId: "vallarta", price: 3.39, was: null,
      type: "shelf", dealType: "weekly",
      title: "Lala UHT Milk, 2% Lactose Free or Whole, 33.8 oz — $3.39",
      titleEs: "Leche Lala UHT, 33.8 oz — $3.39",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Lala UHT milk, 2% lactose free or whole, 33.8 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Leche Lala UHT, 2% sin lactosa o entera, 33.8 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "persiancukesvall", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Persian Cucumbers — $0.99/lb",
      titleEs: "Pepinos persas — $0.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Persian cucumbers, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pepinos persas, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "jicama", storeId: "vallarta", price: 0.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Whole Jicama — $0.99/lb",
      titleEs: "Jícama — $0.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh whole jicama, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Jícama entera, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "squashcastilla", storeId: "vallarta", price: 0.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Whole or Cut Castilla Squash — $0.50/lb (2 lbs $1.00)",
      titleEs: "Calabaza castilla — $0.50/lb (2 lb $1.00)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Whole or cut Castilla squash, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Calabaza castilla entera o en trozos, por libra. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mintbasil", storeId: "vallarta", price: 0.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mint or Basil — $0.79 each",
      titleEs: "Menta o albahaca — $0.79 c/u",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mint or basil, bunch. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Menta o albahaca, manojo. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "greencabbage", storeId: "vallarta", price: 0.89, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Green Cabbage — $0.89/lb",
      titleEs: "Repollo verde — $0.89/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh green cabbage, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Repollo verde, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "yuca", storeId: "vallarta", price: 1.29, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Yuca Root — $1.29/lb",
      titleEs: "Yuca — $1.29/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh yuca root, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Raíz de yuca, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "bolthouse", storeId: "vallarta", price: 1.5, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bolthouse Soup N' Stewin' Carrot, 12 oz bag — $1.50 each (2/$3)",
      titleEs: "Zanahorias Bolthouse, 12 oz — $1.50 c/u (2/$3)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bolthouse Soup N' Stewin' carrot, 12 oz bag. (Soup carrots — not the baby carrots on the price list.) Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Zanahorias Bolthouse, bolsa de 12 oz. (Zanahorias para sopa, no las baby de la lista.) Termina el 8 de dic.",
      qty: "Buy 2 for $3", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fujiapples", storeId: "vallarta", price: 1.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fuji or Red Delicious Apples — $1.49/lb",
      titleEs: "Manzanas Fuji o Red Delicious — $1.49/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fuji or Red Delicious apples, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Manzanas Fuji o Red Delicious, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "englishpeas", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "English Pea (BULK) — $2.99/lb",
      titleEs: "Chícharos — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. English pea, bulk, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chícharos a granel, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "dutchpotatoes", storeId: "vallarta", price: 3, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dutch Yellow & Dutch Red Baby Potatoes, 24 oz bag — $3.00 each (2/$6)",
      titleEs: "Papas baby, 24 oz — $3.00 c/u (2/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Dutch yellow & Dutch red baby potatoes, 24 oz bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Papas baby amarillas y rojas, bolsa de 24 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "littleleaf", storeId: "vallarta", price: 3, was: null,
      type: "shelf", dealType: "weekly",
      title: "Little Leaf Greens, 4 oz clamshell — $3.00 each (2/$6)",
      titleEs: "Little Leaf Greens, 4 oz — $3.00 c/u (2/$6)",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Little Leaf greens, assorted varieties, 4 oz clamshell. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Little Leaf Greens, variedades, 4 oz. Termina el 8 de dic.",
      qty: "Buy 2 for $6", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "avocadominis", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Avocado Minis, 6 count bag — $4.99",
      titleEs: "Aguacates mini, 6 pzas — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Avocado minis, 6 count bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Aguacates mini, bolsa de 6 pzas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "drychile", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Dry California Chile (BULK) — $4.99/lb",
      titleEs: "Chile california seco — $4.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Dry California chile, bulk, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Chile california seco a granel, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "flanken", storeId: "vallarta", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Beef Flanken Ribs — $7.99/lb",
      titleEs: "Costillas flanken — $7.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Beef flanken ribs, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Costillas flanken de res, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "eyeround", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Choice Beef Eye Round Steak or Roast — $6.99/lb",
      titleEs: "Bistec de res eye round — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Choice beef eye round steak or roast, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Bistec o asado de res eye round, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "tbone", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Thick Cut T-Bone or Porterhouse Steak — $6.99/lb",
      titleEs: "T-Bone o porterhouse — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Thick cut T-bone or porterhouse steak, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Bistec T-Bone o porterhouse, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "porkribs", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Pork Spare Ribs — $3.99/lb",
      titleEs: "Costillas de puerco — $3.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh pork spare ribs, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Costillas de puerco, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "shortribs", storeId: "vallarta", price: 10.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "USDA Choice Beef Short Ribs — $10.99/lb",
      titleEs: "Costillas cortas de res — $10.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. USDA Choice beef short ribs, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Costillas cortas de res, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "u15shrimp", storeId: "vallarta", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "U-15 Extra Large Shrimp — $8.99/lb",
      titleEs: "Camarón extra grande U-15 — $8.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. U-15 extra large shrimp, previously frozen, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Camarón extra grande U-15, previamente congelado, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "catfishnug", storeId: "vallarta", price: 3.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Catfish Nuggets — $3.49/lb",
      titleEs: "Nuggets de bagre — $3.49/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Catfish nuggets, previously frozen, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Nuggets de bagre, previamente congelados, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "headonshrimp", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Head on Shrimp, 36/40 ct — $5.99/lb (2 lb bag $11.98)",
      titleEs: "Camarón con cabeza, 36/40 — $5.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Head on shrimp, 36/40 count, per lb. Also available in 2 lb bag, $11.98. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Camarón con cabeza, 36/40, por libra. También bolsa de 2 lb, $11.98. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cookedshrimp", storeId: "vallarta", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Large Cooked Shrimp, 21/25 ct — $8.99/lb",
      titleEs: "Camarón cocido grande, 21/25 — $8.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Large cooked shrimp, 21/25 count, previously frozen, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Camarón cocido grande, 21/25, previamente congelado, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "octopus", storeId: "vallarta", price: 6.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Wild Mayan Octopus — $6.99/lb",
      titleEs: "Pulpo maya — $6.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Wild Mayan octopus, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Pulpo maya silvestre, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pdshrimp", storeId: "vallarta", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Peeled and Deveined Shrimp, 26/30 ct — $8.99/lb (2 lb bag $17.98)",
      titleEs: "Camarón pelado, 26/30 — $8.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Peeled and deveined shrimp, 26/30 count, per lb. Also available in 2 lb bag, $17.98. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Camarón pelado y desvenado, 26/30, por libra. También bolsa de 2 lb, $17.98. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "elmontereyvall", storeId: "vallarta", price: 5.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "El Monterey Burritos, 30–32 oz — $5.69",
      titleEs: "Burritos El Monterey, 30–32 oz — $5.69",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. El Monterey burritos, selected varieties, 30–32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Burritos El Monterey, variedades selectas, 30–32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "fosterwings", storeId: "vallarta", price: 8.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Foster Farms Take Out Crispy Chicken Wings, 16 oz — $8.99",
      titleEs: "Alitas Foster Farms, 16 oz — $8.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Foster Farms take out crispy chicken wings, Buffalo or sweet chipotle, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Alitas Foster Farms, Buffalo o chipotle dulce, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "barmsausage", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bar-M Sausage Links, 32 oz — $4.99",
      titleEs: "Salchichas Bar-M, 32 oz — $4.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Bar-M sausage links, hot, mild, Louisiana, chipotle, Sriracha or applewood with bacon, 32 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Salchichas Bar-M, 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sunnyvalley", storeId: "vallarta", price: 16.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sunny Valley Hickory Smoked Bacon, 40 oz — $16.99",
      titleEs: "Tocino Sunny Valley, 40 oz — $16.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Sunny Valley hickory smoked bacon, 40 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Tocino ahumado Sunny Valley, 40 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "casero", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Casero Cheese — $4.99/lb",
      titleEs: "Queso casero — $4.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Casero cheese, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso casero, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cremoso", storeId: "vallarta", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Cremoso Cheese — $4.99/lb",
      titleEs: "Queso cremoso — $4.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Cremoso cheese, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso cremoso, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cotija", storeId: "vallarta", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Mexican Cotija Cheese — $7.99/lb",
      titleEs: "Queso cotija — $7.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh Mexican cotija cheese, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso cotija mexicano, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "panela", storeId: "vallarta", price: 6.49, was: null,
      type: "shelf", dealType: "weekly",
      title: "Fresh Panela Cheese — $6.49/lb",
      titleEs: "Queso panela — $6.49/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Fresh panela cheese, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso panela, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "mexicancream", storeId: "vallarta", price: 3.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Mexican Cream, 16 oz — $3.99",
      titleEs: "Crema mexicana, 16 oz — $3.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Mexican cream, 16 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema mexicana, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "oaxacrema", storeId: "vallarta", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Oaxaqueña Mexican Crema — $2.99/lb",
      titleEs: "Crema oaxaqueña — $2.99/lb",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Oaxaqueña Mexican crema, per lb. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Crema oaxaqueña, por libra. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "quesofresco16", storeId: "vallarta", price: 5.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Queso Fresco / Cremoso, 16 oz tray — $5.99",
      titleEs: "Queso fresco, 16 oz — $5.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Queso fresco / cremoso, 16 oz tray. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso fresco / cremoso, 16 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "oaxacacotija", storeId: "vallarta", price: 7.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Oaxaca or Cotija Cheese, 15 oz tray — $7.99",
      titleEs: "Queso Oaxaca o cotija, 15 oz — $7.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Oaxaca or cotija cheese, 15 oz tray. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso Oaxaca o cotija, 15 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "quesadilla32", storeId: "vallarta", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Quesadilla Shredded Cheese, 32 oz bag — $9.99",
      titleEs: "Queso rallado para quesadilla, 32 oz — $9.99",
      terms: "Vallarta Supermarkets weekly ad, Dec 2–8. Quesadilla shredded cheese, 32 oz bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vallarta Supermarkets, 2–8 de dic. Queso rallado para quesadilla, bolsa de 32 oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "wings", storeId: "foodsco", price: 1.99, was: 3.99,
      type: "shelf", dealType: "weekly",
      title: "Chicken wings — $1.99/lb (was $3.99/lb)",
      titleEs: "Alitas de pollo — $1.99/lb (antes $3.99/lb)",
      terms: "Foods Co (Kroger) sale. Sanderson Farms chicken wings, per lb. Ends Dec 8.",
      termsEs: "Oferta de Foods Co (Kroger). Alitas de pollo Sanderson Farms, por libra. Termina el 8 de dic..",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "doritos", storeId: "foodsco", price: 6.49, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Doritos Nacho Cheese, party size — $6.49 (was $6.99)",
      titleEs: "Doritos Nacho Cheese, tamaño fiesta — $6.49 (antes $6.99)",
      terms: "Foods Co (Kroger) sale. Doritos Nacho Cheese, party size 14.5 oz. Ends Dec 8.",
      termsEs: "Oferta de Foods Co (Kroger). Doritos Nacho Cheese, tamaño fiesta 14.5 oz. Termina el 8 de dic..",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "funyuns", storeId: "foodsco", price: 6.49, was: 6.99,
      type: "shelf", dealType: "weekly",
      title: "Funyuns, party size — $6.49 (was $6.99)",
      titleEs: "Funyuns, tamaño fiesta — $6.49 (antes $6.99)",
      terms: "Foods Co (Kroger) sale. Funyuns, party size 8.25 oz. Ends Jan 5.",
      termsEs: "Oferta de Foods Co (Kroger). Funyuns, tamaño fiesta 8.25 oz. Termina el 5 de ene..",
      qty: "No limit shown", expires: "2027-01-05T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "rice", storeId: "foodsco", price: 9.49, was: 10.49,
      type: "shelf", dealType: "weekly",
      title: "Ben's Original white rice, 5 lb — $9.49 (was $10.49)",
      titleEs: "Arroz blanco Ben's Original, 5 lb — $9.49 (antes $10.49)",
      terms: "Foods Co (Kroger) sale. Ben's Original long grain white rice, 5 lb bag. Ends Dec 16.",
      termsEs: "Oferta de Foods Co (Kroger). Arroz blanco de grano largo Ben's Original, bolsa de 5 lb. Termina el 16 de dic..",
      qty: "No limit shown", expires: "2026-12-16T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "spaghetti", storeId: "foodsco", price: 1, was: 1.33,
      type: "shelf", dealType: "weekly",
      title: "Kroger spaghetti, 1 lb — $1.00 (was $1.33)",
      titleEs: "Espagueti Kroger, 1 lb — $1.00 (antes $1.33)",
      terms: "Foods Co (Kroger) sale. Kroger spaghetti, 16 oz box. Ends Jan 5.",
      termsEs: "Oferta de Foods Co (Kroger). Espagueti Kroger, caja de 16 oz. Termina el 5 de ene..",
      qty: "No limit shown", expires: "2027-01-05T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "blackbeans", storeId: "foodsco", price: 1.25, was: 1.49,
      type: "shelf", dealType: "weekly",
      title: "Bush's black beans, 15 oz — $1.25 (was $1.49)",
      titleEs: "Frijoles negros Bush's, 15 oz — $1.25 (antes $1.49)",
      terms: "Foods Co (Kroger) sale. Bush's black beans, 15 oz can. Ends Feb 2.",
      termsEs: "Oferta de Foods Co (Kroger). Frijoles negros Bush's, lata de 15 oz. Termina el 2 de feb..",
      qty: "No limit shown", expires: "2027-02-02T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sugar", storeId: "foodsco", price: 3.49, was: 3.79,
      type: "shelf", dealType: "weekly",
      title: "Kroger sugar, 4 lb — $3.49 (was $3.79)",
      titleEs: "Azúcar Kroger, 4 lb — $3.49 (antes $3.79)",
      terms: "Foods Co (Kroger) sale. Kroger pure cane granulated sugar, 4 lb bag. Ends Jan 5.",
      termsEs: "Oferta de Foods Co (Kroger). Azúcar granulada de caña Kroger, bolsa de 4 lb. Termina el 5 de ene..",
      qty: "No limit shown", expires: "2027-01-05T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "flour", storeId: "foodsco", price: 2, was: 2.59,
      type: "shelf", dealType: "weekly",
      title: "Kroger flour, 5 lb — $2.00 (was $2.59)",
      titleEs: "Harina Kroger, 5 lb — $2.00 (antes $2.59)",
      terms: "Foods Co (Kroger) sale. Kroger bleached all purpose flour, 5 lb bag. Ends Dec 15.",
      termsEs: "Oferta de Foods Co (Kroger). Harina todo uso Kroger, bolsa de 5 lb. Termina el 15 de dic..",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "saladkits", storeId: "foodsco", price: 3.67, was: 4.39,
      type: "shelf", dealType: "weekly",
      title: "Taylor Farms Caesar chopped salad kit — $3.67 (was $4.39)",
      titleEs: "Kit de ensalada César Taylor Farms — $3.67 (antes $4.39)",
      terms: "Foods Co (Kroger) sale. Taylor Farms Caesar chopped salad kit, 11.15 oz. Ends Dec 15.",
      termsEs: "Oferta de Foods Co (Kroger). Kit de ensalada César Taylor Farms, 11.15 oz. Termina el 15 de dic..",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "carrots", storeId: "albertsons", price: 0.99, was: 3.99,
      type: "member", dealType: "weekly",
      title: "Baby carrots, 1 lb — 99¢ (Member Price)",
      titleEs: "Zanahorias baby, 1 lb — 99¢ (Precio para miembros)",
      terms: "Member price. Signature SELECT baby carrots, 1 lb $0.99; shelf $3.99. Ends Dec 8.",
      termsEs: "Precio para miembros. Zanahorias baby Signature SELECT, 1 lb $0.99; precio regular $3.99. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "oj", storeId: "albertsons", price: 4.29, was: 5.29,
      type: "member", dealType: "weekly",
      title: "Orange juice, 52 oz — $4.29 (Member Price)",
      titleEs: "Jugo de naranja, 52 oz — $4.29 (Precio para miembros)",
      terms: "Member price. Signature SELECT No Pulp orange juice, 52 oz $4.29; shelf $5.29. Ends Dec 8.",
      termsEs: "Precio para miembros. Jugo de naranja Signature SELECT sin pulpa, 52 oz $4.29; precio regular $5.29. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "potatoes", storeId: "albertsons", price: 0.60, was: 0.80,
      type: "member", dealType: "weekly",
      title: "Russet potatoes, 5 lb bag — $2.99 Member Price",
      titleEs: "Papas russet, bolsa de 5 lb — $2.99 precio para miembros",
      terms: "Member price. 5 lb bag $2.99 ($0.60/lb); shelf $3.99. Ends Dec 15.",
      termsEs: "Precio para miembros. Bolsa de 5 lb $2.99 ($0.60/lb); precio regular $3.99. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sugar", storeId: "albertsons", price: 2.99, was: 5.39,
      type: "member", dealType: "weekly",
      title: "Sugar, 4 lb — $2.99 (Member Price)",
      titleEs: "Azúcar, 4 lb — $2.99 (Precio para miembros)",
      terms: "Member price. Signature SELECT granulated sugar, 4 lb $2.99; shelf $5.39. Ends Dec 8.",
      termsEs: "Precio para miembros. Azúcar granulada Signature SELECT, 4 lb $2.99; precio regular $5.39. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "blueberries5fri", storeId: "albertsons", price: 5.00, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Blueberries, 18 oz — $5.00",
      titleEs: "Viernes de $5: Arándanos, 18 oz — $5.00",
      terms: "Member Price. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sushi5fri", storeId: "albertsons", price: 5.00, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Fresh sushi — $5.00",
      titleEs: "Viernes de $5: Sushi fresco — $5.00",
      terms: "Member Price. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "brownies5fri", storeId: "albertsons", price: 5.00, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Gourmet brownies 4 ct or jumbo cookies 6 ct — $5.00",
      titleEs: "Viernes de $5: Brownies gourmet 4 pzas. o galletas jumbo 6 pzas. — $5.00",
      terms: "Member Price. Gourmet brownies 4 ct or jumbo cookies 6 ct. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. Brownies gourmet 4 pzas. o galletas jumbo 6 pzas. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "grapes5fri", storeId: "albertsons", price: 1.67, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Green or red seedless grapes, 3 lb — $5.00 ($1.67/lb)",
      titleEs: "Viernes de $5: Uvas sin semilla verdes o rojas, 3 lb — $5.00 ($1.67/lb)",
      terms: "Member Price. 3 lb for $5.00. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. 3 lb por $5.00. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "Buy 3 for $5",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "kingsford5fri", storeId: "albertsons", price: 5.00, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Kingsford BBQ entrées, Tyson breaded chicken or Cooked Perfect meatballs — $5.00",
      titleEs: "Viernes de $5: Entradas BBQ Kingsford, pollo empanizado Tyson o albóndigas Cooked Perfect — $5.00",
      terms: "Member Price. Kingsford BBQ entrées 16 oz, Tyson breaded chicken 22–30 oz or Cooked Perfect meatballs 18–28 oz. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. Entradas BBQ Kingsford 16 oz, pollo empanizado Tyson 22–30 oz o albóndigas Cooked Perfect 18–28 oz. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pfcookies5fri", storeId: "albertsons", price: 2.50, was: 5.49,
      type: "member", dealType: "daily",
      title: "$5 Friday: Pepperidge Farm cookies, Miss Vickie's, Ruffles or Rold Gold — 2 for $5 ($2.50 ea)",
      titleEs: "Viernes de $5: Galletas Pepperidge Farm, Miss Vickie's, Ruffles o Rold Gold — 2 por $5 ($2.50 c/u)",
      terms: "Member Price when you buy 2. Single Member Price up to $5.49. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros al comprar 2. Precio para miembros por unidad hasta $5.49. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "pepsi5fri", storeId: "albertsons", price: 5.00, was: 9.99,
      type: "member", dealType: "daily",
      title: "$5 Friday: Pepsi 10-pack, InnovAsian, Hershey's Cake Bites or Nestlé Novelties — $5.00 ea (buy 2)",
      titleEs: "Viernes de $5: Pepsi paquete de 10, InnovAsian, Hershey's Cake Bites o Novedades Nestlé — $5.00 c/u (compra 2)",
      terms: "Member Price when you buy 2. Single Member Price up to $9.99. Pepsi, 7 Up or Dr Pepper 10-pack 7.5 oz cans +CRV, InnovAsian Cuisine 16–18 oz, Hershey's Cake Bites 7.2 oz or Nestlé Novelties 7–20 ct. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros al comprar 2. Precio para miembros por unidad hasta $9.99. Pepsi, 7 Up o Dr Pepper paquete de 10 latas de 7.5 oz +CRV, InnovAsian Cuisine 16–18 oz, Hershey's Cake Bites 7.2 oz o Novedades Nestlé 7–20 pzas. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "Buy 2",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "rana5fri", storeId: "albertsons", price: 5.00, was: null,
      type: "member", dealType: "daily",
      title: "$5 Friday: Rana family-size filled pasta or sauce — $5.00",
      titleEs: "Viernes de $5: Pasta rellena o salsa Rana tamaño familiar — $5.00",
      terms: "Member Price. Rana family-size filled pasta or sauce, 12.5–20 oz. $5 Friday deal — Friday Dec 4 only.",
      termsEs: "Precio para miembros. Pasta rellena o salsa Rana tamaño familiar, 12.5–20 oz. Oferta de Viernes de $5 — solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-04T00:00:00-08:00", expires: "2026-12-04T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "cosmiccrisp", storeId: "albertsons", price: 2.39, was: null,
      type: "member", dealType: "monthly",
      title: "Cosmic Crisp apples — $2.39/lb (Savings Lock)",
      titleEs: "Manzanas Cosmic Crisp — $2.39/lb (Savings Lock)",
      terms: "Member Price. Savings Lock price through Jan 5, 2027.",
      termsEs: "Precio para miembros. Precio Savings Lock hasta el 5 de ene. de 2027.",
      qty: "No limit shown", expires: "2027-01-05T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "huntstomatoes", storeId: "albertsons", price: 2.99, was: null,
      type: "member", dealType: "monthly",
      title: "Hunt's Tomatoes, 28 oz — $2.99 (Savings Lock)",
      titleEs: "Tomates Hunt's, 28 oz — $2.99 (Savings Lock)",
      terms: "Member Price. Savings Lock price through Jan 5, 2027.",
      termsEs: "Precio para miembros. Precio Savings Lock hasta el 5 de ene. de 2027.",
      qty: "No limit shown", expires: "2027-01-05T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sigcoffee", storeId: "albertsons", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Coffee, 12 ct pods — $4.99 (Savings Lock)",
      titleEs: "Café Signature SELECT, 12 cápsulas — $4.99 (Savings Lock)",
      terms: "Member Price. Savings Lock price through Jan 5, 2027.",
      termsEs: "Precio para miembros. Precio Savings Lock hasta el 5 de ene. de 2027.",
      qty: "No limit shown", expires: "2027-01-05T23:59:00-08:00", verified: "2026-12-02"
    },
    {
      itemId: "sigbread", storeId: "albertsons", price: 3.29, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Variety Bread, 24 oz — $3.29 (Savings Lock)",
      titleEs: "Pan variado Signature SELECT, 24 oz — $3.29 (Savings Lock)",
      terms: "Member Price. Savings Lock price through Jan 5, 2027.",
      termsEs: "Precio para miembros. Precio Savings Lock hasta el 5 de ene. de 2027.",
      qty: "No limit shown", expires: "2027-01-05T23:59:00-08:00", verified: "2026-12-02"
    },
  ]
};

if (typeof module !== "undefined") module.exports = GPW;
