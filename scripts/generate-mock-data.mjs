/**
 * Generates realistic mock dataset for Atelier RFQ.
 * Run: node scripts/generate-mock-data.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "../src/data");

// Seeded PRNG for reproducible mocks
function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260806);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const randFloat = (min, max, decimals = 1) =>
  Number((min + rand() * (max - min)).toFixed(decimals));

function pad(n, w = 2) {
  return String(n).padStart(w, "0");
}

function isoDate(year, month, day, hour = 12, minute = 0) {
  return new Date(
    Date.UTC(year, month - 1, day, hour, minute, 0)
  ).toISOString();
}

function randomDate(startY, startM, startD, endY, endM, endD) {
  const start = Date.UTC(startY, startM - 1, startD);
  const end = Date.UTC(endY, endM - 1, endD);
  const t = start + rand() * (end - start);
  return new Date(t).toISOString();
}

function avatarUrl(seed, gender) {
  // DiceBear placeholders — stable per seed
  const style = gender === "f" ? "lorelei" : "avataaars";
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${encodeURIComponent(seed)}&backgroundColor=f5f5f4`;
}

const FIRST_M = [
  "James", "Marcus", "Daniel", "Noah", "Ethan", "Liam", "Owen", "Ryan",
  "Adrian", "Kai", "Felix", "Miles", "Julian", "Theo", "Sebastian",
];
const FIRST_F = [
  "Elena", "Sofia", "Priya", "Maya", "Ava", "Isla", "Nora", "Chloe",
  "Amelia", "Layla", "Zoe", "Hannah", "Iris", "Camila", "Grace",
];
const LAST = [
  "Vasquez", "Thornton", "Nair", "Chen", "Alvarez", "Kim", "Patel",
  "Brooks", "Nguyen", "Walsh", "Rivera", "Sato", "Coleman", "Hughes",
  "Bennett", "Park", "Morales", "Singh", "Foster", "Reed", "Diaz",
  "Keller", "Shah", "Ortiz", "Blake",
];

const CITIES = [
  { city: "San Francisco", state: "CA", zip: "94110" },
  { city: "Oakland", state: "CA", zip: "94607" },
  { city: "Berkeley", state: "CA", zip: "94704" },
  { city: "Palo Alto", state: "CA", zip: "94301" },
  { city: "San Jose", state: "CA", zip: "95112" },
  { city: "Walnut Creek", state: "CA", zip: "94596" },
  { city: "Petaluma", state: "CA", zip: "94952" },
  { city: "Fremont", state: "CA", zip: "94538" },
  { city: "Sacramento", state: "CA", zip: "95814" },
  { city: "San Rafael", state: "CA", zip: "94901" },
  { city: "Napa", state: "CA", zip: "94558" },
  { city: "Alameda", state: "CA", zip: "94501" },
  { city: "Santa Rosa", state: "CA", zip: "95401" },
  { city: "Redwood City", state: "CA", zip: "94063" },
  { city: "Daly City", state: "CA", zip: "94015" },
];

const VENDOR_NAMES = [
  "Northwood Millworks",
  "Harbor Cabinet Co.",
  "Lumen Joinery",
  "Cedar & Stone",
  "atelier Form",
  "Pacific Veneer Works",
  "Bay Joinery Studio",
  "Redwood Cabinet Works",
  "Mission Mill Co.",
  "Hillside Cabinetry",
  "Oak & Iron Millworks",
  "Golden Gate Cabinets",
  "Marin Timber Studio",
  "Peninsula Panel Co.",
  "East Bay Built-ins",
  "Sonoma Woodcraft",
  "Presidio Millworks",
  "Summit Cabinet Atelier",
  "Coastal Grain Co.",
  "Valley Veneer Lab",
  "Twin Peaks Joinery",
  "Harborline Cabinets",
  "Arc & Grain Studio",
  "Nimbus Woodworks",
  "Forge & Finish Co.",
];

const CABINET_TYPES = [
  "kitchen",
  "bathroom",
  "wardrobe",
  "pantry",
  "laundry",
  "office",
  "custom",
];

const FINISHES = [
  "matte_paint",
  "satin_paint",
  "wood_veneer",
  "laminate",
  "high_gloss",
  "stained_wood",
];

const MATERIALS = [
  "Paint-grade maple",
  "Paint-grade MDF",
  "Walnut veneer on plywood",
  "White oak veneer",
  "White oak solid",
  "Melamine with oak edge banding",
  "Lacquered MDF",
  "Birch plywood",
  "Solid walnut",
  "European plywood",
];

const STYLES = [
  "Contemporary flat-panel",
  "Shaker",
  "Minimal handleless",
  "Mid-century",
  "Transitional",
  "European contemporary",
  "Scandinavian",
  "Coastal traditional",
];

const TIMELINES = [
  "ASAP (rush)",
  "3–4 weeks",
  "5–6 weeks",
  "7–8 weeks",
  "9–12 weeks",
  "Flexible",
  "Urgent",
];

const WARRANTIES = [
  "1-year limited",
  "2-year workmanship",
  "3-year limited",
  "5-year craftsmanship",
  "7-year structural",
  "10-year limited",
  "Lifetime structural",
];

const STATUSES = [
  "draft",
  "submitted",
  "quoting",
  "quoted",
  "awarded",
  "in_production",
  "completed",
  "cancelled",
];

const QUOTE_STATUSES = [
  "pending",
  "submitted",
  "accepted",
  "declined",
  "expired",
];

const TITLE_BY_TYPE = {
  kitchen: [
    "Kitchen Remodel",
    "Kitchen Cabinets",
    "Modern Walnut Kitchen",
    "Galley Kitchen Refresh",
    "Island Kitchen Package",
  ],
  bathroom: [
    "Primary Bath Vanities",
    "Bath Vanity Pair",
    "Floating Bathroom Cabinets",
    "Guest Bath Vanity",
  ],
  wardrobe: [
    "Floor-to-Ceiling Wardrobe",
    "Walk-in Closet System",
    "Wardrobe Built-ins",
    "Dressing Room Cabinets",
  ],
  pantry: [
    "Pantry Conversion",
    "Scandi Pantry Fit-out",
    "Pull-out Pantry System",
  ],
  laundry: [
    "Laundry + Mudroom Cabinets",
    "Utility Room Storage",
    "Mudroom Bench Cabinets",
  ],
  office: [
    "Home Office Built-ins",
    "Desk Wall Cabinetry",
    "Media + Office Wall",
  ],
  custom: [
    "Custom Millwork Package",
    "Bespoke Built-ins",
    "Feature Wall Cabinets",
  ],
};

const COMPANIES = [
  "Vasquez Studio",
  "Nair Homes",
  "Alvarez Interiors",
  "Brooks Design Co.",
  "Kim + Partners",
  null,
  null,
  null,
];

const RESPONSE_TIMES = ["< 2 hrs", "< 3 hrs", "< 4 hrs", "< 6 hrs", "< 8 hrs", "< 12 hrs"];
const CAPACITIES = ["available", "available", "available", "limited", "limited", "full"];
const LEAD_TIMES = ["4–6 weeks", "5–7 weeks", "6–8 weeks", "7–9 weeks", "8–10 weeks"];

// ——— Customers (20) ———
const customers = [];
for (let i = 1; i <= 20; i++) {
  const female = rand() > 0.45;
  const first = pick(female ? FIRST_F : FIRST_M);
  const last = pick(LAST);
  const loc = pick(CITIES);
  const id = `cust_${pad(i)}`;
  const seed = `${first}${last}${i}`;
  const company = pick(COMPANIES);
  customers.push({
    id,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}@email.com`,
    phone: `+1 (${randInt(415, 650)}) 555-${pad(randInt(1000, 9999), 4)}`,
    ...(company ? { company } : {}),
    location: `${loc.city}, ${loc.state}`,
    zip: loc.zip,
    city: loc.city,
    state: loc.state,
    avatar: `${first[0]}${last[0]}`,
    avatarUrl: avatarUrl(seed, female ? "f" : "m"),
    memberSince: randomDate(2023, 1, 1, 2025, 12, 1).slice(0, 10),
    projectsCount: 0, // filled later
  });
}

// ——— Vendors (25) ———
const vendors = VENDOR_NAMES.map((name, idx) => {
  const i = idx + 1;
  const id = `vend_${pad(i)}`;
  const loc = pick(CITIES);
  const specialtyCount = randInt(2, 4);
  const specialty = [];
  while (specialty.length < specialtyCount) {
    const t = pick(CABINET_TYPES);
    if (!specialty.includes(t)) specialty.push(t);
  }
  const rating = randFloat(4.2, 5.0, 2);
  return {
    id,
    name,
    specialty,
    rating,
    reviews: randInt(18, 240),
    location: `${loc.city}, ${loc.state}`,
    zip: loc.zip,
    city: loc.city,
    state: loc.state,
    responseTime: pick(RESPONSE_TIMES),
    capacity: pick(CAPACITIES),
    avatar: name
      .split(" ")
      .filter((w) => !["&", "Co.", "Co"].includes(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase(),
    avatarUrl: avatarUrl(name.replace(/\s+/g, ""), "m"),
    verified: rand() > 0.12,
    completedJobs: randInt(40, 450),
    avgLeadTime: pick(LEAD_TIMES),
    yearsInBusiness: randInt(3, 35),
    materials: [...new Set([pick(MATERIALS), pick(MATERIALS), pick(MATERIALS)])],
    defaultWarranty: pick(WARRANTIES),
    pendingApproval: rand() > 0.88,
  };
});

// ——— RFQs (100) ———
const rfqs = [];
for (let i = 1; i <= 100; i++) {
  const id = `rfq_${1000 + i}`;
  const customer = pick(customers);
  const cabinetType = pick(CABINET_TYPES);
  const title = pick(TITLE_BY_TYPE[cabinetType]);
  const loc = CITIES.find((c) => `${c.city}, ${c.state}` === customer.location) || pick(CITIES);
  const createdAt = randomDate(2025, 11, 1, 2026, 8, 6);
  const updatedAt = new Date(
    Math.min(
      Date.parse(createdAt) + randInt(1, 40) * 86400000,
      Date.UTC(2026, 7, 6)
    )
  ).toISOString();
  const budgetMin = randInt(4, 45) * 1000;
  const budgetMax = budgetMin + randInt(2, 18) * 1000;
  const statusWeights = [
    ["draft", 0.06],
    ["submitted", 0.12],
    ["quoting", 0.22],
    ["quoted", 0.18],
    ["awarded", 0.14],
    ["in_production", 0.12],
    ["completed", 0.12],
    ["cancelled", 0.04],
  ];
  let roll = rand();
  let status = "quoting";
  for (const [s, w] of statusWeights) {
    roll -= w;
    if (roll <= 0) {
      status = s;
      break;
    }
  }
  const width = randInt(24, 180);
  const height = cabinetType === "bathroom" ? randInt(30, 40) : randInt(84, 108);
  const depth = randInt(12, 28);
  const linearFeet = Math.max(4, Math.round(width / 12));

  rfqs.push({
    id,
    title: `${title}${i % 7 === 0 ? ` #${i}` : ""}`,
    customerId: customer.id,
    status,
    cabinetType,
    rooms: [cabinetType === "kitchen" ? "Kitchen" : title.split(" ")[0]],
    finish: pick(FINISHES),
    material: pick(MATERIALS),
    style: pick(STYLES),
    budgetMin,
    budgetMax,
    timeline: pick(TIMELINES),
    description: `Custom ${cabinetType} cabinetry project. Prefer quality hardware and soft-close. ${pick([
      "Grain matching requested.",
      "Paint color TBD.",
      "Island optional.",
      "Include appliance panels.",
      "LED lighting preferred.",
    ])}`,
    dimensions: {
      width,
      height,
      depth,
      unit: "in",
      linearFeet,
      wallHeight: height,
      island: cabinetType === "kitchen" ? rand() > 0.55 : false,
    },
    createdAt,
    updatedAt,
    quotesReceived: 0,
    location: customer.location,
    zip: loc.zip,
    distanceKm: randInt(3, 65),
    images: [
      {
        id: `${id}_img1`,
        name: `${cabinetType}-ref-1.jpg`,
        url: `https://picsum.photos/seed/${id}a/400/400`,
        tone: "from-[#8b6340] via-[#6b4a32] to-[#4a3424]",
      },
      {
        id: `${id}_img2`,
        name: `${cabinetType}-ref-2.jpg`,
        url: `https://picsum.photos/seed/${id}b/400/400`,
        tone: "from-stone-200 via-stone-100 to-stone-300",
      },
    ].slice(0, randInt(1, 2)),
  });
}

// ——— Quotes (200) ———
const quotes = [];
const rfqsNeedingQuotes = rfqs.filter((r) =>
  ["submitted", "quoting", "quoted", "awarded", "in_production", "completed"].includes(
    r.status
  )
);

// Ensure ~200 quotes distributed across RFQs
let quoteNum = 1;
while (quotes.length < 200) {
  const rfq = pick(rfqsNeedingQuotes.length ? rfqsNeedingQuotes : rfqs);
  const eligibleVendors = vendors.filter(
    (v) => v.specialty.includes(rfq.cabinetType) || rand() > 0.7
  );
  const vendor = pick(eligibleVendors.length ? eligibleVendors : vendors);

  // Avoid duplicate vendor on same RFQ too often
  if (quotes.some((q) => q.rfqId === rfq.id && q.vendorId === vendor.id) && rand() > 0.15) {
    continue;
  }

  const base = (rfq.budgetMin + rfq.budgetMax) / 2;
  const amount = Math.round((base * (0.75 + rand() * 0.55)) / 50) * 50;
  const leadTimeWeeks = randInt(4, 12);
  const submittedAt = new Date(
    Math.min(
      Date.parse(rfq.createdAt) + randInt(1, 14) * 86400000,
      Date.UTC(2026, 7, 6)
    )
  ).toISOString();
  const validUntil = new Date(Date.parse(submittedAt) + 21 * 86400000)
    .toISOString()
    .slice(0, 10);

  let status = "submitted";
  if (rfq.status === "awarded" || rfq.status === "in_production" || rfq.status === "completed") {
    // one accepted per awarded RFQ roughly
    const alreadyAccepted = quotes.some(
      (q) => q.rfqId === rfq.id && q.status === "accepted"
    );
    if (!alreadyAccepted && (rfq.awardedVendorId === vendor.id || rand() > 0.75)) {
      status = "accepted";
      rfq.awardedVendorId = vendor.id;
    } else {
      status = pick(["submitted", "declined", "expired"]);
    }
  } else if (rfq.status === "quoted" || rfq.status === "quoting") {
    status = pick(["submitted", "submitted", "submitted", "pending"]);
  } else if (rand() > 0.9) {
    status = pick(["declined", "expired"]);
  }

  const warranty = pick(WARRANTIES);
  const id = `q_${2000 + quoteNum}`;
  quoteNum++;

  quotes.push({
    id,
    rfqId: rfq.id,
    vendorId: vendor.id,
    status,
    amount,
    leadTimeWeeks,
    warranty,
    validUntil,
    submittedAt,
    notes: pick([
      "Includes soft-close hardware and on-site install.",
      "Appliance panels quoted separately if needed.",
      "Premium box construction with grain-matched faces.",
      "Faster lead time available with deposit.",
      "Site template and delivery included.",
      "Paint-grade primed; final color by owner.",
      "Competitive mid-range package with standard pulls.",
    ]),
    lineItems: [
      {
        description: `${rfq.cabinetType} cabinetry package`,
        quantity: 1,
        unitPrice: Math.round(amount * 0.78),
      },
      {
        description: "Hardware & install",
        quantity: 1,
        unitPrice: amount - Math.round(amount * 0.78),
      },
    ],
  });
}

// Update quotesReceived + awardedVendorId on RFQs
for (const rfq of rfqs) {
  const qs = quotes.filter((q) => q.rfqId === rfq.id);
  rfq.quotesReceived = qs.length;
  const accepted = qs.find((q) => q.status === "accepted");
  if (accepted) {
    rfq.awardedVendorId = accepted.vendorId;
    if (["submitted", "quoting", "quoted"].includes(rfq.status)) {
      rfq.status = "awarded";
    }
  }
}

// Update customer project counts
for (const c of customers) {
  c.projectsCount = rfqs.filter((r) => r.customerId === c.id).length;
}

// ——— Activity (derived sample) ———
const activity = [];
const recentQuotes = [...quotes]
  .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt))
  .slice(0, 20);
recentQuotes.forEach((q, i) => {
  const vendor = vendors.find((v) => v.id === q.vendorId);
  const rfq = rfqs.find((r) => r.id === q.rfqId);
  activity.push({
    id: `act_${pad(i + 1)}`,
    type: q.status === "accepted" ? "quote_accepted" : "quote_received",
    title:
      q.status === "accepted"
        ? `Quote awarded · ${rfq?.title}`
        : `New quote on ${rfq?.title}`,
    description: `${vendor?.name} · $${q.amount.toLocaleString()}`,
    timestamp: q.submittedAt,
    actor: vendor?.name ?? "Vendor",
    rfqId: q.rfqId,
  });
});

// ——— Messages / appointments / complaints (derived) ———
const messages = [];
for (let i = 0; i < 24; i++) {
  const q = pick(quotes);
  const vendor = vendors.find((v) => v.id === q.vendorId);
  const rfq = rfqs.find((r) => r.id === q.rfqId);
  messages.push({
    id: `msg_${pad(i + 1)}`,
    from: vendor?.name ?? "Vendor",
    fromId: vendor?.id,
    avatar: vendor?.avatar ?? "V",
    avatarUrl: vendor?.avatarUrl,
    preview: pick([
      "Happy to revise the line items — sending shortly.",
      "Quick question on soft-close preference.",
      "Site measure confirmed for next week.",
      "Sharing grain sample photos from stock.",
      "Quote updated with hardware option.",
      "Can we schedule a showroom visit?",
    ]),
    project: rfq?.title ?? "Project",
    rfqId: rfq?.id,
    customerId: rfq?.customerId,
    at: randomDate(2026, 6, 1, 2026, 8, 6),
    unread: rand() > 0.55,
  });
}

const appointments = [];
for (let i = 0; i < 12; i++) {
  const q = pick(quotes.filter((x) => x.status === "accepted" || x.status === "submitted"));
  const vendor = vendors.find((v) => v.id === q.vendorId);
  const rfq = rfqs.find((r) => r.id === q.rfqId);
  appointments.push({
    id: `apt_${pad(i + 1)}`,
    title: pick(["Site measure", "Material review", "Install kickoff", "Showroom visit"]),
    vendor: vendor?.name ?? "Vendor",
    vendorId: vendor?.id,
    project: rfq?.title,
    rfqId: rfq?.id,
    customerId: rfq?.customerId,
    date: isoDate(2026, 8, randInt(8, 28)).slice(0, 10),
    time: pick(["8:00 AM", "10:00 AM", "1:30 PM", "2:30 PM", "4:00 PM"]),
    location: rfq?.location ?? "Bay Area",
    status: pick(["confirmed", "confirmed", "pending"]),
  });
}

const complaints = [];
for (let i = 0; i < 15; i++) {
  const q = pick(quotes);
  const vendor = vendors.find((v) => v.id === q.vendorId);
  const rfq = rfqs.find((r) => r.id === q.rfqId);
  const customer = customers.find((c) => c.id === rfq?.customerId);
  complaints.push({
    id: `cmp_${pad(i + 1)}`,
    customer: customer?.name ?? "Customer",
    customerId: customer?.id,
    vendor: vendor?.name ?? "Vendor",
    vendorId: vendor?.id,
    project: rfq?.title ?? "Project",
    rfqId: rfq?.id,
    subject: pick([
      "Delayed install by 2 weeks",
      "Finish color mismatch vs sample",
      "Missing soft-close on drawers",
      "Communication slow after award",
      "Hardware not as specified",
      "Delivery scratched a panel",
    ]),
    severity: pick(["low", "medium", "medium", "high"]),
    status: pick(["open", "investigating", "resolved", "open"]),
    at: randomDate(2026, 6, 15, 2026, 8, 6),
  });
}

// Catalog stays useful for wizard
const catalog = {
  cabinetTypes: [
    { id: "kitchen", label: "Kitchen", description: "Perimeter, islands, and pantry towers", icon: "ChefHat" },
    { id: "bathroom", label: "Bathroom", description: "Vanities, linen, and medicine cabinets", icon: "Bath" },
    { id: "wardrobe", label: "Wardrobe", description: "Closets, dressing rooms, and storage", icon: "Shirt" },
    { id: "pantry", label: "Pantry", description: "Pull-outs, tall storage, and organizers", icon: "Package" },
    { id: "laundry", label: "Laundry", description: "Utility cabinets and mudroom benches", icon: "Droplets" },
    { id: "office", label: "Office", description: "Desks, shelving, and media walls", icon: "Briefcase" },
    { id: "custom", label: "Custom", description: "Anything bespoke beyond standard rooms", icon: "Sparkles" },
  ],
  finishes: [
    { id: "matte_paint", label: "Matte Paint", description: "Soft, non-reflective catalyzed paint" },
    { id: "satin_paint", label: "Satin Paint", description: "Subtle sheen, durable and wipeable" },
    { id: "wood_veneer", label: "Wood Veneer", description: "Natural grain with premium face veneers" },
    { id: "laminate", label: "Laminate", description: "Durable, cost-effective surfaces" },
    { id: "high_gloss", label: "High Gloss", description: "Mirror-like lacquer finish" },
    { id: "stained_wood", label: "Stained Wood", description: "Solid or veneer with stain + seal" },
  ],
  materials: MATERIALS,
  styles: STYLES,
  timelines: TIMELINES,
  warranties: WARRANTIES,
  platformStats: {
    totalRfqs: rfqs.length,
    activeQuotes: quotes.filter((q) => q.status === "submitted" || q.status === "pending").length,
    vendorsOnline: vendors.filter((v) => v.capacity !== "full").length,
    avgResponseHours: 5.2,
    monthlyVolume: quotes
      .filter((q) => q.status === "accepted")
      .reduce((n, q) => n + q.amount, 0),
    conversionRate: Number(
      (
        (quotes.filter((q) => q.status === "accepted").length / quotes.length) *
        100
      ).toFixed(1)
    ),
    homeowners: customers.length,
    vendors: vendors.length,
    quotes: quotes.length,
  },
};

const meta = {
  generatedAt: new Date().toISOString(),
  counts: {
    vendors: vendors.length,
    customers: customers.length,
    rfqs: rfqs.length,
    quotes: quotes.length,
    messages: messages.length,
    appointments: appointments.length,
    complaints: complaints.length,
    activity: activity.length,
  },
  currentCustomerId: customers[0].id,
  currentVendorId: vendors[0].id,
};

function write(name, data) {
  fs.writeFileSync(path.join(dataDir, name), JSON.stringify(data, null, 2) + "\n");
  console.log(`Wrote ${name} (${Array.isArray(data) ? data.length : "object"})`);
}

write("customers.json", customers);
write("vendors.json", vendors);
write("rfqs.json", rfqs);
write("quotes.json", quotes);
write("activity.json", activity);
write("messages.json", messages);
write("appointments.json", appointments);
write("complaints.json", complaints);
write("catalog.json", catalog);
write("meta.json", meta);

console.log("\nDone.", meta.counts);
