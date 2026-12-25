import { company, config, downloads, faqGroups, guarantees, money, pricing, projects, site, steps, storeReadiness, team, templates, wizard, type Currency } from "@/data/siteData";
import { button, C, esc, facts, LILAC, list, MID, page, readSlot, row, small, table, text, tileTitle, type Tile } from "./emailKit";
import type { Lead } from "./leadSchema";
import type { Mail } from "./mailer";

type Copy = { subject: string; title: string; intro: string; button: [label: string, path: string]; next: [title: string, text: string][]; prepare?: { title: string; items: string[] } };

/** Wording of the visitor's email, per form. */
const COPY: Record<Lead["leadType"], Copy> = {
  project: {
    subject: "We received your project brief", title: "Your brief is with\u00a0us.",
    intro: "Thank you for telling us about your project. An engineer will read it, not a sales team, and reply to this address.",
    button: ["See our work", "/#work"],
    next: [
      ["We read your brief", "An engineer goes through what you want to build, your timeline and your budget."],
      ["We reply with questions or a call", "If anything is unclear we ask. Otherwise we suggest a free 15-minute call."],
      ["You get one fixed quote", "What gets built, when, and for how much, in writing before any work starts."],
    ],
    prepare: { title: "What helps us quote faster", items: ["Your logo, colours and any brand guidelines", "A product list or catalogue export, even a rough one", "The payment gateway and courier you use today", "Links to stores or apps you like"] },
  },
  booking: {
    subject: "We received your call request", title: "Your call request is with\u00a0us.",
    intro: "Thank you for asking for a 15-minute discovery call. We will reply to this address to confirm the time. The call is not booked until you hear from us.",
    button: ["See the live demos", "/#ecommerce-suite"],
    next: [
      ["We confirm your time", "You get a reply confirming the slot, or suggesting the nearest free one."],
      ["We talk for 15 minutes", "Your goals, your users, your budget and your timeline. The call is free."],
      ["You get one fixed quote", "What gets built, when, and for how much, in writing before any work starts."],
    ],
    prepare: { title: "Worth having ready for the call", items: ["What you sell and who buys it", "Whether you need a website, mobile apps or both", "Your target launch date and budget range", "Links to stores or apps you like"] },
  },
  access: {
    subject: "We received your request", title: "Your request is with\u00a0us.",
    intro: "Thank you for getting in touch. We will reply to this address with what you asked for.",
    button: ["See the live demos", "/#ecommerce-suite"],
    next: [
      ["We prepare what you asked for", "A person on our team picks up your request."],
      ["You get it by email", "It comes to this address, with any instructions you need."],
      ["Ask us anything", "Reply to that email with questions. They go to the engineers, not a help desk."],
    ],
  },
  blueprint_download: {
    subject: "Your 2026 E-Commerce & App Blueprint", title: "Your blueprint is ready.",
    intro: "Thank you for downloading the 2026 E-Commerce & App Blueprint. Keep this email: the link below opens it any time.",
    button: ["Download the PDF", downloads.blueprint.url],
    next: [
      ["Read the 14-day roadmap", "It shows what happens on each day, and what we need from you to start."],
      ["Compare the tiers", "See what each one includes and which fits your store."],
      ["Reply with your questions", "Tell us what you sell and we will say which route we would take."],
    ],
  },
};

/** The booking wording once a Google Meet link goes out in a second email. */
const BOOKED: Copy = {
  ...COPY.booking, subject: "Your call is booked", title: "Your call is\u00a0booked.",
  intro: "Thank you for booking a 15-minute discovery call. Your Google Meet link is in a second email, sent right after this one.",
  next: [["Open the second email", "It has your Google Meet link and a calendar invite. Check Spam if you do not see it."], COPY.booking.next[1], COPY.booking.next[2]],
};

