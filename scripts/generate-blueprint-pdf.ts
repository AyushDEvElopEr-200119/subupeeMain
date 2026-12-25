/** Writes public/Subupee-2026-Ecommerce-App-Blueprint.pdf. Run: npm run generate:pdf */
import { company, config, money, pricing } from "../src/data/siteData";
import { C, createPdf, H, INNER, M, W } from "./pdf-kit";

const pdf = createPdf("Subupee-2026-Ecommerce-App-Blueprint.pdf", { Title: "The 2026 Omnichannel E-Commerce & Mobile App Blueprint", Subject: "B2C/B2B storefronts, dashboards and native apps in 14 days" }, 5);
const { text, box, rule, mark, measure } = pdf;
const host = config.siteUrl.replace(/^https?:\/\//, "");
const from = (id: string) => `From ${money(pricing.find((p) => p.id === id)!.from!.USD)}`;

/** Brand line, section label and heading. Returns the y where the content starts. */
function heading(label: string, title: string, rest: string) {
  pdf.addPage();
  mark(M, 38, 17, C.accent);
  text("SUBUPEE", M + 23, 41, { size: 9, font: "bold", width: 90 });
  text(label, W - M - 260, 41, { size: 9, font: "medium", color: C.dim, width: 260, align: "right" });
  text(`${config.email}  |  ${host}`, M, H - 36, { size: 8, font: "medium", color: C.dim, width: 300, max: H });
  const y = text(title, M, 82, { size: 30, font: "semibold", track: -0.05, lead: 0.12 });
  return text(rest, M, y, { size: 30, font: "semibold", color: C.dim, track: -0.05, lead: 0.12 }) + 24;
}

/* ---------- 1. Cover ---------- */
pdf.addPage(C.ink);
pdf.halftone(W - 330, 100, 346, 7.2, C.accent);
mark(M, 44, 24, C.white);
text("SUBUPEE INFOTECH", M + 34, 44, { size: 10, font: "bold", color: C.white, track: 0.02 });
text("Productized E-Commerce & Custom Engineering Studio", M + 34, 58, { size: 9.5, font: "medium", color: C.onDark });
let y = text("The 2026 Omnichannel E-Commerce & Mobile App Blueprint", M, 436, { size: 45, font: "semibold", color: C.white, track: -0.055, lead: 0.05, width: INNER });
y = text("How Growing Brands Launch Dynamic B2C/B2B Storefronts, Supervision Dashboards, and Native Android & iOS Apps in 14 Days\u2014With 100% Source Code Ownership", M, y + 18, { size: 13.5, color: "#d6d6d6", width: 440, lead: 0.42 });
rule(M, 752, INNER, "#3a3a3a");
text(`${config.email}  |  ${host}  |  ${company.area}, ${company.city}, ${company.country}`, M, 764, { size: 9, font: "semibold", color: C.white, max: H });
text("Serving US, UK, EU, UAE & Global Markets", M, 778, { size: 9, color: C.onDark, max: H });

/* ---------- 2. Problem and solution ---------- */
y = heading("The problem & the solution", "Two costly routes.", "One that ships in 14 days.");
const half = (INNER - 10) / 2;
([
  ["SaaS platform lock-in", "$300\u2013$2,000+/mo", "in recurring fees", ["Rigid mobile wrappers", "Gated B2B wholesale pricing", "Zero source code ownership"]],
  ["Traditional agency builds", "$25,000\u2013$60,000+", "before you launch", ["4\u20136 months timeline", "Disconnected teams"]],
] as const).forEach(([name, price, note, points], i) => {
  const x = M + i * (half + 10);
  box(x, y, half, 192, C.paper);
  text(name, x + 18, y + 18, { size: 11, font: "semibold", width: half - 36 });
  text(price, x + 18, y + 46, { size: 23, font: "semibold", track: -0.055, width: half - 36 });
  let py = text(note, x + 18, y + 75, { size: 10, color: C.dim, width: half - 36 }) + 14;
  for (const p of points) {
    rule(x + 18, py, half - 36);
    py = text(p, x + 18, py + 6, { size: 10, font: "medium", width: half - 36, max: y + 188 }) + 6;
  }
});
y += 202;
box(M, y, INNER, 146, C.accent);
text("The Subupee Solution", M + 22, y + 20, { size: 11, font: "semibold", color: C.white });
text("A battle-tested, ready-to-rebrand commerce core, deployed in 14 days.", M + 22, y + 42, { size: 24, font: "semibold", color: C.white, track: -0.05, lead: 0.14, width: INNER - 44 });
text("Backed by our dedicated 5-engineer product team.", M + 22, y + 109, { size: 11.5, font: "medium", color: C.white, max: y + 138 });
y += 170;

type Cell = string;
/** Rows with a bold first column and one highlighted column; row heights follow the tallest cell. */
function table(head: Cell[], rows: Cell[][], widths: number[], strong: number, top: number, size = 9.5) {
  let ty = top;
  const start = ty, pad = 9;
  const xs = widths.map((_, i) => M + widths.slice(0, i).reduce((a, b) => a + b, 0));
  const heights = rows.map((r) => Math.max(...r.map((c, i) => measure(c, widths[i] - pad * 2, size, i === 0 || i === strong ? "semibold" : "regular"))) + 15);
  const total = 26 + heights.reduce((a, b) => a + b, 0);
  if (strong > 0) box(xs[strong], start, widths[strong], total, C.tint, 10);
  head.forEach((h, i) => { if (h) text(h, xs[i] + (i ? pad : 0), ty + 8, { size: 8.5, font: "semibold", color: i === strong ? C.accent : C.dim, width: widths[i] - pad * 2 }); });
  ty += 26;
  rows.forEach((r, j) => {
    rule(M, ty, INNER);
    r.forEach((c, i) => text(c, xs[i] + (i ? pad : 0), ty + 7.5, { size, font: i === 0 || i === strong ? "semibold" : "regular", color: i === 0 || i === strong ? C.ink : C.dim, width: widths[i] - pad * 2, max: ty + heights[j] }));
    ty += heights[j];
  });
  return ty;
}
table(["", "SaaS platform", "Traditional agency", "Subupee"], [
  ["Cost", "$300\u2013$2,000+/mo, recurring", "$25,000\u2013$60,000+", `${from("launchpad")}, one-time`],
  ["Mobile apps", "Rigid wrappers", "Built from scratch", "Native Android & iOS"],
  ["B2B wholesale", "Gated pricing", "Custom build", "Built in"],
  ["Source code", "Never yours", "Yours", "100% yours"],
], [92, 140, 131, INNER - 363], 3, y);

/* ---------- 3. The suite ---------- */
y = heading("Inside the suite", "Inside the Subupee", "Ready-to-Launch Suite.");
([
  ["1", "5+ Modern B2C & Hybrid B2B Web Storefronts", "Next.js / React", [
    ["Stores", "Fashion, Electronics, Grocery/Quick-Commerce, B2B Wholesale Portals, Hybrid D2C+B2B Stores"],
    ["Selling", "Tiered quantity pricing, MOQ rules, bulk CSV ordering"],
    ["Markets", "Multi-currency, Arabic RTL, and automated VAT / GST invoicing"],
  ]],
  ["2", "5 Dedicated Supervision & Admin Dashboards", "One backend, every team", [
    ["Control", "Super Admin Command Center, Marketing & Promotion Engine"],
    ["Operations", "Order & Fulfillment Console, Multi-Warehouse Inventory Manager"],
    ["Partners", "Vendor/Partner Portal"],
  ]],
  ["3", "5+ Functional Native Android & iOS Applications", "Synced with your store", [
    ["Accounts", "Biometric/OTP login, push notifications (FCM/APNs), live order tracking"],
    ["Checkout", "One-tap checkout: Stripe, Razorpay, PayPal, Apple Pay, Google Pay, Tabby, Tamara"],
    ["Publishing", "Play Store / App Store publishing support"],
  ]],
] as const).forEach(([n, title, note, rows]) => {
  const top = y, x = M + 54, w = INNER - 54;
  text(n, M, y - 4, { size: 40, font: "semibold", color: C.accent, track: -0.05, width: 44 });
  y = text(title, x, y, { size: 17, font: "semibold", track: -0.045, lead: 0.16, width: w });
  y = text(note, x, y + 1, { size: 10, color: C.dim, width: w }) + 11;
  for (const [k, v] of rows) {
    rule(x, y, w);
    text(k, x, y + 8, { size: 10, font: "semibold", width: 84 });
    y = text(v, x + 90, y + 8, { size: 10, color: "#333333", width: w - 90 }) + 7;
  }
  y = Math.max(y, top + 60) + 26;
});

/* ---------- 4. Roadmap and tiers ---------- */
y = heading("Roadmap & investment", "The 14-Day Launch Roadmap", "& Investment Tiers.");
const days: [string, string, number][] = [
  ["Days 1\u20132", "Discovery & Template Selection", 2], ["Days 3\u20137", "Branding, Catalog & Payment/Shipping API Wiring", 5],
  ["Days 8\u201311", "Mobile App Builds & QA", 4], ["Days 12\u201314", "Production Launch & 100% Source Code Handover", 3],
];
// The bar is to scale: one tick per day. Labels sit below in equal columns.
const unit = INNER / 14;
let day = 0;
const colW = INNER / 4;
days.forEach(([when, what, length], i) => {
  const shade = ["#111111", "#3a4bff", "#8a9aff", "#0022ff"][i];
  box(M + day * unit + 1, y, length * unit - 2, 34, shade, 7);
  text(`${length} days`, M + day * unit + 1, y + 11.5, { size: 9, font: "semibold", color: i === 2 ? C.ink : C.white, width: length * unit - 2, align: "center" });
  const x = M + i * colW;
  pdf.doc.circle(x + 4, y + 57, 4).fill(shade);
  text(when, x + 14, y + 50.5, { size: 10.5, font: "semibold", width: colW - 20 });
  text(what, x, y + 70, { size: 9.5, color: C.dim, width: colW - 14, max: y + 124 });
  day += length;
});
y += 140;
const tiers: [string, string, string, string, string][] = [
  ["Launchpad", "Web + Admin", "7\u201310 Days", from("launchpad"), "Choice of 5+ B2C/B2B storefronts + 1 Supervision Dashboard + Payment/Shipping APIs + Source Code"],
  ["Omnichannel Suite", "Web + iOS + Android", "14 Days", from("omnichannel"), "Everything in Launchpad + Branded Native Android & iOS Apps + Full Admin Suite + App Store Launch + 100% IP Ownership"],
  ["Custom Product & Dedicated 5-Dev Pod", "Your roadmap", "Custom / Monthly", "Custom Quote", "Bespoke UI/UX, ERP/CRM APIs, multi-vendor marketplaces, or dedicated engineering sprints"],
];
const cols = [M + 18, M + 156, M + 236, M + 330], rowH = 78;
["Tier", "Timeline", "Investment", "What you get"].forEach((h, i) => text(h, cols[i], y, { size: 8.5, font: "semibold", color: C.dim, width: 100 }));
y += 18;
tiers.forEach(([name, scope, time, price, get], i) => {
  const main = i === 1, fg = main ? C.white : C.ink, soft = main ? C.white : C.dim, max = y + rowH - 6;
  box(M, y, INNER, rowH, main ? C.accent : C.paper);
  const ny = text(name, cols[0], y + 15, { size: 12.5, font: "semibold", color: fg, track: -0.04, lead: 0.18, width: 128, max });
  text(scope, cols[0], ny + 2, { size: 9, color: soft, width: 128, max });
  text(time, cols[1], y + 16, { size: 10, font: "semibold", color: fg, width: 72, max });
  text(price, cols[2], y + 15, { size: 12.5, font: "semibold", color: fg, track: -0.04, width: 90, max });
  text(get, cols[3], y + 15, { size: 9.2, color: main ? C.white : "#333333", width: W - M - 16 - cols[3], max });
  y += rowH + 8;
});
y += 8;
rule(M, y, INNER);
text("Milestone billing: 40% Kickoff \u00b7 30% Staging Demo \u00b7 30% Final Handover.", M, y + 12, { size: 10.5, font: "semibold" });
text("0% GST on international software exports (LUT registered).", M, y + 29, { size: 9.5, color: C.dim });

/* ---------- 5. Guarantees and next steps ---------- */
y = heading("Guarantees & next steps", "Our 5 Ironclad Guarantees", "& Next Steps.");
([
  ["100% Source Code & IP Ownership", "The repository, design files and accounts are transferred to you."],
  ["Direct Access to Lead Engineers", "You talk to the people writing the code, with no one in between."],
  ["Fixed-Price Transparency", "One written quote for the agreed scope, before any work starts."],
  ["Global Timezone Overlap", "Daily shared hours across UAE/Gulf, UK/Europe, and US East/Central."],
  ["Post-Launch Stability & Support", "We stay on after launch, then month to month if you want."],
] as const).forEach(([title, note], i) => {
  rule(M, y, INNER);
  text(String(i + 1), M, y + 13, { size: 19, font: "semibold", color: C.accent, width: 40 });
  const ny = text(title, M + 54, y + 13, { size: 16.5, font: "semibold", track: -0.045, lead: 0.2 });
  y = text(note, M + 54, ny + 1, { size: 10.5, color: C.dim }) + 14;
});
rule(M, y, INNER);
y += 24;
const ctaH = 212;
box(M, y, INNER, ctaH, C.ink, 18);
pdf.halftone(W - M - 158, y + 34, 142, 5, C.accent);
text("Book Your 15-Min Live Demo", M + 26, y + 28, { size: 29, font: "semibold", color: C.white, track: -0.05, lead: 0.12, width: 270 });
box(M + 26, y + 107, 184, 34, C.accent, 17);
text(`${host}/#onboard`, M + 26, y + 118, { size: 11, font: "semibold", color: C.white, width: 184, align: "center", link: `${config.siteUrl}/#onboard` });
text(`Email: ${config.email}`, M + 26, y + 155, { size: 10.5, font: "semibold", color: C.white, width: 300, link: `mailto:${config.email}` });
text("Portfolio: Nook, TravGenie, Bloom, Chauffeur Group & more.", M + 26, y + 173, { size: 10, color: C.onDark, width: 320, max: y + ctaH - 12 });

pdf.save().catch((e) => { console.error(e); process.exitCode = 1; });
