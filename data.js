// Grocery Price Watch — v1 seed data
// Every price below is VERIFIED from live human checks.
// No price is ever guessed. null = not priced yet at that store.
// Sources: basket runs (Nov 28) + Hank's emailed CSVs (Nov 28–29) + Orlando's
// Albertsons order/ad/coupon screenshots (Nov 29).
// Store anchors: Walmart #2557 8400 Rosedale · Target NW #1384 9100 Rosedale
// (switched from Ming 2901 on Nov 29 — Hank's fresh Nov 28 data) · Albertsons
// 1520 Brundage Ln (Orlando's store; gaps filled from Rosedale #377, marked).

const GPW = {
  meta: {
    city: "Bakersfield, CA",
    updated: "2026-11-29",
    updatedLabel: "Prices last checked Nov 28–29, 2026 — Walmart, Target, Albertsons + Aldi by Hank",
    // Albertsons/Vons current ad: Nov 27 – Dec 1, 2026 (short Black Friday ad).
    // Ads run Wed–Tue, so the rollover is Tue 11:59pm.
    adRollover: "2026-12-01T23:59:00-08:00",
    adRolloverLabel: "Albertsons / Vons ad ends Tue Dec 1, 11:59pm"
  },

  stores: [
    { id: "walmart",    name: "Walmart",        address: "8400 Rosedale Hwy",  source: "walmart.com pickup",   cycle: "No weekly ad — rollbacks just end", member: false },
    { id: "albertsons", name: "Albertsons",     address: "1520 Brundage Ln",  source: "albertsons.com pickup", cycle: "Wed–Tue",                  member: false },
    { id: "vons",       name: "Vons",           address: "5700 Stockdale Hwy", source: "vons.com",             cycle: "Wed–Tue",                  member: false },
    { id: "target",     name: "Target",         address: "9100 Rosedale Hwy",  source: "target.com pickup",    cycle: "Sun–Sat",                  member: false },
    { id: "costco",     name: "Costco",         address: "3800 Rosedale Hwy",  source: "in-store",             cycle: "Monthly coupon book",      member: true },
    { id: "groceryoutlet", name: "Grocery Outlet", address: "Bakersfield",    source: "in-store",             cycle: "Weekly ad",                member: false },
    { id: "sams",       name: "Sam's Club",     address: "Bakersfield",        source: "in-store",             cycle: "Monthly",                  member: true },
    { id: "aldi",       name: "Aldi",           address: "5190 Stockdale Hwy", source: "aldi.us",              cycle: "Weekly ad",                member: false },
    { id: "foodmaxx",   name: "FoodMaxx",       address: "6300 White Ln",      source: "in-store + ad",        cycle: "Wed–Tue",                  member: false },
    { id: "smartfinal", name: "Smart & Final",  address: "Bakersfield",        source: "in-store + ad",        cycle: "Wed–Tue",                  member: false }
  ],

  // size = the ONE locked standard size per item. unit = what the unit price divides by.
  // unitLabel is what the unit price reads as ($/egg, $/oz, $/lb...).
  items: [
    // ---- His 13 staples (17 rows) ----
    { id: "eggs12",    name: "Eggs, 12 ct",            cat: "Staples", size: "12 ct",        unit: 12,   unitLabel: "egg",  staple: true },
    { id: "eggs18",    name: "Eggs, 18 ct",            cat: "Staples", size: "18 ct",        unit: 18,   unitLabel: "egg",  staple: true },
    { id: "milkhalf",  name: "Milk, whole, half gal",  cat: "Staples", size: "1/2 gal",      unit: 0.5,  unitLabel: "gal",  staple: true },
    { id: "musclemilk",name: "Muscle Milk, choc, 4-pack", cat: "Staples", size: "4-pack",     unit: 1,    unitLabel: "pack", staple: true },
    { id: "chicken",   name: "Chicken breast",         cat: "Staples", size: "per lb",       unit: 1,    unitLabel: "lb",   staple: true },
    { id: "coke",      name: "Coca-Cola, 6-pack bottles", cat: "Staples", size: "6 × 16.9 oz", unit: 6,  unitLabel: "bottle", staple: true },
    { id: "broccoli",  name: "Broccoli florets, precut", cat: "Staples", size: "12 oz",     unit: 12,   unitLabel: "oz",   staple: true },
    { id: "benjerrys", name: "Ben & Jerry's, Half Baked pint", cat: "Staples", size: "1 pint", unit: 1, unitLabel: "pint", staple: true },
    { id: "uncrust4",  name: "Uncrustables, strawberry, 4-pack", cat: "Staples", size: "4-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "uncrust8",  name: "Uncrustables, protein strawberry, 8-pack", cat: "Staples", size: "8-pack", unit: 1, unitLabel: "pack", staple: true },
    { id: "oil",       name: "Cooking oil, vegetable, 48 oz", cat: "Staples", size: "48 oz", unit: 48,  unitLabel: "oz",   staple: true },
    { id: "bustelo",   name: "Cafe Bustelo brick",     cat: "Staples", size: "10 oz",        unit: 10,   unitLabel: "oz",   staple: true },
    { id: "cheddar",   name: "Shredded cheddar, 8 oz", cat: "Staples", size: "8 oz",         unit: 8,    unitLabel: "oz",   staple: true },
    { id: "tortflour", name: "Tortillas, flour",       cat: "Staples", size: "cheapest pack", unit: 1,   unitLabel: "pack", staple: true },
    { id: "tortcorn",  name: "Tortillas, corn",        cat: "Staples", size: "cheapest pack", unit: 1,   unitLabel: "pack", staple: true },
    { id: "doritos",   name: "Doritos, party size",    cat: "Staples", size: "14.5 oz",      unit: 14.5, unitLabel: "oz",   staple: true },
    { id: "funyuns",   name: "Funyuns, party size",    cat: "Staples", size: "8.25 oz",      unit: 8.25, unitLabel: "oz",   staple: true },
    // ---- Produce ----
    { id: "bananas",   name: "Bananas",                cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "tomatoes",  name: "Tomatoes",               cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "onions",    name: "Yellow onions",          cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "potatoes",  name: "Russet potatoes",        cat: "Produce", size: "per lb",  unit: 1, unitLabel: "lb" },
    { id: "lettuce",   name: "Iceberg lettuce",        cat: "Produce", size: "1 head",  unit: 1, unitLabel: "head" },
    { id: "carrots",   name: "Baby carrots",           cat: "Produce", size: "1 lb bag", unit: 1, unitLabel: "bag" },
    { id: "avocados",  name: "Avocados",               cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    { id: "peppers",   name: "Bell peppers",           cat: "Produce", size: "each",    unit: 1, unitLabel: "each" },
    // ---- Meat ----
    { id: "groundbeef", name: "Ground beef, 80/20",    cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "thighs",    name: "Chicken thighs / drumsticks", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "porkchops", name: "Pork chops",             cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    { id: "steak",     name: "Steak, ribeye / NY strip", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "bacon",     name: "Bacon",                  cat: "Meat", size: "16 oz pack", unit: 1, unitLabel: "pack" },
    { id: "turkey",    name: "Ground turkey",          cat: "Meat", size: "per lb",   unit: 1, unitLabel: "lb" },
    // ---- Dairy ----
    { id: "milkgal",   name: "Milk, whole, gallon",    cat: "Dairy", size: "1 gal",    unit: 1, unitLabel: "gal" },
    { id: "butter",    name: "Butter",                 cat: "Dairy", size: "1 lb (4 sticks)", unit: 1, unitLabel: "pack" },
    { id: "slicedcheese", name: "Sliced cheese",       cat: "Dairy", size: "8 oz pack", unit: 8, unitLabel: "oz" },
    // ---- Bread ----
    { id: "whitebread", name: "White bread loaf",       cat: "Bread", size: "1 loaf",  unit: 1, unitLabel: "loaf" },
    { id: "buns",      name: "Hamburger buns",         cat: "Bread", size: "8 ct pack", unit: 1, unitLabel: "pack" },
    // ---- Pantry ----
    { id: "rice",      name: "White rice",             cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    { id: "spaghetti", name: "Spaghetti",              cat: "Pantry", size: "1 lb box", unit: 1, unitLabel: "box" },
    { id: "blackbeans", name: "Canned black beans",    cat: "Pantry", size: "15 oz can", unit: 1, unitLabel: "can" },
    { id: "tuna",      name: "Canned tuna",            cat: "Pantry", size: "5 oz can", unit: 1, unitLabel: "can" },
    { id: "peanutbutter", name: "Peanut butter",       cat: "Pantry", size: "16 oz jar", unit: 1, unitLabel: "jar" },
    { id: "cheerios",  name: "Cereal, Cheerios",       cat: "Pantry", size: "10.8 oz box", unit: 10.8, unitLabel: "oz" },
    { id: "sugar",     name: "Sugar",                  cat: "Pantry", size: "4 lb bag", unit: 4, unitLabel: "lb" },
    { id: "flour",     name: "Flour",                  cat: "Pantry", size: "5 lb bag", unit: 5, unitLabel: "lb" },
    // ---- Frozen ----
    { id: "frozenpizza", name: "Frozen pizza",          cat: "Frozen", size: "1 pizza", unit: 1, unitLabel: "pizza" },
    // ---- Drinks ----
    { id: "water24",   name: "Water, 24-pack",         cat: "Drinks", size: "24 × 16.9 oz", unit: 24, unitLabel: "bottle" },
    { id: "watergal",  name: "Water, gallon",          cat: "Drinks", size: "1 gal",   unit: 1, unitLabel: "gal" },
    { id: "oj",        name: "Orange juice, half gal", cat: "Drinks", size: "64 oz",   unit: 64, unitLabel: "oz" },
    // ---- Extra deals from the Nov 27–Dec 1 Albertsons ad + Orlando's Nov 29 order ----
    { id: "porkshoulder", name: "Pork shoulder butt roast, bone-in", cat: "Meat", size: "per lb", unit: 1, unitLabel: "lb" },
    { id: "salmon",    name: "Fresh Atlantic salmon portion", cat: "Seafood", size: "5 oz", unit: 1, unitLabel: "each" },
    { id: "saladkits", name: "Taylor Farms Chopped Salad Kit", cat: "Produce", size: "1 kit", unit: 1, unitLabel: "kit" },
    { id: "sausage",   name: "Johnsonville Sausage 19 oz / Nathan's Beef Franks", cat: "Meat", size: "19 oz", unit: 1, unitLabel: "pack" },
    { id: "tostitos",  name: "Tostitos Hint of Lime, 11 oz", cat: "Snacks", size: "11 oz", unit: 1, unitLabel: "bag" },
    { id: "cheetos",   name: "Cheetos Crunchy Flamin' Hot, 8.5 oz", cat: "Snacks", size: "8.5 oz", unit: 8.5, unitLabel: "oz" },
    { id: "ruffles",   name: "Ruffles Sea Salt, 6 oz", cat: "Snacks", size: "6 oz", unit: 6, unitLabel: "oz" },
    { id: "bricecream", name: "Baskin Robbins ice cream, 14 oz", cat: "Frozen", size: "14 oz", unit: 1, unitLabel: "tub" }
  ],

  // prices[itemId][storeId] = { p: price, t: type, v: verified date, note?, size? }
  // t: shelf | member | clip | online. size overrides the item's locked size (different pack at that store).
  prices: {
    eggs12: {
      walmart:    { p: 1.67, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.49, t: "shelf", v: "2026-11-28" },
      aldi:       { p: 1.66, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28" }
    },
    eggs18: {
      walmart:    { p: 2.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.69, t: "shelf", v: "2026-11-29", note: "Rosedale #377 + coupon screen; was not listed at Brundage Nov 28" },
      target:     { p: 2.49, t: "shelf", v: "2026-11-28" }
    },
    milkhalf: {
      walmart:    { p: 2.22, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-11-28", note: "$1 off w/ buy Oreo clip avail (per Hank)" },
      aldi:       { p: 2.08, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28" }
    },
    musclemilk: {
      walmart:    { p: 6.98, t: "shelf", v: "2026-11-28", note: "Rollback, was $7.98" },
      albertsons: { p: 9.99, t: "shelf", v: "2026-11-28", note: "26g, orig $10.99 — Brundage; #377 doesn't carry the 4-pack" },
      target:     { p: 8.79, t: "online", v: "2026-11-28", note: "ships to store, not pickup at #1384" }
    },
    chicken: {
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28", note: "fresh tray, ~$12.85 avg pack; frozen 8 lb bag $2.50/lb Rollback" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28", note: "value pack, ~$17.47 / 3.5 lb" },
      aldi:       { p: 2.69, t: "online", v: "2026-11-29", note: "family pack, ~$11.30 / 4.2 lb — aldi.us online price" },
      target:     { p: 2.59, t: "shelf", v: "2026-11-28", note: "value pack, max $12.95" }
    },
    coke: {
      walmart:    { p: 4.37, t: "shelf", v: "2026-11-28", note: "was $5.52" },
      albertsons: { p: 7.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 5.59, t: "shelf", v: "2026-11-28" }
    },
    broccoli: {
      walmart:    { p: 2.58, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 2.99, t: "shelf", v: "2026-11-28", note: "sale ended, was $2.50" },
      aldi:       { p: 2.49, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" }
      // Target #1384: no fresh precut — frozen 12 oz $1.29 only. Not the item, so no price.
    },
    benjerrys: {
      walmart:    { p: 5.12, t: "shelf", v: "2026-11-28", note: "all flavors same price" },
      albertsons: { p: 6.49, t: "shelf", v: "2026-11-28", note: "orig $6.99" },
      aldi:       { p: 4.99, t: "online", v: "2026-11-29", note: "Cherry Garcia — aldi.us online price" },
      target:     { p: 5.19, t: "shelf", v: "2026-11-28", note: "Buy 2 for $8" }
    },
    uncrust4: {
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 3.99, t: "shelf", v: "2026-11-28", note: "Whole Wheat PB & Grape 4 ct — strawberry not listed at #1384" }
    },
    uncrust8: {
      walmart:    { p: 9.94, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 11.99, t: "shelf", v: "2026-11-28" },
      target:     { p: 9.99, t: "shelf", v: "2026-11-28" }
    },
    oil: {
      walmart:    { p: 4.18, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.69, t: "shelf", v: "2026-11-28", note: "orig $5.49" },
      aldi:       { p: 2.99, t: "online", v: "2026-11-29", note: "Carlini — aldi.us online price" },
      target:     { p: 4.49, t: "shelf", v: "2026-11-28" }
    },
    bustelo: {
      walmart:    { p: 5.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 8.99, t: "shelf", v: "2026-11-28", note: "orig $10.99" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28" }
    },
    cheddar: {
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.59, t: "shelf", v: "2026-11-28", note: "orig $3.99" },
      aldi:       { p: 2.79, t: "online", v: "2026-11-29", size: "12 oz", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 1.99, t: "shelf", v: "2026-11-28" }
    },
    tortflour: {
      walmart:    { p: 2.12, t: "shelf", v: "2026-11-28", size: "GV Small Fajita 20 ct", note: "lowest unit price at #2557" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-28", size: "La Comadre 8 ct" },
      aldi:       { p: 1.85, t: "online", v: "2026-11-29", size: "Pueblo Lindo 20 ct", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", size: "Mission Taco 10 ct" }
    },
    tortcorn: {
      walmart:    { p: 1.56, t: "shelf", v: "2026-11-28", size: "Romero's whole grain 24 ct", note: "GV 30 ct $1.98 also listed" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-28", size: "La Comadre white corn 24 ct" },
      aldi:       { p: 1.95, t: "online", v: "2026-11-29", size: "Pueblo Lindo 30 ct", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 2.19, t: "shelf", v: "2026-11-28", size: "Guerrero white corn 18 ct" }
    },
    doritos: {
      walmart:    { p: 4.94, t: "shelf", v: "2026-11-28", note: "Rollback, was $5.94" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-28", note: "orig $7.29" },
      aldi:       { p: 3.97, t: "online", v: "2026-11-29", size: "9.25 oz", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 6.69, t: "shelf", v: "2026-11-28", note: "Buy 2 for $10" }
    },
    funyuns: {
      walmart:    { p: 5.94, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-28", size: "5.25 oz" },
      target:     { p: 6.69, t: "shelf", v: "2026-11-28", note: "Buy 2 for $10" }
    },
    bananas: {
      walmart:    { p: 0.47, t: "shelf", v: "2026-11-28", note: "each ~$0.18, was $0.20" },
      aldi:       { p: 0.73, t: "online", v: "2026-11-29", note: "organic only, ~$0.24 each; conventional not seen — aldi.us online price" },
      target:     { p: 0.90, t: "shelf", v: "2026-11-28", note: "2 lb organic bag $1.79" }
    },
    tomatoes: {
      walmart:    { p: 1.27, t: "shelf", v: "2026-11-28", note: "Roma, each $0.29" },
      aldi:       { p: 2.69, t: "online", v: "2026-11-29", note: "organic Roma 1 lb; Beefsteak $2.99 — aldi.us online price" },
      target:     { p: 2.99, t: "shelf", v: "2026-11-28", note: "organic Roma 1 lb" }
    },
    onions: {
      walmart:    { p: 0.74, t: "shelf", v: "2026-11-28", note: "each $0.56, was $0.71; 3 lb bag $2.04" },
      albertsons: { p: 1.33, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 3 lb bag $3.99" },
      aldi:       { p: 0.80, t: "online", v: "2026-11-29", note: "3 lb bag $2.39 — aldi.us online price" }
    },
    potatoes: {
      walmart:    { p: 0.40, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.00, was $3.84" },
      albertsons: { p: 0.60, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 5 lb bag $2.99, was $3.99" },
      aldi:       { p: 0.36, t: "online", v: "2026-11-29", note: "10 lb bag $3.59; no 5 lb russet — aldi.us online price" },
      target:     { p: 0.50, t: "shelf", v: "2026-11-28", note: "5 lb bag $2.49, was $3.29" }
    },
    lettuce: {
      walmart:    { p: 2.57, t: "shelf", v: "2026-11-28" },
      aldi:       { p: 2.19, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 2.79, t: "shelf", v: "2026-11-28" }
    },
    carrots: {
      walmart:    { p: 0.93, t: "shelf", v: "2026-11-28", note: "Rollback, was $1.32" },
      aldi:       { p: 0.89, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 0.99, t: "shelf", v: "2026-11-28", note: "was $1.39" }
    },
    avocados: {
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28" },
      aldi:       { p: 0.65, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 1.19, t: "shelf", v: "2026-11-28", note: "West Pak Large Hass" }
    },
    peppers: {
      walmart:    { p: 0.73, t: "shelf", v: "2026-11-28", note: "was $0.94" },
      aldi:       { p: 0.90, t: "online", v: "2026-11-29", note: "sold 3 ct, $2.69 — aldi.us online price" },
      target:     { p: 0.95, t: "shelf", v: "2026-11-28", note: "sold 2 ct, $1.89" }
    },
    groundbeef: {
      walmart:    { p: 4.99, t: "shelf", v: "2026-11-28", note: "Rollback, 5 lb roll $24.93; 1 lb roll $6.43" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377 sale, was $8.99 — beats Walmart's 1 lb roll, not the 5 lb roll" },
      aldi:       { p: 4.69, t: "online", v: "2026-11-29", note: "~2.25 lb pack $10.55 est — aldi.us online price" },
      target:     { p: 7.39, t: "shelf", v: "2026-11-28", note: "1 lb" }
    },
    thighs: {
      walmart:    { p: 1.19, t: "shelf", v: "2026-11-28", note: "drumsticks, 5 lb bag $5.94" },
      albertsons: { p: 2.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377, drumstick value pack 4.5 lb $12.56" },
      aldi:       { p: 1.29, t: "online", v: "2026-11-29", note: "drumsticks family pack; thighs $1.49/lb — aldi.us online price" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28", note: "Foster Farms drumsticks; G&G drumsticks $2.49/lb, thighs $2.79/lb" }
    },
    porkchops: {
      walmart:    { p: 2.87, t: "shelf", v: "2026-11-28", note: "Rollback, tray avg $13.60" },
      albertsons: { p: 8.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, boneless top loin 1.5 lb $13.49" },
      aldi:       { p: 2.99, t: "online", v: "2026-11-29", note: "center cut bone-in ~1.6 lb $4.78 est — aldi.us online price" },
      target:     { p: 6.39, t: "shelf", v: "2026-11-28", note: "boneless center, ~1.03 lb max $6.58" }
    },
    steak: {
      walmart:    { p: 15.87, t: "shelf", v: "2026-11-28", note: "ribeye, 0.9–1.6 lb pack $17.46" },
      albertsons: { p: 18.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, ribeye 1.5 lb $28.49, was $34.49" },
      target:     { p: 18.49, t: "shelf", v: "2026-11-28", note: "thin-sliced NY strip; ribeye thin sliced $20.99/lb" }
    },
    bacon: {
      walmart:    { p: 4.54, t: "shelf", v: "2026-11-28", size: "16 oz", note: "12 oz $4.28" },
      albertsons: { p: 5.99, t: "shelf", v: "2026-11-29", size: "12 oz", note: "Farmer John, was $9.99 — Rosedale #377" },
      aldi:       { p: 4.49, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", size: "16 oz" }
    },
    turkey: {
      walmart:    { p: 1.98, t: "shelf", v: "2026-11-28", note: "FESTIVE frozen 1 lb roll" },
      aldi:       { p: 4.58, t: "online", v: "2026-11-29", note: "Kirkwood 19.2 oz pack $5.49 — aldi.us online price" },
      target:     { p: 5.29, t: "shelf", v: "2026-11-28", note: "93/7, 1 lb" }
    },
    milkgal: {
      walmart:    { p: 3.68, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 5.49, t: "shelf", v: "2026-11-29", note: "Rosedale #377; $1 off w/ buy Oreo clip avail" },
      aldi:       { p: 3.68, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" }
    },
    butter: {
      walmart:    { p: 2.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, Lucerne" },
      aldi:       { p: 1.99, t: "online", v: "2026-11-29", note: "sale, was $2.89, no end date — aldi.us online price" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" }
    },
    slicedcheese: {
      walmart:    { p: 2.48, t: "shelf", v: "2026-11-28", size: "16 oz / 24 slices" },
      aldi:       { p: 1.85, t: "online", v: "2026-11-29", size: "12 oz", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 3.99, t: "shelf", v: "2026-11-28", size: "12 oz / 16 slices" }
    },
    whitebread: {
      walmart:    { p: 1.52, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 24 oz Country White, was $4.49" },
      aldi:       { p: 1.49, t: "online", v: "2026-11-29", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" }
    },
    buns: {
      walmart:    { p: 1.58, t: "shelf", v: "2026-11-28", size: "8 ct" },
      albertsons: { p: 1.99, t: "shelf", v: "2026-11-29", note: "Rosedale #377, 14 oz" },
      aldi:       { p: 1.45, t: "online", v: "2026-11-29", size: "11 oz", note: "aldi.us online price — may differ from shelf" },
      target:     { p: 1.69, t: "shelf", v: "2026-11-28", size: "8 ct" }
    },
    rice: {
      walmart:    { p: 3.52, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 4.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 3.79, t: "shelf", v: "2026-11-28" }
    },
    spaghetti: {
      walmart:    { p: 1.36, t: "shelf", v: "2026-11-28" },
      target:     { p: 1.39, t: "shelf", v: "2026-11-28" }
    },
    blackbeans: {
      walmart:    { p: 0.92, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 0.99, t: "shelf", v: "2026-11-28", size: "15.5 oz can" }
    },
    tuna: {
      walmart:    { p: 0.96, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 1.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 1.19, t: "shelf", v: "2026-11-28" }
    },
    peanutbutter: {
      walmart:    { p: 2.24, t: "shelf", v: "2026-11-28" },
      target:     { p: 2.29, t: "shelf", v: "2026-11-28" }
    },
    cheerios: {
      walmart:    { p: 2.97, t: "shelf", v: "2026-11-28", size: "8.9 oz", note: "Rollback, was $3.47; Family 18 oz $4.97" },
      target:     { p: 5.29, t: "shelf", v: "2026-11-28", size: "18 oz family" }
    },
    sugar: {
      walmart:    { p: 2.97, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 3.79, t: "shelf", v: "2026-11-29", note: "Rosedale #377, was $5.39; coupon avail" },
      target:     { p: 3.19, t: "shelf", v: "2026-11-28" }
    },
    flour: {
      walmart:    { p: 1.97, t: "shelf", v: "2026-11-28", note: "Rollback, was $2.38" },
      albertsons: { p: 3.29, t: "shelf", v: "2026-11-29", note: "Rosedale #377" },
      target:     { p: 2.39, t: "shelf", v: "2026-11-28" }
    },
    frozenpizza: {
      walmart:    { p: 4.46, t: "shelf", v: "2026-11-28", note: "Rollback, was $4.97; Red Baron 17.89 oz $4.82" },
      target:     { p: 4.99, t: "shelf", v: "2026-11-28", note: "Red Baron 20.61 oz; Circle Buy 1 get 1 25% off select" }
    },
    water24: {
      walmart:    { p: 3.97, t: "shelf", v: "2026-11-28" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28" }
    },
    watergal: {
      walmart:    { p: 1.47, t: "shelf", v: "2026-11-28" },
      albertsons: { p: 0.89, t: "clip", v: "2026-11-29", note: "Save All Month clip, was $3.00" },
      target:     { p: 1.49, t: "shelf", v: "2026-11-28" }
    },
    oj: {
      walmart:    { p: 4.27, t: "shelf", v: "2026-11-28" },
      target:     { p: 4.19, t: "shelf", v: "2026-11-28", size: "52 fl oz", note: "no 64 oz listed at #1384; Tropicana 46 oz $4.19" }
    },
    porkshoulder: {
      albertsons: { p: 1.99, t: "member", v: "2026-11-29", note: "RED HOT DEAL, bone-in, sold in the bag" }
    },
    salmon: {
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "5 oz portion, farm raised" }
    },
    saladkits: {
      albertsons: { p: 3.00, t: "member", v: "2026-11-29", note: "2 for $6 when you buy 2 or more" }
    },
    sausage: {
      albertsons: { p: 4.99, t: "member", v: "2026-11-29", note: "Johnsonville 19 oz or Nathan's Beef Franks" }
    },
    tostitos: {
      albertsons: { p: 2.49, t: "clip", v: "2026-11-29", note: "$2.49 ea when you buy 3, limit 2 offers/household — was $5.49" }
    },
    cheetos: {
      albertsons: { p: 5.49, t: "shelf", v: "2026-11-29", note: "8.5 oz Crunchy Flamin' Hot; also Pretzels 10 oz $5.49 (OOS)" }
    },
    ruffles: {
      albertsons: { p: 3.99, t: "shelf", v: "2026-11-29", note: "Sea Salt 6 oz" }
    },
    bricecream: {
      albertsons: { p: 3.00, t: "clip", v: "2026-11-29", note: "with app coupons, was $5.49; Cotton Candy + World Class Chocolate" }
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
      terms: "Clip the Just For You coupon in the Albertsons app, then buy 2. Single 6-pack $7.99. Verified Nov 28 at Brundage — the Rosedale #377 store doesn't carry 6-pack bottles, so this may be Brundage-only.",
      qty: "Buy 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-28"
    },
    {
      itemId: "benjerrys", storeId: "target", price: 4.00, was: 5.19,
      type: "shelf", dealType: "weekly",
      title: "Ben & Jerry's pint — 2 for $8 ($4.00 each)",
      terms: "Buy 2 for $8 at Target. Single pint $5.19. Confirmed in Hank's Nov 28 check at #1384.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-28"
    },
    {
      itemId: "doritos", storeId: "target", price: 5.00, was: 6.69,
      type: "shelf", dealType: "weekly",
      title: "Doritos / Funyuns party size — 2 for $10 ($5.00 each)",
      terms: "Buy 2 for $10 on select chips, snacks & dips at Target. Single bag $6.69. Confirmed in Hank's Nov 28 check at #1384.",
      qty: "Buy 2", expires: "2026-11-29T23:59:00-08:00", verified: "2026-11-28"
    },
    // ---- Albertsons Nov 27–Dec 1 ad + clipped coupons (Orlando's screenshots, Nov 29) ----
    {
      itemId: "chicken", storeId: "albertsons", price: 1.39, was: 4.99,
      type: "clip", dealType: "monthly",
      title: "Chicken breast, service counter — $1.39/lb",
      terms: "Save All Month clipped deal, service counter only. This is the one from Orlando's order — he paid $5.35 for a ~3.5 lb pack with this clip on Nov 29. DIES TOMORROW (Nov 30).",
      qty: "No limit shown", expires: "2026-11-30T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "eggs18", storeId: "albertsons", price: 1.99, was: 3.69,
      type: "clip", dealType: "weekly",
      title: "Lucerne Cage Free Eggs, 18-ct — $1.99 each",
      terms: "Clipped deal, Grade AA. Shelf price $3.69. Ends with the ad.",
      qty: "Limit 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "groundbeef", storeId: "albertsons", price: 4.99, was: 9.99,
      type: "clip", dealType: "weekly",
      title: "Ground beef 85% lean, 1 lb — $4.99",
      terms: "Digital Only coupon, 16 oz packs. Orlando paid $9.98 for 2 packs on Nov 29. Ends with the ad.",
      qty: "Limit 4", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "porkshoulder", storeId: "albertsons", price: 1.99, was: null,
      type: "member", dealType: "weekly",
      title: "Pork shoulder butt roast, bone-in — $1.99/lb",
      terms: "RED HOT DEAL, member price, sold in the bag. Ends with the ad.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "avocados", storeId: "albertsons", price: 0.99, was: null,
      type: "member", dealType: "weekly",
      title: "Hass avocados, medium ripe — 99¢ each",
      terms: "Member price. Ends with the ad.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "salmon", storeId: "albertsons", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Fresh Atlantic salmon portion, 5 oz — $4.99",
      terms: "Member price, farm raised. Ends with the ad.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "saladkits", storeId: "albertsons", price: 3.00, was: null,
      type: "member", dealType: "weekly",
      title: "Taylor Farms Chopped Salad Kits — 2 for $6 ($3.00 each)",
      terms: "Mix or match, member price when you buy 2 or more. Ends with the ad.",
      qty: "Buy 2", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "sausage", storeId: "albertsons", price: 4.99, was: null,
      type: "member", dealType: "weekly",
      title: "Johnsonville Sausage 19 oz or Nathan's Beef Franks — $4.99",
      terms: "Member price. Ends with the ad.",
      qty: "No limit shown", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "watergal", storeId: "albertsons", price: 0.89, was: 3.00,
      type: "clip", dealType: "monthly",
      title: "Water gallon, Signature SELECT refreshe — 89¢",
      terms: "Save All Month clipped deal, unlimited, in-store + online. Orlando paid $1.78 for 2 gallons on Nov 29. DIES TOMORROW (Nov 30) — same as the chicken clip.",
      qty: "Unlimited", expires: "2026-11-30T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "tostitos", storeId: "albertsons", price: 2.49, was: 5.49,
      type: "clip", dealType: "weekly",
      title: "Tostitos, Cheetos, Ruffles + more snacks — $2.49 each when you buy 3",
      terms: "One clipped deal covers the whole snack wall: Tostitos chips + dip, Cheetos (Pretzels, Crunchy, Flamin' Hot Limon), Ruffles and more. $2.49 each when you buy 3 eligible snacks. Ends with the ad.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "cheetos", storeId: "albertsons", price: 2.49, was: 5.49,
      type: "clip", dealType: "weekly",
      title: "Cheetos Crunchy Flamin' Hot, 8.5 oz — $2.49 when you buy 3",
      terms: "Same $2.49 buy-3 snack deal as Tostitos. Shelf $5.49. Ends with the ad.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    },
    {
      itemId: "ruffles", storeId: "albertsons", price: 2.49, was: 3.99,
      type: "clip", dealType: "weekly",
      title: "Ruffles Sea Salt, 6 oz — $2.49 when you buy 3",
      terms: "Same $2.49 buy-3 snack deal as Tostitos. Shelf $3.99. Ends with the ad.",
      qty: "Buy 3 · Limit 2 offers/household", expires: "2026-12-01T23:59:00-08:00", verified: "2026-11-29"
    }
  ]
};

if (typeof module !== "undefined") module.exports = GPW;
