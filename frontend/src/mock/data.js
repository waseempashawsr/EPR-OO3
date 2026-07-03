// Mock data generator for TailorFlow ERP demo
// Seeded pseudo-random for consistent output across renders.

let seed = 42;
const rand = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const between = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const uid = (p) => `${p}-${Math.floor(rand() * 900000 + 100000)}`;

const FIRST_NAMES = [
  "Aarav", "Arjun", "Vihaan", "Rohan", "Kabir", "Advait", "Ishaan", "Vivaan",
  "Reyansh", "Aditya", "Krishna", "Ayaan", "Dhruv", "Karthik", "Rahul", "Yash",
  "Manav", "Neel", "Aryan", "Aniruddh", "Siddharth", "Rudra", "Aarush", "Devansh",
  "Kian", "Ranvijay", "Shaurya", "Tanay", "Uday", "Varun", "Vikram", "Vir",
  "Zain", "Nakul", "Parth", "Pranav", "Rehan", "Samar", "Tushar", "Veer",
  "Aakash", "Abhinav", "Amol", "Ashish", "Bharat", "Chirag", "Dinesh", "Gaurav",
  "Harsh", "Jai", "Kunal", "Lakshay", "Mahesh", "Nikhil", "Om", "Piyush",
  "Sagar", "Sameer", "Tarun", "Umesh",
];

const LAST_NAMES = [
  "Sharma", "Verma", "Iyer", "Nair", "Menon", "Reddy", "Kapoor", "Chopra",
  "Malhotra", "Bhatia", "Ahuja", "Sethi", "Khanna", "Gupta", "Agarwal", "Mehta",
  "Shah", "Patel", "Desai", "Joshi", "Trivedi", "Chatterjee", "Banerjee", "Bose",
  "Dutta", "Ghosh", "Mukherjee", "Sen", "Rao", "Naidu", "Pillai", "Krishnan",
  "Subramaniam", "Raghavan", "Menon", "Shetty", "Kulkarni", "Deshmukh", "Bhatt", "Modi",
  "Singhania", "Birla", "Ambani", "Wadia", "Godrej", "Tata", "Mistry", "Poddar",
  "Jindal", "Munjal",
];

const CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Pune",
  "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Surat", "Indore", "Nagpur",
];

const SEGMENTS = ["VIP", "Regular", "Corporate", "New"];
const OCCASIONS = ["Wedding", "Reception", "Business", "Casual", "Sangeet", "Engagement"];

const GARMENTS = [
  { id: "suit", name: "Suit", base: 18500, icon: "👔" },
  { id: "bandhgala", name: "Bandhgala", base: 22000, icon: "🕴️" },
  { id: "shirt", name: "Shirt", base: 3500, icon: "👕" },
  { id: "trouser", name: "Trouser", base: 4200, icon: "👖" },
  { id: "kurta", name: "Kurta", base: 6500, icon: "🥻" },
  { id: "sherwani", name: "Sherwani", base: 34000, icon: "🤵" },
];

const FABRIC_TYPES = [
  "Super 120s Wool", "Super 150s Wool", "Egyptian Cotton", "Linen",
  "Silk Blend", "Raw Silk", "Cashmere", "Merino Wool", "Poly-Wool",
  "Chambray", "Twill Cotton", "Velvet",
];
const FABRIC_BRANDS = [
  "Raymond", "Reid & Taylor", "Loro Piana", "Zegna", "Vitale Barberis",
  "Scabal", "Dormeuil", "Holland & Sherry", "Siyaram's", "Grasim",
];
const FABRIC_COLORS = [
  { name: "Charcoal", hex: "#3a3a3a" },
  { name: "Midnight Navy", hex: "#1a2540" },
  { name: "Ivory", hex: "#f4efe1" },
  { name: "Burgundy", hex: "#5c1a1b" },
  { name: "Forest", hex: "#22403a" },
  { name: "Slate Grey", hex: "#5b6672" },
  { name: "Camel", hex: "#c19a6b" },
  { name: "Sky Blue", hex: "#a4c3d9" },
  { name: "Bottle Green", hex: "#1c3b2e" },
  { name: "Chocolate", hex: "#3d2418" },
  { name: "Rose Gold", hex: "#b76e79" },
  { name: "Cream", hex: "#f2e8d5" },
];
const FABRIC_PATTERNS = ["Solid", "Pinstripe", "Chalk Stripe", "Windowpane", "Herringbone", "Glen Check", "Nailhead"];

