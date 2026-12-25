/** Writes public/Subupee-Mutual-NDA.pdf. Run: npm run generate:nda. Have a lawyer review the wording before relying on it. */
import { company, config, site } from "../src/data/siteData";
import { C, createPdf, H, INNER, M, W } from "./pdf-kit";

const pdf = createPdf("Subupee-Mutual-NDA.pdf", { Title: "Mutual Non-Disclosure Agreement", Subject: "Standard mutual NDA template" }, 2);
const { text, rule, mark } = pdf;
const clauses: [string, string][] = [
  ["Purpose", "The parties wish to discuss a possible software project (the \"Purpose\") and may share Confidential Information with each other to do so."],
  ["Confidential Information", "Any non-public information one party (the \"Discloser\") shares with the other (the \"Recipient\") in any form, including business plans, designs, source code, credentials, customer data, pricing and technical specifications, that is marked confidential or that a reasonable person would understand to be confidential."],
  ["Exclusions", "Confidential Information does not include information that the Recipient can show: (a) is or becomes public through no fault of its own; (b) was already known to it without a duty of confidence; (c) was lawfully received from a third party free to share it; or (d) was developed independently without using the Discloser's information."],
  ["Obligations", "The Recipient will use Confidential Information only for the Purpose, protect it with at least reasonable care, and share it only with employees, contractors and advisers who need it for the Purpose and are bound by similar duties. The Recipient is responsible for their compliance."],
  ["Required disclosure", "If the law or a court requires disclosure, the Recipient will, where lawful, give prompt notice and disclose only what is required."],
  ["Return or deletion", "On written request, the Recipient will return or delete the Discloser's Confidential Information, except copies kept in routine backups or required by law, which stay subject to this Agreement."],
  ["Ownership", "All Confidential Information remains the property of the Discloser. This Agreement grants no licence and no transfer of intellectual property, and does not oblige either party to enter into any further agreement."],
  ["Term", "This Agreement starts on the Effective Date and covers information shared during the following 12 months. The duties of confidence last for 3 years after each disclosure, and for trade secrets as long as they remain trade secrets."],
  ["Remedies", "Unauthorised disclosure may cause harm that money alone cannot repair. Either party may seek injunctive relief in addition to other remedies."],
  ["General", "This Agreement is the entire agreement on its subject and may be changed only in writing signed by both parties. It may be signed electronically and in counterparts."],
  ["Governing law", "This Agreement is governed by the laws of ______________________________, whose courts have jurisdiction."],
];

function page() {
  pdf.addPage();
  mark(M, 38, 17, C.accent);
  text("SUBUPEE", M + 23, 41, { size: 9, font: "bold", width: 90 });
  text("Template. Binding only once signed by both parties.", M, H - 36, { size: 8, color: C.dim, width: 340, max: H });
}
page();
let y = text("Mutual Non-Disclosure Agreement", M, 78, { size: 27, font: "semibold", track: -0.05 }) + 12;
y = text("This Agreement is made on ____________________ (the \"Effective Date\") between:", M, y, { size: 10 }) + 8;
y = text(`${site.legalName}, ${company.area}, ${company.city}, ${company.region}, ${company.country}; and`, M, y, { size: 10, font: "semibold" }) + 8;
y = text("______________________________________, of ______________________________________________ (the \"Client\").", M, y, { size: 10 }) + 20;
clauses.forEach(([title, body], i) => {
  if (y + pdf.measure(body, INNER - 28, 10) + 22 > H - 62) { page(); y = 84; }
  text(`${i + 1}.`, M, y, { size: 10.5, font: "semibold", color: C.accent, width: 26 });
  y = text(title, M + 28, y, { size: 10.5, font: "semibold" }) + 2;
  y = text(body, M + 28, y, { size: 10, color: "#333333", lead: 0.4 }) + 12;
});
y += 22;
const half = (INNER - 28) / 2;
[site.legalName, "Client"].forEach((party, i) => {
  const x = M + i * (half + 28);
  text(party, x, y, { size: 11, font: "semibold", width: half });
  ["Signature", "Name", "Title", "Date"].forEach((label, j) => {
    const ly = y + 56 + j * 38;
    rule(x, ly, half, "#8a8a8a");
    text(label, x, ly + 4, { size: 8.5, color: C.dim, width: half });
  });
});
text(`Questions, or a signed copy: ${config.email}`, M, y + 212, { size: 9.5, color: C.dim, width: W - M * 2, link: `mailto:${config.email}` });
pdf.save().catch((e) => { console.error(e); process.exitCode = 1; });
