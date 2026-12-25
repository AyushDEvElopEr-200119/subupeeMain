import "server-only";
import { config, templates, wizard } from "@/data/siteData";
import type { Lead } from "./leadSchema";

const nameOf = (list: { id: string; name: string }[], id?: string) => list.find((x) => x.id === id)?.name ?? "";

/** Label and value pairs, in the order they appear in the email. */
function describe(lead: Lead): [string, string][] {
  const rows: [string, string][] = [["Name", lead.name], ["Email", lead.email], ["Company / store", lead.company], ["Phone / WhatsApp", lead.phone]];
  if (lead.leadType === "project") {
    rows.push(
      ["Path", nameOf(wizard.paths, lead.path)],
      ["Platforms & modules", lead.modules.map((m) => nameOf(wizard.modules, m)).join(", ")],
      ["Template", nameOf(templates, lead.template)], ["Similar to", lead.reference],
      ["Timeline", lead.timeline], ["Budget", lead.budget], ["Viewed prices in", lead.currency],
    );
  } else if (lead.leadType === "booking") rows.push(["Requested time", lead.slot], ["Time zone", lead.timezone]);
  else if (lead.leadType === "access") rows.push(["Asked for", lead.topic]);
  rows.push(["Notes", lead.notes]);
  return rows.filter(([, v]) => v);
}

const SUBJECT = { project: "New project brief", booking: "Discovery call request", access: "Access request", blueprint_download: "Blueprint download" };

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
}

/** Sends the lead to every configured channel. True when at least one of them accepted it. */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const { RESEND_API_KEY, LEADS_FROM_EMAIL, LEADS_TO_EMAIL, LEADS_WEBHOOK_URL } = process.env;
  const rows = describe(lead);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const jobs: Promise<void>[] = [];

  if (RESEND_API_KEY && LEADS_FROM_EMAIL) {
    jobs.push(post("https://api.resend.com/emails", {
      from: LEADS_FROM_EMAIL, to: LEADS_TO_EMAIL || config.email, reply_to: lead.email,
      subject: `${SUBJECT[lead.leadType]}: ${lead.name.replace(/\s+/g, " ")}`, text,
    }, { Authorization: `Bearer ${RESEND_API_KEY}` }));
  }
  if (LEADS_WEBHOOK_URL) {
    const { website: _trap, ...data } = lead;
    jobs.push(post(LEADS_WEBHOOK_URL, { ...data, summary: text, receivedAt: new Date().toISOString() }));
  }
  if (!jobs.length) {
    if (process.env.NODE_ENV === "production") {
      console.error("[leads] No delivery channel is set up. See .env.example.");
      return false;
    }
    console.info(`[leads] No delivery channel set, printing instead (development only)\n${text}`);
    return true;
  }
  const results = await Promise.allSettled(jobs);
  results.forEach((r) => { if (r.status === "rejected") console.error("[leads] Delivery failed:", r.reason instanceof Error ? r.reason.message : r.reason); });
  return results.some((r) => r.status === "fulfilled");
}