const FABRIC_IMAGES = [
  "https://images.unsplash.com/photo-1671624756418-22126da50dc3?w=600&q=70",
  "https://images.unsplash.com/photo-1601056639638-c53c50e13ead?w=600&q=70",
  "https://images.unsplash.com/photo-1636716018960-eb737dccb185?w=600&q=70",
  "https://images.unsplash.com/photo-1604690078253-f73b6fbfcbd1?w=600&q=70",
  "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=70",
  "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=70",
  "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=600&q=70",
  "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=600&q=70",
];

const AVATAR_URLS = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=70",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=70",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=70",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=70",
  "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=200&q=70",
  "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=200&q=70",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=70",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&q=70",
];

const PRODUCTION_STAGES = [
  "Received", "Pattern Making", "Cutting", "Stitching", "Trial",
  "Alteration", "Pressing", "Quality Check", "Ready", "Delivered",
];

const TAILOR_NAMES = [
  "Master Ramesh", "Suresh Kumar", "Iqbal Ahmed", "Vinod Rathi",
  "Kishan Patil", "Feroz Sheikh", "Anil Mistry", "Prakash Yadav",
  "Sunil Chauhan", "Mohan Das", "Deepak Singh", "Rajesh Iyer",
];

const SUPPLIER_NAMES = [
  "Raymond Textiles Pvt Ltd", "Reid & Taylor India", "Grasim Industries",
  "Siyaram Silk Mills", "Arvind Fabrics", "Vardhman Textiles",
  "Bombay Rayon", "Alok Industries", "Welspun India", "Trident Group",
];

// ============ GENERATORS ============

const generateCustomers = (n = 200) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const fn = pick(FIRST_NAMES);
    const ln = pick(LAST_NAMES);
    const city = pick(CITIES);
    const segment = pick(SEGMENTS);
    arr.push({
      id: `CUST-${String(1000 + i).padStart(5, "0")}`,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${pick(["gmail.com", "outlook.com", "yahoo.in", "example.co.in"])}`,
      phone: `+91 ${between(70000, 99999)} ${between(10000, 99999)}`,
      city,
      address: `${between(1, 250)}, ${pick(["MG Road", "Park Street", "Linking Road", "Baner Road", "Church Street"])}, ${city}`,
      segment,
      avatar: pick(AVATAR_URLS),
      joinedAt: new Date(Date.now() - between(1, 900) * 86400000).toISOString(),
      lifetime: between(15000, 950000),
      orders: between(1, 42),
      lastVisit: new Date(Date.now() - between(0, 180) * 86400000).toISOString(),
      notes: pick([
        "Prefers navy palette", "Allergic to wool blends",
        "Requires Friday delivery", "VIP — always book with senior master",
        "Regular for weddings", "Corporate account",
      ]),
    });
  }
  return arr;
};

const generateFabrics = (n = 100) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const stock = between(2, 180);
    const reorderLevel = 25;
    arr.push({
      id: `FAB-${String(2000 + i).padStart(5, "0")}`,
      barcode: `${between(890000000000, 899999999999)}`,
      name: `${pick(FABRIC_PATTERNS)} ${pick(FABRIC_TYPES)}`,
      brand: pick(FABRIC_BRANDS),
      color: pick(FABRIC_COLORS),
      pattern: pick(FABRIC_PATTERNS),
      pricePerMeter: between(650, 8500),
      stockMeters: stock,
      reorderLevel,
      lowStock: stock <= reorderLevel,
      image: pick(FABRIC_IMAGES),
      supplier: pick(SUPPLIER_NAMES),
      rolls: between(1, 6),
      composition: pick(["100% Wool", "70% Wool 30% Silk", "100% Cotton", "60% Linen 40% Cotton", "Silk Blend"]),
      weight: `${between(180, 340)} g/m²`,
      addedAt: new Date(Date.now() - between(1, 400) * 86400000).toISOString(),
    });
  }
  return arr;
};

const generateEmployees = (n = 25) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const isTailor = i < 12;
    arr.push({
      id: `EMP-${String(3000 + i).padStart(4, "0")}`,
      name: isTailor ? TAILOR_NAMES[i] : `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
      role: isTailor
        ? pick(["Master Tailor", "Senior Tailor", "Cutter", "Finisher"])
        : pick(["Sales Executive", "Store Manager", "Fabric Curator", "Accounts", "Customer Success"]),
      avatar: pick(AVATAR_URLS),
      productivity: between(60, 98),
      activeJobs: between(0, 14),
      joinedAt: new Date(Date.now() - between(180, 3200) * 86400000).toISOString(),
      isTailor,
    });
  }
  return arr;
};