/** Replaces the "access" wording when the request is about the mobile apps. */
const APP_REQUEST: Copy = {
  subject: "We received your app request", title: "Your app request is with\u00a0us.",
  intro: "Thank you for your interest in our Android and iOS apps. Your request has reached the engineers who build them.",
  button: ["Try the app preview", "/#ecommerce-suite"],
  next: [
    ["Our team contacts you", "We reply to this address about the app you need and the phones you want to test on."],
    ["You try the app", "We share a build for Android or iPhone, with the steps to install it."],
    ["You get one fixed quote", "Your branding, the features you need and the store submissions, in writing before any work starts."],
  ],
  prepare: { title: "What helps us with your app", items: ["Your logo and brand colours", "Android, iPhone or both", "The features you cannot launch without", "Links to apps you like"] },
};
/** Shown highlighted at the top of the email for anyone who asks for an Android or iOS app. */
const APP_NOTICE = "Our team will connect with you shortly.";
const wantsApps = (lead: Lead) =>
  lead.leadType === "project" ? lead.modules.some((m) => m === "android" || m === "ios") : lead.leadType === "access" && /\b(android|ios)\b/i.test(lead.topic);

const link = (path: string) => config.siteUrl + path;

/** Only choices from our own lists and a checked date. Free text stays out: see greeting(). */
function summary(lead: Lead): [string, string][] {
  if (lead.leadType !== "project") return [];
  const name = (list: { id: string; name: string }[], id?: string) => list.find((x) => x.id === id)?.name ?? "";
  return ([
    ["Project", name(wizard.paths, lead.path)], ["Includes", lead.modules.map((m) => name(wizard.modules, m)).join(", ")],
    ["Template", name(templates, lead.template)], ["Timeline", lead.timeline], ["Budget", lead.budget],
  ] as [string, string][]).filter(([, v]) => v);
}

const plan = (id: string, currency: Currency): Tile => {
  const p = pricing.find((x) => x.id === id)!;
  const hot = Boolean(p.badge), ink = hot ? "#ffffff" : C.ink, soft = hot ? "#d5dbff" : C.dim;
  return { bg: hot ? C.blue : C.tint, html: `<div style="font-size:20px;line-height:1.3;font-weight:600;color:${ink}">${esc(p.name)}</div><div style="font-size:14px;line-height:1.5;color:${soft}">${esc(p.note)}</div><div style="padding:16px 0 12px;font-size:40px;line-height:1;font-weight:600;letter-spacing:-1.8px;color:${ink}"><span style="font-size:14px;font-weight:400;letter-spacing:0;color:${soft}">from </span>${esc(money(p.from![currency], currency))}</div>${list(p.points, hot ? "#ffffff" : C.body, hot ? "#ffffff" : C.blue)}` };
};

/** The 14-day launch, drawn to scale: each block is as wide as the days it takes. */
const ROADMAP: [days: string, what: string, length: number, bg: string, color: string][] = [
  ["Days 1–2", "Discovery and template", 2, MID, C.ink], ["Days 3–7", "Branding, catalogue, payment and shipping setup", 5, C.blue, "#ffffff"],
  ["Days 8–11", "App builds and testing", 4, C.ink, "#ffffff"], ["Days 12–14", "Launch and code handover", 3, LILAC, C.ink],
];
const BILLING: [share: string, when: string, bg: string][] = [["40%", "at kickoff", LILAC], ["30%", "when you see the staging demo", MID], ["30%", "at final handover", LILAC]];
const WORK = ["Bloom", "Nook", "TravGenie", "Muse Art Galleries"];
const FAQ = {
  suite: ["How much of a template can be customized?", "Can one store serve both retail and wholesale customers?", "Which payment gateways do you support?", "Do you handle Play Store and App Store approval?"],
  custom: ["How long does a custom build take?", "Can you connect our ERP, CRM or courier?", "Which payment gateways do you support?", "Do you handle Play Store and App Store approval?"],
};

