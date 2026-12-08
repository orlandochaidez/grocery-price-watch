// Grocery Price Watch — California zones (Vons Fresno, Safeway SF /
// Sacramento / Stockton), weekly ads Dec 2–8, 2026.
// Merged from Hank's CSVs by hidden_files/california/merge-ca-dec2.py.
// Loads AFTER data.js: items are GPW_BAKERSFIELD.items by reference.
// Stockton is its own zone (not folded into Sacramento): its ad differs
// on Fuji/Gala apples ($0.99/lb vs $1.49) and Lean Cuisine ($2.50 vs $2.99).

// California Fresno, CA — Vons weekly ad Dec 2–8, 2026 (Hank CSV, merged 2026-12-02).
// Anchor: Vons, 5638 E Kings Canyon Rd, Fresno. One store; items by reference to GPW_BAKERSFIELD.items.
const GPW_CA_FRESNO = {
  meta: {
    city: "Fresno, CA",
    kicker: "FRESNO, CALIFORNIA",
    updated: "2026-12-02",
    updatedLabel: "Vons weekly ad Dec 2–8, 2026 — 57 list-item prices + 109 extra food deals, verified Dec 2. Weekly-ad prices at this one anchor store; shelf prices checked Dec 2.",
    updatedLabelEs: "Anuncio semanal de Vons 2–8 de dic. de 2026 — 57 precios de artículos de la lista + 109 ofertas extra de comida, verificados el 2 de dic. Precios del anuncio semanal en esta única tienda ancla; precios de estante verificados el 2 de dic.",
    adRollover: "2026-12-08T20:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — VONS AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE VONS",
    clockSub: "Current ad: Dec 2 – Dec 8, 2026. Prices in your cart can go UP Tuesday evening — check out before then.",
    clockSubEs: "Anuncio actual: 2 – 8 de dic. de 2026. Los precios en tu carrito pueden SUBIR el martes por la noche — paga antes de eso.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant price, tap any card for details. Table view has the 1 anchor store. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio en grande, toca cualquier tarjeta para ver los detalles. La vista de tabla tiene la única tienda ancla. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Vons Fresno is 5638 E Kings Canyon Rd, Fresno — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Vons Fresno está en 5638 E Kings Canyon Rd, Fresno — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "vonsfresno", name: "Vons", address: "5638 E Kings Canyon Rd, Fresno", lat: 36.73445, lng: -119.69843, source: "vons.com/weeklyad", cycle: "Wed–Tue", member: false },
  ],

  // Same 151 items as Bakersfield — shared by reference, not duplicated.
  items: GPW_BAKERSFIELD.items,

  prices: {
    eggs12: { vonsfresno: { p: 1.79, t: "shelf", v: "2026-12-02", note: "Lucerne Farms Eggs Large Cage Free, 12 ct" } },
    eggs18: { vonsfresno: { p: 2.69, t: "shelf", v: "2026-12-02", note: "Lucerne Cage Free Eggs, 18-ct. Large, Grade AA — Vons weekly ad, Dec 2–8" } },
    milkhalf: { vonsfresno: { p: 2.69, t: "member", v: "2026-12-02", note: "Lucerne Milk Half Gallon; shelf $2.99" } },
    musclemilk: { vonsfresno: { p: 11.99, t: "member", v: "2026-12-02", note: "Muscle Milk 26g Chocolate Protein Shake, 4-11 fl oz; shelf $12.99" } },
    coke: { vonsfresno: { p: 6.99, t: "member", v: "2026-12-02", note: "Coca-Cola Classic 6-16.9 fl oz; shelf $7.99" } },
    benjerrys: { vonsfresno: { p: 3.99, t: "member", v: "2026-12-02", note: "Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5/qt — Vons weekly ad, Dec 2–8" } },
    uncrust4: { vonsfresno: { p: 4.99, t: "member", v: "2026-12-02", note: "Smucker's Uncrustables PB & Strawberry, 4 ct; shelf $5.49" } },
    uncrust8: { vonsfresno: { p: 10.99, t: "member", v: "2026-12-02", note: "Smucker's Uncrustables Bright-Eyed Berry Morning Protein, PB & Strawberry, 8 ct; shelf $12.99" } },
    oil: { vonsfresno: { p: 4.99, t: "member", v: "2026-12-02", note: "Signature Select Vegetable Oil, 48 fl oz; shelf $6.99" } },
    bustelo: { vonsfresno: { p: 4.99, t: "member", v: "2026-12-02", note: "Cafe Bustelo Espresso Style Dark Roast Ground Coffee, 10 oz brick; shelf $8.99" } },
    cheddar: { vonsfresno: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Finely Shredded Sharp Cheddar, 8 oz; shelf $4.49" } },
    tortflour: { vonsfresno: { p: 6.29, t: "shelf", v: "2026-12-02", size: "Mission 20 ct", note: "Mission Super Soft Flour Tortillas Soft Taco Size, 20 ct" } },
    tortcorn: { vonsfresno: { p: 2.49, t: "shelf", v: "2026-12-02", size: "La Banderita 18 ct", note: "La Banderita Corn Tortillas, 18 ct" } },
    doritos: { vonsfresno: { p: 5.99, t: "member", v: "2026-12-02", note: "Doritos Nacho Cheese Party Size, 14.5 oz; shelf $7.29" } },
    cookspray: { vonsfresno: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT Cooking Spray, 6 oz; PAM $5.99" } },
    bananas: { vonsfresno: { p: 0.59, t: "shelf", v: "2026-12-02", note: "Bananas — Vons weekly ad, Dec 2–8" } },
    onions: { vonsfresno: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Yellow Onion, per lb; approx $1.49 each" } },
    potatoes: { vonsfresno: { p: 0.6, t: "member", v: "2026-12-02", note: "5 lb bag $2.99 — Vons weekly ad, Dec 2–8" } },
    lettuce: { vonsfresno: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Iceberg Lettuce, 1 head" } },
    avocados: { vonsfresno: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper — Vons weekly ad, Dec 2–8" } },
    peppers: { vonsfresno: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper — Vons weekly ad, Dec 2–8" } },
    garlic: { vonsfresno: { p: 0.5, t: "member", v: "2026-12-02", note: "Garlic or Shallot — Vons weekly ad, Dec 2–8" } },
    lemons: { vonsfresno: { p: 1, t: "member", v: "2026-12-02", note: "Lemon — Vons weekly ad, Dec 2–8" } },
    limes: { vonsfresno: { p: 0.5, t: "member", v: "2026-12-02", note: "Lime — Vons weekly ad, Dec 2–8" } },
    celery: { vonsfresno: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Celery, 1 bunch" } },
    zucchini: { vonsfresno: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Green Zucchini Squash, per lb; approx $1.20 each" } },
    mushrooms: { vonsfresno: { p: 4.49, t: "shelf", v: "2026-12-02", note: "Signature Select White Whole Mushrooms, 8 oz; sliced same price" } },
    cabbage: { vonsfresno: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Green Cabbage, per lb; approx $1.98 each" } },
    cucumbers: { vonsfresno: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper — Vons weekly ad, Dec 2–8" } },
    oranges: { vonsfresno: { p: 1.69, t: "member", v: "2026-12-02", note: "Large Navel Oranges — Vons weekly ad, Dec 2–8" } },
    apples: { vonsfresno: { p: 0.99, t: "member", v: "2026-12-02", note: "Fuji or Gala Apples — Vons weekly ad, Dec 2–8" } },
    grapes: { vonsfresno: { p: 2.49, t: "member", v: "2026-12-02", note: "Autumn Crisp Green, Red or Black Seedless Grapes — Vons weekly ad, Dec 2–8" } },
    chicken: { vonsfresno: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Vons weekly ad, Dec 2–8" } },
    groundbeef: { vonsfresno: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lbs. or more — Vons weekly ad, Dec 2–8" } },
    thighs: { vonsfresno: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Vons weekly ad, Dec 2–8" } },
    porkchops: { vonsfresno: { p: 12.49, t: "shelf", v: "2026-12-02", note: "Pork Top Loin Chops Boneless Thin Cut, 1 lb" } },
    bacon: { vonsfresno: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT thick cut bacon, 3-lb package $15 — Vons weekly ad, Dec 2–8" } },
    turkey: { vonsfresno: { p: 5, t: "clip", v: "2026-12-02", note: "Signature Select 85/15 Ground Turkey, 16 oz; shelf $6.49; clip $5.00 each when you buy 4" } },
    wings: { vonsfresno: { p: 7.99, t: "shelf", v: "2026-12-02", note: "Foster Farms Free Range Party Chicken Wings, per lb; pack approx $9.99" } },
    wholechicken: { vonsfresno: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Foster Farms Fresh & Natural Whole Chicken, per lb; pack approx $14.94" } },
    rotisserie: { vonsfresno: { p: 9.99, t: "shelf", v: "2026-12-02", note: "Signature CAFE Traditional Whole Rotisserie Chicken; $5 off Pepsi & rotisserie bundle coupon available" } },
    stewmeat: { vonsfresno: { p: 8.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Stew Meat, 1.5 lb pack $13.49; was $20.99" } },
    deliham: { vonsfresno: { p: 12.99, t: "member", v: "2026-12-02", note: "Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham — Vons weekly ad, Dec 2–8" } },
    groundpork: { vonsfresno: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT 90% Lean Ground Pork, 16 oz" } },
    chickentenders: { vonsfresno: { p: 5, t: "member", v: "2026-12-02", note: "Chicken Tenders, Tater Kegs, BBQ Rib Tips — Vons weekly ad, Dec 2–8" } },
    milkgal: { vonsfresno: { p: 3.79, t: "shelf", v: "2026-12-02", note: "Lucerne Whole Milk — Vons weekly ad, Dec 2–8" } },
    butter: { vonsfresno: { p: 3.99, t: "clip", v: "2026-12-02", note: "Lucerne Butter Quarters, 16-oz. Selected varieties — Vons weekly ad, Dec 2–8" } },
    slicedcheese: { vonsfresno: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Slices Sharp Cheddar, 8 oz; shelf $4.49" } },
    creamcheese: { vonsfresno: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cream Cheese, 8 oz" } },
    sourcream: { vonsfresno: { p: 3.49, t: "member", v: "2026-12-02", note: "Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties — Vons weekly ad, Dec 2–8" } },
    cottagecheese: { vonsfresno: { p: 4.49, t: "shelf", v: "2026-12-02", note: "Knudsen Cottage Cheese Fat Free, 16 oz" } },
    yogurt: { vonsfresno: { p: 5.49, t: "member", v: "2026-12-02", note: "Mountain High Yogurt Plain, 32 oz; shelf $5.99" } },
    halfhalf: { vonsfresno: { p: 7.49, t: "member", v: "2026-12-02", note: "Horizon Organic Half & Half, 1 qt; shelf $7.99" } },
    frozenpizza: { vonsfresno: { p: 4.99, t: "clip", v: "2026-12-02", note: "DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz — Vons weekly ad, Dec 2–8" } },
    salmon: { vonsfresno: { p: 3.43, t: "member", v: "2026-12-02", note: "Fresh Atlantic salmon whole fillet $10.99/lb — 5 oz portion — Vons weekly ad, Dec 2–8" } },
    shrimp: { vonsfresno: { p: 4.99, t: "member", v: "2026-12-02", note: "Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen — Vons weekly ad, Dec 2–8" } },
    saladkits: { vonsfresno: { p: 3.99, t: "member", v: "2026-12-02", note: "Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz — Vons weekly ad, Dec 2–8" } },
  },

  deals: [
    {
      itemId: "eggs18", storeId: "vonsfresno", price: 2.69, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 18 ct — $2.69",
      titleEs: "Huevos, 18 uds. — $2.69",
      terms: "Vons weekly ad, Dec 2–8. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "benjerrys", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ben & Jerry's, Half Baked pint — $3.99 each",
      titleEs: "Ben & Jerry's, Half Baked, pinta — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5/qt. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5/qt. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "bananas", storeId: "vonsfresno", price: 0.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 59¢/lb",
      titleEs: "Plátanos — 59¢/lb",
      terms: "Vons weekly ad, Dec 2–8. Bananas. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Bananas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "potatoes", storeId: "vonsfresno", price: 0.6, was: null,
      type: "member", dealType: "weekly",
      title: "Russet potatoes — 60¢/lb",
      titleEs: "Papas russet — 60¢/lb",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Russet Potatoes, 5-lb. bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Russet Potatoes, 5-lb. bag. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "avocados", storeId: "vonsfresno", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Avocados — $1 each",
      titleEs: "Aguacates — $1 each",
      terms: "Vons weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "peppers", storeId: "vonsfresno", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Bell peppers — $1 each",
      titleEs: "Pimientos morrones — $1 each",
      terms: "Vons weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "garlic", storeId: "vonsfresno", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Garlic — 50¢ each",
      titleEs: "Ajo — 50¢ each",
      terms: "Vons weekly ad, Dec 2–8. Garlic or Shallot. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Garlic or Shallot. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "lemons", storeId: "vonsfresno", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Lemons — $1 each",
      titleEs: "Limones — $1 each",
      terms: "Vons weekly ad, Dec 2–8. Lemon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lemon. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "limes", storeId: "vonsfresno", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Limes — 50¢ each",
      titleEs: "Limas — 50¢ each",
      terms: "Vons weekly ad, Dec 2–8. Lime. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lime. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "cucumbers", storeId: "vonsfresno", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Cucumbers — $1 each",
      titleEs: "Pepinos — $1 each",
      terms: "Vons weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "oranges", storeId: "vonsfresno", price: 1.69, was: null,
      type: "member", dealType: "weekly",
      title: "Navel oranges — $1.69/lb",
      titleEs: "Naranjas — $1.69/lb",
      terms: "Vons weekly ad, Dec 2–8. Large Navel Oranges. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Large Navel Oranges. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "apples", storeId: "vonsfresno", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gala apples — 99¢/lb",
      titleEs: "Manzanas Gala — 99¢/lb",
      terms: "Vons weekly ad, Dec 2–8. Fuji or Gala Apples. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fuji or Gala Apples. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "grapes", storeId: "vonsfresno", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Grapes — $2.49/lb",
      titleEs: "Uvas — $2.49/lb",
      terms: "Vons weekly ad, Dec 2–8. Autumn Crisp Green, Red or Black Seedless Grapes. Limit 4 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Autumn Crisp Green, Red or Black Seedless Grapes. Límite de 4 lb. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "chicken", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken breast — $2.99/lb",
      titleEs: "Pechuga de pollo — $2.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "groundbeef", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ground beef, 80/20 — $5/lb",
      titleEs: "Carne molida de res, 80/20 — $5/lb",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lbs. or more. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lbs. or more. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "thighs", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken thighs / drumsticks — $2.99/lb",
      titleEs: "Muslos de pollo / piernitas — $2.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "bacon", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Bacon — $5 each",
      titleEs: "Tocino — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Thick Cut Bacon. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Thick Cut Bacon. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "deliham", storeId: "vonsfresno", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sliced deli ham — $12.99/lb",
      titleEs: "Jamón rebanado — $12.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "chickentenders", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Chicken tenders — $5/lb",
      titleEs: "Tiras de pollo — $5/lb",
      terms: "Vons weekly ad, Dec 2–8. Chicken Tenders, Tater Kegs, BBQ Rib Tips. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Chicken Tenders, Tater Kegs, BBQ Rib Tips. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "milkgal", storeId: "vonsfresno", price: 3.79, was: null,
      type: "shelf", dealType: "weekly",
      title: "Milk, whole, gallon — $3.79",
      titleEs: "Leche entera, galón — $3.79",
      terms: "Vons weekly ad, Dec 2–8. Lucerne Whole Milk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lucerne Whole Milk. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "butter", storeId: "vonsfresno", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Butter — $3.99 each",
      titleEs: "Mantequilla — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Lucerne Butter Quarters, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lucerne Butter Quarters, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "sourcream", storeId: "vonsfresno", price: 3.49, was: null,
      type: "member", dealType: "monthly",
      title: "Sour cream — $3.49",
      titleEs: "Crema agria — $3.49",
      terms: "Vons weekly ad, Dec 2–8. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "frozenpizza", storeId: "vonsfresno", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Frozen pizza — $4.99 each",
      titleEs: "Pizza congelada — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "salmon", storeId: "vonsfresno", price: 3.43, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion — $3.43 each",
      titleEs: "Porción de salmón fresco del Atlántico — $3.43 each",
      terms: "Vons weekly ad, Dec 2–8. Fresh Atlantic Salmon Whole Fillet. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Atlantic Salmon Whole Fillet. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "shrimp", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Shrimp, raw — $4.99/lb",
      titleEs: "Camarones, crudos — $4.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "saladkits", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kit — $3.99 each",
      titleEs: "Kit de ensalada picada Taylor Farms — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "opennaturesockeyesalmonfillets", storeId: "vonsfresno", price: 14.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      titleEs: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      terms: "Vons weekly ad, Dec 2–8. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "oroweatenglishmuffinsorsaralee", storeId: "vonsfresno", price: 3.49, was: null,
      type: "member", dealType: "weekly",
      title: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      titleEs: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      terms: "Vons weekly ad, Dec 2–8. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "cheezitfamilysizecrackers178to", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      titleEs: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "hersheycandybar", storeId: "vonsfresno", price: 1.67, was: null,
      type: "member", dealType: "monthly",
      title: "Hershey Candy Bar — $1.67",
      titleEs: "Hershey Candy Bar — $1.67",
      terms: "Vons weekly ad, Dec 2–8. Hershey Candy Bar. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hershey Candy Bar. Termina el 15 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "mmsholidaylaydownbag", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "monthly",
      title: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      titleEs: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "tobleronechocolatecandy", storeId: "vonsfresno", price: 3.5, was: null,
      type: "member", dealType: "monthly",
      title: "Toblerone Chocolate Candy — $3.5",
      titleEs: "Toblerone Chocolate Candy — $3.5",
      terms: "Vons weekly ad, Dec 2–8. Toblerone Chocolate Candy. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Toblerone Chocolate Candy. Termina el 15 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "hersheyholidaylaydownbag", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      titleEs: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      terms: "Vons weekly ad, Dec 2–8. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "12pieceholidayferrerorocher", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "monthly",
      title: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      titleEs: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      terms: "Vons weekly ad, Dec 2–8. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "tridentchewinggum", storeId: "vonsfresno", price: 1.25, was: null,
      type: "member", dealType: "monthly",
      title: "Trident Chewing Gum — $1.25",
      titleEs: "Trident Chewing Gum — $1.25",
      terms: "Vons weekly ad, Dec 2–8. Trident Chewing Gum. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Trident Chewing Gum. Termina el 15 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "royaldanskbuttercookies", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "monthly",
      title: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      titleEs: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      terms: "Vons weekly ad, Dec 2–8. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "russellstoverbigbox", storeId: "vonsfresno", price: 32.99, was: null,
      type: "member", dealType: "monthly",
      title: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      titleEs: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      terms: "Vons weekly ad, Dec 2–8. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "russellstoverchocolateornament", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Russell Stover Chocolate Ornament — $2.5",
      titleEs: "Russell Stover Chocolate Ornament — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Russell Stover Chocolate Ornament. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Russell Stover Chocolate Ornament. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "ghirardellixlholidaybag", storeId: "vonsfresno", price: 13.99, was: null,
      type: "member", dealType: "monthly",
      title: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      titleEs: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      terms: "Vons weekly ad, Dec 2–8. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "dannongreekoikostriplezeroorto", storeId: "vonsfresno", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz, selected varieties — $3.99 each",
      titleEs: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz, selected varieties — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz, selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz, selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "clifbuildersbar", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "CLIF BUILDER'S Bar — $2.5",
      titleEs: "CLIF BUILDER'S Bar — $2.5",
      terms: "Vons weekly ad, Dec 2–8. CLIF BUILDER'S Bar. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. CLIF BUILDER'S Bar. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "clifbars", storeId: "vonsfresno", price: 7.99, was: null,
      type: "member", dealType: "monthly",
      title: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      titleEs: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      terms: "Vons weekly ad, Dec 2–8. CLIF Bars, 6.ct. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. CLIF Bars, 6.ct. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "lucerneslicedchunkorshreddedch", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      titleEs: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipro", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      terms: "Vons weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Roast. Limit 2 pkgs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Roast. Límite de 2 paquetes. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "yoplaityogurt", storeId: "vonsfresno", price: 0.29, was: null,
      type: "member", dealType: "weekly",
      title: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 29¢ each",
      titleEs: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 29¢ each",
      terms: "Vons weekly ad, Dec 2–8. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Limit 10 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Límite de 10 artículos. Termina el 8 de dic.",
      qty: "Limit 10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmmilanosweetsimpl", storeId: "vonsfresno", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      titleEs: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "larommeeggchallahbread", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      titleEs: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      terms: "Vons weekly ad, Dec 2–8. Laromme Egg Challah Bread, 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Laromme Egg Challah Bread, 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "kedemconcordsparklinggrapejuic", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      titleEs: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      terms: "Vons weekly ad, Dec 2–8. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectapplesauce", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      titleEs: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshbakedhalfpie", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      titleEs: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      terms: "Vons weekly ad, Dec 2–8. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "pomwonderfulpomegranate", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "POM Wonderful Pomegranate — $2.5",
      titleEs: "POM Wonderful Pomegranate — $2.5",
      terms: "Vons weekly ad, Dec 2–8. POM Wonderful Pomegranate. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. POM Wonderful Pomegranate. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipst", storeId: "vonsfresno", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      terms: "Vons weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Steak. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Steak. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "simplejoysicedslicedloafcake", storeId: "vonsfresno", price: 6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      titleEs: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      terms: "Vons weekly ad, Dec 2–8. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshexpressfamilysizeshreds", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      titleEs: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Fresh Express Family Size Shreds, 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Express Family Size Shreds, 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "boarsheadamericancheese", storeId: "vonsfresno", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head American Cheese — $9.99/lb",
      titleEs: "Boar's Head American Cheese — $9.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Boar's Head American Cheese. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Boar's Head American Cheese. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshbakedrolls", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      titleEs: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "usdachoicebeeftacomeat", storeId: "vonsfresno", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Beef Taco Meat — $9.99/lb",
      titleEs: "USDA Choice Beef Taco Meat — $9.99/lb",
      terms: "Vons weekly ad, Dec 2–8. USDA Choice Beef Taco Meat. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. USDA Choice Beef Taco Meat. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "gourmetcinnamonrollsorstickybu", storeId: "vonsfresno", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      titleEs: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      terms: "Vons weekly ad, Dec 2–8. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "hatfieldmarinatedpork", storeId: "vonsfresno", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      titleEs: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      terms: "Vons weekly ad, Dec 2–8. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "sweetpotatocouscoussalad", storeId: "vonsfresno", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sweet Potato Couscous Salad — $9.99/lb",
      titleEs: "Sweet Potato Couscous Salad — $9.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Sweet Potato Couscous Salad. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Sweet Potato Couscous Salad. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "resersmainstbistrosidedish", storeId: "vonsfresno", price: 5.49, was: null,
      type: "member", dealType: "weekly",
      title: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      titleEs: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      terms: "Vons weekly ad, Dec 2–8. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshhalibutportion", storeId: "vonsfresno", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Halibut Portion, 6-oz — $10.99 each",
      titleEs: "Fresh Halibut Portion, 6-oz — $10.99 each",
      terms: "Vons weekly ad, Dec 2–8. Fresh Halibut Portion, 6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Halibut Portion, 6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "morningstarfarmsmeatless", storeId: "vonsfresno", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "MorningStar Farms Meatless, 5.25 to 12-oz. Selected varieties — $4.99 each",
      titleEs: "MorningStar Farms Meatless, 5.25 to 12-oz. Selected varieties — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. MorningStar Farms Meatless, 5.25 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. MorningStar Farms Meatless, 5.25 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "kelloggspoptarts12ctproteinpop", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kellogg's Pop-Tarts 12-ct. Protein Pop-Tarts 8-ct — $2.99 each",
      titleEs: "Kellogg's Pop-Tarts 12-ct. Protein Pop-Tarts 8-ct — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Kellogg's Pop-Tarts 12-ct. Protein Pop-Tarts 8-ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Kellogg's Pop-Tarts 12-ct. Protein Pop-Tarts 8-ct. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectsoup", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      titleEs: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Soup, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Soup, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmgoldfishcrackers", storeId: "vonsfresno", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      titleEs: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      terms: "Vons weekly ad, Dec 2–8. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "farmerjohnsausagelinks", storeId: "vonsfresno", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      titleEs: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      terms: "Vons weekly ad, Dec 2–8. Farmer John Sausage Links, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Farmer John Sausage Links, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "criscocookingoil", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      titleEs: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. Crisco Cooking Oil, 40-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Crisco Cooking Oil, 40-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "generalmillsfamilysizecereal15", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      titleEs: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      terms: "Vons weekly ad, Dec 2–8. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "rosinameatballs", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      titleEs: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Rosina Meatballs, 18 to 26-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Rosina Meatballs, 18 to 26-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "gatorade8pack20ozpoppiprebioti", storeId: "vonsfresno", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      titleEs: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "tropicanaorangejuice", storeId: "vonsfresno", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      titleEs: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Tropicana Orange Juice, 46-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Tropicana Orange Juice, 46-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "pillsburycinnamonrollsgrandsbi", storeId: "vonsfresno", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      titleEs: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "sanfranciscobaycoffee", storeId: "vonsfresno", price: 17.99, was: null,
      type: "member", dealType: "weekly",
      title: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      titleEs: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      terms: "Vons weekly ad, Dec 2–8. San Francisco Bay Coffee, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. San Francisco Bay Coffee, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "lucerneflavoredcreamer", storeId: "vonsfresno", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      titleEs: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Lucerne Flavored Creamer, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lucerne Flavored Creamer, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "saintjamesyerbamate16ozcelsius", storeId: "vonsfresno", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      titleEs: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      terms: "Vons weekly ad, Dec 2–8. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "crystalgeyseralpinespringwater", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      titleEs: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "bluediamondalmonds6ozcanruffle", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      titleEs: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Limit 4 items. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Límite de 4 artículos. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5 · Limit 4",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectpremierpicksuga", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      titleEs: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Ends Dec 29.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "overjoyedcheesecake", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      titleEs: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Overjoyed Cheesecake, 6-inch. Selected varieties. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Overjoyed Cheesecake, 6-inch. Selected varieties. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshsushimadefreshdailyselect", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      titleEs: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "alanienergydrink", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 29.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Alani Energy Drink. Termina el 29 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "newmansownpizza", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "monthly",
      title: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      titleEs: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      terms: "Vons weekly ad, Dec 2–8. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "delrealtamales24ozoscarmayerde", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      titleEs: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "blackberriesorraspberries", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blackberries or Raspberries — $2.5",
      titleEs: "Blackberries or Raspberries — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Blackberries or Raspberries. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Blackberries or Raspberries. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "puddingringcake", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Pudding Ring Cake — $5 each",
      titleEs: "Pudding Ring Cake — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Pudding Ring Cake. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Pudding Ring Cake. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "ghirardellibakingchips10to12oz", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      titleEs: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "homestyleturkeydinner", storeId: "vonsfresno", price: 79.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Homestyle Turkey Dinner — $79.99",
      titleEs: "Homestyle Turkey Dinner — $79.99",
      terms: "Vons weekly ad, Dec 2–8. Homestyle Turkey Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Homestyle Turkey Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "primeribdinner", storeId: "vonsfresno", price: 99.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Prime Rib Dinner — $99.99",
      titleEs: "Prime Rib Dinner — $99.99",
      terms: "Vons weekly ad, Dec 2–8. Prime Rib Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Prime Rib Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "spiralhamdinner", storeId: "vonsfresno", price: 89.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spiral Ham Dinner — $89.99",
      titleEs: "Spiral Ham Dinner — $89.99",
      terms: "Vons weekly ad, Dec 2–8. Spiral Ham Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Spiral Ham Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "freshatlanticsalmonportion7ozw", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Atlantic Salmon Portion 7-oz., Wild Caught Lobster Tail 3-oz — $5 each",
      titleEs: "Fresh Atlantic Salmon Portion 7-oz., Wild Caught Lobster Tail 3-oz — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Fresh Atlantic Salmon Portion 7-oz., Wild Caught Lobster Tail 3-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fresh Atlantic Salmon Portion 7-oz., Wild Caught Lobster Tail 3-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectpasta", storeId: "vonsfresno", price: 1, was: null,
      type: "member", dealType: "daily",
      title: "Signature SELECT Pasta — $1",
      titleEs: "Signature SELECT Pasta — $1",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Pasta. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Pasta. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 5 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "kelloggseggowaffles", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Kellogg's Eggo Waffles — $2.5",
      titleEs: "Kellogg's Eggo Waffles — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Kellogg's Eggo Waffles. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Kellogg's Eggo Waffles. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "corepower26gproteinmilkshake", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Core Power 26g Protein Milk Shake, 14-oz. Selected varieties — $3.99",
      titleEs: "Core Power 26g Protein Milk Shake, 14-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Core Power 26g Protein Milk Shake, 14-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Core Power 26g Protein Milk Shake, 14-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "cocacola", storeId: "vonsfresno", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      titleEs: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      terms: "Vons weekly ad, Dec 2–8. Coca-Cola, 1.25-ltr. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Coca-Cola, 1.25-ltr. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "nabiscoritztoastedchips", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Nabisco Ritz Toasted Chips, 7 to 8.1-oz. Selected varieties — $3.99",
      titleEs: "Nabisco Ritz Toasted Chips, 7 to 8.1-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Nabisco Ritz Toasted Chips, 7 to 8.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Nabisco Ritz Toasted Chips, 7 to 8.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "fatboyicecreamsandwiches", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fat Boy Ice Cream Sandwiches, 6 to 9-ct. Selected varieties — $3.99",
      titleEs: "Fat Boy Ice Cream Sandwiches, 6 to 9-ct. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Fat Boy Ice Cream Sandwiches, 6 to 9-ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Fat Boy Ice Cream Sandwiches, 6 to 9-ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "tazoteaconcentrate", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tazo Tea Concentrate, 32-oz — $3.99",
      titleEs: "Tazo Tea Concentrate, 32-oz — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Tazo Tea Concentrate, 32-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Tazo Tea Concentrate, 32-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "panerasoup", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      titleEs: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Panera Soup, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Panera Soup, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "bubblr", storeId: "vonsfresno", price: 6.49, was: null,
      type: "member", dealType: "weekly",
      title: "BUBBL'R, 6-pack, 12-oz — $6.49",
      titleEs: "BUBBL'R, 6-pack, 12-oz — $6.49",
      terms: "Vons weekly ad, Dec 2–8. BUBBL'R, 6-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. BUBBL'R, 6-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "columbuscharcuteriesnacktray", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      titleEs: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "raosbrickovencrustpizza", storeId: "vonsfresno", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      titleEs: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      terms: "Vons weekly ad, Dec 2–8. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "fritolayvarietypack", storeId: "vonsfresno", price: 8.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      titleEs: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      terms: "Vons weekly ad, Dec 2–8. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Limit 2 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Límite de 2 artículos. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "coombsfarmsmaplesyrup", storeId: "vonsfresno", price: 8.49, was: null,
      type: "member", dealType: "weekly",
      title: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      titleEs: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      terms: "Vons weekly ad, Dec 2–8. Coombs Farms Maple Syrup, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Coombs Farms Maple Syrup, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "prsidentfetachunk", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Président Feta Chunk, 8-oz — $5.99 each",
      titleEs: "Président Feta Chunk, 8-oz — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. Président Feta Chunk, 8-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Président Feta Chunk, 8-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "soltisupershotspack", storeId: "vonsfresno", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      titleEs: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      terms: "Vons weekly ad, Dec 2–8. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "rockitapples", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rockit Apples, 3-lbs — $6.99 each",
      titleEs: "Rockit Apples, 3-lbs — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Rockit Apples, 3-lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Rockit Apples, 3-lbs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "doritostortillachips6to1075ozp", storeId: "vonsfresno", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      titleEs: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      terms: "Vons weekly ad, Dec 2–8. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Limit 3 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Límite de 3 artículos. Termina el 8 de dic.",
      qty: "Limit 3", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "voortmanzerosugarwafersorcooki", storeId: "vonsfresno", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      titleEs: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      terms: "Vons weekly ad, Dec 2–8. Voortman Zero Sugar Wafers or Cookies. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Voortman Zero Sugar Wafers or Cookies. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "litehousefamilysizedressing", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      titleEs: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. Litehouse Family Size Dressing, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Litehouse Family Size Dressing, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "bonduellebistrograndebowl", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      titleEs: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "leancuisineentre6to11ozselecte", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.5",
      titleEs: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "broccolicrowns", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Broccoli Crowns — $2.99/lb",
      titleEs: "Broccoli Crowns — $2.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Broccoli Crowns. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Broccoli Crowns. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "raospastasauce", storeId: "vonsfresno", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      titleEs: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "lavazzacoffee", storeId: "vonsfresno", price: 8.99, was: null,
      type: "member", dealType: "monthly",
      title: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      titleEs: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      terms: "Vons weekly ad, Dec 2–8. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectextrameatyporkl", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      titleEs: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Extra Meaty Pork Loin Back Ribs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Extra Meaty Pork Loin Back Ribs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "cocacola12pack12ozcansor8pack1", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      titleEs: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      terms: "Vons weekly ad, Dec 2–8. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "layslayskettlecheetosorbaked", storeId: "vonsfresno", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      titleEs: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      terms: "Vons weekly ad, Dec 2–8. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "spanglercandycanes", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Spangler Candy Canes — $2.5",
      titleEs: "Spangler Candy Canes — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Spangler Candy Canes. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Spangler Candy Canes. Termina el 15 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "pediasureshakes", storeId: "vonsfresno", price: 13.99, was: null,
      type: "member", dealType: "monthly",
      title: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      titleEs: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      terms: "Vons weekly ad, Dec 2–8. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "oroweatvarietybread", storeId: "vonsfresno", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      titleEs: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      terms: "Vons weekly ad, Dec 2–8. Oroweat Variety Bread, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Oroweat Variety Bread, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "8piecefriedorroastedchicken", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "daily",
      title: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      titleEs: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. 8-PIECE FRIED OR ROASTED CHICKEN. Ends Dec 7.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. 8-PIECE FRIED OR ROASTED CHICKEN. Termina el 7 de dic.",
      qty: "No limit shown",
      starts: "2026-12-06T21:00:00-08:00", expires: "2026-12-07T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "manischewitzchocolatecoins", storeId: "vonsfresno", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      titleEs: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      terms: "Vons weekly ad, Dec 2–8. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "streitspotatopancakemix", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      titleEs: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "rondelspread", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. Rondelé Spread, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Rondelé Spread, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "holidaypopcorntin", storeId: "vonsfresno", price: 10.99, was: null,
      type: "member", dealType: "monthly",
      title: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      titleEs: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      terms: "Vons weekly ad, Dec 2–8. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "lunabars", storeId: "vonsfresno", price: 7.99, was: null,
      type: "member", dealType: "monthly",
      title: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      titleEs: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      terms: "Vons weekly ad, Dec 2–8. LUNA Bars, 6 ct. Selected varieties. Ends Dec 15.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. LUNA Bars, 6 ct. Selected varieties. Termina el 15 de dic.",
      qty: "No limit shown", expires: "2026-12-15T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "josoltaquitosorsnacks", storeId: "vonsfresno", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      titleEs: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "signatureselectunsaltedwalnuth", storeId: "vonsfresno", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Unsalted Walnut Halves & Pieces, 16-oz. Selected varieties. A one-ounce serving provides 4g of protein, 2g of fiber, 18g of total fat, \"healthy fats\" including 2.5g of monounsaturated fat and 13g of polyunsaturated fat (including 2.5g of plant-based omega-3 ALA) and 1.5g of saturated fat — $5.99 each",
      titleEs: "Signature SELECT Unsalted Walnut Halves & Pieces, 16-oz. Selected varieties. A one-ounce serving provides 4g of protein, 2g of fiber, 18g of total fat, \"healthy fats\" including 2.5g of monounsaturated fat and 13g of polyunsaturated fat (including 2.5g of plant-based omega-3 ALA) and 1.5g of saturated fat — $5.99 each",
      terms: "Vons weekly ad, Dec 2–8. Signature SELECT Unsalted Walnut Halves & Pieces, 16-oz. Selected varieties. A one-ounce serving provides 4g of protein, 2g of fiber, 18g of total fat, \"healthy fats\" including 2.5g of monounsaturated fat and 13g of polyunsaturated fat (including 2.5g of plant-based omega-3 ALA) and 1.5g of saturated fat. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Signature SELECT Unsalted Walnut Halves & Pieces, 16-oz. Selected varieties. A one-ounce serving provides 4g of protein, 2g of fiber, 18g of total fat, \"healthy fats\" including 2.5g of monounsaturated fat and 13g of polyunsaturated fat (including 2.5g of plant-based omega-3 ALA) and 1.5g of saturated fat. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "kraftgratedparmesancheese", storeId: "vonsfresno", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "farmrichfrozenappetizer", storeId: "vonsfresno", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      titleEs: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      terms: "Vons weekly ad, Dec 2–8. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "alanienergydrink-20261208", storeId: "vonsfresno", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Vons weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Alani Energy Drink. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "cutiesmandarins", storeId: "vonsfresno", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Cuties Mandarins, 3-lb — $5 each",
      titleEs: "Cuties Mandarins, 3-lb — $5 each",
      terms: "Vons weekly ad, Dec 2–8. Cuties Mandarins, 3-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Cuties Mandarins, 3-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "boarsheadquesocheesedip10ozdel", storeId: "vonsfresno", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      titleEs: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      terms: "Vons weekly ad, Dec 2–8. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
    {
      itemId: "oncorentre", storeId: "vonsfresno", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      titleEs: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      terms: "Vons weekly ad, Dec 2–8. On-Cor Entrée, 26 to 28-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Vons, 2–8 de dic. On-Cor Entrée, 26 to 28-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.vons.com/weeklyad"
    },
  ]
};

// California San Francisco, CA — Safeway weekly ad Dec 2–8, 2026 (Hank CSV, merged 2026-12-02).
// Anchor: Safeway, 3350 Mission St, San Francisco. One store; items by reference to GPW_BAKERSFIELD.items.
const GPW_CA_SF = {
  meta: {
    city: "San Francisco, CA",
    kicker: "SAN FRANCISCO, CALIFORNIA",
    updated: "2026-12-02",
    updatedLabel: "Safeway weekly ad Dec 2–8, 2026 — 61 list-item prices + 109 extra food deals, verified Dec 2. Weekly-ad prices at this one anchor store; shelf prices checked Dec 2.",
    updatedLabelEs: "Anuncio semanal de Safeway 2–8 de dic. de 2026 — 61 precios de artículos de la lista + 109 ofertas extra de comida, verificados el 2 de dic. Precios del anuncio semanal en esta única tienda ancla; precios de estante verificados el 2 de dic.",
    adRollover: "2026-12-08T20:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — SAFEWAY AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE SAFEWAY",
    clockSub: "Current ad: Dec 2 – Dec 8, 2026. Prices in your cart can go UP Tuesday evening — check out before then.",
    clockSubEs: "Anuncio actual: 2 – 8 de dic. de 2026. Los precios en tu carrito pueden SUBIR el martes por la noche — paga antes de eso.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant price, tap any card for details. Table view has the 1 anchor store. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio en grande, toca cualquier tarjeta para ver los detalles. La vista de tabla tiene la única tienda ancla. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Safeway San Francisco is 3350 Mission St — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Safeway San Francisco está en 3350 Mission St — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "safewaysf", name: "Safeway", address: "3350 Mission St, San Francisco", lat: 37.74322, lng: -122.42247, source: "safeway.com/weeklyad", cycle: "Wed–Tue", member: false },
  ],

  // Same 151 items as Bakersfield — shared by reference, not duplicated.
  items: GPW_BAKERSFIELD.items,

  prices: {
    eggs12: { safewaysf: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Lucerne Farms Eggs Large Cage Free, 12 ct" } },
    eggs18: { safewaysf: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cage Free Eggs, 18-ct. Large, Grade AA — Safeway weekly ad, Dec 2–8" } },
    milkhalf: { safewaysf: { p: 5.99, t: "shelf", v: "2026-12-02", note: "O Organics Whole Milk, Half Gallon; a2 59 oz $4.99 member is smaller than a half gallon" } },
    musclemilk: { safewaysf: { p: 11.99, t: "member", v: "2026-12-02", note: "Muscle Milk 26g Chocolate Protein Shake, 4-11 fl oz; shelf $12.99" } },
    coke: { safewaysf: { p: 8, t: "member", v: "2026-12-02", note: "Coca-Cola Classic 6-16.9 fl oz; shelf $9.00" } },
    benjerrys: { safewaysf: { p: 3.99, t: "member", v: "2026-12-02", note: "Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt — Safeway weekly ad, Dec 2–8" } },
    uncrust4: { safewaysf: { p: 4.99, t: "member", v: "2026-12-02", note: "Smucker's Uncrustables PB & Strawberry, 4 ct; shelf $5.49" } },
    uncrust8: { safewaysf: { p: 10.99, t: "member", v: "2026-12-02", note: "Smucker's Uncrustables Bright-Eyed Berry Morning Protein, PB & Strawberry, 8 ct; shelf $12.99" } },
    oil: { safewaysf: { p: 5.49, t: "member", v: "2026-12-02", note: "Signature SELECT Vegetable Oil, 48 fl oz; shelf $7.49" } },
    bustelo: { safewaysf: { p: 4.99, t: "member", v: "2026-12-02", note: "Cafe Bustelo Espresso Style Dark Roast Ground Coffee, 10 oz; another listing $5.99 member" } },
    cheddar: { safewaysf: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Finely Shredded Sharp Cheddar, 8 oz; shelf $4.49" } },
    tortflour: { safewaysf: { p: 3.49, t: "member", v: "2026-12-02", size: "La Banderita 10 ct", note: "La Banderita Flour Tortillas Large Soft Taco, 10 ct; shelf $3.99" } },
    tortcorn: { safewaysf: { p: 3.49, t: "shelf", v: "2026-12-02", size: "La Banderita 30 ct", note: "La Banderita Corn Tortillas, 30 ct" } },
    doritos: { safewaysf: { p: 5.99, t: "member", v: "2026-12-02", note: "Doritos Nacho Cheese Party Size, 14.5 oz; shelf $7.29" } },
    cookspray: { safewaysf: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT Cooking Spray, 6 oz; PAM $5.99" } },
    bananas: { safewaysf: { p: 0.59, t: "shelf", v: "2026-12-02", note: "Bananas — Safeway weekly ad, Dec 2–8" } },
    tomatoes: { safewaysf: { p: 4.49, t: "shelf", v: "2026-12-02", note: "On The Vine Red Tomato, per lb; approx $3.37 each - only tomatoes in stock" } },
    onions: { safewaysf: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Yellow Onion, per lb; approx $1.49 each" } },
    potatoes: { safewaysf: { p: 0.6, t: "member", v: "2026-12-02", note: "5 lb bag $2.99 — Safeway weekly ad, Dec 2–8" } },
    lettuce: { safewaysf: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Iceberg Lettuce, 1 head" } },
    avocados: { safewaysf: { p: 1.25, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    peppers: { safewaysf: { p: 1.25, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    garlic: { safewaysf: { p: 0.5, t: "member", v: "2026-12-02", note: "Garlic or Shallot — Safeway weekly ad, Dec 2–8" } },
    lemons: { safewaysf: { p: 1, t: "member", v: "2026-12-02", note: "Lemon — Safeway weekly ad, Dec 2–8" } },
    limes: { safewaysf: { p: 0.5, t: "member", v: "2026-12-02", note: "Lime — Safeway weekly ad, Dec 2–8" } },
    celery: { safewaysf: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Celery, 1 bunch" } },
    zucchini: { safewaysf: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Green Zucchini Squash, per lb; approx $1.20 each" } },
    mushrooms: { safewaysf: { p: 3, t: "shelf", v: "2026-12-02", note: "O Organics White Mushrooms Whole, 16 oz $5.99 - normalized to 8 oz; sliced 8 oz $4.49" } },
    cabbage: { safewaysf: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Green Cabbage, per lb; approx $3.98 each" } },
    cucumbers: { safewaysf: { p: 1.25, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    oranges: { safewaysf: { p: 1.69, t: "member", v: "2026-12-02", note: "Large Navel Oranges — Safeway weekly ad, Dec 2–8" } },
    apples: { safewaysf: { p: 1.49, t: "member", v: "2026-12-02", note: "Fuji or Gala Apples — Safeway weekly ad, Dec 2–8" } },
    strawberries: { safewaysf: { p: 6.99, t: "shelf", v: "2026-12-02", note: "Strawberries Prepacked, 1 lb clamshell" } },
    grapes: { safewaysf: { p: 2.49, t: "clip", v: "2026-12-02", note: "Autumn Crisp Green, Red or Black Seedless Grapes — Safeway weekly ad, Dec 2–8" } },
    chicken: { safewaysf: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    groundbeef: { safewaysf: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more — Safeway weekly ad, Dec 2–8" } },
    thighs: { safewaysf: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    porkchops: { safewaysf: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Pork Loin Chops Assorted Bone In Mega Pack, per lb; pack approx $15.76" } },
    steak: { safewaysf: { p: 28.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Top Loin NY Strip Steak Boneless, 1 lb" } },
    bacon: { safewaysf: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT thick cut bacon, 3-lb package $15 — Safeway weekly ad, Dec 2–8" } },
    turkey: { safewaysf: { p: 5.99, t: "member", v: "2026-12-02", note: "Signature Select 93% Lean Ground Turkey, 16 oz; shelf $7.99" } },
    sirloin: { safewaysf: { p: 17.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Top Sirloin Steak Boneless, 1.5 lb pack $26.99" } },
    wholechicken: { safewaysf: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Foster Farms Fresh & Natural Whole Chicken, per lb; pack approx $14.94" } },
    rotisserie: { safewaysf: { p: 9.99, t: "shelf", v: "2026-12-02", note: "Signature CAFE Traditional Whole Rotisserie Chicken; $5 off Pepsi & rotisserie bundle coupon available" } },
    porkloin: { safewaysf: { p: 10.99, t: "shelf", v: "2026-12-02", note: "Pork Top Loin Roast Boneless, 2.5 lb pack $27.48" } },
    stewmeat: { safewaysf: { p: 8.99, t: "member", v: "2026-12-02", note: "USDA Choice Beef Stew Meat, 1.5 lb pack $13.49; was $20.99" } },
    deliham: { safewaysf: { p: 12.99, t: "member", v: "2026-12-02", note: "Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham — Safeway weekly ad, Dec 2–8" } },
    groundpork: { safewaysf: { p: 7.49, t: "shelf", v: "2026-12-02", note: "New York Style 95% Lean Ground Pork, 1 lb - only ground pork in stock" } },
    chickentenders: { safewaysf: { p: 5, t: "member", v: "2026-12-02", note: "Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli — Safeway weekly ad, Dec 2–8" } },
    milkgal: { safewaysf: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Lucerne Whole Milk — Safeway weekly ad, Dec 2–8" } },
    butter: { safewaysf: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Butter Quarters, 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    slicedcheese: { safewaysf: { p: 6.99, t: "shelf", v: "2026-12-02", note: "Primo Taglio Cheddar Medium Sliced, 8 oz - only sliced cheese with a price" } },
    creamcheese: { safewaysf: { p: 5.99, t: "shelf", v: "2026-12-02", note: "Philadelphia Original Cream Cheese, 8 oz - only cream cheese with a price" } },
    sourcream: { safewaysf: { p: 3.49, t: "member", v: "2026-12-02", note: "Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    cottagecheese: { safewaysf: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cottage Cheese Lowfat 2%, 16 oz" } },
    yogurt: { safewaysf: { p: 6.99, t: "member", v: "2026-12-02", note: "Straus Family Creamery Yogurt Plain, 32 oz; shelf $8.49" } },
    halfhalf: { safewaysf: { p: 7.49, t: "member", v: "2026-12-02", note: "Horizon Organic Half & Half, 1 qt; shelf $7.99" } },
    frozenpizza: { safewaysf: { p: 4.99, t: "member", v: "2026-12-02", note: "DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz — Safeway weekly ad, Dec 2–8" } },
    salmon: { safewaysf: { p: 3.43, t: "member", v: "2026-12-02", note: "Fresh Atlantic salmon whole fillet $10.99/lb — 5 oz portion — Safeway weekly ad, Dec 2–8" } },
    shrimp: { safewaysf: { p: 5.99, t: "member", v: "2026-12-02", note: "Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen — Safeway weekly ad, Dec 2–8" } },
    saladkits: { safewaysf: { p: 3.99, t: "member", v: "2026-12-02", note: "Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz — Safeway weekly ad, Dec 2–8" } },
  },

  deals: [
    {
      itemId: "eggs18", storeId: "safewaysf", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 18 ct — $2.99",
      titleEs: "Huevos, 18 uds. — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "benjerrys", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ben & Jerry's, Half Baked pint — $3.99 each",
      titleEs: "Ben & Jerry's, Half Baked, pinta — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bananas", storeId: "safewaysf", price: 0.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 59¢/lb",
      titleEs: "Plátanos — 59¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Bananas. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bananas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "potatoes", storeId: "safewaysf", price: 0.6, was: null,
      type: "member", dealType: "weekly",
      title: "Russet potatoes — 60¢/lb",
      titleEs: "Papas russet — 60¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Russet Potatoes, 5-lb. bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Russet Potatoes, 5-lb. bag. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "avocados", storeId: "safewaysf", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Avocados — $1.25 each",
      titleEs: "Aguacates — $1.25 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "peppers", storeId: "safewaysf", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Bell peppers — $1.25 each",
      titleEs: "Pimientos morrones — $1.25 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "garlic", storeId: "safewaysf", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Garlic — 50¢ each",
      titleEs: "Ajo — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Garlic or Shallot. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Garlic or Shallot. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lemons", storeId: "safewaysf", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Lemons — $1 each",
      titleEs: "Limones — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Lemon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lemon. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "limes", storeId: "safewaysf", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Limes — 50¢ each",
      titleEs: "Limas — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Lime. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lime. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cucumbers", storeId: "safewaysf", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Cucumbers — $1.25 each",
      titleEs: "Pepinos — $1.25 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oranges", storeId: "safewaysf", price: 1.69, was: null,
      type: "member", dealType: "weekly",
      title: "Navel oranges — $1.69/lb",
      titleEs: "Naranjas — $1.69/lb",
      terms: "Safeway weekly ad, Dec 2–8. Large Navel Oranges. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Large Navel Oranges. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "apples", storeId: "safewaysf", price: 1.49, was: null,
      type: "member", dealType: "weekly",
      title: "Gala apples — $1.49/lb",
      titleEs: "Manzanas Gala — $1.49/lb",
      terms: "Safeway weekly ad, Dec 2–8. Fuji or Gala Apples. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fuji or Gala Apples. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "grapes", storeId: "safewaysf", price: 2.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Grapes — $2.49/lb",
      titleEs: "Uvas — $2.49/lb",
      terms: "Safeway weekly ad, Dec 2–8. Autumn Crisp Green, Red or Black Seedless Grapes. Limit 4 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Autumn Crisp Green, Red or Black Seedless Grapes. Límite de 4 lb. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chicken", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken breast — $2.99/lb",
      titleEs: "Pechuga de pollo — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "groundbeef", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ground beef, 80/20 — $5/lb",
      titleEs: "Carne molida de res, 80/20 — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "thighs", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken thighs / drumsticks — $2.99/lb",
      titleEs: "Muslos de pollo / piernitas — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bacon", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Bacon — $5 each",
      titleEs: "Tocino — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Thick Cut Bacon. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Thick Cut Bacon. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "deliham", storeId: "safewaysf", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sliced deli ham — $12.99/lb",
      titleEs: "Jamón rebanado — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chickentenders", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Chicken tenders — $5/lb",
      titleEs: "Tiras de pollo — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "milkgal", storeId: "safewaysf", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Milk, whole, gallon — $4.99",
      titleEs: "Leche entera, galón — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Whole Milk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Whole Milk. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "butter", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Butter — $3.99 each",
      titleEs: "Mantequilla — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Butter Quarters, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Butter Quarters, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sourcream", storeId: "safewaysf", price: 3.49, was: null,
      type: "member", dealType: "monthly",
      title: "Sour cream — $3.49",
      titleEs: "Crema agria — $3.49",
      terms: "Safeway weekly ad, Dec 2–8. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "frozenpizza", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Frozen pizza — $4.99 each",
      titleEs: "Pizza congelada — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "salmon", storeId: "safewaysf", price: 3.43, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion — $3.43 each",
      titleEs: "Porción de salmón fresco del Atlántico — $3.43 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Whole Fillet. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Whole Fillet. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "shrimp", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Shrimp, raw — $5.99/lb",
      titleEs: "Camarones, crudos — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saladkits", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kit — $3.99 each",
      titleEs: "Kit de ensalada picada Taylor Farms — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmgoldfishcrackers", storeId: "safewaysf", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      titleEs: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "streitspotatopancakemix", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      titleEs: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectapplesauce", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      titleEs: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "larommeeggchallahbread", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      titleEs: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Laromme Egg Challah Bread, 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Laromme Egg Challah Bread, 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedrolls", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      titleEs: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "broccolicrowns", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Broccoli Crowns — $2.99/lb",
      titleEs: "Broccoli Crowns — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Broccoli Crowns. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Broccoli Crowns. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tropicanaorangejuice", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      titleEs: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Tropicana Orange Juice, 46-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tropicana Orange Juice, 46-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saintjamesyerbamate16ozcelsius", storeId: "safewaysf", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Saint James Yerba Mate, 16-oz. Celsius Sparkling Energy, 12-oz — $1.99 each",
      titleEs: "Saint James Yerba Mate, 16-oz. Celsius Sparkling Energy, 12-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Saint James Yerba Mate, 16-oz. Celsius Sparkling Energy, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Saint James Yerba Mate, 16-oz. Celsius Sparkling Energy, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gatorade8pack20ozpoppiprebioti", storeId: "safewaysf", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $7.99 each",
      titleEs: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $7.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "nabiscoritztoastedchips", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      titleEs: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "manischewitzchocolatecoins", storeId: "safewaysf", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      titleEs: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      terms: "Safeway weekly ad, Dec 2–8. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "simplejoysicedslicedloafcake", storeId: "safewaysf", price: 6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      titleEs: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      terms: "Safeway weekly ad, Dec 2–8. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheyholidaylaydownbag", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      titleEs: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "overjoyedcheesecake", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      titleEs: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Overjoyed Cheesecake, 6-inch. Selected varieties. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Overjoyed Cheesecake, 6-inch. Selected varieties. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggseggowaffles", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Kellogg's Eggo Waffles — $2.5",
      titleEs: "Kellogg's Eggo Waffles — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Eggo Waffles. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Eggo Waffles. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "corepower26gproteinmilkshake", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Core Power 26g Protein Milk Shake — $3.99 each",
      titleEs: "Core Power 26g Protein Milk Shake — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Core Power 26g Protein Milk Shake. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Core Power 26g Protein Milk Shake. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fatboyicecreamsandwiches", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      titleEs: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectunsaltedwalnuth", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      titleEs: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "puddingringcake", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Pudding Ring Cake — $5 each",
      titleEs: "Pudding Ring Cake — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Pudding Ring Cake. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pudding Ring Cake. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbuildersbar", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF BUILDER'S Bar — $2.5",
      titleEs: "CLIF BUILDER'S Bar — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. CLIF BUILDER'S Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF BUILDER'S Bar. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pediasureshakes", storeId: "safewaysf", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      titleEs: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola", storeId: "safewaysf", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola, 1.25-l. Selected varieties — $1.99",
      titleEs: "Coca-Cola, 1.25-l. Selected varieties — $1.99",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola, 1.25-l. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola, 1.25-l. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "dannongreekoikostriplezeroorto", storeId: "safewaysf", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      titleEs: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "doritostortillachips6to1075ozp", storeId: "safewaysf", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      titleEs: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Limit 3 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Límite de 3 artículos. Termina el 8 de dic.",
      qty: "Limit 3", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "litehousefamilysizedressing", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      titleEs: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Litehouse Family Size Dressing, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Litehouse Family Size Dressing, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "columbuscharcuteriesnacktray", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      titleEs: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "panerasoup", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      titleEs: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Panera Soup, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Panera Soup, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "layslayskettlecheetosorbaked", storeId: "safewaysf", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      titleEs: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatvarietybread", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      titleEs: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat Variety Bread, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat Variety Bread, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink-20261229", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 29 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "homestyleturkeydinner", storeId: "safewaysf", price: 79.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Homestyle Turkey Dinner — $79.99",
      titleEs: "Homestyle Turkey Dinner — $79.99",
      terms: "Safeway weekly ad, Dec 2–8. Homestyle Turkey Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Homestyle Turkey Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmrichfrozenappetizer", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      titleEs: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola12pack12ozcansor8pack1", storeId: "safewaysf", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz — $8.99 each",
      titleEs: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "holidaypopcorntin", storeId: "safewaysf", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      titleEs: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      terms: "Safeway weekly ad, Dec 2–8. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverbigbox", storeId: "safewaysf", price: 32.99, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      titleEs: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "newmansownpizza", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "monthly",
      title: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      titleEs: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spiralhamdinner", storeId: "safewaysf", price: 89.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spiral Ham Dinner — $89.99",
      titleEs: "Spiral Ham Dinner — $89.99",
      terms: "Safeway weekly ad, Dec 2–8. Spiral Ham Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spiral Ham Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bonduellebistrograndebowl", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      titleEs: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spanglercandycanes", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Spangler Candy Canes — $2.5",
      titleEs: "Spangler Candy Canes — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Spangler Candy Canes. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spangler Candy Canes. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kedemconcordsparklinggrapejuic", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      titleEs: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sanfranciscobaycoffee", storeId: "safewaysf", price: 17.99, was: null,
      type: "member", dealType: "weekly",
      title: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      titleEs: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      terms: "Safeway weekly ad, Dec 2–8. San Francisco Bay Coffee, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. San Francisco Bay Coffee, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raospastasauce", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      titleEs: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "morningstarfarmsmeatless", storeId: "safewaysf", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      titleEs: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "8piecefriedorroastedchicken", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "daily",
      title: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      titleEs: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. 8-PIECE FRIED OR ROASTED CHICKEN. Ends Dec 7.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 8-PIECE FRIED OR ROASTED CHICKEN. Termina el 7 de dic.",
      qty: "No limit shown",
      starts: "2026-12-06T21:00:00-08:00", expires: "2026-12-07T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "leancuisineentre6to11ozselecte", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.99",
      titleEs: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipro", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Roast. Limit 2 pkgs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Roast. Límite de 2 paquetes. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmmilanosweetsimpl", storeId: "safewaysf", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      titleEs: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "yoplaityogurt", storeId: "safewaysf", price: 0.39, was: null,
      type: "clip", dealType: "weekly",
      title: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      titleEs: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Limit 10 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Límite de 10 artículos. Termina el 8 de dic.",
      qty: "Limit 10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneslicedchunkorshreddedch", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      titleEs: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedhalfpie", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      titleEs: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pomwonderfulpomegranate", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "POM Wonderful Pomegranate — $2.5",
      titleEs: "POM Wonderful Pomegranate — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. POM Wonderful Pomegranate. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. POM Wonderful Pomegranate. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipst", storeId: "safewaysf", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Steak. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Steak. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshexpressfamilysizeshreds", storeId: "safewaysf", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      titleEs: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Express Family Size Shreds, 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Express Family Size Shreds, 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadamericancheese", storeId: "safewaysf", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head American Cheese — $9.99/lb",
      titleEs: "Boar's Head American Cheese — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head American Cheese. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head American Cheese. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadquesocheesedip10ozdel", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      titleEs: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectextrameatyporkl", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      titleEs: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Extra Meaty Pork Loin Back Ribs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Extra Meaty Pork Loin Back Ribs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebeeftacomeat", storeId: "safewaysf", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Beef Taco Meat — $9.99/lb",
      titleEs: "USDA Choice Beef Taco Meat — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Beef Taco Meat. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Beef Taco Meat. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hatfieldmarinatedpork", storeId: "safewaysf", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      titleEs: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gourmetcinnamonrollsorstickybu", storeId: "safewaysf", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      titleEs: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sweetpotatocouscoussalad", storeId: "safewaysf", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sweet Potato Couscous Salad — $9.99/lb",
      titleEs: "Sweet Potato Couscous Salad — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Sweet Potato Couscous Salad. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sweet Potato Couscous Salad. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "resersmainstbistrosidedish", storeId: "safewaysf", price: 5.49, was: null,
      type: "member", dealType: "weekly",
      title: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      titleEs: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshhalibutportion", storeId: "safewaysf", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Halibut Portion, 6-oz — $10.99 each",
      titleEs: "Fresh Halibut Portion, 6-oz — $10.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Halibut Portion, 6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Halibut Portion, 6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggspoptarts", storeId: "safewaysf", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      titleEs: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmerjohnsausagelinks", storeId: "safewaysf", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      titleEs: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Farmer John Sausage Links, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farmer John Sausage Links, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "criscocookingoil", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      titleEs: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Crisco Cooking Oil, 40-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crisco Cooking Oil, 40-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cheezitfamilysizecrackers178to", storeId: "safewaysf", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      titleEs: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rosinameatballs", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      titleEs: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rosina Meatballs, 18 to 26-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rosina Meatballs, 18 to 26-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pillsburycinnamonrollsgrandsbi", storeId: "safewaysf", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      titleEs: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneflavoredcreamer", storeId: "safewaysf", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      titleEs: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Flavored Creamer, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Flavored Creamer, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "opennaturesockeyesalmonfillets", storeId: "safewaysf", price: 14.99, was: null,
      type: "member", dealType: "weekly",
      title: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      titleEs: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "crystalgeyseralpinespringwater", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      titleEs: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bluediamondalmonds6ozcanruffle", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      titleEs: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpremierpicksuga", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      titleEs: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cutiesmandarins", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Cuties Mandarins, 3-lb — $5 each",
      titleEs: "Cuties Mandarins, 3-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Cuties Mandarins, 3-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cuties Mandarins, 3-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshsushimadefreshdailyselect", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      titleEs: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "delrealtamales24ozoscarmayerde", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      titleEs: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "blackberriesorraspberries", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blackberries or Raspberries — $2.5",
      titleEs: "Blackberries or Raspberries — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blackberries or Raspberries. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blackberries or Raspberries. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellibakingchips10to12oz", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      titleEs: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "primeribdinner", storeId: "safewaysf", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Prime Rib Dinner — $9.99",
      titleEs: "Prime Rib Dinner — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Prime Rib Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Prime Rib Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshatlanticsalmonportion7ozf", storeId: "safewaysf", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      titleEs: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpasta", storeId: "safewaysf", price: 1, was: null,
      type: "member", dealType: "daily",
      title: "Signature SELECT Pasta — $1",
      titleEs: "Signature SELECT Pasta — $1",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Pasta. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Pasta. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 5 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tazoteaconcentrate", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tazo Tea Concentrate, 32-oz — $3.99",
      titleEs: "Tazo Tea Concentrate, 32-oz — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Tazo Tea Concentrate, 32-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tazo Tea Concentrate, 32-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oncorentre", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      titleEs: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. On-Cor Entrée, 26 to 28-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. On-Cor Entrée, 26 to 28-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "josoltaquitosorsnacks", storeId: "safewaysf", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      titleEs: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bubblr", storeId: "safewaysf", price: 6.49, was: null,
      type: "member", dealType: "weekly",
      title: "BUBBL'R, 6-pack, 12-oz — $6.49",
      titleEs: "BUBBL'R, 6-pack, 12-oz — $6.49",
      terms: "Safeway weekly ad, Dec 2–8. BUBBL'R, 6-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. BUBBL'R, 6-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raosbrickovencrustpizza", storeId: "safewaysf", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      titleEs: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fritolayvarietypack", storeId: "safewaysf", price: 8.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      titleEs: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Limit 2 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Límite de 2 artículos. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "coombsfarmsmaplesyrup", storeId: "safewaysf", price: 8.49, was: null,
      type: "member", dealType: "weekly",
      title: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      titleEs: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      terms: "Safeway weekly ad, Dec 2–8. Coombs Farms Maple Syrup, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coombs Farms Maple Syrup, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "prsidentfetachunk", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Président Feta Chunk, 8-oz — $5.99 each",
      titleEs: "Président Feta Chunk, 8-oz — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Président Feta Chunk, 8-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Président Feta Chunk, 8-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "soltisupershotspack", storeId: "safewaysf", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      titleEs: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rockitapples", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rockit Apples, 3-lbs — $6.99 each",
      titleEs: "Rockit Apples, 3-lbs — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rockit Apples, 3-lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rockit Apples, 3-lbs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kraftgratedparmesancheese", storeId: "safewaysf", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "voortmanzerosugarwafersorcooki", storeId: "safewaysf", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      titleEs: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Voortman Zero Sugar Wafers or Cookies. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Voortman Zero Sugar Wafers or Cookies. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rondelspread", storeId: "safewaysf", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rondelé Spread, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rondelé Spread, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheycandybar", storeId: "safewaysf", price: 1.67, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Candy Bar — $1.67",
      titleEs: "Hershey Candy Bar — $1.67",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Candy Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Candy Bar. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "mmsholidaylaydownbag", storeId: "safewaysf", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      titleEs: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tobleronechocolatecandy", storeId: "safewaysf", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Toblerone Chocolate Candy — $3.5",
      titleEs: "Toblerone Chocolate Candy — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Toblerone Chocolate Candy. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Toblerone Chocolate Candy. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "12pieceholidayferrerorocher", storeId: "safewaysf", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      titleEs: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "royaldanskbuttercookies", storeId: "safewaysf", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      titleEs: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverchocolateornament", storeId: "safewaysf", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Chocolate Ornament — $2.5",
      titleEs: "Russell Stover Chocolate Ornament — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Chocolate Ornament. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Chocolate Ornament. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellixlholidaybag", storeId: "safewaysf", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      titleEs: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbars", storeId: "safewaysf", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      titleEs: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. CLIF Bars, 6.ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF Bars, 6.ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lunabars", storeId: "safewaysf", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      titleEs: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. LUNA Bars, 6 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LUNA Bars, 6 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "generalmillsfamilysizecereal15", storeId: "safewaysf", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      titleEs: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lavazzacoffee", storeId: "safewaysf", price: 8.99, was: null,
      type: "member", dealType: "monthly",
      title: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      titleEs: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      terms: "Safeway weekly ad, Dec 2–8. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatenglishmuffinsorsaralee", storeId: "safewaysf", price: 3.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      titleEs: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectsoup", storeId: "safewaysf", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      titleEs: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Soup, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Soup, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tridentchewinggum", storeId: "safewaysf", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Trident Chewing Gum — $1.25",
      titleEs: "Trident Chewing Gum — $1.25",
      terms: "Safeway weekly ad, Dec 2–8. Trident Chewing Gum. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Trident Chewing Gum. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
  ]
};

// California Sacramento, CA — Safeway weekly ad Dec 2–8, 2026 (Hank CSV, merged 2026-12-02).
// Anchor: Safeway, 1814 19th St, Sacramento. One store; items by reference to GPW_BAKERSFIELD.items.
const GPW_CA_SACRAMENTO = {
  meta: {
    city: "Sacramento, CA",
    kicker: "SACRAMENTO, CALIFORNIA",
    updated: "2026-12-02",
    updatedLabel: "Safeway weekly ad Dec 2–8, 2026 — 52 list-item prices + 109 extra food deals, verified Dec 2. Weekly-ad prices at this one anchor store; shelf prices checked Dec 2.",
    updatedLabelEs: "Anuncio semanal de Safeway 2–8 de dic. de 2026 — 52 precios de artículos de la lista + 109 ofertas extra de comida, verificados el 2 de dic. Precios del anuncio semanal en esta única tienda ancla; precios de estante verificados el 2 de dic.",
    adRollover: "2026-12-08T20:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — SAFEWAY AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE SAFEWAY",
    clockSub: "Current ad: Dec 2 – Dec 8, 2026. Prices in your cart can go UP Tuesday evening — check out before then.",
    clockSubEs: "Anuncio actual: 2 – 8 de dic. de 2026. Los precios en tu carrito pueden SUBIR el martes por la noche — paga antes de eso.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant price, tap any card for details. Table view has the 1 anchor store. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio en grande, toca cualquier tarjeta para ver los detalles. La vista de tabla tiene la única tienda ancla. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Safeway Sacramento is 1814 19th St — Monterey ZIPs (939xx) use this Sacramento ad (same prices on the checked basket) — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Safeway Sacramento está en 1814 19th St — los códigos postales de Monterey (939xx) usan este anuncio de Sacramento (mismos precios en la canasta revisada) — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "safewaysac", name: "Safeway", address: "1814 19th St, Sacramento", lat: 38.56794, lng: -121.48622, source: "safeway.com/weeklyad", cycle: "Wed–Tue", member: false },
  ],

  // Same 151 items as Bakersfield — shared by reference, not duplicated.
  items: GPW_BAKERSFIELD.items,

  prices: {
    eggs12: { safewaysac: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Lucerne Farms Eggs Large Cage Free, 12 ct" } },
    eggs18: { safewaysac: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cage Free Eggs, 18-ct. Large, Grade AA — Safeway weekly ad, Dec 2–8" } },
    milkhalf: { safewaysac: { p: 5.99, t: "shelf", v: "2026-12-02", note: "O Organics Whole Milk, Half Gallon; a2 59 oz $4.99 member is smaller than a half gallon" } },
    musclemilk: { safewaysac: { p: 11.99, t: "member", v: "2026-12-02", note: "Muscle Milk 26g Chocolate Protein Shake, 4-11 fl oz; shelf $12.99" } },
    coke: { safewaysac: { p: 6.99, t: "member", v: "2026-12-02", note: "Coca-Cola Classic 6-16.9 fl oz; shelf $7.99" } },
    benjerrys: { safewaysac: { p: 3.99, t: "member", v: "2026-12-02", note: "Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt — Safeway weekly ad, Dec 2–8" } },
    oil: { safewaysac: { p: 5.49, t: "member", v: "2026-12-02", note: "Signature SELECT Vegetable Oil, 48 fl oz; shelf $6.99" } },
    bustelo: { safewaysac: { p: 5.99, t: "member", v: "2026-12-02", note: "Cafe Bustelo Espresso Style Dark Roast Ground Coffee, 10 oz; shelf $9.99" } },
    cheddar: { safewaysac: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Shredded Medium Cheddar, 8 oz; shelf $4.49" } },
    doritos: { safewaysac: { p: 5.99, t: "member", v: "2026-12-02", note: "Doritos Nacho Cheese Party Size, 14.5 oz; shelf $7.29" } },
    cookspray: { safewaysac: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT Cooking Spray, 6 oz" } },
    bananas: { safewaysac: { p: 0.59, t: "shelf", v: "2026-12-02", note: "Bananas — Safeway weekly ad, Dec 2–8" } },
    onions: { safewaysac: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Yellow Onion, per lb; approx $1.49 each" } },
    potatoes: { safewaysac: { p: 0.6, t: "member", v: "2026-12-02", note: "5 lb bag $2.99 — Safeway weekly ad, Dec 2–8" } },
    lettuce: { safewaysac: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Iceberg Lettuce, 1 head" } },
    carrots: { safewaysac: { p: 2, t: "shelf", v: "2026-12-02", note: "Signature SELECT/FARMS Baby Peeled Carrots, 2 lb bag $3.99 - normalized to 1 lb" } },
    avocados: { safewaysac: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    peppers: { safewaysac: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    garlic: { safewaysac: { p: 0.5, t: "member", v: "2026-12-02", note: "Garlic or Shallot — Safeway weekly ad, Dec 2–8" } },
    lemons: { safewaysac: { p: 1, t: "member", v: "2026-12-02", note: "Lemon — Safeway weekly ad, Dec 2–8" } },
    limes: { safewaysac: { p: 0.5, t: "member", v: "2026-12-02", note: "Lime — Safeway weekly ad, Dec 2–8" } },
    celery: { safewaysac: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Celery, 1 bunch" } },
    mushrooms: { safewaysac: { p: 3, t: "shelf", v: "2026-12-02", note: "O Organics White Mushrooms Whole, 16 oz $5.99 - normalized to 8 oz; sliced 8 oz out of stock" } },
    cabbage: { safewaysac: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Green Cabbage, per lb; approx $3.98 each" } },
    cucumbers: { safewaysac: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    oranges: { safewaysac: { p: 1.69, t: "member", v: "2026-12-02", note: "Large Navel Oranges — Safeway weekly ad, Dec 2–8" } },
    apples: { safewaysac: { p: 1.49, t: "member", v: "2026-12-02", note: "Fuji or Gala Apples — Safeway weekly ad, Dec 2–8" } },
    grapes: { safewaysac: { p: 2.49, t: "member", v: "2026-12-02", note: "Autumn Crisp Green, Red or Black Seedless Grapes — Safeway weekly ad, Dec 2–8" } },
    chicken: { safewaysac: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    groundbeef: { safewaysac: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more — Safeway weekly ad, Dec 2–8" } },
    thighs: { safewaysac: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    porkchops: { safewaysac: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Pork Loin Chops Assorted Bone In Mega Pack, per lb; pack approx $15.76" } },
    steak: { safewaysac: { p: 27.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Top Loin NY Strip Steak Boneless, 3.5 lb pack $97.96" } },
    bacon: { safewaysac: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT thick cut bacon, 3-lb package $15 — Safeway weekly ad, Dec 2–8" } },
    sirloin: { safewaysac: { p: 18.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Top Sirloin Steak Thin Cut, 1 lb" } },
    chuckroast: { safewaysac: { p: 7.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Chuck Mock Tender Roast, 3 lb pack $23.97" } },
    rotisserie: { safewaysac: { p: 9.99, t: "shelf", v: "2026-12-02", note: "Signature CAFE Rosemary & Garlic Whole Rotisserie Chicken; $5 off Pepsi & rotisserie bundle coupon available" } },
    porkloin: { safewaysac: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Whole Boneless Pork Loin, 4 lb pack $15.96 - whole loin, not top loin roast" } },
    deliham: { safewaysac: { p: 12.99, t: "member", v: "2026-12-02", note: "Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham — Safeway weekly ad, Dec 2–8" } },
    groundpork: { safewaysac: { p: 6.99, t: "shelf", v: "2026-12-02", note: "New York Style 95% Lean Ground Pork, 1 lb - only ground pork in stock" } },
    chickentenders: { safewaysac: { p: 5, t: "member", v: "2026-12-02", note: "Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli — Safeway weekly ad, Dec 2–8" } },
    milkgal: { safewaysac: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Lucerne Whole Milk — Safeway weekly ad, Dec 2–8" } },
    butter: { safewaysac: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Butter Quarters, 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    slicedcheese: { safewaysac: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Slices Sharp Cheddar, 8 oz; shelf $4.49" } },
    creamcheese: { safewaysac: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cream Cheese, 8 oz" } },
    sourcream: { safewaysac: { p: 3.49, t: "member", v: "2026-12-02", note: "Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    cottagecheese: { safewaysac: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Lactaid Cottage Cheese, 16 oz" } },
    halfhalf: { safewaysac: { p: 7.49, t: "member", v: "2026-12-02", note: "Horizon Organic Half & Half, 1 qt; shelf $7.99" } },
    frozenpizza: { safewaysac: { p: 4.99, t: "member", v: "2026-12-02", note: "DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz — Safeway weekly ad, Dec 2–8" } },
    salmon: { safewaysac: { p: 3.43, t: "member", v: "2026-12-02", note: "Fresh Atlantic salmon whole fillet $10.99/lb — 5 oz portion — Safeway weekly ad, Dec 2–8" } },
    shrimp: { safewaysac: { p: 5.99, t: "clip", v: "2026-12-02", note: "Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen — Safeway weekly ad, Dec 2–8" } },
    saladkits: { safewaysac: { p: 3.99, t: "member", v: "2026-12-02", note: "Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz — Safeway weekly ad, Dec 2–8" } },
  },

  deals: [
    {
      itemId: "eggs18", storeId: "safewaysac", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 18 ct — $2.99",
      titleEs: "Huevos, 18 uds. — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "benjerrys", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ben & Jerry's, Half Baked pint — $3.99 each",
      titleEs: "Ben & Jerry's, Half Baked, pinta — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bananas", storeId: "safewaysac", price: 0.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 59¢/lb",
      titleEs: "Plátanos — 59¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Bananas. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bananas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "potatoes", storeId: "safewaysac", price: 0.6, was: null,
      type: "member", dealType: "weekly",
      title: "Russet potatoes — 60¢/lb",
      titleEs: "Papas russet — 60¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Russet Potatoes, 5-lb. bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Russet Potatoes, 5-lb. bag. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "avocados", storeId: "safewaysac", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Avocados — $1 each",
      titleEs: "Aguacates — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "peppers", storeId: "safewaysac", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Bell peppers — $1 each",
      titleEs: "Pimientos morrones — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "garlic", storeId: "safewaysac", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Garlic — 50¢ each",
      titleEs: "Ajo — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Garlic or Shallot. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Garlic or Shallot. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lemons", storeId: "safewaysac", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Lemons — $1 each",
      titleEs: "Limones — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Lemon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lemon. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "limes", storeId: "safewaysac", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Limes — 50¢ each",
      titleEs: "Limas — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Lime. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lime. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cucumbers", storeId: "safewaysac", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Cucumbers — $1 each",
      titleEs: "Pepinos — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oranges", storeId: "safewaysac", price: 1.69, was: null,
      type: "member", dealType: "weekly",
      title: "Navel oranges — $1.69/lb",
      titleEs: "Naranjas — $1.69/lb",
      terms: "Safeway weekly ad, Dec 2–8. Large Navel Oranges. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Large Navel Oranges. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "apples", storeId: "safewaysac", price: 1.49, was: null,
      type: "member", dealType: "weekly",
      title: "Gala apples — $1.49/lb",
      titleEs: "Manzanas Gala — $1.49/lb",
      terms: "Safeway weekly ad, Dec 2–8. Fuji or Gala Apples. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fuji or Gala Apples. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "grapes", storeId: "safewaysac", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Grapes — $2.49/lb",
      titleEs: "Uvas — $2.49/lb",
      terms: "Safeway weekly ad, Dec 2–8. Autumn Crisp Green, Red or Black Seedless Grapes. Limit 4 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Autumn Crisp Green, Red or Black Seedless Grapes. Límite de 4 lb. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chicken", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken breast — $2.99/lb",
      titleEs: "Pechuga de pollo — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "groundbeef", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ground beef, 80/20 — $5/lb",
      titleEs: "Carne molida de res, 80/20 — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "thighs", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken thighs / drumsticks — $2.99/lb",
      titleEs: "Muslos de pollo / piernitas — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bacon", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Bacon — $5 each",
      titleEs: "Tocino — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Thick Cut Bacon. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Thick Cut Bacon. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "deliham", storeId: "safewaysac", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sliced deli ham — $12.99/lb",
      titleEs: "Jamón rebanado — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chickentenders", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Chicken tenders — $5/lb",
      titleEs: "Tiras de pollo — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "milkgal", storeId: "safewaysac", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Milk, whole, gallon — $4.99",
      titleEs: "Leche entera, galón — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Whole Milk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Whole Milk. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "butter", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Butter — $3.99 each",
      titleEs: "Mantequilla — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Butter Quarters, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Butter Quarters, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sourcream", storeId: "safewaysac", price: 3.49, was: null,
      type: "member", dealType: "monthly",
      title: "Sour cream — $3.49",
      titleEs: "Crema agria — $3.49",
      terms: "Safeway weekly ad, Dec 2–8. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "frozenpizza", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Frozen pizza — $4.99 each",
      titleEs: "Pizza congelada — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "salmon", storeId: "safewaysac", price: 3.43, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion — $3.43 each",
      titleEs: "Porción de salmón fresco del Atlántico — $3.43 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Whole Fillet. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Whole Fillet. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "shrimp", storeId: "safewaysac", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Shrimp, raw — $5.99/lb",
      titleEs: "Camarones, crudos — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saladkits", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kit — $3.99 each",
      titleEs: "Kit de ensalada picada Taylor Farms — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raospastasauce", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      titleEs: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "layslayskettlecheetosorbaked", storeId: "safewaysac", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      titleEs: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipro", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Roast. Limit 2 pkgs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Roast. Límite de 2 paquetes. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmmilanosweetsimpl", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      titleEs: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneslicedchunkorshreddedch", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      titleEs: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "manischewitzchocolatecoins", storeId: "safewaysac", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      titleEs: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      terms: "Safeway weekly ad, Dec 2–8. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "simplejoysicedslicedloafcake", storeId: "safewaysac", price: 6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      titleEs: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      terms: "Safeway weekly ad, Dec 2–8. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebeeftacomeat", storeId: "safewaysac", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Beef Taco Meat — $9.99/lb",
      titleEs: "USDA Choice Beef Taco Meat — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Beef Taco Meat. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Beef Taco Meat. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "resersmainstbistrosidedish", storeId: "safewaysac", price: 5.49, was: null,
      type: "member", dealType: "weekly",
      title: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      titleEs: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshhalibutportion", storeId: "safewaysac", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Halibut Portion, 6-oz — $10.99 each",
      titleEs: "Fresh Halibut Portion, 6-oz — $10.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Halibut Portion, 6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Halibut Portion, 6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "morningstarfarmsmeatless", storeId: "safewaysac", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      titleEs: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "generalmillsfamilysizecereal15", storeId: "safewaysac", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      titleEs: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rosinameatballs", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      titleEs: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rosina Meatballs, 18 to 26-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rosina Meatballs, 18 to 26-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gatorade8pack20ozpoppiprebioti", storeId: "safewaysac", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      titleEs: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pillsburycinnamonrollsgrandsbi", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      titleEs: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sanfranciscobaycoffee", storeId: "safewaysac", price: 17.99, was: null,
      type: "member", dealType: "weekly",
      title: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      titleEs: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      terms: "Safeway weekly ad, Dec 2–8. San Francisco Bay Coffee, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. San Francisco Bay Coffee, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneflavoredcreamer", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      titleEs: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Flavored Creamer, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Flavored Creamer, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saintjamesyerbamate16ozcelsius", storeId: "safewaysac", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      titleEs: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "crystalgeyseralpinespringwater", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      titleEs: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bluediamondalmonds6ozcanruffle", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      titleEs: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpremierpicksuga", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      titleEs: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cutiesmandarins", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Cuties Mandarins, 3-lb — $5 each",
      titleEs: "Cuties Mandarins, 3-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Cuties Mandarins, 3-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cuties Mandarins, 3-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "overjoyedcheesecake", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      titleEs: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Overjoyed Cheesecake, 6-inch. Selected varieties. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Overjoyed Cheesecake, 6-inch. Selected varieties. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lavazzacoffee", storeId: "safewaysac", price: 8.99, was: null,
      type: "member", dealType: "monthly",
      title: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      titleEs: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      terms: "Safeway weekly ad, Dec 2–8. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshsushimadefreshdailyselect", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      titleEs: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "delrealtamales24ozoscarmayerde", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      titleEs: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "puddingringcake", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Pudding Ring Cake — $5 each",
      titleEs: "Pudding Ring Cake — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Pudding Ring Cake. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pudding Ring Cake. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellibakingchips10to12oz", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      titleEs: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "homestyleturkeydinner", storeId: "safewaysac", price: 79.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Homestyle Turkey Dinner — $79.99",
      titleEs: "Homestyle Turkey Dinner — $79.99",
      terms: "Safeway weekly ad, Dec 2–8. Homestyle Turkey Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Homestyle Turkey Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshatlanticsalmonportion7ozf", storeId: "safewaysac", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      titleEs: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggseggowaffles", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Kellogg's Eggo Waffles — $2.5",
      titleEs: "Kellogg's Eggo Waffles — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Eggo Waffles. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Eggo Waffles. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpasta", storeId: "safewaysac", price: 1, was: null,
      type: "member", dealType: "daily",
      title: "Signature SELECT Pasta — $1",
      titleEs: "Signature SELECT Pasta — $1",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Pasta. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Pasta. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 5 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola", storeId: "safewaysac", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      titleEs: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola, 1.25-ltr. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola, 1.25-ltr. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "nabiscoritztoastedchips", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      titleEs: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectunsaltedwalnuth", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      titleEs: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "dannongreekoikostriplezeroorto", storeId: "safewaysac", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      titleEs: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fatboyicecreamsandwiches", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      titleEs: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tazoteaconcentrate", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tazo Tea Concentrate, 32-oz — $3.99",
      titleEs: "Tazo Tea Concentrate, 32-oz — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Tazo Tea Concentrate, 32-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tazo Tea Concentrate, 32-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oncorentre", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      titleEs: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. On-Cor Entrée, 26 to 28-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. On-Cor Entrée, 26 to 28-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bubblr", storeId: "safewaysac", price: 6.49, was: null,
      type: "member", dealType: "weekly",
      title: "BUBBL'R, 6-pack, 12-oz — $6.49",
      titleEs: "BUBBL'R, 6-pack, 12-oz — $6.49",
      terms: "Safeway weekly ad, Dec 2–8. BUBBL'R, 6-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. BUBBL'R, 6-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fritolayvarietypack", storeId: "safewaysac", price: 8.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      titleEs: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Limit 2 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Límite de 2 artículos. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "coombsfarmsmaplesyrup", storeId: "safewaysac", price: 8.49, was: null,
      type: "member", dealType: "weekly",
      title: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      titleEs: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      terms: "Safeway weekly ad, Dec 2–8. Coombs Farms Maple Syrup, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coombs Farms Maple Syrup, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "prsidentfetachunk", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Président Feta Chunk, 8-oz — $5.99 each",
      titleEs: "Président Feta Chunk, 8-oz — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Président Feta Chunk, 8-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Président Feta Chunk, 8-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "soltisupershotspack", storeId: "safewaysac", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      titleEs: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rockitapples", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rockit Apples, 3-lbs — $6.99 each",
      titleEs: "Rockit Apples, 3-lbs — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rockit Apples, 3-lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rockit Apples, 3-lbs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kraftgratedparmesancheese", storeId: "safewaysac", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "doritostortillachips6to1075ozp", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      titleEs: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Limit 3 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Límite de 3 artículos. Termina el 8 de dic.",
      qty: "Limit 3", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "voortmanzerosugarwafersorcooki", storeId: "safewaysac", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      titleEs: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Voortman Zero Sugar Wafers or Cookies. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Voortman Zero Sugar Wafers or Cookies. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rondelspread", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rondelé Spread, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rondelé Spread, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "litehousefamilysizedressing", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      titleEs: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Litehouse Family Size Dressing, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Litehouse Family Size Dressing, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bonduellebistrograndebowl", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      titleEs: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "holidaypopcorntin", storeId: "safewaysac", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      titleEs: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      terms: "Safeway weekly ad, Dec 2–8. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spanglercandycanes", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Spangler Candy Canes — $2.5",
      titleEs: "Spangler Candy Canes — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Spangler Candy Canes. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spangler Candy Canes. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tobleronechocolatecandy", storeId: "safewaysac", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Toblerone Chocolate Candy — $3.5",
      titleEs: "Toblerone Chocolate Candy — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Toblerone Chocolate Candy. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Toblerone Chocolate Candy. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheyholidaylaydownbag", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      titleEs: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "12pieceholidayferrerorocher", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      titleEs: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "royaldanskbuttercookies", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      titleEs: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverbigbox", storeId: "safewaysac", price: 32.99, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      titleEs: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverchocolateornament", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Chocolate Ornament — $2.5",
      titleEs: "Russell Stover Chocolate Ornament — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Chocolate Ornament. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Chocolate Ornament. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellixlholidaybag", storeId: "safewaysac", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      titleEs: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbuildersbar", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF BUILDER'S Bar — $2.5",
      titleEs: "CLIF BUILDER'S Bar — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. CLIF BUILDER'S Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF BUILDER'S Bar. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbars", storeId: "safewaysac", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      titleEs: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. CLIF Bars, 6.ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF Bars, 6.ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pediasureshakes", storeId: "safewaysac", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      titleEs: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lunabars", storeId: "safewaysac", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      titleEs: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. LUNA Bars, 6 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LUNA Bars, 6 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshexpressfamilysizeshreds", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      titleEs: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Express Family Size Shreds, 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Express Family Size Shreds, 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "larommeeggchallahbread", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      titleEs: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Laromme Egg Challah Bread, 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Laromme Egg Challah Bread, 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "mmsholidaylaydownbag", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      titleEs: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "leancuisineentre6to11ozselecte", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.99",
      titleEs: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatvarietybread", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      titleEs: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat Variety Bread, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat Variety Bread, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadquesocheesedip10ozdel", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      titleEs: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sweetpotatocouscoussalad", storeId: "safewaysac", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sweet Potato Couscous Salad — $9.99/lb",
      titleEs: "Sweet Potato Couscous Salad — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Sweet Potato Couscous Salad. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sweet Potato Couscous Salad. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmgoldfishcrackers", storeId: "safewaysac", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      titleEs: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectsoup", storeId: "safewaysac", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      titleEs: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Soup, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Soup, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadamericancheese", storeId: "safewaysac", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head American Cheese — $9.99/lb",
      titleEs: "Boar's Head American Cheese — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head American Cheese. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head American Cheese. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "corepower26gproteinmilkshake", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Core Power 26g Protein Milk Shake — $3.99 each",
      titleEs: "Core Power 26g Protein Milk Shake — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Core Power 26g Protein Milk Shake. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Core Power 26g Protein Milk Shake. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pomwonderfulpomegranate", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "POM Wonderful Pomegranate — $2.5",
      titleEs: "POM Wonderful Pomegranate — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. POM Wonderful Pomegranate. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. POM Wonderful Pomegranate. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedrolls", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      titleEs: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "streitspotatopancakemix", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      titleEs: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectextrameatyporkl", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      titleEs: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Extra Meaty Pork Loin Back Ribs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Extra Meaty Pork Loin Back Ribs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola12pack12ozcansor8pack1", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      titleEs: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectapplesauce", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      titleEs: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatenglishmuffinsorsaralee", storeId: "safewaysac", price: 3.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      titleEs: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cheezitfamilysizecrackers178to", storeId: "safewaysac", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      titleEs: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggspoptarts", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      titleEs: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hatfieldmarinatedpork", storeId: "safewaysac", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      titleEs: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gourmetcinnamonrollsorstickybu", storeId: "safewaysac", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      titleEs: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "blackberriesorraspberries", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blackberries or Raspberries — $2.5",
      titleEs: "Blackberries or Raspberries — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blackberries or Raspberries. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blackberries or Raspberries. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "newmansownpizza", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "monthly",
      title: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      titleEs: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "primeribdinner", storeId: "safewaysac", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Prime Rib Dinner — $9.99",
      titleEs: "Prime Rib Dinner — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Prime Rib Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Prime Rib Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "opennaturesockeyesalmonfillets", storeId: "safewaysac", price: 14.99, was: null,
      type: "member", dealType: "weekly",
      title: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      titleEs: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink-20261229", storeId: "safewaysac", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 29 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmrichfrozenappetizer", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      titleEs: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedhalfpie", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      titleEs: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipst", storeId: "safewaysac", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Steak. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Steak. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "broccolicrowns", storeId: "safewaysac", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Broccoli Crowns — $2.99/lb",
      titleEs: "Broccoli Crowns — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Broccoli Crowns. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Broccoli Crowns. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kedemconcordsparklinggrapejuic", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      titleEs: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "yoplaityogurt", storeId: "safewaysac", price: 0.39, was: null,
      type: "clip", dealType: "weekly",
      title: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      titleEs: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Limit 10 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Límite de 10 artículos. Termina el 8 de dic.",
      qty: "Limit 10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "8piecefriedorroastedchicken", storeId: "safewaysac", price: 5.99, was: null,
      type: "member", dealType: "daily",
      title: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      titleEs: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. 8-PIECE FRIED OR ROASTED CHICKEN. Ends Dec 7.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 8-PIECE FRIED OR ROASTED CHICKEN. Termina el 7 de dic.",
      qty: "No limit shown",
      starts: "2026-12-06T21:00:00-08:00", expires: "2026-12-07T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "criscocookingoil", storeId: "safewaysac", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      titleEs: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Crisco Cooking Oil, 40-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crisco Cooking Oil, 40-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmerjohnsausagelinks", storeId: "safewaysac", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      titleEs: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Farmer John Sausage Links, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farmer John Sausage Links, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spiralhamdinner", storeId: "safewaysac", price: 89.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spiral Ham Dinner — $89.99",
      titleEs: "Spiral Ham Dinner — $89.99",
      terms: "Safeway weekly ad, Dec 2–8. Spiral Ham Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spiral Ham Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "panerasoup", storeId: "safewaysac", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      titleEs: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Panera Soup, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Panera Soup, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "josoltaquitosorsnacks", storeId: "safewaysac", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      titleEs: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tropicanaorangejuice", storeId: "safewaysac", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      titleEs: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Tropicana Orange Juice, 46-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tropicana Orange Juice, 46-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tridentchewinggum", storeId: "safewaysac", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Trident Chewing Gum — $1.25",
      titleEs: "Trident Chewing Gum — $1.25",
      terms: "Safeway weekly ad, Dec 2–8. Trident Chewing Gum. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Trident Chewing Gum. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "columbuscharcuteriesnacktray", storeId: "safewaysac", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      titleEs: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raosbrickovencrustpizza", storeId: "safewaysac", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      titleEs: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheycandybar", storeId: "safewaysac", price: 1.67, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Candy Bar — $1.67",
      titleEs: "Hershey Candy Bar — $1.67",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Candy Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Candy Bar. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
  ]
};

// California Stockton, CA — Safeway weekly ad Dec 2–8, 2026 (Hank CSV, merged 2026-12-02).
// Anchor: Safeway, 2808 Country Club Blvd, Stockton. One store; items by reference to GPW_BAKERSFIELD.items.
const GPW_CA_STOCKTON = {
  meta: {
    city: "Stockton, CA",
    kicker: "STOCKTON, CALIFORNIA",
    updated: "2026-12-02",
    updatedLabel: "Safeway weekly ad Dec 2–8, 2026 — 53 list-item prices + 109 extra food deals, verified Dec 2. Weekly-ad prices at this one anchor store; shelf prices checked Dec 2. Same ad as Sacramento except Fuji/Gala apples ($0.99/lb here vs $1.49) and Lean Cuisine entrees ($2.50 vs $2.99).",
    updatedLabelEs: "Anuncio semanal de Safeway 2–8 de dic. de 2026 — 53 precios de artículos de la lista + 109 ofertas extra de comida, verificados el 2 de dic. Precios del anuncio semanal en esta única tienda ancla; precios de estante verificados el 2 de dic. Mismo anuncio que Sacramento excepto las manzanas Fuji/Gala ($0.99/lb aquí vs $1.49) y las cenas Lean Cuisine ($2.50 vs $2.99).",
    adRollover: "2026-12-08T20:59:00-08:00",
    adRolloverLabel: "⏰ DEAL CLOCK — SAFEWAY AD ENDS",
    adRolloverLabelEs: "⏰ RELOJ DE OFERTAS — TERMINA EL ANUNCIO DE SAFEWAY",
    clockSub: "Current ad: Dec 2 – Dec 8, 2026. Prices in your cart can go UP Tuesday evening — check out before then.",
    clockSubEs: "Anuncio actual: 2 – 8 de dic. de 2026. Los precios en tu carrito pueden SUBIR el martes por la noche — paga antes de eso.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant price, tap any card for details. Table view has the 1 anchor store. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. Verified dates turn orange after 2 weeks and red after 4 weeks, so you can see how fresh a price is.",
    pricesSubEs: "La vista de anuncio muestra cada artículo como un anuncio semanal — foto, precio en grande, toca cualquier tarjeta para ver los detalles. La vista de tabla tiene la única tienda ancla. Los precios se comparan por precio unitario ($/lb, $/oz, $/huevo) con un solo tamaño fijo por artículo. <span class=\"tag tag-clip\">CUPÓN</span> significa que primero hay que recortar un cupón. Las fechas de verificación se vuelven naranjas después de 2 semanas y rojas después de 4 semanas, para que veas qué tan fresco es un precio.",
    tableNote: "Safeway Stockton is 2808 Country Club Blvd — its ad matches Sacramento's except Fuji/Gala apples ($0.99/lb here vs $1.49) and Lean Cuisine entrees ($2.50 vs $2.99) — its weekly ad (Dec 2–8) is the source for its prices, food deals only, no alcohol.",
    tableNoteEs: "Safeway Stockton está en 2808 Country Club Blvd — su anuncio coincide con el de Sacramento excepto las manzanas Fuji/Gala ($0.99/lb aquí vs $1.49) y las cenas Lean Cuisine ($2.50 vs $2.99) — su anuncio semanal (2–8 de dic.) es la fuente de sus precios, solo ofertas de comida, sin alcohol.",
  },

  stores: [
    { id: "safewaystockton", name: "Safeway", address: "2808 Country Club Blvd, Stockton", lat: 37.96232, lng: -121.33754, source: "safeway.com/weeklyad", cycle: "Wed–Tue", member: false },
  ],

  // Same 151 items as Bakersfield — shared by reference, not duplicated.
  items: GPW_BAKERSFIELD.items,

  prices: {
    eggs12: { safewaystockton: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Lucerne Farms Eggs Large Cage Free, 12 ct" } },
    eggs18: { safewaystockton: { p: 2.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cage Free Eggs, 18-ct. Large, Grade AA — Safeway weekly ad, Dec 2–8" } },
    milkhalf: { safewaystockton: { p: 2.79, t: "shelf", v: "2026-12-02", note: "Lucerne Milk, Half Gallon; Crystal $4.29" } },
    musclemilk: { safewaystockton: { p: 11.99, t: "member", v: "2026-12-02", note: "Muscle Milk 26g Chocolate Protein Shake, 4-11 fl oz; shelf $12.99" } },
    coke: { safewaystockton: { p: 6.99, t: "member", v: "2026-12-02", note: "Coca-Cola Classic 6-16.9 fl oz; shelf $7.99" } },
    broccoli: { safewaystockton: { p: 3.49, t: "shelf", v: "2026-12-02", note: "Signature SELECT Broccoli Florets Petite Steam In Bag, 12 oz; fresh bag out of stock; Green Giant Steamers $3.99" } },
    benjerrys: { safewaystockton: { p: 3.99, t: "member", v: "2026-12-02", note: "Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt — Safeway weekly ad, Dec 2–8" } },
    oil: { safewaystockton: { p: 5.49, t: "member", v: "2026-12-02", note: "Signature SELECT Vegetable Oil, 48 fl oz; shelf $6.99" } },
    bustelo: { safewaystockton: { p: 4.99, t: "member", v: "2026-12-02", note: "Cafe Bustelo Espresso Style Dark Roast Ground Coffee, 10 oz; shelf $8.99" } },
    cheddar: { safewaystockton: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Shredded Sharp Cheddar, 8 oz; shelf $4.49" } },
    doritos: { safewaystockton: { p: 5.99, t: "member", v: "2026-12-02", note: "Doritos Nacho Cheese Party Size, 14.5 oz; shelf $7.29" } },
    cookspray: { safewaystockton: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT Cooking Spray, 6 oz" } },
    bananas: { safewaystockton: { p: 0.59, t: "shelf", v: "2026-12-02", note: "Bananas — Safeway weekly ad, Dec 2–8" } },
    onions: { safewaystockton: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Yellow Onion, per lb; approx $1.49 each" } },
    potatoes: { safewaystockton: { p: 0.6, t: "member", v: "2026-12-02", note: "5 lb bag $2.99 — Safeway weekly ad, Dec 2–8" } },
    lettuce: { safewaystockton: { p: 2.49, t: "shelf", v: "2026-12-02", note: "Iceberg Lettuce, 1 head" } },
    carrots: { safewaystockton: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Signature SELECT/FARMS Baby-Cut Peeled Carrots, 16 oz (1 lb bag)" } },
    avocados: { safewaystockton: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    peppers: { safewaystockton: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    garlic: { safewaystockton: { p: 0.5, t: "member", v: "2026-12-02", note: "Garlic or Shallot — Safeway weekly ad, Dec 2–8" } },
    lemons: { safewaystockton: { p: 1, t: "member", v: "2026-12-02", note: "Lemon — Safeway weekly ad, Dec 2–8" } },
    limes: { safewaystockton: { p: 0.5, t: "member", v: "2026-12-02", note: "Lime — Safeway weekly ad, Dec 2–8" } },
    celery: { safewaystockton: { p: 1.99, t: "shelf", v: "2026-12-02", note: "Celery, 1 bunch" } },
    mushrooms: { safewaystockton: { p: 4.49, t: "shelf", v: "2026-12-02", note: "Signature Select White Sliced Mushrooms, 8 oz" } },
    cabbage: { safewaystockton: { p: 0.99, t: "shelf", v: "2026-12-02", note: "Green Cabbage, per lb; approx $1.98 each" } },
    cucumbers: { safewaystockton: { p: 1, t: "member", v: "2026-12-02", note: "Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper — Safeway weekly ad, Dec 2–8" } },
    oranges: { safewaystockton: { p: 1.69, t: "member", v: "2026-12-02", note: "Large Navel Oranges — Safeway weekly ad, Dec 2–8" } },
    apples: { safewaystockton: { p: 0.99, t: "member", v: "2026-12-02", note: "Fuji or Gala Apples — Safeway weekly ad, Dec 2–8" } },
    grapes: { safewaystockton: { p: 2.49, t: "member", v: "2026-12-02", note: "Autumn Crisp Green, Red or Black Seedless Grapes — Safeway weekly ad, Dec 2–8" } },
    chicken: { safewaystockton: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    groundbeef: { safewaystockton: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more — Safeway weekly ad, Dec 2–8" } },
    thighs: { safewaystockton: { p: 2.99, t: "member", v: "2026-12-02", note: "Signature SELECT Boneless Skinless Chicken Breasts or Thighs — Safeway weekly ad, Dec 2–8" } },
    porkchops: { safewaystockton: { p: 5, t: "clip", v: "2026-12-02", note: "Signature SELECT Pork Sirloin Chop Multi Meal Deal, 1 lb; shelf $6.99; clip $5.00 each w/ buy 4; thin-cut top loin $12.49/lb" } },
    steak: { safewaystockton: { p: 25.99, t: "shelf", v: "2026-12-02", note: "USDA Choice NY Strip, 3 lb pack $77.97; 1 lb pack $28.99/lb" } },
    bacon: { safewaystockton: { p: 5, t: "member", v: "2026-12-02", note: "Signature SELECT thick cut bacon, 3-lb package $15 — Safeway weekly ad, Dec 2–8" } },
    sirloin: { safewaystockton: { p: 18.99, t: "shelf", v: "2026-12-02", note: "USDA Choice Beef Top Sirloin Steak Thin Cut, 1 lb" } },
    chuckroast: { safewaystockton: { p: 9.99, t: "member", v: "2026-12-02", note: "USDA Choice Beef Chuck Pot Roast Boneless, 2.5 lb pack $24.98; shelf $44.97" } },
    porkloin: { safewaystockton: { p: 10.99, t: "shelf", v: "2026-12-02", note: "Pork Top Loin Roast Boneless, 2.5 lb pack $27.48" } },
    stewmeat: { safewaystockton: { p: 8.99, t: "member", v: "2026-12-02", note: "USDA Choice Beef Stew Meat, 1.5 lb pack $13.49; was $20.99" } },
    deliham: { safewaystockton: { p: 12.99, t: "member", v: "2026-12-02", note: "Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham — Safeway weekly ad, Dec 2–8" } },
    groundpork: { safewaystockton: { p: 6.99, t: "shelf", v: "2026-12-02", note: "New York Style 95% Lean Ground Pork, 1 lb - only ground pork in stock" } },
    chickentenders: { safewaystockton: { p: 5, t: "member", v: "2026-12-02", note: "Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli — Safeway weekly ad, Dec 2–8" } },
    milkgal: { safewaystockton: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Lucerne Whole Milk — Safeway weekly ad, Dec 2–8" } },
    butter: { safewaystockton: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Butter Quarters, 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    slicedcheese: { safewaystockton: { p: 3.99, t: "member", v: "2026-12-02", note: "Lucerne Slices Sharp Cheddar, 8 oz; shelf $4.49" } },
    creamcheese: { safewaystockton: { p: 3.99, t: "shelf", v: "2026-12-02", note: "Lucerne Cream Cheese, 8 oz; Philadelphia $5.99" } },
    sourcream: { safewaystockton: { p: 3.49, t: "member", v: "2026-12-02", note: "Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties — Safeway weekly ad, Dec 2–8" } },
    cottagecheese: { safewaystockton: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Lactaid Cottage Cheese, 16 oz" } },
    halfhalf: { safewaystockton: { p: 4.99, t: "shelf", v: "2026-12-02", note: "Clover Sonoma Half & Half, 1 qt" } },
    frozenpizza: { safewaystockton: { p: 4.99, t: "member", v: "2026-12-02", note: "DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz — Safeway weekly ad, Dec 2–8" } },
    salmon: { safewaystockton: { p: 3.43, t: "member", v: "2026-12-02", note: "Fresh Atlantic salmon whole fillet $10.99/lb — 5 oz portion — Safeway weekly ad, Dec 2–8" } },
    shrimp: { safewaystockton: { p: 5.99, t: "clip", v: "2026-12-02", note: "Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen — Safeway weekly ad, Dec 2–8" } },
    saladkits: { safewaystockton: { p: 3.99, t: "member", v: "2026-12-02", note: "Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz — Safeway weekly ad, Dec 2–8" } },
  },

  deals: [
    {
      itemId: "eggs18", storeId: "safewaystockton", price: 2.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Eggs, 18 ct — $2.99",
      titleEs: "Huevos, 18 uds. — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Cage Free Eggs, 18-ct. Large, Grade AA. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "benjerrys", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ben & Jerry's, Half Baked pint — $3.99 each",
      titleEs: "Ben & Jerry's, Half Baked, pinta — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ben & Jerry's Ice Cream Pint. Ice Cream Bars 4-pack. Breyers 1.5-qt. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bananas", storeId: "safewaystockton", price: 0.59, was: null,
      type: "shelf", dealType: "weekly",
      title: "Bananas — 59¢/lb",
      titleEs: "Plátanos — 59¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Bananas. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bananas. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "potatoes", storeId: "safewaystockton", price: 0.6, was: null,
      type: "member", dealType: "weekly",
      title: "Russet potatoes — 60¢/lb",
      titleEs: "Papas russet — 60¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Russet Potatoes, 5-lb. bag. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Russet Potatoes, 5-lb. bag. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "avocados", storeId: "safewaystockton", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Avocados — $1 each",
      titleEs: "Aguacates — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "peppers", storeId: "safewaystockton", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Bell peppers — $1 each",
      titleEs: "Pimientos morrones — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "garlic", storeId: "safewaystockton", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Garlic — 50¢ each",
      titleEs: "Ajo — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Garlic or Shallot. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Garlic or Shallot. Termina el 8 de dic.",
      qty: "Buy 2 for $1", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lemons", storeId: "safewaystockton", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Lemons — $1 each",
      titleEs: "Limones — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Lemon. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lemon. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "limes", storeId: "safewaystockton", price: 0.5, was: null,
      type: "member", dealType: "weekly",
      title: "Limes — 50¢ each",
      titleEs: "Limas — 50¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Lime. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lime. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cucumbers", storeId: "safewaystockton", price: 1, was: null,
      type: "member", dealType: "weekly",
      title: "Cucumbers — $1 each",
      titleEs: "Pepinos — $1 each",
      terms: "Safeway weekly ad, Dec 2–8. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hass Avocado, Mango, Eggplant, Cucumber, Red, Orange, Yellow or Green Bell Pepper. Termina el 8 de dic.",
      qty: "Buy 10 for $10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oranges", storeId: "safewaystockton", price: 1.69, was: null,
      type: "member", dealType: "weekly",
      title: "Navel oranges — $1.69/lb",
      titleEs: "Naranjas — $1.69/lb",
      terms: "Safeway weekly ad, Dec 2–8. Large Navel Oranges. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Large Navel Oranges. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "apples", storeId: "safewaystockton", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gala apples — 99¢/lb",
      titleEs: "Manzanas Gala — 99¢/lb",
      terms: "Safeway weekly ad, Dec 2–8. Fuji or Gala Apples. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fuji or Gala Apples. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "grapes", storeId: "safewaystockton", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Grapes — $2.49/lb",
      titleEs: "Uvas — $2.49/lb",
      terms: "Safeway weekly ad, Dec 2–8. Autumn Crisp Green, Red or Black Seedless Grapes. Limit 4 lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Autumn Crisp Green, Red or Black Seedless Grapes. Límite de 4 lb. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chicken", storeId: "safewaystockton", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken breast — $2.99/lb",
      titleEs: "Pechuga de pollo — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "groundbeef", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ground beef, 80/20 — $5/lb",
      titleEs: "Carne molida de res, 80/20 — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT 80% Lean Ground Beef Mega Pack, 6-lb. or more. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "thighs", storeId: "safewaystockton", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Chicken thighs / drumsticks — $2.99/lb",
      titleEs: "Muslos de pollo / piernitas — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Boneless Skinless Chicken Breasts or Thighs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bacon", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Bacon — $5 each",
      titleEs: "Tocino — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Thick Cut Bacon. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Thick Cut Bacon. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "deliham", storeId: "safewaystockton", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sliced deli ham — $12.99/lb",
      titleEs: "Jamón rebanado — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head SmokeMaster Beechwood Smoked Black Forest Ham. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "chickentenders", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Chicken tenders — $5/lb",
      titleEs: "Tiras de pollo — $5/lb",
      terms: "Safeway weekly ad, Dec 2–8. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Chicken Tenders Original or Nashville Hot. Tater Kegs Original. BBQ Rib Tips Available in the Deli. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "milkgal", storeId: "safewaystockton", price: 4.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Milk, whole, gallon — $4.99",
      titleEs: "Leche entera, galón — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Whole Milk. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Whole Milk. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "butter", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Butter — $3.99 each",
      titleEs: "Mantequilla — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Butter Quarters, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Butter Quarters, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sourcream", storeId: "safewaystockton", price: 3.49, was: null,
      type: "member", dealType: "monthly",
      title: "Sour cream — $3.49",
      titleEs: "Crema agria — $3.49",
      terms: "Safeway weekly ad, Dec 2–8. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Daisy Sour Cream Squeeze or Dip, 14 to 16-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "frozenpizza", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Frozen pizza — $4.99 each",
      titleEs: "Pizza congelada — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. DiGiorno Rising Crust or Hand-Tossed Pizza 15 to 29.3-oz. Hot Pockets 17 to 18-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "salmon", storeId: "safewaystockton", price: 3.43, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion — $3.43 each",
      titleEs: "Porción de salmón fresco del Atlántico — $3.43 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Whole Fillet. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Whole Fillet. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "shrimp", storeId: "safewaystockton", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Shrimp, raw — $5.99/lb",
      titleEs: "Camarones, crudos — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Waterfront Bistro Colossal Raw Shrimp, 13 to 15 ct. Sold in a 2-lb. Bag. Frozen. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saladkits", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kit — $3.99 each",
      titleEs: "Kit de ensalada picada Taylor Farms — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Taylor Farms Chopped Salad Kit 7.3 to 13.5 oz. Fresh Express Salad Kit 6.7 to 11.9 oz. Termina el 8 de dic.",
      qty: "Buy 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "generalmillsfamilysizecereal15", storeId: "safewaystockton", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      titleEs: "General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. General Mills Family Size Cereal 15 to 24-oz. Nature Valley Protein Bars 5-ct. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "manischewitzchocolatecoins", storeId: "safewaystockton", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      titleEs: "Manischewitz Chocolate Coins, 0.53-oz. Selected varieties — 99¢",
      terms: "Safeway weekly ad, Dec 2–8. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Manischewitz Chocolate Coins, 0.53-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "streitspotatopancakemix", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      titleEs: "Streit's Potato Pancake Mix, 6-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Streit's Potato Pancake Mix, 6-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectapplesauce", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      titleEs: "Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Apple Sauce, 46 to 48-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshexpressfamilysizeshreds", storeId: "safewaystockton", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      titleEs: "Fresh Express Family Size Shreds, 14-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Express Family Size Shreds, 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Express Family Size Shreds, 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "resersmainstbistrosidedish", storeId: "safewaystockton", price: 5.49, was: null,
      type: "member", dealType: "weekly",
      title: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      titleEs: "Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties — $5.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Reser's Main St. Bistro Side Dish, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadquesocheesedip10ozdel", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      titleEs: "Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head Queso Cheese Dip 10-oz. Deli Tortilla Chips 16-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "boarsheadamericancheese", storeId: "safewaystockton", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Boar's Head American Cheese — $9.99/lb",
      titleEs: "Boar's Head American Cheese — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Boar's Head American Cheese. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Boar's Head American Cheese. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sweetpotatocouscoussalad", storeId: "safewaystockton", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Sweet Potato Couscous Salad — $9.99/lb",
      titleEs: "Sweet Potato Couscous Salad — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Sweet Potato Couscous Salad. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sweet Potato Couscous Salad. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "monthly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 29 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "primeribdinner", storeId: "safewaystockton", price: 9.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Prime Rib Dinner — $9.99",
      titleEs: "Prime Rib Dinner — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Prime Rib Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Prime Rib Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kedemconcordsparklinggrapejuic", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      titleEs: "Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kedem Concord Sparkling Grape Juice, 25.4-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "8piecefriedorroastedchicken", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "daily",
      title: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      titleEs: "8-PIECE FRIED OR ROASTED CHICKEN — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. 8-PIECE FRIED OR ROASTED CHICKEN. Ends Dec 7.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 8-PIECE FRIED OR ROASTED CHICKEN. Termina el 7 de dic.",
      qty: "No limit shown",
      starts: "2026-12-06T21:00:00-08:00", expires: "2026-12-07T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola12pack12ozcansor8pack1", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      titleEs: "Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola 12-pack, 12-oz. cans or 8-pack, 12-oz. bottles. Topo Chico Sabores 8-pack, 12-oz. Selected varieties. smartwater 6-pack, 16.9-oz. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tropicanaorangejuice", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      titleEs: "Tropicana Orange Juice, 46-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Tropicana Orange Juice, 46-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tropicana Orange Juice, 46-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "saintjamesyerbamate16ozcelsius", storeId: "safewaystockton", price: 1.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      titleEs: "Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Saint James Yerba Mate 16-oz. Celsius Sparkling Energy 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fatboyicecreamsandwiches", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      titleEs: "Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fat Boy Ice Cream Sandwiches, 8 to 9 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "morningstarfarmsmeatless", storeId: "safewaystockton", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      titleEs: "MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. MorningStar Farms Meatless, $2.5 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "leancuisineentre6to11ozselecte", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.5",
      titleEs: "Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lean Cuisine Entrée 6 to 11-oz. Selected varieties. Stouffer's Entrée 8.37 to 12.62-oz. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "layslayskettlecheetosorbaked", storeId: "safewaystockton", price: 2.49, was: null,
      type: "member", dealType: "weekly",
      title: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      titleEs: "Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties — $2.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lay's, Lay's Kettle, Cheetos or Baked, 5 to 10-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "Buy 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipro", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Roast — $5.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Roast. Limit 2 pkgs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Roast. Límite de 2 paquetes. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmmilanosweetsimpl", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      titleEs: "Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Milano, Sweet & Simple or Chunk Cookies 5 to 8.6-oz. Nabisco Ritz Sandwich Crackers 8-ct. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "yoplaityogurt", storeId: "safewaystockton", price: 0.39, was: null,
      type: "clip", dealType: "weekly",
      title: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      titleEs: "Yoplait Yogurt, 4 to 6-oz. Selected varieties — 39¢ each",
      terms: "Safeway weekly ad, Dec 2–8. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Limit 10 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Yoplait Yogurt, 4 to 6-oz. Selected varieties. Límite de 10 artículos. Termina el 8 de dic.",
      qty: "Limit 10", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneslicedchunkorshreddedch", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      titleEs: "Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Limit 4 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Sliced, Chunk or Shredded Cheese, 24-oz. Sliced or 32-oz. Chunk or Shredded. Selected varieties. Límite de 4 artículos. Termina el 8 de dic.",
      qty: "Limit 4", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedhalfpie", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      titleEs: "Fresh Baked Half Pie, Half 9-inch. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Half Pie, Half 9-inch. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pomwonderfulpomegranate", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "POM Wonderful Pomegranate — $2.5",
      titleEs: "POM Wonderful Pomegranate — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. POM Wonderful Pomegranate. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. POM Wonderful Pomegranate. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebonelessbeeftritipst", storeId: "safewaystockton", price: 12.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      titleEs: "USDA Choice Boneless Beef Tri Tip Steak — $12.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Boneless Beef Tri Tip Steak. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Boneless Beef Tri Tip Steak. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "simplejoysicedslicedloafcake", storeId: "safewaystockton", price: 6, was: null,
      type: "shelf", dealType: "weekly",
      title: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      titleEs: "Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties — $6 each",
      terms: "Safeway weekly ad, Dec 2–8. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Simple Joys Iced Sliced Loaf Cake, 14.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "broccolicrowns", storeId: "safewaystockton", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Broccoli Crowns — $2.99/lb",
      titleEs: "Broccoli Crowns — $2.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Broccoli Crowns. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Broccoli Crowns. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshbakedrolls", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      titleEs: "Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Baked Rolls, 6-ct. Sandwich or Kaiser. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectextrameatyporkl", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      titleEs: "Signature SELECT Extra Meaty Pork Loin Back Ribs — $4.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Extra Meaty Pork Loin Back Ribs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Extra Meaty Pork Loin Back Ribs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "usdachoicebeeftacomeat", storeId: "safewaystockton", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "USDA Choice Beef Taco Meat — $9.99/lb",
      titleEs: "USDA Choice Beef Taco Meat — $9.99/lb",
      terms: "Safeway weekly ad, Dec 2–8. USDA Choice Beef Taco Meat. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. USDA Choice Beef Taco Meat. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hatfieldmarinatedpork", storeId: "safewaystockton", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      titleEs: "Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hatfield Marinated Pork, 18.4 to 22-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gourmetcinnamonrollsorstickybu", storeId: "safewaystockton", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      titleEs: "Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gourmet Cinnamon Rolls or Sticky Buns, 4-ct. Gourmet. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshhalibutportion", storeId: "safewaystockton", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Halibut Portion, 6-oz — $10.99 each",
      titleEs: "Fresh Halibut Portion, 6-oz — $10.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Halibut Portion, 6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Halibut Portion, 6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raospastasauce", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      titleEs: "Rao's Pasta Sauce, 15 to 24-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Pasta Sauce, 15 to 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectsoup", storeId: "safewaystockton", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      titleEs: "Signature SELECT Soup, 24-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Soup, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Soup, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pepperidgefarmgoldfishcrackers", storeId: "safewaystockton", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      titleEs: "Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pepperidge Farm Goldfish Crackers or Crisps 4 to 8-oz. Bugles, Chex Mix or Gardetto's Snack Mix 7.5 to 8.6-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggspoptarts", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      titleEs: "Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Pop-Tarts, 12 ct. Protein Pop-Tarts 8 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatenglishmuffinsorsaralee", storeId: "safewaystockton", price: 3.49, was: null,
      type: "clip", dealType: "weekly",
      title: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      titleEs: "Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties — $3.49 each",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat English Muffins or Sara Lee Deluxe Bagels, 12.5 to 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "criscocookingoil", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      titleEs: "Crisco Cooking Oil, 40-oz. Selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Crisco Cooking Oil, 40-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crisco Cooking Oil, 40-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cheezitfamilysizecrackers178to", storeId: "safewaystockton", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      titleEs: "Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cheez-It Family Size Crackers 17.8 to 21-oz. Nabisco Family Size Oreo Cookies 10.68 to 18.71-oz. Snack Crackers 11.5 to 14-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rosinameatballs", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      titleEs: "Rosina Meatballs, 18 to 26-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rosina Meatballs, 18 to 26-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rosina Meatballs, 18 to 26-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "gatorade8pack20ozpoppiprebioti", storeId: "safewaystockton", price: 6.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      titleEs: "Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Gatorade 8-pack, 20-oz. Poppi Prebiotic Soda 4-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pillsburycinnamonrollsgrandsbi", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      titleEs: "Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pillsbury Cinnamon Rolls, Grands! Biscuits or Crescents, 8 to 16.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "sanfranciscobaycoffee", storeId: "safewaystockton", price: 17.99, was: null,
      type: "member", dealType: "weekly",
      title: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      titleEs: "San Francisco Bay Coffee, 32-oz. Selected varieties — $17.99 each",
      terms: "Safeway weekly ad, Dec 2–8. San Francisco Bay Coffee, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. San Francisco Bay Coffee, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lucerneflavoredcreamer", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      titleEs: "Lucerne Flavored Creamer, 32-oz. Selected varieties — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Lucerne Flavored Creamer, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Lucerne Flavored Creamer, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "opennaturesockeyesalmonfillets", storeId: "safewaystockton", price: 14.99, was: null,
      type: "member", dealType: "weekly",
      title: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      titleEs: "Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties — $14.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Open Nature Sockeye Salmon Fillets, 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "crystalgeyseralpinespringwater", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      titleEs: "Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Crystal Geyser Alpine Spring Water, 35-pack, 16.9-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bluediamondalmonds6ozcanruffle", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      titleEs: "Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blue Diamond Almonds 6-oz. can. Ruffles Potato Chips 7.25 to 8.5-oz. Fritos 9.25 to 10-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpremierpicksuga", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "monthly",
      title: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      titleEs: "Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Premier Pick SugarBee Apples, 2-lb. bag. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cutiesmandarins", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Cuties Mandarins, 3-lb — $5 each",
      titleEs: "Cuties Mandarins, 3-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Cuties Mandarins, 3-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Cuties Mandarins, 3-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "overjoyedcheesecake", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      titleEs: "Overjoyed Cheesecake, 6-inch. Selected varieties — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Overjoyed Cheesecake, 6-inch. Selected varieties. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Overjoyed Cheesecake, 6-inch. Selected varieties. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lavazzacoffee", storeId: "safewaystockton", price: 8.99, was: null,
      type: "member", dealType: "monthly",
      title: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      titleEs: "LavAzza Coffee, 10.5 to 12-oz. Selected varieties — $8.99",
      terms: "Safeway weekly ad, Dec 2–8. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LavAzza Coffee, 10.5 to 12-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshsushimadefreshdailyselect", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      titleEs: "Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Sushi Made Fresh Daily. Selected varieties. The Corner Booth Flatbread Pizza 8.41 to 8.51-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "delrealtamales24ozoscarmayerde", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      titleEs: "Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Del Real Tamales 24-oz. Oscar Mayer Deli Fresh Family Pack Lunchmeat 16-oz. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "blackberriesorraspberries", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Blackberries or Raspberries — $2.5",
      titleEs: "Blackberries or Raspberries — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Blackberries or Raspberries. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Blackberries or Raspberries. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "puddingringcake", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Pudding Ring Cake — $5 each",
      titleEs: "Pudding Ring Cake — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Pudding Ring Cake. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Pudding Ring Cake. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellibakingchips10to12oz", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      titleEs: "Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli Baking Chips 10 to 12-oz. Selected varieties. King Arthur Unbleached Flour 5-lb. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "homestyleturkeydinner", storeId: "safewaystockton", price: 79.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Homestyle Turkey Dinner — $79.99",
      titleEs: "Homestyle Turkey Dinner — $79.99",
      terms: "Safeway weekly ad, Dec 2–8. Homestyle Turkey Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Homestyle Turkey Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spiralhamdinner", storeId: "safewaystockton", price: 89.99, was: null,
      type: "shelf", dealType: "weekly",
      title: "Spiral Ham Dinner — $89.99",
      titleEs: "Spiral Ham Dinner — $89.99",
      terms: "Safeway weekly ad, Dec 2–8. Spiral Ham Dinner. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spiral Ham Dinner. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "freshatlanticsalmonportion7ozf", storeId: "safewaystockton", price: 5, was: null,
      type: "member", dealType: "daily",
      title: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      titleEs: "Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen — $5 each",
      terms: "Safeway weekly ad, Dec 2–8. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Fresh Atlantic Salmon Portion 7-oz. Farm raised. Includes marinated portion. Wild Caught Lobster Tail 3-oz. Previously Frozen. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "No limit shown",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kelloggseggowaffles", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "daily",
      title: "Kellogg's Eggo Waffles — $2.5",
      titleEs: "Kellogg's Eggo Waffles — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Kellogg's Eggo Waffles. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kellogg's Eggo Waffles. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 2 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectpasta", storeId: "safewaystockton", price: 1, was: null,
      type: "member", dealType: "daily",
      title: "Signature SELECT Pasta — $1",
      titleEs: "Signature SELECT Pasta — $1",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Pasta. Ends Dec 4. Friday Dec 4 only.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Pasta. Termina el 4 de dic. Solo el viernes 4 de dic.",
      qty: "Buy 5 for $5",
      starts: "2026-12-03T21:00:00-08:00", expires: "2026-12-04T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "cocacola", storeId: "safewaystockton", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      titleEs: "Coca-Cola, 1.25-ltr. Selected varieties — $1.99",
      terms: "Safeway weekly ad, Dec 2–8. Coca-Cola, 1.25-ltr. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coca-Cola, 1.25-ltr. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "nabiscoritztoastedchips", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      titleEs: "Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Nabisco Ritz Toasted Chips, 7 Oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "signatureselectunsaltedwalnuth", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      titleEs: "Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Signature SELECT Unsalted Walnut Halves & Pieces, 18-oz. Selected Varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "alanienergydrink-20261208", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Alani Energy Drink — $2.5",
      titleEs: "Alani Energy Drink — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Alani Energy Drink. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Alani Energy Drink. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmrichfrozenappetizer", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      titleEs: "Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farm Rich Frozen Appetizer, 15 to 22 oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "dannongreekoikostriplezeroorto", storeId: "safewaystockton", price: 3.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      titleEs: "Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Dannon Greek, Oikos Triple Zero Or Too Good Yogurt, 4-pack, 5.3 oz selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tazoteaconcentrate", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Tazo Tea Concentrate, 32-oz — $3.99",
      titleEs: "Tazo Tea Concentrate, 32-oz — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. Tazo Tea Concentrate, 32-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Tazo Tea Concentrate, 32-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oncorentre", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      titleEs: "On-Cor Entrée, 26 to 28-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. On-Cor Entrée, 26 to 28-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. On-Cor Entrée, 26 to 28-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "josoltaquitosorsnacks", storeId: "safewaystockton", price: 5.99, was: null,
      type: "clip", dealType: "weekly",
      title: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      titleEs: "José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Limit one offer per household per day. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. José Olé Taquitos or Snacks, 16.2 to 22.5-oz. Selected varieties. Límite de una oferta por hogar por día. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "columbuscharcuteriesnacktray", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      titleEs: "Columbus Charcuterie Snack Tray, 3-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Columbus Charcuterie Snack Tray, 3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "raosbrickovencrustpizza", storeId: "safewaystockton", price: 9.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      titleEs: "Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties — $9.99",
      terms: "Safeway weekly ad, Dec 2–8. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rao's Brick Oven Crust Pizza, 18.3 to 20.8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "fritolayvarietypack", storeId: "safewaystockton", price: 8.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      titleEs: "Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Limit 2 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Frito-Lay Variety Pack, 15 to 18-ct. Selected varieties. Límite de 2 artículos. Termina el 8 de dic.",
      qty: "Limit 2", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "coombsfarmsmaplesyrup", storeId: "safewaystockton", price: 8.49, was: null,
      type: "member", dealType: "weekly",
      title: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      titleEs: "Coombs Farms Maple Syrup, 12-oz — $8.49",
      terms: "Safeway weekly ad, Dec 2–8. Coombs Farms Maple Syrup, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Coombs Farms Maple Syrup, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "prsidentfetachunk", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Président Feta Chunk, 8-oz — $5.99 each",
      titleEs: "Président Feta Chunk, 8-oz — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Président Feta Chunk, 8-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Président Feta Chunk, 8-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "soltisupershotspack", storeId: "safewaystockton", price: 8.99, was: null,
      type: "member", dealType: "weekly",
      title: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      titleEs: "Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties — $8.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Sol-Ti Supershots Pack, 4-pack, 2.1-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rockitapples", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rockit Apples, 3-lbs — $6.99 each",
      titleEs: "Rockit Apples, 3-lbs — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rockit Apples, 3-lbs. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rockit Apples, 3-lbs. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "kraftgratedparmesancheese", storeId: "safewaystockton", price: 4.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Kraft Grated Parmesan Cheese, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Kraft Grated Parmesan Cheese, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "rondelspread", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      titleEs: "Rondelé Spread, 8-oz. Selected varieties — $4.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Rondelé Spread, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Rondelé Spread, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bonduellebistrograndebowl", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      titleEs: "Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Bonduelle Bistro Grande Bowl, 11 to 12-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "holidaypopcorntin", storeId: "safewaystockton", price: 10.99, was: null,
      type: "member", dealType: "weekly",
      title: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      titleEs: "Holiday Popcorn Tin, 21-oz. Selected sizes and varieties — $10.99",
      terms: "Safeway weekly ad, Dec 2–8. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Holiday Popcorn Tin, 21-oz. Selected sizes and varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "spanglercandycanes", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Spangler Candy Canes — $2.5",
      titleEs: "Spangler Candy Canes — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Spangler Candy Canes. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Spangler Candy Canes. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheycandybar", storeId: "safewaystockton", price: 1.67, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Candy Bar — $1.67",
      titleEs: "Hershey Candy Bar — $1.67",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Candy Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Candy Bar. Termina el 8 de dic.",
      qty: "Buy 3 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "mmsholidaylaydownbag", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      titleEs: "M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties — $3.99",
      terms: "Safeway weekly ad, Dec 2–8. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. M&M's Holiday Lay Down Bag, 6.85 to 7.29-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tobleronechocolatecandy", storeId: "safewaystockton", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Toblerone Chocolate Candy — $3.5",
      titleEs: "Toblerone Chocolate Candy — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Toblerone Chocolate Candy. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Toblerone Chocolate Candy. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "hersheyholidaylaydownbag", storeId: "safewaystockton", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      titleEs: "Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties — $4.99",
      terms: "Safeway weekly ad, Dec 2–8. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Hershey Holiday Lay Down Bag, 14.3 to 15.5-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "12pieceholidayferrerorocher", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      titleEs: "12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. 12-Piece Holiday Ferrero Rocher, 4.6 to 5.3-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "tridentchewinggum", storeId: "safewaystockton", price: 1.25, was: null,
      type: "member", dealType: "weekly",
      title: "Trident Chewing Gum — $1.25",
      titleEs: "Trident Chewing Gum — $1.25",
      terms: "Safeway weekly ad, Dec 2–8. Trident Chewing Gum. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Trident Chewing Gum. Termina el 8 de dic.",
      qty: "Buy 4 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "royaldanskbuttercookies", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      titleEs: "Royal Dansk Butter Cookies, 32-oz. Selected varieties — $5.99",
      terms: "Safeway weekly ad, Dec 2–8. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Royal Dansk Butter Cookies, 32-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverbigbox", storeId: "safewaystockton", price: 32.99, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      titleEs: "Russell Stover Big Box, 16.9 to 20-oz. Selected varieties — $32.99",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Big Box, 16.9 to 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "russellstoverchocolateornament", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "Russell Stover Chocolate Ornament — $2.5",
      titleEs: "Russell Stover Chocolate Ornament — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. Russell Stover Chocolate Ornament. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Russell Stover Chocolate Ornament. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "ghirardellixlholidaybag", storeId: "safewaystockton", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      titleEs: "Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Ghirardelli XL Holiday Bag, 10.2 to 12.2-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbuildersbar", storeId: "safewaystockton", price: 2.5, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF BUILDER'S Bar — $2.5",
      titleEs: "CLIF BUILDER'S Bar — $2.5",
      terms: "Safeway weekly ad, Dec 2–8. CLIF BUILDER'S Bar. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF BUILDER'S Bar. Termina el 8 de dic.",
      qty: "Buy 2 for $5", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "clifbars", storeId: "safewaystockton", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      titleEs: "CLIF Bars, 6.ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. CLIF Bars, 6.ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. CLIF Bars, 6.ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "pediasureshakes", storeId: "safewaystockton", price: 13.99, was: null,
      type: "member", dealType: "weekly",
      title: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      titleEs: "PediaSure Shakes, 6-pack, 8-oz. Selected varieties — $13.99",
      terms: "Safeway weekly ad, Dec 2–8. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. PediaSure Shakes, 6-pack, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "lunabars", storeId: "safewaystockton", price: 7.99, was: null,
      type: "member", dealType: "weekly",
      title: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      titleEs: "LUNA Bars, 6 ct. Selected varieties — $7.99",
      terms: "Safeway weekly ad, Dec 2–8. LUNA Bars, 6 ct. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. LUNA Bars, 6 ct. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "panerasoup", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      titleEs: "Panera Soup, 16-oz. Selected varieties — $6.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Panera Soup, 16-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Panera Soup, 16-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "corepower26gproteinmilkshake", storeId: "safewaystockton", price: 3.99, was: null,
      type: "member", dealType: "weekly",
      title: "Core Power 26g Protein Milk Shake — $3.99 each",
      titleEs: "Core Power 26g Protein Milk Shake — $3.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Core Power 26g Protein Milk Shake. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Core Power 26g Protein Milk Shake. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "bubblr", storeId: "safewaystockton", price: 6.49, was: null,
      type: "member", dealType: "weekly",
      title: "BUBBL'R, 6-pack, 12-oz — $6.49",
      titleEs: "BUBBL'R, 6-pack, 12-oz — $6.49",
      terms: "Safeway weekly ad, Dec 2–8. BUBBL'R, 6-pack, 12-oz. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. BUBBL'R, 6-pack, 12-oz. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "larommeeggchallahbread", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "weekly",
      title: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      titleEs: "Laromme Egg Challah Bread, 15-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Laromme Egg Challah Bread, 15-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Laromme Egg Challah Bread, 15-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "farmerjohnsausagelinks", storeId: "safewaystockton", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      titleEs: "Farmer John Sausage Links, 8-oz. Selected varieties — $1.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Farmer John Sausage Links, 8-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Farmer John Sausage Links, 8-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "newmansownpizza", storeId: "safewaystockton", price: 6.99, was: null,
      type: "member", dealType: "monthly",
      title: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      titleEs: "Newman's Own Pizza, 15.1 to 17-oz. Selected varieties — $6.99",
      terms: "Safeway weekly ad, Dec 2–8. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Ends Dec 29.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Newman's Own Pizza, 15.1 to 17-oz. Selected varieties. Termina el 29 de dic.",
      qty: "No limit shown", expires: "2026-12-29T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "voortmanzerosugarwafersorcooki", storeId: "safewaystockton", price: 3.5, was: null,
      type: "member", dealType: "weekly",
      title: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      titleEs: "Voortman Zero Sugar Wafers or Cookies — $3.5",
      terms: "Safeway weekly ad, Dec 2–8. Voortman Zero Sugar Wafers or Cookies. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Voortman Zero Sugar Wafers or Cookies. Termina el 8 de dic.",
      qty: "Buy 2 for $7", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "oroweatvarietybread", storeId: "safewaystockton", price: 2.99, was: null,
      type: "member", dealType: "weekly",
      title: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      titleEs: "Oroweat Variety Bread, 24-oz. Selected varieties — $2.99",
      terms: "Safeway weekly ad, Dec 2–8. Oroweat Variety Bread, 24-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Oroweat Variety Bread, 24-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "litehousefamilysizedressing", storeId: "safewaystockton", price: 5.99, was: null,
      type: "member", dealType: "weekly",
      title: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      titleEs: "Litehouse Family Size Dressing, 20-oz. Selected varieties — $5.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Litehouse Family Size Dressing, 20-oz. Selected varieties. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Litehouse Family Size Dressing, 20-oz. Selected varieties. Termina el 8 de dic.",
      qty: "No limit shown", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
    {
      itemId: "doritostortillachips6to1075ozp", storeId: "safewaystockton", price: 2.99, was: null,
      type: "clip", dealType: "weekly",
      title: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      titleEs: "Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz — $2.99 each",
      terms: "Safeway weekly ad, Dec 2–8. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Limit 3 items. Ends Dec 8.",
      termsEs: "Anuncio semanal de Safeway, 2–8 de dic. Doritos Tortilla Chips 6 to 10.75-oz. PopCorners Snacks 7-oz. Límite de 3 artículos. Termina el 8 de dic.",
      qty: "Limit 3", expires: "2026-12-08T20:59:00-08:00", verified: "2026-12-02", src: "https://www.safeway.com/weeklyad"
    },
  ]
};
