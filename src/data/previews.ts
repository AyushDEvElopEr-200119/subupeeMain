/**
 * Sample data for the interactive previews (hero, storefronts, dashboards, phone).
 * None of these figures are real; every preview says so on the page.
 */
import type { TemplateId } from "./siteData";

// Stock photos from Unsplash. Swap any of them for your own product shots.
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;
const photo = {
  tote: img("1544816155-12df9643f363"), backpack: img("1553062407-98eeb64c6a62"), lamp: img("1507473885765-e6ed057f782c"),
  tee: img("1521572163474-6864f9cf17ab"), dress: img("1595777457583-95e059d581b8"),
  headphones: img("1505740420928-5e560c06d30e"), phone: img("1511707171634-5f897ff02aa9"), laptop: img("1496181133206-80ce9b88a853"),
  apples: img("1560806887-1e4cd0b6cbd6"), bread: img("1509440159596-0249088772ff"), milk: img("1550583724-b2692b85b150"),
  carton: img("1577705998148-6da4f3963bc8"), water: img("1523362628745-0c100150b504"),
  stool: img("1503602642458-232111445657"), mug: img("1514228742587-6b1558fcca3d"), sofa: img("1555041469-a586c61ea9bc"),
};
export const roomPhoto = img("1586023492125-27b2c045efd7");
export type Item = { name: string; image: string; price: number };

export const heroProducts: (Item & { id: string; stock: number })[] = [
  { id: "tote", name: "Everyday tote", image: photo.tote, price: 48, stock: 42 },
  { id: "backpack", name: "City backpack", image: photo.backpack, price: 120, stock: 18 },
  { id: "lamp", name: "Studio lamp", image: photo.lamp, price: 86, stock: 27 },
];

/** Working storefront shown for each template. `trade` adds wholesale prices, or a switch between the two. */
export const storefronts: Record<TemplateId, { brand: string; color: string; cover: string; alt: string; headline: string; chips: string[]; items: (Item & { chip: number })[]; trade?: "only" | "switch" }> = {
  fashion: { brand: "ATELIER", color: "#1d1d1f", cover: img("1445205170230-053b83016050"), alt: "Boutique window with neutral-toned clothes on a rail", headline: "The new season", chips: ["All", "Clothing", "Bags"], items: [{ name: "White tee", image: photo.tee, price: 42, chip: 1 }, { name: "Red gown", image: photo.dress, price: 218, chip: 1 }, { name: "Backpack", image: photo.backpack, price: 120, chip: 2 }] },
  electronics: { brand: "VOLTA", color: "#0b3bd6", cover: img("1498049794561-7780e7231661"), alt: "Laptop, headphones, phone and smartwatch on a white desk", headline: "Upgrade week", chips: ["All", "Audio", "Devices"], items: [{ name: "Studio headset", image: photo.headphones, price: 189, chip: 1 }, { name: "Phone X2", image: photo.phone, price: 699, chip: 2 }, { name: "Air laptop", image: photo.laptop, price: 1099, chip: 2 }] },
  grocery: { brand: "Fresh Lane", color: "#17693a", cover: img("1542838132-92c53300491e"), alt: "Supermarket shelves filled with fresh vegetables", headline: "At your door today", chips: ["All", "Fresh", "Bakery"], items: [{ name: "Red apples", image: photo.apples, price: 4, chip: 1 }, { name: "Rye loaf", image: photo.bread, price: 6, chip: 2 }, { name: "Fresh milk", image: photo.milk, price: 3, chip: 1 }] },
  wholesale: { brand: "BulkDepot", color: "#7a3b00", cover: img("1553413077-190dd305871c"), alt: "Long warehouse aisle with stocked pallet racks", headline: "Order by the case", chips: ["All", "Packaging", "Drinks"], trade: "only", items: [{ name: "Cartons, 50 pk", image: photo.carton, price: 64, chip: 1 }, { name: "Water, 24 pk", image: photo.water, price: 18, chip: 2 }, { name: "Totes, 100 pk", image: photo.tote, price: 210, chip: 1 }] },
  hybrid: { brand: "Common Goods", color: "#4b2fb8", cover: roomPhoto, alt: "Living room with a yellow armchair and brass floor lamp", headline: "For homes and shops", chips: ["All", "Living", "Kitchen"], trade: "switch", items: [{ name: "Oak stool", image: photo.stool, price: 160, chip: 1 }, { name: "Stone mug", image: photo.mug, price: 22, chip: 2 }, { name: "Velvet sofa", image: photo.sofa, price: 1290, chip: 1 }] },
};

export const roles = ["Owner", "Manager", "Viewer"] as const;
export type Role = (typeof roles)[number];
export type ConsoleId = "super" | "orders" | "stock" | "vendors" | "revenue";
export type Console = {
  id: ConsoleId; name: string; text: string;
  /** Big figure over the chart: the latest value, or the sum when `total` is set. */
  chart: { label: string; note: string; labels: string[]; values: number[]; prefix?: string; total?: boolean };
  /** The first permission also decides who can use the controls on the screen. */
  permissions: { label: string; roles: Role[] }[];
};
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const all: Role[] = ["Owner", "Manager", "Viewer"], staff: Role[] = ["Owner", "Manager"], owner: Role[] = ["Owner"];