const generateSuppliers = (n = 50) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    arr.push({
      id: `SUP-${String(4000 + i).padStart(4, "0")}`,
      name: i < 10 ? SUPPLIER_NAMES[i] : `${pick(LAST_NAMES)} & Sons Textiles`,
      city: pick(CITIES),
      contact: `+91 ${between(70000, 99999)} ${between(10000, 99999)}`,
      gst: `27${pick(LAST_NAMES).slice(0, 5).toUpperCase()}${between(1000, 9999)}A1Z5`,
      outstanding: between(0, 850000),
      leadTime: `${between(3, 21)} days`,
    });
  }
  return arr;
};

const measurementFields = [
  { key: "chest", label: "Chest", unit: "in" },
  { key: "waist", label: "Waist", unit: "in" },
  { key: "hip", label: "Hip", unit: "in" },
  { key: "shoulder", label: "Shoulder", unit: "in" },
  { key: "sleeve", label: "Sleeve Length", unit: "in" },
  { key: "neck", label: "Neck", unit: "in" },
  { key: "bicep", label: "Bicep", unit: "in" },
  { key: "wrist", label: "Wrist", unit: "in" },
  { key: "jacketLength", label: "Jacket Length", unit: "in" },
  { key: "trouserLength", label: "Trouser Length", unit: "in" },
  { key: "thigh", label: "Thigh", unit: "in" },
  { key: "knee", label: "Knee", unit: "in" },
  { key: "bottom", label: "Bottom", unit: "in" },
  { key: "inseam", label: "Inseam", unit: "in" },
  { key: "seat", label: "Seat", unit: "in" },
];

const generateMeasurements = (customerId) => {
  const m = {};
  measurementFields.forEach((f) => {
    const base = {
      chest: 40, waist: 34, hip: 40, shoulder: 18, sleeve: 25,
      neck: 15.5, bicep: 14, wrist: 7, jacketLength: 30, trouserLength: 42,
      thigh: 22, knee: 17, bottom: 15, inseam: 32, seat: 40,
    }[f.key];
    m[f.key] = +(base + (rand() * 4 - 2)).toFixed(1);
  });
  return {
    id: uid("MEAS"),
    customerId,
    takenAt: new Date(Date.now() - between(0, 400) * 86400000).toISOString(),
    takenBy: pick(TAILOR_NAMES),
    values: m,
  };
};

