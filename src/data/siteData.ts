/**
 * Everything you are likely to swap lives in this file: contact details, demo links,
 * videos, screenshots, prices, team and copy. Contact details and links that differ
 * per environment come from NEXT_PUBLIC_* variables (see .env.example).
 * The made-up figures inside the interactive previews live in ./previews.ts.
 */
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;

/* ---------- Contact and links ---------- */
export const config = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://subupee.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@subupee.com",
  /** Empty: the booking window offers a "propose a time" form instead of the Calendly calendar. */
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "",
  /** Digits only, with country code. Empty: WhatsApp links are hidden. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  whatsappText: "Hi Subupee team, I'd like to see a demo of your B2C/B2B e-commerce & mobile app suite",
  /** TODO: paste the company profile links. A link shows in the footer once its URL is filled in. */
  profiles: [
    { label: "LinkedIn", url: "" },
    { label: "GitHub", url: "" },
    { label: "X", url: "" },
    { label: "Clutch", url: "" },
  ],
};
export const whatsappUrl = config.whatsapp && `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(config.whatsappText)}`;
export const profiles = config.profiles.filter((p) => p.url);

/** Legal entity, shown in the footer and structured data. */
export const company = {
  area: "Panathur, Kadubeesanahalli", city: "Bengaluru", region: "Karnataka", country: "India", countryCode: "IN",
  /** TODO: GSTIN or registration number. Empty: the footer says it is available on request. */
  registration: { label: "GSTIN / Registration ID", value: "" },
};

/** Files in /public, made by `npm run generate:pdf` and `npm run generate:nda`. */
export const downloads = {
  blueprint: { url: "/Subupee-2026-Ecommerce-App-Blueprint.pdf", cta: "Download 2026 E-Commerce & App Blueprint (PDF)" },
  nda: "/Subupee-Mutual-NDA.pdf",
};

export const site = {
  name: "Subupee", // the big wordmark
  legalName: "Subupee Infotech",
  tagline: "Productized e-commerce and custom engineering studio",
  description: "Launch a white-label B2C/B2B storefront with admin dashboards and Android & iOS apps in 14 days, or hire a 5-engineer product team for custom web, mobile, API and payment builds.",
  pdf: "/subupee-capability-summary.pdf",
};

/** Partner companies, shown after Selected work. */
export const partners = [
  {
    name: "BuzPross", kind: "AI-native business operating system", url: "https://buzpross.com",
    text: "One connected system to run your company, from HR and payroll to procurement, production and sales.",
    tags: ["HRMS", "Procurement", "Manufacturing", "CRM", "Travel", "School ERP"],
  },
];