/** The first name only when it looks like one, so nobody can put a message there. */
export function hail(name: string) {
  const first = name.trim().split(/\s+/)[0];
  return /^[\p{L}\p{M}'’-]{2,20}$/u.test(first) ? `Hello ${first},` : "Hello,";
}

/**
 * The thank-you email a visitor gets. Anyone can type any address into a form, so it never repeats
 * free text from the message, and uses the first name only when it looks like one. Spammers get no use out of it.
 */
export function greeting(lead: Lead, meeting = false): Mail {
  const apps = wantsApps(lead);
  const appRequest = apps && lead.leadType === "access";
  const c = appRequest ? APP_REQUEST : meeting ? BOOKED : COPY[lead.leadType];
  const hello = hail(lead.name);
  const slot = lead.leadType === "booking" ? readSlot(lead.slot, lead.timezone) : null;
  const details = summary(lead);
  const currency: Currency = lead.leadType === "project" ? lead.currency : "USD";
  const place = `${company.area}, ${company.city}, ${company.country}`;
  const why = `You are receiving this because this address was entered in a form on ${new URL(config.siteUrl).host}. If that was not you, you can ignore it.`;
  const isBlueprint = lead.leadType === "blueprint_download";

  const custom = lead.leadType === "project" && lead.path !== "suite";
  const cover = team.find((t) => t.role === "Mobile Engineer")!.image.replace("w=1600", "w=900");
  const faqs = FAQ[custom ? "custom" : "suite"].map((q) => faqGroups.flatMap((g) => g.items).find((x) => x.q === q)!);
  const answer = (f: { q: string; a: string }) => `<div style="font-size:17px;line-height:1.35;font-weight:600;color:${C.ink};padding-bottom:6px">${esc(f.q)}</div>${small(f.a)}`;
  const pod = pricing.find((p) => p.id === "pod")!;

  const rows = [
    // Header, with a photo filling the other half
    row(
      { bg: C.blue, width: "58%", html: `<div style="font-size:22px;line-height:1;font-weight:800;letter-spacing:-1.1px;color:#ffffff">SUBUPEE</div>
<div class="big" style="padding:30px 0 14px;font-size:52px;line-height:1;font-weight:600;letter-spacing:-2.4px;color:#ffffff">${esc(c.title)}</div>
${text(esc(hello), "font-size:17px;font-weight:600;color:#ffffff;padding-bottom:4px")}${text(esc(c.intro), "color:#e3e7ff;padding-bottom:20px")}${button(c.button[0], link(c.button[1]), "#ffffff", C.ink)}` },
      { bg: "#5b5f66", width: "42%", html: "&nbsp;", photo: cover },
    ),
    apps ? row({ bg: C.ink, pad: "26px 36px", html: `<div style="font-size:30px;line-height:1.5;font-weight:700;letter-spacing:-0.9px;color:${C.ink}"><span style="background:#ffe600;color:${C.ink};padding:4px 10px">${esc(APP_NOTICE)}</span></div>${small("You asked about Android and iOS apps, so a person from our app team will reply to this address.", "#ffffff;padding-top:10px")}` }) : "",
    slot ? row(
      { bg: LILAC, pad: "20px 36px", html: `${small(meeting ? "Time" : "You asked for", C.dim)}<div style="font-size:34px;line-height:1.15;font-weight:600;letter-spacing:-1.3px;color:${C.ink}">${esc(slot.time)}</div>${small(`${slot.zone} time`, C.dim)}` },
      { bg: LILAC, pad: "20px 36px", html: `${small("On", C.dim)}<div style="font-size:24px;line-height:1.3;font-weight:600;letter-spacing:-0.7px;color:${C.ink}">${esc(slot.day)}</div>` },
      { bg: MID, pad: "20px 36px", html: `${small("Status", C.ink)}<div style="font-size:24px;line-height:1.3;font-weight:600;letter-spacing:-0.7px;color:${C.ink}">${meeting ? "Booked. Link in your next email" : "Waiting for our confirmation"}</div>` },
    ) : "",
    details.length ? row({ bg: LILAC, html: tileTitle("What you sent us") + facts(details.map(([k, v]) => [k, esc(v)])) }) : "",
    // Three steps, each tile a shade deeper than the last
    row(...c.next.map(([t, d], i) => {
      const last = i === 2;
      return { bg: ["#ffffff", C.tint, C.ink][i], pad: "26px 36px", width: i === 2 ? "34%" : "33%", html: `<div style="font-size:44px;line-height:1;font-weight:600;letter-spacing:-2px;color:${last ? "#8f9cff" : C.blue}">${i + 1}</div><div style="padding:10px 0 4px;font-size:18px;line-height:1.3;font-weight:600;color:${last ? "#ffffff" : C.ink}">${esc(t)}</div>${small(d, last ? "#c9c9c9" : C.body)}` };
    })),
    row(
      ...(c.prepare ? [{ bg: C.blue, html: tileTitle(c.prepare.title, "#ffffff") + list(c.prepare.items, "#ffffff", "#ffffff") + `<div style="padding-top:14px">${small("Have some of this already? Reply to this email with it and we will look before we talk.", "#e3e7ff")}</div>` }] : []),
      custom
        ? { bg: C.white, html: tileTitle("How a custom build runs") + steps.map((x) => `<div style="padding:0 0 10px;font-size:15px;line-height:1.5;color:${C.body}"><b style="color:${C.ink}">${esc(x.title)}.</b> ${esc(x.text)}</div>`).join("") }
        : appRequest
        ? { bg: C.white, html: tileTitle("What comes with your apps") + storeReadiness.map((x) => `<div style="padding:0 0 10px;font-size:15px;line-height:1.5;color:${C.body}"><b style="color:${C.ink}">${esc(x.name)}.</b> ${esc(x.text)}</div>`).join("") }
        : { bg: C.white, html: tileTitle("Five stores to start from") + templates.map((t) => `<div style="padding:0 0 10px;font-size:15px;line-height:1.5;color:${C.body}"><b style="color:${C.ink}">${esc(t.name)}.</b> ${esc(t.text)}</div>`).join("") },
    ),
    custom ? "" : row({ bg: C.tint, pad: "32px 36px 18px", html: tileTitle("Live in 14 days") + small("The clock starts once we have your brand assets, product data and payment gateway accounts. App store review time comes on top.") })
      + row(...ROADMAP.map(([days, what, n, bg, color]) => ({ bg, width: `${Math.round((n / 14) * 100)}%`, pad: "20px 18px 24px", html: `<div style="font-size:16px;line-height:1.3;font-weight:600;color:${color}">${days}</div><div style="padding-top:4px;font-size:14px;line-height:1.45;color:${color}">${what}</div>` }))),
    row({ bg: C.white, pad: "32px 36px 8px", html: tileTitle(custom ? "Or start from a ready-made suite" : "Two ways to launch") }),
    row(plan("launchpad", currency), plan("omnichannel", currency)),
    row({ bg: C.ink, html: tileTitle(pod.name, "#ffffff") + small("Need something of your own? We scope it with you and send one fixed quote, or work as your team month to month.", "#c9c9c9") + `<div style="padding:10px 0 16px">${list(pod.points, "#ffffff", "#8f9cff")}</div>${button("See custom services", link("/#services"), "#ffffff", C.ink)}` }),
    row({ bg: C.white, pad: "32px 36px 8px", html: tileTitle("How you pay") + small("In three parts, each tied to something you can see.") }),
    row(...BILLING.map(([share, when, bg]) => ({ bg, pad: "22px 36px", html: `<div style="font-size:40px;line-height:1;font-weight:600;letter-spacing:-1.8px;color:${C.ink}">${share}</div>${small(when, C.ink)}` }))),
    row({ bg: C.white, pad: "32px 36px 8px", html: tileTitle("Recent work") }),
    `<tr><td style="padding:0;font-size:0">${table(`<tr>${WORK.map((n) => projects.find((p) => p.name === n)!).map((p) => `<td class="half" width="25%" valign="top" style="background:#ffffff"><a href="${esc(link("/#work"))}" style="text-decoration:none"><img src="${esc(p.image.replace("w=1600", "w=560&h=420"))}" width="280" alt="${esc(p.alt)}" style="display:block;width:100%;height:auto;border:0;background:${C.line};font-size:13px;color:${C.dim}"><div style="padding:12px 16px 20px;font-size:14px;line-height:1.4;color:${C.dim}"><b style="font-size:16px;color:${C.ink}">${esc(p.name)}</b><br>${esc(p.kind)}<br>${esc(p.outcome[0].value)} ${esc(p.outcome[0].label)}</div></a></td>`).join("")}</tr>`)}</td></tr>`,
    row({ bg: C.white, pad: "32px 36px 8px", html: tileTitle("Questions people ask us") }),
    row({ bg: C.white, pad: "8px 36px 18px", html: answer(faqs[0]) }, { bg: C.white, pad: "8px 36px 18px", html: answer(faqs[1]) }),
    row({ bg: C.white, pad: "8px 36px 26px", html: answer(faqs[2]) }, { bg: C.white, pad: "8px 36px 26px", html: answer(faqs[3]) }),
    ...[0, 2].map((i) => row(...guarantees.slice(i, i + 2).map((g, j) => ({ bg: (i / 2 + j) % 2 ? MID : LILAC, pad: "24px 36px", html: `<div style="font-size:18px;line-height:1.3;font-weight:600;color:${C.ink};padding-bottom:4px">${esc(g.title)}</div>${small(g.text, C.ink)}` })))),
    row({ bg: C.blue, html: tileTitle(isBlueprint ? "Rather talk it through?" : "Read the 2026 blueprint while you wait", "#ffffff") + small(isBlueprint ? "Book a free 15-minute call with an engineer about your store." : "Five pages on the suite, the 14-day launch roadmap and what each tier costs.", "#e3e7ff") + `<div style="padding-top:18px">${isBlueprint ? button("Book a call", link("/#top"), "#ffffff", C.ink) : button("Download the PDF", link(downloads.blueprint.url), "#ffffff", C.ink)}</div>` }),
    row(
      { bg: C.ink, html: `${text("Have a question already?<br><b>Just reply to this email.</b>", "color:#ffffff")}${text(`Warm regards,<br><b>Team ${esc(site.legalName)}</b>`, "padding-top:14px;color:#ffffff")}` },
      { bg: C.ink, html: `<div style="font-size:14px;line-height:1.9">${([["E-commerce suite", "/#ecommerce-suite"], ["Services", "/#services"], ["Work", "/#work"], ["Pricing", "/#pricing"], ["FAQ", "/#faq"]] as const).map(([l, h]) => `<a href="${esc(link(h))}" style="color:#ffffff;padding-right:16px;white-space:nowrap">${l}</a> `).join("")}</div><div style="padding-top:12px;font-size:13px;line-height:1.6;color:#b0b0b0">${esc(site.legalName)}, ${esc(place)}<br>${esc(why)}</div>` },
    ),
  ].join("\n");

  return {
    to: lead.email, replyTo: process.env.LEADS_TO_EMAIL || "subupee@gmail.com", subject: `${c.subject} | ${site.legalName}`,
    text: [
      hello, c.intro, apps && APP_NOTICE.toUpperCase(), slot && `${meeting ? "Time" : "Requested time"}: ${slot.day}, ${slot.time} (${slot.zone} time)`, details.map(([k, v]) => `${k}: ${v}`).join("\n"),
      `What happens next\n${c.next.map(([t, d], i) => `${i + 1}. ${t}. ${d}`).join("\n")}`,
      c.prepare && `${c.prepare.title}\n${c.prepare.items.map((x) => `- ${x}`).join("\n")}`,
      `${c.button[0]}: ${link(c.button[1])}`, `Blueprint (PDF): ${link(downloads.blueprint.url)}`,
      "Have a question already? Just reply to this email.", `Warm regards,\nTeam ${site.legalName}`, `${place}\n${why}`,
    ].filter(Boolean).join("\n\n"),
    html: page(c.subject, apps ? `${APP_NOTICE} ${c.intro}` : c.intro, rows, true),
  };
}