const generateOrders = (customers, fabrics, employees, n = 300) => {
  const orders = [];
  const tailors = employees.filter((e) => e.isTailor);
  for (let i = 0; i < n; i++) {
    const c = pick(customers);
    const g = pick(GARMENTS);
    const f = pick(fabrics);
    const meters = +(rand() * 3 + 1.2).toFixed(1);
    const fabricCost = Math.round(meters * f.pricePerMeter);
    const stitching = g.base;
    const price = fabricCost + stitching;
    const advance = Math.round(price * (rand() * 0.6 + 0.2));
    const stage = pick(PRODUCTION_STAGES);
    const orderedAt = new Date(Date.now() - between(0, 90) * 86400000).toISOString();
    const deliveryAt = new Date(new Date(orderedAt).getTime() + between(8, 30) * 86400000).toISOString();
    orders.push({
      id: `ORD-${String(5000 + i).padStart(5, "0")}`,
      customerId: c.id,
      customerName: c.name,
      customerAvatar: c.avatar,
      garment: g,
      fabric: f,
      meters,
      occasion: pick(OCCASIONS),
      price,
      advance,
      balance: price - advance,
      stage,
      status: stage === "Delivered" ? "completed" : stage === "Ready" ? "ready" : "in-progress",
      tailor: pick(tailors),
      orderedAt,
      deliveryAt,
      priority: pick(["Standard", "Express", "Rush"]),
    });
  }
  return orders;
};

const activityMessages = [
  (o) => `New order ${o.id} placed by ${o.customerName}`,
  (o) => `${o.customerName}'s ${o.garment.name} moved to ${o.stage}`,
  (o) => `Fabric issued for order ${o.id}`,
  (o) => `Payment received ₹${o.advance.toLocaleString("en-IN")} for ${o.id}`,
  (o) => `Trial scheduled for ${o.customerName}`,
];

const generateActivities = (orders, n = 30) => {
  const arr = [];
  for (let i = 0; i < n; i++) {
    const o = pick(orders);
    arr.push({
      id: uid("ACT"),
      message: pick(activityMessages)(o),
      at: new Date(Date.now() - between(0, 4320) * 60000).toISOString(),
      type: pick(["order", "production", "payment", "measurement"]),
      icon: pick(["package", "scissors", "wallet", "ruler"]),
    });
  }
  return arr.sort((a, b) => new Date(b.at) - new Date(a.at));
};

const revenueSeries = () => {
  const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
  return months.map((m, i) => ({
    month: m,
    revenue: between(1800000, 4600000) + i * 120000,
    orders: between(35, 90) + i * 3,
  }));
};

const garmentMix = () =>
  GARMENTS.map((g) => ({ name: g.name, value: between(35, 180) }));

const generateAccessories = () => {
  const items = [
    { name: "Mother-of-pearl Buttons", type: "Button", price: 350, stock: 480 },
    { name: "Horn Buttons", type: "Button", price: 280, stock: 320 },
    { name: "Zipper — YKK 20cm", type: "Zipper", price: 95, stock: 890 },
    { name: "Zipper — YKK 60cm", type: "Zipper", price: 180, stock: 210 },
    { name: "Silk Lining — Bemberg", type: "Lining", price: 620, stock: 140 },
    { name: "Fusible Interlining", type: "Lining", price: 210, stock: 620 },
    { name: "Canvas Chest Piece", type: "Interfacing", price: 480, stock: 95 },
    { name: "Shoulder Pads", type: "Padding", price: 140, stock: 340 },
    { name: "Silk Thread — Gold", type: "Thread", price: 220, stock: 480 },
    { name: "Cotton Thread — 40s", type: "Thread", price: 45, stock: 1240 },
    { name: "Pocket Square Silk", type: "Accessory", price: 780, stock: 88 },
    { name: "Suit Hangers Premium", type: "Accessory", price: 340, stock: 210 },
  ];
  return items.map((a, i) => ({
    id: `ACC-${String(6000 + i).padStart(4, "0")}`,
    ...a,
    supplier: pick(SUPPLIER_NAMES),
    lowStock: a.stock < 150,
  }));
};

// Build once
const customers = generateCustomers(200);
const fabrics = generateFabrics(100);
const employees = generateEmployees(25);
const suppliers = generateSuppliers(50);
const orders = generateOrders(customers, fabrics, employees, 300);
const activities = generateActivities(orders, 30);
const accessories = generateAccessories();
const measurementsByCustomer = Object.fromEntries(
  customers.slice(0, 60).map((c) => [c.id, [generateMeasurements(c.id)]])
);