export const nav = [
  { label: "E-Commerce Suite", href: "/#ecommerce-suite" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

/* ---------- Hero ---------- */
export const hero = {
  lead: "Launch Your Complete B2C/B2B Storefront & Mobile Apps in 14 Days",
  rest: "—Or Engineer Custom From Scratch.",
  sub: "Deploy our battle-tested commerce engine (5+ web storefronts, 5 supervision dashboards, and native Android & iOS apps) or hire our 5-engineer team for custom web, mobile, API, and payment builds.",
};

/* ---------- Commerce engine ----------
 * previewUrl  a live demo. Empty: the button asks for a preview link instead of opening one.
 * videoUrl    a Loom walkthrough. Empty: no video link is shown.                            */
export type TemplateId = "fashion" | "electronics" | "grocery" | "wholesale" | "hybrid";
export const templates: { id: TemplateId; name: string; audience: string; text: string; modules: string[]; previewUrl: string; videoUrl: string }[] = [
  { id: "fashion", name: "Modern D2C Fashion & Apparel", audience: "B2C", text: "Editorial product pages, size and colour variants, and drops.", modules: ["Dynamic filters", "Size & colour variants", "Coupons", "One-page checkout"], previewUrl: "", videoUrl: "" },
  { id: "electronics", name: "Electronics & Multi-Category Retail", audience: "B2C", text: "Deep catalogues with specs, comparison and category landing pages.", modules: ["Spec filters", "Product compare", "GST/VAT engine", "Coupons"], previewUrl: "", videoUrl: "" },
  { id: "grocery", name: "Hyperlocal Grocery & Quick-Commerce", audience: "B2C", text: "Location-aware stock, delivery slots and fast repeat baskets.", modules: ["Delivery zones & slots", "Live stock", "Repeat baskets", "One-page checkout"], previewUrl: "", videoUrl: "" },
  { id: "wholesale", name: "B2B Wholesale & Bulk Ordering Portal", audience: "B2B", text: "Trade accounts, volume pricing and quick orders by SKU.", modules: ["Tiered wholesale pricing", "Minimum order rules", "GST/VAT engine", "Quote requests"], previewUrl: "", videoUrl: "" },
  { id: "hybrid", name: "Hybrid B2C + B2B Brand Store", audience: "B2C + B2B", text: "One catalogue, with retail prices for shoppers and trade prices for buyers.", modules: ["Retail & trade price lists", "Tiered wholesale pricing", "Dynamic filters", "One-page checkout"], previewUrl: "", videoUrl: "" },
];

/**
 * Live app builds. Each QR code is drawn from its URL, so filling in the link is enough.
 * Empty: the code opens the interactive phone preview on this site, and a button asks for the build.
 */
export const appDemos = { apkUrl: "", testflightUrl: "", videoUrl: "" };
export const phoneTest = [
  { id: "android", name: "Android", source: "APK or Play Store demo", url: appDemos.apkUrl },
  { id: "ios", name: "iOS", source: "TestFlight or Expo preview", url: appDemos.testflightUrl },
];
export const storeReadiness = [
  { name: "Push Notifications", text: "Order updates and campaigns through Firebase (FCM) and Apple (APNs)." },
  { name: "Biometric Login", text: "Face ID, Touch ID and Android fingerprint, with a one-time code as the fallback." },
  { name: "Apple Pay / Google Pay", text: "One-tap checkout through your own payment gateway account." },
  { name: "App Store Approval Guarantee", text: "We prepare the listing, fix anything a reviewer raises and resubmit. Apple and Google make the final decision." },
];

/* ---------- Global readiness ---------- */
export const readiness = [
  { title: "Global & regional payments", groups: [{ items: ["Stripe", "PayPal", "Adyen", "Razorpay"] }, { label: "Middle East", items: ["Tabby", "Tamara", "Telr", "PayTabs"] }] },
  { title: "Localization & tax compliance", groups: [{ items: ["Arabic RTL layouts", "Multi-currency catalogs", "GDPR privacy controls", "Automated VAT / GST invoicing"] }] },
  { title: "Logistics & shipping webhooks", groups: [{ items: ["Aramex", "DHL", "FedEx", "Shiprocket", "EasyPost"] }] },
] as { title: string; groups: { label?: string; items: string[] }[] }[];

/* ---------- Custom capabilities ---------- */
export const capabilities = [
  { title: "Custom Web & SaaS Platforms", text: "Products built around your workflow, from first schema to production.", stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"], href: "/services/full-stack-development" },
  { title: "Native Android & iOS App Development", text: "One team for the app, its back end and the store submissions.", stack: ["React Native", "Flutter", "App Store", "Play Store"], href: "/services/full-stack-development" },
  { title: "API & Enterprise Integrations", text: "ERPs, CRMs and logistics kept in step through webhooks and custom APIs.", stack: ["ERPs", "CRMs", "Shipping webhooks", "REST", "GraphQL"], href: "/services/api-integrations" },
  { title: "Global Payment Architecture", text: "Multi-currency checkouts, subscriptions and split vendor payouts.", stack: ["Stripe", "Razorpay", "PayPal", "Subscriptions", "Split payouts"], href: "/services/payment-solutions" },
];

// Each service also has its own page at /services/[slug].
// `work` lists only projects whose folders show this kind of work; leave it empty otherwise.
export const services = [
  {
    slug: "full-stack-development",
    name: "Full-stack development",
    title: "Full-stack development.", sub: "From database to interface.",
    text: "Web and mobile products built end to end, with fast front ends, solid back ends and clean, documented code.",
    intro: "We build web and mobile products end to end: the screens people use, the server and database behind them, and the admin tools your team needs to run it all.",
    included: [
      { t: "Web applications", d: "Fast, responsive apps built with React and Next.js." },
      { t: "Mobile apps", d: "iOS and Android apps with React Native or Flutter." },
      { t: "Back end and databases", d: "APIs, business logic and data with Node.js, PostgreSQL or MongoDB." },
      { t: "Admin dashboards", d: "Tools for your team to manage users, bookings, orders and content." },
      { t: "Cloud and deployment", d: "Hosting, automated releases and monitoring, set up and documented." },
      { t: "Handover", d: "Clean, documented code, with every account transferred to you." },
    ],
    steps: [
      { t: "Plan the architecture", d: "We choose the stack, map the data and agree how the pieces fit before writing code." },
      { t: "Build in short cycles", d: "Features land in small, working pieces you can try on a staging link as we go." },
      { t: "Test on every screen", d: "Phone, tablet and desktop, plus the edge cases: slow networks, empty states, errors." },
      { t: "Launch and hand over", d: "We go live, transfer the code and accounts, and stay on for fixes." },
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "React Native", "Flutter", "Docker", "AWS"],
    work: ["Nook", "Nook Partner Hub", "Chauffeur Group"],
    faqs: [
      { q: "Do you build both web and mobile?", a: "Yes. We build web apps with React and Next.js, and mobile apps with React Native or Flutter, often sharing one back end." },
      { q: "Can you take over an existing codebase?", a: "Yes. We start with a short review of the code, then agree what to fix, keep or rebuild before quoting." },
      { q: "Who owns the code?", a: "You do. The repository, design files and accounts are transferred to you at the end of the project." },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX design",
    title: "UI/UX design.", sub: "Shaped around real users.",
    text: "Research, flows and wireframes first, then a polished interface that works on phone, tablet and desktop.",
    intro: "We design around the people who will use your product. Research and flows come first, then wireframes, then a polished interface and design system your developers can build from.",
    included: [
      { t: "User research", d: "Short interviews and reviews to learn what your users need and where they get stuck." },
      { t: "Flows and wireframes", d: "The structure of every screen, agreed before any visual design." },
      { t: "Interface design", d: "A polished look for every screen, true to your brand." },
      { t: "Design systems", d: "Reusable components, colours and type, so the product stays consistent as it grows." },
      { t: "Clickable prototypes", d: "Try the product before it is built, and share it with your team or investors." },
      { t: "Responsive layouts", d: "Every screen designed for phone, tablet and desktop." },
    ],
    steps: [
      { t: "Understand", d: "We learn your goals, your users and your competitors on a discovery call." },
      { t: "Structure", d: "User flows and wireframes show how every screen works and connects." },
      { t: "Design", d: "The full interface in Figma, with feedback rounds until it feels right." },
      { t: "Prototype and hand off", d: "A clickable prototype and a tidy design file, ready for developers." },
    ],
    tools: ["Figma", "Wireframes", "Prototyping", "Design systems", "User flows", "Usability reviews"],
    work: ["TravGenie", "Bloom", "Muse Art Galleries"],
    faqs: [
      { q: "Can you design only, without building?", a: "Yes. You get a complete Figma file and prototype that any development team can build from." },
      { q: "How many feedback rounds do we get?", a: "The quote sets the number of rounds up front, so you know exactly what is included." },
      { q: "Can you redesign our existing product?", a: "Yes. We review what works today, then improve the flows and interface without losing what your users rely on." },
    ],
  },
  {
    slug: "api-integrations",
    name: "API integrations",
    title: "API integrations.", sub: "Your tools, connected.",
    text: "Third-party services, CRMs and internal systems linked through reliable APIs that keep working as you grow.",
    intro: "We connect your product to the services and systems you already rely on, and build a custom API when nothing off the shelf fits.",
    included: [
      { t: "Third-party services", d: "Maps, email, SMS, analytics and other services wired into your product." },
      { t: "CRM and ERP links", d: "Customer, order and stock data kept in step between your systems." },
      { t: "Custom APIs", d: "REST or GraphQL APIs designed, documented and secured for your product." },
      { t: "Webhooks and automations", d: "Events in one system trigger the right action in another, automatically." },
      { t: "Data sync and migration", d: "Existing data moved and checked, without losing anything along the way." },
      { t: "Monitoring", d: "Logging and alerts, so a failing connection is spotted before users notice." },
    ],
    steps: [
      { t: "Map the systems", d: "We list every system involved and the data that has to move between them." },
      { t: "Design the contract", d: "We agree what each API sends and receives, and what happens when something fails." },
      { t: "Build and test", d: "Integrations are built against test accounts first, then checked with real data." },
      { t: "Monitor", d: "Logging and alerts go live with the integration, and we watch it after launch." },
    ],
    tools: ["REST APIs", "GraphQL", "Node.js", "Python", "Webhooks", "Docker", "AWS"],
    work: [],
    faqs: [
      { q: "Can you connect a system with no public API?", a: "Often, yes. We look at exports, webhooks or a small custom service, and tell you honestly what is possible." },
      { q: "What happens if a third-party service goes down?", a: "We plan for it: retries, queues and clear error messages, so your product keeps working as well as it can." },
      { q: "Will you document the APIs you build?", a: "Yes. Every custom API comes with documentation your team or future developers can follow." },
    ],
  },
  {
    slug: "payment-solutions",
    name: "Payment solutions",
    title: "Payment solutions.", sub: "Secure from the first tap.",
    text: "Checkouts, subscriptions and payouts set up with the gateway that suits your market, tested end to end.",
    intro: "We set up checkout, subscriptions and payouts with the gateway that suits your market, then test every path from the first tap to a refund.",
    included: [
      { t: "Checkout flows", d: "Fast, clear checkout on web and mobile, with the payment methods your customers use." },
      { t: "Subscriptions", d: "Recurring billing, trials, upgrades and cancellations handled for you." },
      { t: "Payouts and split payments", d: "Money routed to partners, vendors or drivers for marketplace products." },
      { t: "Webhooks and reconciliation", d: "Every payment event recorded, so your orders and the gateway always agree." },
      { t: "Refunds and invoices", d: "Refunds, receipts and invoices your team can manage without a developer." },
      { t: "Security", d: "Card details stay with the payment gateway, following its security guidelines." },
    ],
    steps: [
      { t: "Choose the gateway", d: "We compare gateways for your market, currencies and fees, and recommend one." },
      { t: "Design the flow", d: "Checkout, confirmation, failure and refund screens are designed together." },
      { t: "Build and test", d: "Everything is built in the gateway's test mode, covering every success and failure path." },
      { t: "Go live", d: "We switch to live keys, watch the first real payments and stay on for support." },
    ],
    tools: ["Stripe", "Razorpay", "Webhooks", "Node.js", "PostgreSQL"],
    work: [],
    faqs: [
      { q: "Which payment gateway should we use?", a: "It depends on your market, currencies and business model. We compare the options on the discovery call and recommend one." },
      { q: "Do you store card details?", a: "No. Card details are handled by the payment gateway, so they never touch your servers." },
      { q: "Can you add payments to an existing product?", a: "Yes. We review your product first, then add checkout, subscriptions or payouts where they fit." },
    ],
  },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Figma", "AWS",
  "React Native", "Flutter", "Python", "GraphQL", "REST APIs", "Docker", "Stripe", "Razorpay",
];

export const steps = [
  { title: "Discovery call", text: "A free call about your goals, your users, your budget and your timeline.", tags: ["Free call", "Goals", "Budget"] },
  { title: "Scope & quote", text: "We write down what gets built, when, and for how much, then send one fixed quote.", tags: ["Scope", "Timeline", "Fixed quote"] },
  { title: "Design", text: "Wireframes first, then the full interface in Figma, with feedback rounds before any code is written.", tags: ["Wireframes", "Figma", "Feedback"] },
  { title: "Build & integrate", text: "We build the design, connect APIs and payment gateways, and test on every screen size.", tags: ["Frontend", "Backend", "APIs & payments"] },
  { title: "Launch & support", text: "We go live, hand over every account and stay on for fixes and improvements.", tags: ["Launch", "Handover", "Support"] },
];

// Giant words in the scrolling band.
export const band = ["Design", "Build", "Connect", "Secure"];

/* ---------- Selected work ----------
 * image / screenshots  stock photos stand in for covers until real screenshots are ready.
 *                      Put files in /public/work and list them in `screenshots`.
 * outcome              counted from the delivered code. When a client shares a business
 *                      result (revenue, conversion, time saved), replace it with that.     */
export type Project = {
  name: string; kind: string; image: string; alt: string; screenshots: { src: string; alt: string }[]; liveUrl: string;
  problem: string; built: string; outcome: { value: string; label: string }[]; features: string[]; stack: string[];
  similar: { path: PathId; template?: TemplateId };
};
export const projects: Project[] = [
  {
    name: "Nook", kind: "Hotel booking platform", image: img("1566073771259-6a8506099945"), alt: "Resort lodge with loungers beside a pool", screenshots: [], liveUrl: "",
    problem: "Guests need to compare stays by place as well as price, then book without losing their way.",
    built: "A Next.js front end that pairs search results with an interactive Leaflet map and carries the guest from a villa page straight into booking.",
    outcome: [{ value: "7", label: "guest screens" }, { value: "1", label: "path from search to booking" }],
    features: ["Search with map view", "Villa detail pages", "Booking flow", "Sign-up and sign-in", "Guest alerts"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"], similar: { path: "custom" },
  },
  {
    name: "Nook Partner Hub", kind: "Property owner dashboard", image: img("1600585154340-be6161a56a0c"), alt: "Modern house lit up at dusk", screenshots: [], liveUrl: "",
    problem: "Property owners juggle rates, rooms, messages and payouts, and listing a new property is a long job.",
    built: "A partner console for daily operations, plus a guided listing flow that breaks onboarding into short steps.",
    outcome: [{ value: "16", label: "console screens" }, { value: "25", label: "sign-up and listing screens" }],
    features: ["Calendar and bulk rate editing", "Reservations and guest messages", "Finance and invoices", "Offers, reviews and insights", "Step-by-step property listing"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"], similar: { path: "custom" },
  },
  {
    name: "TravGenie", kind: "Corporate travel platform", image: img("1436491865332-7a61a109cc05"), alt: "Aeroplane wing above the clouds at sunrise", screenshots: [], liveUrl: "",
    problem: "Companies need staff to book travel themselves while staying inside policy and budget.",
    built: "A TanStack Start application where flights, hotels, travel policies and manager approvals share one workspace.",
    outcome: [{ value: "2", label: "booking types: flights and hotels" }, { value: "1", label: "workspace for trips, policy and approvals" }],
    features: ["Flight and hotel booking", "Travel policies", "Manager approvals", "Trip management", "Spend reports"],
    stack: ["React", "TanStack Start", "TanStack Query", "TypeScript", "Tailwind CSS", "Recharts"], similar: { path: "custom" },
  },
  {
    name: "Premium Transfers", kind: "Chauffeur booking website", image: img("1503376780353-7e6692767b70"), alt: "Black luxury car driving on an open road", screenshots: [], liveUrl: "",
    problem: "Chauffeur customers book both single transfers and multi-day hire, and each needs different details.",
    built: "A Next.js booking site with separate transfer and multi-day routes that meet at one review and confirmation step.",
    outcome: [{ value: "13", label: "screens" }, { value: "2", label: "booking journeys" }],
    features: ["Single-transfer booking", "Multi-day hire", "Vehicle selection", "Passenger details and review", "Customer accounts with email verification"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"], similar: { path: "custom" },
  },
  {
    name: "Chauffeur Group", kind: "CEO dashboard", image: img("1551288049-bebda4e38f71"), alt: "Analytics charts on a screen", screenshots: [], liveUrl: "",
    problem: "One leadership team runs three chauffeur brands and needs a single view of leads, quotes and fleet.",
    built: "A React console with a brand switcher, a lead-to-quote pipeline and a live operations map.",
    outcome: [{ value: "3", label: "brands in one console" }, { value: "2", label: "complete visual themes" }],
    features: ["Lead and quote desks", "Price calculator", "Live fleet map", "Fleet and lead import", "Operator onboarding and compliance"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "D3"], similar: { path: "custom" },
  },
  {
    name: "Bloom", kind: "Fashion e-commerce store", image: img("1441986300917-64674bd600d8"), alt: "Clothing shop interior with warm lighting", screenshots: [], liveUrl: "",
    problem: "Most storefront designs stop at checkout and leave returns, exchanges and refunds to email.",
    built: "A Next.js storefront covering the full order life cycle, including the failed, pending and offline states.",
    outcome: [{ value: "121", label: "storefront screens" }, { value: "4", label: "after-sales flows" }],
    features: ["Category, brand and deal pages", "Step-by-step checkout", "Coupons and gift cards", "Order tracking and invoices", "Returns, exchanges, refunds and cancellations"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"], similar: { path: "suite", template: "fashion" },
  },
  {
    name: "Hawiyah", kind: "Bilingual company website", image: img("1620641788421-7a1c342ea42e"), alt: "Abstract purple and pink light", screenshots: [], liveUrl: "",
    problem: "A software company selling in English and Arabic needs both languages to feel native.",
    built: "A pre-rendered Next.js site in both languages, with a small admin area for email settings and logs.",
    outcome: [{ value: "2", label: "languages, English and Arabic" }, { value: "30", label: "page templates" }],
    features: ["English and Arabic content", "Demo request scheduler", "Solutions, industries and blog", "Email templates and delivery logs", "Admin sign-in"],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "GSAP"], similar: { path: "custom" },
  },
  {
    name: "Muse Art Galleries", kind: "Gallery and catalogue site", image: img("1554907984-15263bfd63bd"), alt: "Gallery room hung with framed paintings", screenshots: [], liveUrl: "",
    problem: "A gallery needs its artists, artworks and exhibitions to be easy to browse and connected to each other.",
    built: "A Next.js site where every artwork links to its artist, collection and exhibitions.",
    outcome: [{ value: "13", label: "page templates" }, { value: "4", label: "linked content types" }],
    features: ["Artist profiles", "Artwork detail pages", "Collections by category", "Exhibitions and press", "Online catalogues"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"], similar: { path: "custom" },
  },
  {
    name: "Wrenford Technologies", kind: "IT company website", image: img("1522071820081-009f0129c71c"), alt: "Team working on laptops around a table", screenshots: [], liveUrl: "",
    problem: "An IT and SEO company needs to explain a broad set of services without overwhelming visitors.",
    built: "A Next.js marketing site with one page per service and scroll-led storytelling on the home page.",
    outcome: [{ value: "10", label: "page templates" }, { value: "1", label: "shared template for every service" }],
    features: ["Service detail pages", "Portfolio and testimonials", "Careers page", "Contact form", "Scroll-led motion"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"], similar: { path: "custom" },
  },
  {
    name: "Ops Console", kind: "Social platform admin", image: img("1512941937669-90a1b58e7e9c"), alt: "Phone screen showing social media apps", screenshots: [], liveUrl: "",
    problem: "A social platform's staff need to moderate, verify and support users, each with the right level of access.",
    built: "A role-based Next.js admin with design-complete screens for every module and unit tests on the core logic.",
    outcome: [{ value: "23", label: "admin screens" }, { value: "Role-based", label: "access throughout" }],
    features: ["Moderation and appeals", "User verification", "Payments and bookings", "Audit log", "Feature flags and platform health"],
    stack: ["Next.js", "React", "TypeScript", "Zod", "Vitest"], similar: { path: "custom" },
  },
];

/* ---------- Comparison ---------- */
export const comparison = {
  columns: ["Subupee 14-Day Engine", "Traditional Agency", "DIY SaaS"],
  rows: [
    { name: "Time to launch", cells: ["14 days", "3–6 months", "2–4 weeks, web only"] },
    { name: "Native Android & iOS apps", cells: ["Included, 5+ templates", "$15,000+ extra", "Expensive monthly plugins"] },
    { name: "B2B wholesale + B2C hybrid", cells: ["Built in", "Custom build", "Enterprise tiers only"] },
    { name: "Source code & IP ownership", cells: ["100% yours", "Yours", "Locked to the platform"] },
    { name: "Ongoing platform tax", cells: ["$0, self-hosted", "$0", "$100–$2,000+/mo + % transaction fees"] },
  ],
  note: "Apps come with the Omnichannel Suite. Agency and SaaS figures are typical ranges. Hosting and payment gateway fees apply whichever you choose.",
};

/* ---------- Pricing ----------
 * Each currency has its own rounded price, so nothing is converted at a live rate. */
export const currencies = [
  { code: "USD", symbol: "$", tab: "USD $", name: "US dollars", locale: "en-US" },
  { code: "AED", symbol: "AED\u00a0", tab: "AED", name: "UAE dirhams", locale: "en-US" },
  { code: "GBP", symbol: "£", tab: "GBP £", name: "British pounds", locale: "en-GB" },
  { code: "EUR", symbol: "€", tab: "EUR €", name: "euros", locale: "en-US" },
  { code: "INR", symbol: "₹", tab: "INR ₹", name: "Indian rupees", locale: "en-IN" },
] as const;
export type Currency = (typeof currencies)[number]["code"];
export const money = (n: number, code: Currency = "USD") => {
  const c = currencies.find((x) => x.code === code)!;
  return `${c.symbol}${n.toLocaleString(c.locale)}`;
};
export const pricingNote = "0% GST on international software exports (LUT registered) · Milestone-based billing.";
export const pricing: { id: string; name: string; note: string; from: Record<Currency, number> | null; terms: string; badge?: string; points: string[]; cta: string; prefill: Prefill }[] = [
  {
    id: "launchpad", name: "Launchpad", note: "Ready-Made Web Suite", from: { USD: 1499, AED: 5500, GBP: 1199, EUR: 1399, INR: 125000 }, terms: "one-time",
    points: ["Choice of 5+ B2C or B2B dynamic storefront templates", "Full custom branding, typography, color system & domain setup", "1 Dedicated Supervision & Admin Dashboard", "Payment gateway & shipping API integration", "Production deployment + 14 days post-launch support"],
    cta: "Start with Launchpad", prefill: { path: "suite", modules: ["web", "admin", "payments"] },
  },
  {
    id: "omnichannel", name: "Omnichannel Suite", note: "Web + Android & iOS", from: { USD: 4999, AED: 18350, GBP: 3950, EUR: 4650, INR: 415000 }, terms: "one-time", badge: "Most Popular",
    points: ["Everything in Launchpad", "Branded Android & iOS mobile apps synced to the same backend", "Full Supervision Dashboard suite + push notification engine", "Google Play Store & Apple App Store publishing support", "100% source code, design files & cloud account handover"],
    cta: "Start with Omnichannel", prefill: { path: "suite", modules: ["web", "android", "ios", "admin", "payments"] },
  },
  {
    id: "pod", name: "Custom Product & 5-Dev Pod", note: "Dedicated team", from: null, terms: "or monthly retainer",
    points: ["Custom UI/UX research, Figma design system & bespoke full-stack build", "Complex ERP/CRM integrations & custom marketplace workflows", "Dedicated engineers working directly with you via Slack/GitHub", "Flexible sprint-based or monthly SLA retainers"],
    cta: "Scope a custom build", prefill: { path: "custom" },
  },
];

/* ---------- Onboarding wizard ---------- */
export type PathId = "suite" | "custom" | "integration" | "pod";
export type ModuleId = "web" | "b2b" | "android" | "ios" | "admin" | "payments" | "apis";
export type Prefill = { path: PathId; modules?: ModuleId[]; template?: TemplateId; reference?: string };
export const wizard = {
  paths: [
    { id: "suite", name: "Ready-Made E-Commerce Suite", text: "Rebrand our commerce engine and launch fast." },
    { id: "custom", name: "Custom Web/Mobile Product", text: "Designed and engineered around your idea." },
    { id: "integration", name: "API/Payment Integration", text: "Connect gateways, ERPs, CRMs or shipping." },
    { id: "pod", name: "Hire Dedicated Engineers", text: "Add our engineers to your team." },
  ] as { id: PathId; name: string; text: string }[],
  modules: [
    { id: "web", name: "Web Storefront" }, { id: "b2b", name: "B2B Wholesale Features" }, { id: "android", name: "Android App" },
    { id: "ios", name: "iOS App" }, { id: "admin", name: "Admin Dashboard" }, { id: "payments", name: "Payment Gateway" }, { id: "apis", name: "Custom APIs" },
  ] as { id: ModuleId; name: string }[],
  /** Ticked for you when a path is chosen. */
  defaults: { suite: ["web", "admin", "payments"], custom: [], integration: ["payments", "apis"], pod: [] } as Record<PathId, ModuleId[]>,
  timelines: ["Launch in 14 Days", "1–2 Months", "Ongoing Retainer"],
  budgets: ["$1.5k–$3k", "$3k–$5k", "$5k–$10k", "$10k+"],
};

/* ---------- Guarantees and team ---------- */
export const guarantees = [
  { title: "Fixed-Price Quotes", text: "One written quote for the agreed scope, before any work starts." },
  { title: "100% IP & Source Code Ownership", text: "Code, design files and accounts are transferred to you." },
  { title: "Direct Engineer Communication", text: "Zero middlemen. You talk to the people writing the code." },
  { title: "Post-Launch Support", text: "We stay on after launch, then month to month if you want." },
];

/**
 * TODO: add real names, photos and profile links. A card without a name shows the role
 * alone, and a link only appears once its URL is filled in, so nothing fake goes live.
 * `image` is a photo of the work, shown until `photo` holds a real portrait. Portraits go in
 * /public/team, e.g. photo: "/team/founder.jpg".
 */
export const team = [
  { role: "Founder & Product Lead", image: img("1531403009284-440f080d1e12"), alt: "Hand pinning a flow diagram to a planning board", focus: "Scope, architecture and your main point of contact", name: "", photo: "", linkedin: "", github: "" },
  { role: "Full-Stack Engineer", image: img("1498050108023-c5249f4df085"), alt: "Laptop showing source code on a bright desk", focus: "Next.js storefronts, dashboards and data", name: "", photo: "", linkedin: "", github: "" },
  { role: "Mobile Engineer", image: img("1551650975-87deedd944c3"), alt: "Hand holding a phone with an app dashboard open", focus: "Android and iOS apps, store releases", name: "", photo: "", linkedin: "", github: "" },
  { role: "Backend & Integrations Engineer", image: img("1558494949-ef010cbdcc31"), alt: "Server racks with network cables and green lights", focus: "APIs, payments, ERPs and cloud", name: "", photo: "", linkedin: "", github: "" },
  { role: "UI/UX & Frontend Engineer", image: img("1581291518857-4e27b48ff24e"), alt: "Hand sketching interface wireframes on paper", focus: "Design systems, interfaces and accessibility", name: "", photo: "", linkedin: "", github: "" },
];

/* ---------- Time zones ----------
 * Overlap windows in the client's own local time, as "HH:MM". The widget
 * works out the matching hours in Bengaluru, daylight saving included. */
export const officeZone = { name: "Bengaluru, India", short: "IST", zone: "Asia/Kolkata" };
export const overlaps = [
  { region: "UAE & Middle East", short: "GST", zone: "Asia/Dubai", from: "09:30", to: "18:30", text: "Full business-day overlap", hours: "9:30 AM – 6:30 PM GST" },
  { region: "UK & Europe", short: "GMT/CET", zone: "Europe/London", from: "09:00", to: "14:30", text: "5+ hours daily overlap", hours: "" },
  { region: "US East & Central", short: "EST/CST", zone: "America/New_York", from: "08:00", to: "12:00", text: "4 hours daily overlap", hours: "8:00 AM – 12:00 PM EST" },
];
export const teamTools = ["Slack", "Linear / Jira", "GitHub", "Figma", "Loom Video Updates"];

/* ---------- Security ---------- */
export const security = [
  { name: "OWASP Security Standards", text: "Builds follow OWASP guidance." },
  { name: "Encrypted Payment Webhooks", text: "Sent over TLS, with signatures checked." },
  { name: "AWS / Docker CI/CD", text: "Repeatable, automated releases." },
  { name: "Automated Daily Backups", text: "Your store data, copied every day." },
];

/* ---------- FAQ ---------- */
export const faqGroups = [
  {
    group: "The commerce engine",
    items: [
      { q: "How much of a template can be customized?", a: "Branding, typography, colors, content and domain are part of every launch. New features or layouts beyond the template are scoped and quoted before we build them." },
      { q: "What does the 14-day launch cover?", a: "Rebranding, configuration, payment and shipping connections, testing and deployment. The clock starts once we have your brand assets, product data and gateway accounts. App store review time is set by Apple and Google and comes on top." },
      { q: "Can one store serve both retail and wholesale customers?", a: "Yes. The hybrid template keeps one catalogue and shows retail prices to shoppers and tiered trade prices to approved buyers." },
    ],
  },
  {
    group: "Apps and payments",
    items: [
      { q: "Do you handle Play Store and App Store approval?", a: "We prepare the builds, listings and submissions, and fix anything the reviewers raise. The apps are published under your own developer accounts. The final decision always rests with Google and Apple." },
      { q: "Which payment gateways do you support?", a: "Stripe, Razorpay and PayPal are the ones we set up most often, including multi-currency checkout, subscriptions and split vendor payouts. If your market needs another gateway, we check its API and include it in the quote." },
      { q: "Can you connect our ERP, CRM or courier?", a: "Yes, through their API or webhooks. If a system has no public API, we look at exports or a small custom service and tell you what is realistic." },
    ],
  },
  {
    group: "Ownership and support",
    items: [
      { q: "Who owns the source code?", a: "You do. At handover you receive the repository, design files and cloud accounts, with no license fee to keep using them." },
      { q: "How long does a custom build take?", a: "It depends on the scope. Most start with a discovery call, then a written plan with dates and a fixed quote before any work begins." },
      { q: "What happens after launch?", a: "Launchpad includes 14 days of post-launch support. After that you can move to a monthly retainer for fixes, monitoring and new features, or take it from there yourself." },
      { q: "Who will I be talking to?", a: "The engineers building your product, in Slack and GitHub. There is no account manager in between." },
    ],
  },
];

export const closing = { lead: "Ready to launch?", rest: "Your store starts here." };
export const footerProjects = ["Nook", "TravGenie", "Premium Transfers", "Bloom"];
