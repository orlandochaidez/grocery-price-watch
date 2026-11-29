// Grocery Price Watch — Columbus (Easton) seed data
// Same 56 items as Bakersfield. Prices start empty (null = not priced yet)
// and fill in from: Kroger API (free, official) + Walmart connector (ZIP 43219)
// + Target/Costco/Sam's/Aldi online + Meijer/Giant Eagle checks.
// Store anchors (verified Nov 29, 2026): Kroger E Broad Whitehall, 3675 E Broad St
// (locationId 01600897 — nearest Kroger to Easton, ~0.9 mi, confirmed by the Kroger API) ·
// Giant Eagle 2900 Stelzer Rd · Meijer 5050 Hamilton Rd · Walmart #2098
// 3900 Morse Rd · Target 4199 Morse Crossing · Costco 3888 Stelzer Rd ·
// Sam's Club 3950 Morse Rd · Aldi 5531 N Hamilton Rd.

const GPW_COLUMBUS = {
  meta: {
    city: "Columbus (Easton), OH",
    kicker: "COLUMBUS (EASTON), OHIO",
    updated: "2026-11-29",
    updatedLabel: "Kroger priced Nov 29, 2026 — all 56 items (Kroger API, E Broad Whitehall); Walmart 54 of 56",
    // Kroger ads run Wed–Tue, so the rollover is Tue 11:59pm ET.
    adRollover: "2026-12-01T23:59:00-05:00",
    adRolloverLabel: "⏰ DEAL CLOCK — KROGER AD ENDS",
    clockSub: "Kroger's weekly ad turns over Tuesdays — new ad drops Wednesday. Kroger + Walmart are priced; Giant Eagle, Meijer, Target, Costco, Sam's Club and Aldi are next.",
    pricesSub: "Ad view shows every item like a weekly ad — photo, giant cheapest price, tap any card to compare every store. Table view has all 8 stores side by side; green = cheapest verified price for that item. Prices compare on unit price ($/lb, $/oz, $/egg) at one locked size per item. <span class=\"tag tag-clip\">CLIP</span> means clip a coupon first. <span class=\"tag tag-online\">ONLINE</span> means online-only — the shelf price may differ.",
    tableNote: "Kroger (free official API) and Walmart are priced. Kroger is the Easton-area anchor, 3675 E Broad St, Whitehall — the nearest Kroger to Easton, confirmed by the API. Giant Eagle is 2900 Stelzer Rd, Meijer is 5050 Hamilton Rd, Walmart #2098 is 3900 Morse Rd, Target is 4199 Morse Crossing, Costco is 3888 Stelzer Rd, Sam's Club is 3950 Morse Rd, Aldi is 5531 N Hamilton Rd. Online prices can differ from in-store prices."
  },

  stores: [
    { id: "kroger",     name: "Kroger",      address: "3675 E Broad St, Whitehall",    source: "Kroger API",         cycle: "Wed–Tue",             member: false },
    { id: "gianteagle", name: "Giant Eagle", address: "2900 Stelzer Rd",    source: "gianteagle.com",     cycle: "Thu–Wed",             member: false },
    { id: "meijer",     name: "Meijer",      address: "5050 Hamilton Rd",   source: "meijer.com",         cycle: "Sun–Sat",             member: false },
    { id: "walmart",    name: "Walmart",     address: "3900 Morse Rd",      source: "walmart.com pickup", cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "target",     name: "Target",      address: "4199 Morse Crossing", source: "target.com pickup", cycle: "Sun–Sat",             member: false },
    { id: "costco",     name: "Costco",      address: "3888 Stelzer Rd",    source: "costco.com online",  cycle: "Monthly coupon book", member: true },
    { id: "sams",       name: "Sam's Club",  address: "3950 Morse Rd",      source: "samsclub.com",       cycle: "Monthly",             member: true },
    { id: "aldi",       name: "Aldi",        address: "5531 N Hamilton Rd", source: "aldi.us",            cycle: "Wed–Tue",             member: false }
  ],

  // size = the ONE locked standard size per item. unit = what the unit price divides by.
  // unitLabel is what the unit price reads as ($/egg, $/oz, $/lb...).
  items: [
    // ---- His 13 staples (17 rows) ----
    { id: "eggs12",    name: "Eggs, 12 ct", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Large-White-Eggs-12-Count_22b4f531-750e-41ed-9057-079dc022c618.62b239344db5102e607637e1048a53b9.jpeg",            cat: "Staples", size: "12 ct",        unit: 12,   unitLabel: "egg",  staple: true },
    { id: "eggs18",    name: "Eggs, 18 ct", img: "https://i5.walmartimages.com/seo/Great-Value-Cage-Free-Grade-AA-Extra-Large-White-Eggs-18-Count_7df77bdd-5c32-48bb-8200-3f5dcd984be1.089fd70290fe2f4362fc814f7078361a.jpeg",            cat: "Staples", size: "18 ct",        unit: 18,   unitLabel: "egg",  staple: true },
    { id: "milkhalf",  name: "Milk, whole, half gal", img: "https://i5.walmartimages.com/seo/Great-Value-Milk-Whole-Vitamin-D-Half-Gallon-Plastic-Jug-64oz_52ec45c4-586d-42c0-a42c-93218631e277.ec8d19bdf634f97445cbf455eac874a8.jpeg",  cat: "Staples", size: "1/2 gal",      unit: 0.5,  unitLabel: "gal",  staple: true },
    { id: "musclemilk", img: "https://i5.walmartimages.com/seo/Muscle-Milk-26g-High-Protein-Shake-Chocolate-Ultra-Filtered-Milk-11-fl-oz-4-pack_b6774722-8734-4273-8933-c3e84a637ec9.c4314c155db5b3f8cc809d96d9860d13.jpeg", name: "Muscle Milk, choc, 4-pack", aka: "protein shake", cat: "Staples", size: "4-pack",     unit: 1,    unitLabel: "pack", staple: true },
    { id: "chicken",   name: "Chicken breast", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Breasts-2-75-7-0-lb-Tray_4693e429-b926-4913-984c-dd29d4bdd586.780145c264e407b17e86cd4a7106731f.jpeg",         cat: "Staples", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "coke",      name: "Coca-Cola, 6-pack bottles", aka: "coke soda", img: "https://i5.walmartimages.com/seo/Coca-Cola-Classic-Soda-Pop-16-9-fl-oz-Bottles-6-Pack_00967164-5a41-45c3-a080-e41ca291c90d.49bad260c30c134dad611d4694c9354e.jpeg", cat: "Staples", size: "6 × 16.9 oz", unit: 6,  unitLabel: "bottle", staple: true },
    { id: "broccoli",  name: "Broccoli florets, precut", img: "https://i5.walmartimages.com/seo/Marketside-Fresh-Broccoli-Florets-32-oz_eedb3828-e05e-495f-b4e3-df3b23914be8.bdf3ccde776c1463361eca4bba562b0f.jpeg", cat: "Staples", size: "12 oz",     unit: 12,   unitLabel: "oz",   staple: true },
    { id: "benjerrys", name: "Ben & Jerry's, Half Baked pint", aka: "ice cream", img: "https://i5.walmartimages.com/seo/Ben-Jerry-s-Half-Baked-Chocolate-Vanilla-Ice-Cream-Kosher-Milk-Cage-Free-Eggs-1-Pint_8f1befa1-06d1-4793-afea-88f59d185cc4.138269fc826c34cba8291a8382229559.jpeg", cat: "Staples", size: "1 pint", unit: 1, unitLabel: "pint", staple: true },
    { id: "uncrust4",  name: "Uncrustables, strawberry, 4-pack", aka: "pb&j sandwich", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Peanut-Butter-Strawberry-Jam-Sandwiches-4-Count-2-Oz-Each-Frozen_165a2117-fb4f-4409-b880-464f2a6b8a45.8138b3fd2f9f95330b5d719cc2065330.jpeg", cat: "Staples", size: "4-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "uncrust8",  name: "Uncrustables, protein strawberry, 8-pack", aka: "pb&j sandwich", img: "https://i5.walmartimages.com/seo/Smucker-s-Uncrustables-Bright-Eyed-Berry-Morning-Protein-Snacks-Peanut-Butter-Strawberry-Jam-Sandwiches-Wheat-Bread-8-Count-2-8-oz-Frozen_77fe4b2b-fef7-4ac0-8f4f-054561f2f47e.ef05343b52281b3bf69b2b4bf9b51a7f.jpeg", cat: "Staples", size: "8-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "oil",       name: "Cooking oil, vegetable, 48 oz", img: "https://i5.walmartimages.com/seo/Great-Value-Vegetable-Oil-48-fl-oz_442d7376-6c1e-437a-b7ff-9a6b7b25210f.08fc3c061a0b9ee2c379f122c98484c5.jpeg", cat: "Staples", size: "48 oz", unit: 48,  unitLabel: "oz",   staple: true },
    { id: "bustelo",   name: "Cafe Bustelo brick", aka: "coffee", img: "https://i5.walmartimages.com/seo/Cafe-Bustelo-Espresso-Style-Dark-Roast-Ground-Coffee-Vacuum-Packed-10-oz-Brick_4c3fb1f7-6418-4a7f-a5d1-fe1f4f4731b0.eba0f86bcfee48952cc30ca52f971e30.jpeg",     cat: "Staples", size: "10 oz",        unit: 10,   unitLabel: "oz",   staple: true },
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", img: "https://i5.walmartimages.com/seo/Great-Value-Finely-Shredded-Sharp-Cheddar-Cheese-8-oz_3f490f17-2f67-4e06-9080-4d1c1aa9312e.783aa9b49dcdb9e518be4f97f7a4f158.jpeg", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour", img: "https://i5.walmartimages.com/seo/Mission-Super-Soft-Flour-Tortillas-Soft-Taco-Size-10-Count_059d072a-c60d-493e-9a5c-9175c2849cba.783f703a9193e81b7efe8980cb332508.jpeg",       cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn", img: "https://i5.walmartimages.com/seo/Mission-Super-Soft-White-Corn-Tortillas-30-Count_36fadb9c-982d-4bbf-b8e1-a5dbaa61a790.a69c2e88aa9e1bd4258e5de746d58948.jpeg",        cat: "Staples", size: "per tortilla", unit: 1,   unitLabel: "tortilla", staple: true },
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
    { id: "groundbeef", name: "Ground beef, 80/20", img: "https://i5.walmartimages.com/seo/All-Natural-80-Lean-20-Fat-Ground-Beef-Chuck-1-lb-Tray_ff09eee7-7fbf-49e4-8aae-1be2b923e7de.9b1924047389d6cf9017076d1bd1954d.jpeg",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", img: "https://i5.walmartimages.com/seo/Freshness-Guaranteed-Boneless-Skinless-Chicken-Thighs-2-75-4-0-lb-Tray_8d322aa9-8df3-4777-8ee4-7eab035867dc.8f0b38d12ee415368873227f44d30c6a.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops", img: "https://i5.walmartimages.com/seo/Pork-Loin-Chops-Boneless-Family-Pack-6-count-1-56-2-93-lb-Tray_96a572f3-a9ec-49c6-be70-cd513643827e.f06cc40e67df34a31a804592da1286e8.png",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "Steak, ribeye / NY strip", img: "https://i5.walmartimages.com/seo/Thin-Ribeye-Steak-Choice-Angus-Beef-2-Per-Tray-0-43-1-68-lb_aa5726dc-6f85-434d-a716-9775dd56890a.d80fd414589640972ea180f6d459d4a4.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon", img: "https://i5.walmartimages.com/seo/Great-Value-Sliced-Hickory-Smoked-Original-Bacon-16-oz_bec0a7e1-33b8-474c-b763-3be98ae6b465.c1006c76ccc807894ab50a45c2618299.jpeg",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey", img: "https://i5.walmartimages.com/seo/JENNIE-O-Fresh-Lean-Ground-Turkey-Fresh-Meat-93-Lean-7-Fat-All-Natural-16-oz-Plastic-Tray_98193c97-d3b7-4d3e-bdf2-fa63160602ef.e0d7910cd86c1478489360e8f3403f61.jpeg",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Whole-Vitamin-D-Milk-Gallon-Plastic-Jug-128-Fl-Oz_6a7b09b4-f51d-4bea-a01c-85767f1b481a.86876244397d83ce6cdedb030abe6e4a.jpeg",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter", img: "https://i5.walmartimages.com/seo/Great-Value-Sweet-Cream-Salted-Butter-4-Sticks-16-oz-Box-Refrigerated_68307cac-ab72-4da6-aef6-b9cfac319719.595c792b1838cf0751d7d1a462457b12.jpeg",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese", img: "https://i5.walmartimages.com/seo/Sargento-Natural-American-Sliced-Natural-Cheese-12-Slices_8ef96e19-4101-4b6b-9d57-252a506af496.e3bb37c2b3ab4990bff629ded4ef4bf6.jpeg",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf", img: "https://i5.walmartimages.com/seo/Bimbo-Soft-White-Bread-20-oz_bdfb6670-6ff3-4adb-9c86-747e464fb555.31e60d7c13780c59619127ce3fafa8d1.jpeg",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns", img: "https://i5.walmartimages.com/seo/Wonder-Bread-Classic-Extra-Soft-White-Bread-Hamburger-Buns-15-oz-8-Ct-Shelf-Stable_9760e738-13b8-4717-becd-64d788fc59a7.b1af8055414b554cbf7b0735b9372882.jpeg",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice", img: "https://i5.walmartimages.com/seo/Great-Value-Long-Grain-Enriched-Rice-5-lbs_09965949-2682-4387-910f-000a191374eb.ce4065f73a1fd4dd22467bb8b016aad8.jpeg",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti", img: "https://i5.walmartimages.com/seo/Great-Value-Spaghetti-16oz_9d73f340-4055-4b1d-89f4-64737450f334.491ce515e9904db0e49eeb751e856691.jpeg",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans", img: "https://i5.walmartimages.com/seo/Great-Value-Black-Beans-15-oz-Can_eda74fce-1af9-45bc-8f56-05721b6abb52.111c67135274d7670ad44553d567d9d6.jpeg",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna", img: "https://i5.walmartimages.com/seo/StarKist-Chunk-Light-Tuna-in-Water-5-oz-Can_916b3e8e-4fa2-42d2-b668-5392c087bbc7.41647c1608d342d57e802b5d2b0dfea1.jpeg",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter", img: "https://i5.walmartimages.com/seo/Jif-Creamy-Peanut-Butter-16-Ounce-Jar_d789ab3e-f8b8-4391-869a-32e1a059667e.876f99dfc9f7c529d86bc6af3918ea85.jpeg",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios", img: "https://i5.walmartimages.com/seo/Honey-Nut-Cheerios-Heart-Healthy-Cereal-Limited-Edition-Happy-Heart-Shapes-10-8-oz_8ad02f6d-635b-433f-9240-e5574c6e57a5.23c6667c73725253e3cc8b4cffb65735.jpeg",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar", img: "https://i5.walmartimages.com/seo/Great-Value-Pure-Granulated-Sugar-4-lb_0697b95e-eb68-4da1-afce-499793e190ac.267330310c7c523c5f187e59f93d3cd4.jpeg",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour", img: "https://i5.walmartimages.com/seo/Great-Value-All-Purpose-Enriched-Flour-5LB-Bag_923d0601-6244-48e0-88fd-1d8202b07415.22f35763ff12f4f0f3f47ae48963864c.jpeg",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza", img: "https://i5.walmartimages.com/seo/Red-Baron-Pepperoni-Brick-Oven-Frozen-Pizza-17-89-oz_1e06ab9c-c69c-444f-9670-cc81d5088778.f9ded93d05afed79f4b49c9432956fea.jpeg",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-16-9-fl-oz-24-Count_ccb7a298-8772-4ef2-bf1f-e50b467979ea.77cc0effbfcdfd781b754be92d2d098c.jpeg",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon", img: "https://i5.walmartimages.com/seo/Great-Value-Purified-Drinking-Water-PET-1-Gallon-bottle_94c16124-37ca-482f-b65b-180a1dca27de.d6f52b2f4e4ff15b20365d59c51c528d.jpeg",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", aka: "oj", img: "https://i5.walmartimages.com/seo/Great-Value-100-Orange-Juice-from-Concentrate-No-Pulp-64-fl-oz_9977be56-f6c3-441a-bea5-20411022906d.08989268db9d0b308c42355822b3017e.jpeg", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", img: "https://i5.walmartimages.com/seo/Farmer-John-Pork-Shoulder-Butt-Roast-4-9-10lbs-Fresh-20-Grams-of-Protein-per-4-oz-Serving_04b94829-5cd4-48dd-b7d6-9fb168f7e2d9.4ac2c6d2d9729e5f15f246d2fa07f4ba.jpeg", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", img: "https://i5.walmartimages.com/seo/Marketside-Skinless-Atlantic-Salmon-Fillet-0-95-1-2-lb_770f71e9-d3c1-4070-bf3d-58f9d3d89475.b08f6dc4611d11f630541d4261421cd2.jpeg", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", img: "https://i5.walmartimages.com/seo/Taylor-Farms-Protein-Caesar-Kit-10-95z_70bb7b2c-94a6-42ed-b6d2-d3324cbc5942.aa8021696c12061a5c738599f6f55f5c.jpeg", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", img: "https://i5.walmartimages.com/seo/Johnsonville-Brats-Original-Pork-Bratwurst-Links-19-oz-5-Count-Triton-Tray_bb20fb32-2976-4295-845f-083c95405fba.7d14a8fb6e40af859184c4690b8ac5c7.jpeg", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Tostitos-Tortilla-Chips-Hint-of-Lime-11-oz-Bag-Snack-Chips_b5028953-f272-4355-a2fc-17c0f0b49598.d8ebc1284892664b8e2b1641173055d8.jpeg", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/Cheetos-Crunchy-XXTRA-Flamin-Hot-Cheese-Flavored-Snack-Chips-8-5-Ounce-Bag-Packaging-May-Vary_890fba34-44a0-4d52-899f-b8036234cf6e.af32cc935e22bc896d8a858a5a6a799e.jpeg", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", aka: "chips", img: "https://i5.walmartimages.com/seo/SIMPLY-RUFFLES-SEA-SALT-6OZ_a2a54c98-d59c-4e26-a54e-e2f1fbd5d51c.f950daf9916a0e07276b95e8a1e4e75a.jpeg", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", img: "https://i5.walmartimages.com/seo/Baskin-Robbins-Pralines-N-Cream-Ice-Cream-14-fl-oz-Cup_a199578f-2e5b-4080-8de8-5496f0bdff45.2a1b9a9b553cba0a42bd872d949809fe.jpeg", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  prices: {
    eggs12: { kroger: { p: 1.79, t: "shelf", v: "2026-11-29", size: "12 ct", note: "Kroger Grade A Large White — Kroger API" }, walmart: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    eggs18: { kroger: { p: 2.65, t: "shelf", v: "2026-11-29", size: "18 ct", note: "Kroger Grade A Large White — Kroger API" }, walmart: { p: 2.47, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    milkhalf: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger Vitamin D whole — Kroger API" }, walmart: { p: 1.78, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    musclemilk: { kroger: { p: 9, t: "shelf", v: "2026-11-29", size: "4-pack", note: "Muscle Milk Chocolate 4 pk — Kroger API" }, walmart: { p: 6.98, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    chicken: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Heritage Farm boneless skinless, sale price — Kroger API" }, walmart: { p: 2.23, t: "shelf", v: "2026-11-29", note: "Freshness Guaranteed boneless skinless tray, $2.23/lb unit price (tray $11.15, was $12.85; Walmart connector, ZIP 43219)" } },
    coke: { kroger: { p: 7.49, t: "shelf", v: "2026-11-29", note: "Coca-Cola 6 pk bottles — Kroger API" }, walmart: { p: 4.37, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    broccoli: { kroger: { p: 3.49, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Kroger fresh florets — Kroger API" }, walmart: { p: 2.58, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Walmart connector, ZIP 43219" } },
    benjerrys: { kroger: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Half Baked pint, sale price — Kroger API" }, walmart: { p: 4.87, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    uncrust4: { kroger: { p: 4.19, t: "shelf", v: "2026-11-29", size: "4 ct", note: "Smucker's PB & Strawberry — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    uncrust8: { kroger: { p: 9.99, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Uncrustables Protein PB & Strawberry — Kroger API" }, walmart: { p: 9.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    oil: { kroger: { p: 4.39, t: "shelf", v: "2026-11-29", note: "Kroger 48 fl oz — Kroger API" }, walmart: { p: 3.82, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    bustelo: { kroger: { p: 6.29, t: "shelf", v: "2026-11-29", note: "Cafe Bustelo 10 oz, sale price — Kroger API" }, walmart: { p: 5.96, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    cheddar: { kroger: { p: 1.5, t: "shelf", v: "2026-11-29", size: "bulk pack", note: "Kroger 16 oz $2.99 sale price; 8 oz equiv $1.50 — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 oz", note: "Walmart connector, ZIP 43219" } },
    tortflour: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", size: "Kroger Soft Taco 10 ct", note: "lowest unit price — Kroger API" }, walmart: { p: 3.48, t: "shelf", v: "2026-11-29", size: "Mission fajita 20 ct", note: "lowest unit price at #2098 (Walmart connector, ZIP 43219)" } },
    tortcorn: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", size: "Kroger White Corn 30 ct", note: "lowest unit price — Kroger API" }, walmart: { p: 2.44, t: "shelf", v: "2026-11-29", size: "La Banderita 30 ct", note: "Walmart connector, ZIP 43219" } },
    doritos: { kroger: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Nacho Cheese Party Size 14.5 oz, sale price — Kroger API" }, walmart: { p: 4.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    funyuns: { kroger: { p: 6.49, t: "shelf", v: "2026-11-29", note: "Party Size 8.25 oz, sale price — Kroger API" }, walmart: { p: 5.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    bananas: { kroger: { p: 0.49, t: "shelf", v: "2026-11-29", note: "fresh bunch — Kroger API" } },
    tomatoes: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Roma — Kroger API" }, walmart: { p: 2.66, t: "shelf", v: "2026-11-29", note: "on-the-vine bag, $2.66/lb unit price (Walmart connector, ZIP 43219)" } },
    onions: { kroger: { p: 1.13, t: "shelf", v: "2026-11-29", note: "3 lb bag $3.39 — Kroger API" }, walmart: { p: 1.11, t: "shelf", v: "2026-11-29", note: "3 lb bag $3.34 (Walmart connector, ZIP 43219)" } },
    potatoes: { kroger: { p: 0.5, t: "shelf", v: "2026-11-29", note: "10 lb bag $5.00 — Kroger API" }, walmart: { p: 0.4, t: "shelf", v: "2026-11-29", note: "5 lb bag $2.00 sale (Walmart connector, ZIP 43219)" } },
    lettuce: { kroger: { p: 2.59, t: "shelf", v: "2026-11-29", note: "wrapped iceberg head — Kroger API" }, walmart: { p: 2.49, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    carrots: { kroger: { p: 0.94, t: "shelf", v: "2026-11-29", note: "Grimmway 5 lb bag $4.69 — Kroger API" }, walmart: { p: 0.93, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    avocados: { kroger: { p: 0.88, t: "shelf", v: "2026-11-29", note: "medium ripe, each — Kroger API" }, walmart: { p: 0.72, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    peppers: { kroger: { p: 0.89, t: "shelf", v: "2026-11-29", note: "large green bell pepper, each — Kroger API" }, walmart: { p: 0.86, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    groundbeef: { kroger: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Kroger 80/20 1 lb roll — Kroger API" }, walmart: { p: 4.99, t: "shelf", v: "2026-11-29", note: "2 lb pack $9.97 (Walmart connector, ZIP 43219)" } },
    thighs: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Heritage Farm bone-in skin-on — Kroger API" }, walmart: { p: 1.19, t: "shelf", v: "2026-11-29", note: "5 lb bag drumsticks $5.94 (Walmart connector, ZIP 43219)" } },
    porkchops: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", note: "bone-in assorted end — Kroger API" }, walmart: { p: 3.77, t: "shelf", v: "2026-11-29", note: "boneless family pack tray, $3.77/lb unit price (Walmart connector, ZIP 43219)" } },
    steak: { kroger: { p: 20.99, t: "shelf", v: "2026-11-29", note: "Choice boneless ribeye — Kroger API" }, walmart: { p: 14.94, t: "shelf", v: "2026-11-29", note: "sirloin tender, $14.94/lb unit price (Walmart connector, ZIP 43219)" } },
    bacon: { kroger: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Smithfield 16 oz, sale price — Kroger API" }, walmart: { p: 3.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    turkey: { kroger: { p: 3.33, t: "shelf", v: "2026-11-29", note: "85/15, 3 lb tray $10.00 — Kroger API" }, walmart: { p: 1.98, t: "shelf", v: "2026-11-29", note: "FESTIVE frozen 1 lb roll (Walmart connector, ZIP 43219)" } },
    milkgal: { kroger: { p: 2.89, t: "shelf", v: "2026-11-29", note: "Kroger Vitamin D whole — Kroger API" }, walmart: { p: 2.94, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    butter: { kroger: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Kroger salted butter 4 sticks — Kroger API" }, walmart: { p: 2.96, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    slicedcheese: { kroger: { p: 1.65, t: "shelf", v: "2026-11-29", size: "bulk pack", note: "Kroger Singles 16 oz $3.29; 8 oz equiv $1.65 — Kroger API" }, walmart: { p: 2.48, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Walmart connector, ZIP 43219" } },
    whitebread: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger 20 oz loaf — Kroger API" }, walmart: { p: 1.43, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    buns: { kroger: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Kroger 8 ct — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", size: "8 ct", note: "Bimbo 8 ct (Walmart connector, ZIP 43219)" } },
    rice: { kroger: { p: 4.73, t: "shelf", v: "2026-11-29", size: "32 oz bag", note: "Kroger 32 oz $1.89; 5 lb equiv $4.73 — Kroger API" }, walmart: { p: 3.52, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    spaghetti: { kroger: { p: 1, t: "shelf", v: "2026-11-29", note: "Kroger 16 oz, sale price — Kroger API" }, walmart: { p: 1.36, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    blackbeans: { kroger: { p: 1, t: "shelf", v: "2026-11-29", note: "Kroger 15.25 oz — Kroger API" }, walmart: { p: 0.92, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    tuna: { kroger: { p: 0.97, t: "shelf", v: "2026-11-29", note: "Kroger 5 oz — Kroger API" }, walmart: { p: 0.96, t: "shelf", v: "2026-11-29", note: "single 5 oz can (Walmart connector, ZIP 43219)" } },
    peanutbutter: { kroger: { p: 1.67, t: "shelf", v: "2026-11-29", note: "Kroger Creamy 16 oz, sale price — Kroger API" }, walmart: { p: 2.24, t: "shelf", v: "2026-11-29", size: "16 oz", note: "Great Value 16 oz (Walmart connector, ZIP 43219)" } },
    cheerios: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", size: "8.9 oz", note: "General Mills Cheerios — Kroger API" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", size: "8.9 oz", note: "Walmart connector, ZIP 43219" } },
    sugar: { kroger: { p: 2.99, t: "shelf", v: "2026-11-29", note: "Smart Way 4 lb — Kroger API" }, walmart: { p: 2.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    flour: { kroger: { p: 2, t: "shelf", v: "2026-11-29", note: "Kroger bleached AP flour, sale price — Kroger API" }, walmart: { p: 1.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    frozenpizza: { kroger: { p: 4.49, t: "shelf", v: "2026-11-29", note: "Red Baron pepperoni, sale price — Kroger API" }, walmart: { p: 4.82, t: "shelf", v: "2026-11-29", note: "Red Baron 17.89 oz (Walmart connector, ZIP 43219)" } },
    water24: { kroger: { p: 3.49, t: "shelf", v: "2026-11-29", note: "Kroger 24 pk, sale price — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    watergal: { kroger: { p: 1.59, t: "shelf", v: "2026-11-29", note: "Kroger 1 gallon — Kroger API" }, walmart: { p: 1.47, t: "shelf", v: "2026-11-29", note: "6-pack $8.82 (Walmart connector, ZIP 43219)" } },
    oj: { kroger: { p: 6.99, t: "shelf", v: "2026-11-29", note: "Kroger 100% OJ 64 oz — Kroger API" }, walmart: { p: 4.27, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    porkshoulder: { kroger: { p: 2.99, t: "shelf", v: "2026-11-29", note: "bone-in butt — Kroger API" }, walmart: { p: 1.84, t: "shelf", v: "2026-11-29", note: "Tyson bone-in butt roast, $1.84/lb unit price (Walmart connector, ZIP 43219)" } },
    salmon: { kroger: { p: 3.12, t: "shelf", v: "2026-11-29", size: "5 oz", note: "fillet $9.99/lb; 5 oz portion — Kroger API" }, walmart: { p: 3.43, t: "shelf", v: "2026-11-29", size: "0.95–1.2 lb pack", note: "Marketside fillets $11.81 for ~1.1 lb — 5 oz portion ≈ $3.43 (Walmart connector, ZIP 43219)" } },
    saladkits: { kroger: { p: 3.67, t: "shelf", v: "2026-11-29", note: "Taylor Farms, sale price — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", size: "11.57 oz", note: "Taylor Farms Everything Chopped (Walmart connector, ZIP 43219)" } },
    sausage: { kroger: { p: 7.49, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Bratwurst 19 oz — Kroger API" }, walmart: { p: 6.92, t: "shelf", v: "2026-11-29", note: "Johnsonville Original Brats 19 oz (Walmart connector, ZIP 43219)" } },
    tostitos: { kroger: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Hint of Lime 11 oz — Kroger API" }, walmart: { p: 4.34, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    cheetos: { kroger: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Crunchy Flamin' Hot 8.5 oz — Kroger API" }, walmart: { p: 3.97, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    ruffles: { kroger: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Simply Ruffles Sea Salt 6 oz — Kroger API" }, walmart: { p: 3.47, t: "shelf", v: "2026-11-29", note: "Walmart connector, ZIP 43219" } },
    bricecream: { kroger: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Baskin Robbins 14 oz, sale price — Kroger API" } },
  },

  deals: []
};