export const MOCK = {
  customers,
  fabrics,
  employees,
  suppliers,
  orders,
  activities,
  accessories,
  measurementsByCustomer,
  garments: GARMENTS,
  productionStages: PRODUCTION_STAGES,
  measurementFields,
  revenueSeries: revenueSeries(),
  garmentMix: garmentMix(),
};

export const STYLE_OPTIONS = {
  collars: [
    { id: "cutaway", name: "Cutaway", img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&q=70" },
    { id: "spread", name: "Spread", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=70" },
    { id: "buttondown", name: "Button-down", img: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=400&q=70" },
    { id: "mandarin", name: "Mandarin", img: "https://images.unsplash.com/photo-1611652022417-a551e75b1e4b?w=400&q=70" },
  ],
  cuffs: [
    { id: "barrel", name: "Barrel", img: "https://images.unsplash.com/photo-1594938328870-9623159c8c99?w=400&q=70" },
    { id: "french", name: "French / Double", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=70" },
    { id: "convertible", name: "Convertible", img: "https://images.unsplash.com/photo-1571908599407-cdb918ed83bf?w=400&q=70" },
    { id: "cocktail", name: "Cocktail", img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=400&q=70" },
  ],
  lapels: [
    { id: "notch", name: "Notch", img: "https://images.unsplash.com/photo-1515736076039-a3ca66043b27?w=400&q=70" },
    { id: "peak", name: "Peak", img: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=400&q=70" },
    { id: "shawl", name: "Shawl", img: "https://images.unsplash.com/photo-1522968439036-e6338d0ed84f?w=400&q=70" },
  ],
  buttons: [
    { id: "single", name: "Single Button", img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&q=70" },
    { id: "double", name: "Two Button", img: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400&q=70" },
    { id: "three", name: "Three Button", img: "https://images.unsplash.com/photo-1611937663641-5cef5189d71b?w=400&q=70" },
    { id: "db", name: "Double Breasted", img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&q=70" },
  ],
  pockets: [
    { id: "flap", name: "Flap Pocket", img: "https://images.unsplash.com/photo-1553143820-c67d34f65e9c?w=400&q=70" },
    { id: "jetted", name: "Jetted", img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&q=70" },
    { id: "patch", name: "Patch", img: "https://images.unsplash.com/photo-1580657527061-0a5a2f0d5b25?w=400&q=70" },
    { id: "ticket", name: "Ticket Pocket", img: "https://images.unsplash.com/photo-1594938328870-9623159c8c99?w=400&q=70" },
  ],
  pleats: [
    { id: "flat", name: "Flat Front", img: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=400&q=70" },
    { id: "single", name: "Single Pleat", img: "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=400&q=70" },
    { id: "double", name: "Double Pleat", img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400&q=70" },
  ],
  vents: [
    { id: "none", name: "No Vent", img: "https://images.unsplash.com/photo-1611937663641-5cef5189d71b?w=400&q=70" },
    { id: "center", name: "Center Vent", img: "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=400&q=70" },
    { id: "side", name: "Side Vents", img: "https://images.unsplash.com/photo-1515736076039-a3ca66043b27?w=400&q=70" },
  ],
  embroidery: [
    { id: "none", name: "None" },
    { id: "monogram", name: "Monogram Initials", img: "https://images.unsplash.com/photo-1517940310602-26535839fe84?w=400&q=70" },
    { id: "zardozi", name: "Zardozi Craft", img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=70" },
    { id: "resham", name: "Resham Thread", img: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=400&q=70" },
  ],
  contrastFabric: [
    { id: "none", name: "No Contrast" },
    { id: "collar", name: "Contrast Collar" },
    { id: "cuff", name: "Contrast Cuff" },
    { id: "lining", name: "Contrast Lining" },
    { id: "buttons", name: "Contrast Buttons" },
  ],
};
