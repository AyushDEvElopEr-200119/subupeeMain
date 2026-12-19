// All copy, placeholder figures and media live here. Swap these for the real thing.
const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;

export const site = {
  name: "Subupee", // the big wordmark
  legalName: "Subupee Infotech",
  email: "hello@example.com", // TODO: real inbox; the contact form writes to it
  status: ["Available for new projects", "Working worldwide", "Replies within one day"],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/#process" },
  { label: "Work", href: "/#work" },
  { label: "What we build", href: "/#build" },
  { label: "How we work", href: "/#principles" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const hero = {
  lead: "Built to work.",
  rest: "A tech agency that designs, builds, connects and secures your product.",
};

export const approach = {
  before: "Good software feels simple. We design the screens, write the code, wire up the APIs and payments, and test it all before launch.",
  accent: "One team owns the whole job,",
  after: "so the details survive from the first sketch to the live product.",
  card: {
    title: "One team.",
    sub: "Design to deployment.",
    text: "Designers and developers work side by side at Subupee Infotech. The people on your first call are the people who build your product.",
  },
};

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

// Real Subupee Infotech projects, with stock photos as covers until real screenshots are ready.
// `hover` is the second image each cover dissolves into.
export const projects = [
  { name: "Nook", kind: "Hotel booking platform", image: img("1566073771259-6a8506099945"), hover: img("1582719478250-c89cae4dc85b"), alt: "Resort lodge with loungers beside a pool" },
  { name: "Nook Partner Hub", kind: "Property owner dashboard", image: img("1600585154340-be6161a56a0c"), hover: img("1460925895917-afdab827c52f"), alt: "Modern house lit up at dusk" },
  { name: "TravGenie", kind: "Corporate travel platform", image: img("1436491865332-7a61a109cc05"), hover: img("1488646953014-85cb44e25828"), alt: "Aeroplane wing above the clouds at sunrise" },
  { name: "Premium Transfers", kind: "Chauffeur booking website", image: img("1503376780353-7e6692767b70"), hover: img("1563720223185-11003d516935"), alt: "Black luxury car driving on an open road" },
  { name: "Chauffeur Group", kind: "CEO dashboard", image: img("1551288049-bebda4e38f71"), hover: img("1517336714731-489689fd1ca8"), alt: "Analytics charts on a screen" },
  { name: "Bloom", kind: "Fashion e-commerce store", image: img("1441986300917-64674bd600d8"), hover: img("1445205170230-053b83016050"), alt: "Clothing shop interior with warm lighting" },
  { name: "Hawiyah", kind: "Bilingual company website", image: img("1620641788421-7a1c342ea42e"), hover: img("1618005198919-d3d4b5a92ead"), alt: "Abstract purple and pink light" },
  { name: "Muse Art Galleries", kind: "Gallery and catalogue site", image: img("1554907984-15263bfd63bd"), hover: img("1541961017774-22349e4a1262"), alt: "Gallery room hung with framed paintings" },
  { name: "Wrenford Technologies", kind: "IT company website", image: img("1522071820081-009f0129c71c"), hover: img("1497366216548-37526070297c"), alt: "Team working on laptops around a table" },
  { name: "Ops Console", kind: "Social platform admin", image: img("1512941937669-90a1b58e7e9c"), hover: img("1618172193622-ae2d025f4032"), alt: "Phone screen showing social media apps" },
];

// Giant words in the scrolling band between Approach and Process.
export const band = ["Design", "Build", "Connect", "Secure"];

// "What we build": product types, each backed by real projects above.
const cover = (name: string) => projects.find((p) => p.name === name)!;
export const builds = [
  { title: "Booking platforms", text: "Search, availability, checkout and confirmation emails that just work.", examples: ["Nook", "Premium Transfers"], ...pick("Nook") },
  { title: "Dashboards & admin panels", text: "Live numbers, roles and controls for the people who run the business.", examples: ["Chauffeur Group", "Nook Partner Hub", "Ops Console"], ...pick("Chauffeur Group") },
  { title: "E-commerce stores", text: "Catalogues, carts, payments and order flows, built to sell.", examples: ["Bloom"], ...pick("Bloom") },
  { title: "Travel platforms", text: "Trips, bookings and approvals in one place for busy teams.", examples: ["TravGenie"], ...pick("TravGenie") },
  { title: "Company websites", text: "Fast, bilingual where needed, and easy for your team to update.", examples: ["Hawiyah", "Wrenford Technologies", "Muse Art Galleries"], ...pick("Muse Art Galleries") },
];
function pick(name: string) {
  const p = cover(name);
  return { image: p.image, alt: p.alt };
}

// "How we work": the promises already made in the FAQ and pricing, one card each.
export const principles = [
  { tag: "Pricing", title: "One fixed price.", text: "You get one quote for the agreed scope before any work starts. No surprise invoices." },
  { tag: "Team", title: "One team, start to finish.", text: "The people on your first call are the people who design and build your product." },
  { tag: "Quality", title: "Tested on every screen.", text: "Phone, tablet and desktop, checked before anything goes live." },
  { tag: "Ownership", title: "You own everything.", text: "Source code, design files and accounts are handed over to you at the end." },
  { tag: "Support", title: "We stay after launch.", text: "Fixes, monitoring and improvements, month to month if you want them." },
];

// Full-screen image that grows out of a card as you scroll.
export const reveal = {
  lead: "From first sketch",
  rest: "to live product.",
  text: "Design, code, APIs and payments under one roof, so nothing gets lost between teams.",
  image: projects[8].hover,
  alt: "Modern office with people working at desks",
};

// TODO: placeholder prices. Replace with Subupee Infotech's real packages before launch.
export const pricing = {
  currency: "$",
  plans: [
    {
      name: "Starter", note: "Small website", from: 999,
      text: "A landing page or small website, designed and built by our team.",
      points: ["Custom UI/UX design", "Up to 5 responsive pages", "Fast, accessible and SEO-ready", "Contact forms and analytics", "Launch and two weeks of support"],
      cta: "Start a starter project",
    },
    {
      name: "Growth", note: "Web app or platform", from: 4999,
      text: "A full web app or platform. Everything in Starter, plus:",
      points: ["User research and flows", "Design system", "Back end, database and APIs", "Payment gateway integration", "Admin dashboard"],
      cta: "Start a growth project",
    },
    {
      name: "Custom", note: "Price on request", from: null,
      text: "Mobile apps, complex integrations or ongoing work. We scope it with you first.",
      points: ["Free discovery call", "Scope worked out together", "Fixed quote before work starts", "A dedicated team", "Monthly support plans"],
      cta: "Ask for a quote",
    },
  ],
};

export const faqGroups = [
  {
    group: "Getting started",
    items: [
      { q: "How does a project start?", a: "With a free discovery call. We talk through your goals, users, budget and timeline, then send a written scope and a fixed quote." },
      { q: "Who will I be working with?", a: "A small team of designers and developers. The people on your first call are the people who design and build your product." },
      { q: "How soon could we launch?", a: "A focused website usually takes a few weeks; a full product or platform takes longer. You get a dated plan before any work starts." },
    ],
  },
  {
    group: "Pricing",
    items: [
      { q: "What does a project cost?", a: "It depends on the scope. Our plans show starting prices, and every project gets one fixed quote before work begins." },
      { q: "Is the price fixed?", a: "Yes. The quote covers the agreed scope. If you want to add something later, we price it separately before doing it." },
    ],
  },
  {
    group: "Tech",
    items: [
      { q: "Which payment gateways do you work with?", a: "We pick the gateway that fits your market and business model, then handle setup, checkout, webhooks and testing." },
      { q: "Can you connect our existing tools?", a: "Yes. We integrate third-party APIs, CRMs, ERPs and internal systems, or build a custom API when nothing off the shelf fits." },
    ],
  },
  {
    group: "After launch",
    items: [
      { q: "Who owns the finished work?", a: "You do. Source code, design files and accounts are transferred to you at the end." },
      { q: "What happens after launch?", a: "We stay on to fix issues and monitor performance, and can continue month to month if you want further improvements." },
    ],
  },
];

export const closing = {
  lead: "Got a project in mind?",
  rest: "Your product starts here.",
};

export const footerCols = [
  { title: "Services", links: ["Full-stack development", "UI/UX design", "API integrations", "Payment solutions"] },
  { title: "Projects", links: ["Nook", "TravGenie", "Premium Transfers", "Bloom"] },
];

export const contactServices = [
  { name: "Full-stack development", text: "Web and mobile apps, end to end." },
  { name: "UI/UX design", text: "Research-led flows and interfaces." },
  { name: "API integrations", text: "Connect the tools you rely on." },
  { name: "Payment solutions", text: "Checkout, subscriptions, payouts." },
  { name: "Not sure yet", text: "Help me work out what I need." },
];