export const consoles: Console[] = [
  {
    id: "super", name: "Super Admin Command Center", text: "Every store, team member and setting in one place.",
    chart: { label: "Orders today, all stores", note: "+9% on last Sunday", labels: days, values: [318, 342, 365, 351, 398, 440, 412] },
    permissions: [{ label: "Pause a store", roles: staff }, { label: "Invite team members", roles: staff }, { label: "Edit billing", roles: owner }, { label: "View reports", roles: all }],
  },
  {
    id: "orders", name: "Order & Fulfillment Operations", text: "Pick, pack, ship and refund from one queue.",
    chart: { label: "Orders shipped today", note: "+62 on yesterday", labels: days, values: [142, 156, 171, 160, 169, 121, 183] },
    permissions: [{ label: "Move orders", roles: staff }, { label: "Print shipping labels", roles: staff }, { label: "Issue refunds", roles: owner }, { label: "View orders", roles: all }],
  },
  {
    id: "stock", name: "Multi-Warehouse Inventory Manager", text: "Stock levels, transfers and reorder points by location.",
    chart: { label: "Units on hand", note: "Across 3 warehouses", labels: ["Dallas", "Leeds", "Dubai"], values: [18400, 12650, 9200], total: true },
    permissions: [{ label: "Transfer stock", roles: staff }, { label: "Count stock", roles: staff }, { label: "Edit reorder points", roles: owner }, { label: "View stock", roles: all }],
  },
  {
    id: "vendors", name: "Vendor & Partner Portal", text: "Vendors manage their catalogue; you approve and pay out.",
    chart: { label: "Vendor sales this week", note: "+24% on last week", labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"], values: [18900, 20300, 21400, 24800, 23100, 28600], prefix: "$" },
    permissions: [{ label: "Approve vendors", roles: staff }, { label: "Release payouts", roles: owner }, { label: "Edit commission", roles: owner }, { label: "View vendors", roles: all }],
  },
  {
    id: "revenue", name: "Executive Revenue & Analytics Dashboard", text: "Revenue, margin and channel performance for leadership.",
    chart: { label: "Revenue in June", note: "+11% on May", labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], values: [84200, 91800, 97500, 104300, 115700, 128400], prefix: "$" },
    permissions: [{ label: "Set targets", roles: staff }, { label: "Share reports", roles: staff }, { label: "Export financials", roles: owner }, { label: "View analytics", roles: all }],
  },
];

/* What each dashboard manages. Store orders add up to the 412 above; channel revenue to $128,400. */
export const stores = [
  { name: "Main store", market: "United States", orders: 168 }, { name: "Trade portal", market: "United Kingdom", orders: 94 },
  { name: "Outlet", market: "UAE", orders: 61 }, { name: "Pop-up shop", market: "Germany", orders: 52 }, { name: "Marketplace", market: "India", orders: 37 },
];
export const orderStages = ["To pack", "Shipped", "Delivered"] as const;
export const queue = [
  { id: "#10484", customer: "A. Morgan", product: 1, stage: 0 }, { id: "#10483", customer: "S. Khan", product: 0, stage: 0 },
  { id: "#10482", customer: "L. Dubois", product: 2, stage: 1 }, { id: "#10481", customer: "N. Patel", product: 0, stage: 1 }, { id: "#10480", customer: "R. Weiss", product: 1, stage: 2 },
];
export const warehouses = ["Dallas", "Leeds", "Dubai"];
export const reorderPoint = 100;
export const stockLevels = [[420, 260, 64], [310, 48, 190], [280, 150, 36]]; // one row per product in heroProducts
export const applications = [
  { name: "North Mill", category: "Home textiles", listings: 24 }, { name: "Kite & Co", category: "Apparel", listings: 58 }, { name: "Oakline", category: "Furniture", listings: 17 },
];
export const channels = [
  { name: "Web store", revenue: 71900, target: 68000 }, { name: "Android & iOS", revenue: 38600, target: 36000 }, { name: "Wholesale", revenue: 17900, target: 20000 },
];

export const appScreens = [
  { id: "home", name: "Home Feed", text: "Personal picks, categories and offers." },
  { id: "product", name: "Product AR/Zoom", text: "Tap the product to zoom, or preview it in a room." },
  { id: "cart", name: "Cart & Saved Addresses", text: "Change quantities and pick a delivery address." },
  { id: "checkout", name: "Stripe/Razorpay Checkout", text: "Switch gateway and run a test payment." },
  { id: "tracking", name: "Live Order Tracking", text: "Follow the order from packing to the door." },
  { id: "push", name: "Push Notifications", text: "Send yourself a sample notification." },
] as const;
export type ScreenId = (typeof appScreens)[number]["id"];
