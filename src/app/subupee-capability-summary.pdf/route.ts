import { capabilities, config, guarantees, money, pricing, site, steps, templates } from "@/data/siteData";
import { consoles } from "@/data/previews";
import { A4, Pdf } from "@/lib/pdf";

const BLUE = "#0022ff", GREY = "#555555", X = 48;

/** Two-page capability and onboarding summary, written from the same data as the site. */
export async function GET() {
  const pdf = new Pdf();
  const header = (title: string) => {
    pdf.page();
    pdf.rect(0, 0, A4.w, 96, "#141414");
    pdf.rect(X, 34, 10, 28, BLUE);
    pdf.text("SUBUPEE", X + 20, 46, { size: 15, bold: true, color: "#ffffff" });
    pdf.text(title, X + 20, 62, { size: 10, color: "#c8c8c8" });
    pdf.text(`${config.siteUrl.replace(/^https?:\/\//, "")}  ·  ${config.email}`, X, 812, { size: 9, color: GREY });
  };
  const heading = (s: string, y: number) => pdf.text(s, X, y, { size: 14, bold: true, color: BLUE }) + 2;
  const row = (title: string, text: string, y: number, col = 190) =>
    Math.max(pdf.text(title, X, y, { bold: true, max: col - 16 }), pdf.text(text, X + col, y, { color: GREY })) + 5;

  header("Capability & Onboarding Summary");
  let y = pdf.text(site.description, X, 128, { size: 12, lead: 17 }) + 16;
  y = heading("Ready-to-launch commerce engine", y);
  for (const t of templates) y = row(t.name, `${t.audience}. ${t.modules.join(", ")}`, y, 235);
  y = row("5 supervision dashboards", consoles.map((c) => c.name).join(", "), y, 235);
  y = row("5+ native apps", "Branded Android & iOS apps synced to the same backend", y, 235) + 12;
  y = heading("Custom engineering", y);
  for (const c of capabilities) y = row(c.title, `${c.text} ${c.stack.join(", ")}`, y, 235);

  header("Pricing & Onboarding");
  y = heading("Engagement models", 128);
  for (const p of pricing) {
    y = pdf.text(`${p.name}: ${p.from === null ? "Custom quote" : `From ${money(p.from.USD)}`} ${p.terms}`, X, y, { size: 11, bold: true });
    for (const pt of p.points) y = pdf.text(`•  ${pt}`, X + 8, y, { color: GREY });
    y += 9;
  }
  y = heading("How a project runs", y + 6);
  steps.forEach((s, i) => { y = row(`${i + 1}. ${s.title}`, s.text, y, 150); });
  y = heading("Our guarantees", y + 10);
  for (const g of guarantees) y = row(g.title, g.text, y, 210);

  return new Response(pdf.build("Subupee Capability & Onboarding Summary"), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="Subupee-Capability-Summary.pdf"' },
  });
}
