import { block, button, C, esc, facts, page, readSlot, table, text } from "./emailKit";
import type { Meeting } from "./meeting";
import type { Lead } from "./leadSchema";

const ist = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleString("en-US", { timeZone: "Asia/Kolkata", ...opts });
const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, "");

/** The studio's own copy of a form: who it is, what they want, and buttons to act on it. */
export function leadEmail(lead: Lead, form: string, rows: [string, string][], received: string, meeting: Meeting | "busy" | null = null): string {
  const slot = lead.leadType === "booking" ? readSlot(lead.slot, lead.timezone) : null;
  const first = lead.name.split(/\s+/)[0];
  const digits = lead.phone.replace(/\D/g, "");
  const mail = `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(`Re: your ${form.toLowerCase()} | Subupee Infotech`)}&body=${encodeURIComponent(`Hello ${first},\n\n`)}`;
  const busy = meeting === "busy", booked = busy ? null : meeting;
  // A booked call is already on the calendar.
  const calendar = slot && !booked && `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: `Discovery call: ${lead.name}`, dates: `${stamp(slot.at)}/${stamp(new Date(slot.at.getTime() + 15 * 60_000))}` })}`;

  // Shown elsewhere in the email, so the table does not repeat them.
  const shown = ["Name", "Notes", ...(slot ? ["Requested time", "Time zone"] : []), ...(lead.leadType === "project" ? ["Budget", "Timeline"] : [])];
  const value = (k: string, v: string) => (k === "Email" ? `<a href="mailto:${esc(encodeURIComponent(v))}" style="color:${C.blue}">${esc(v)}</a>` : esc(v));
  const highlights: [string, string][] = lead.leadType === "project" ? [["Budget", lead.budget], ["Timeline", lead.timeline]] : [];

  const card = (k: string, big: string, small = "") => `<div style="font-size:14px;color:${C.dim}">${esc(k)}</div><div style="padding-top:6px;font-size:26px;line-height:1.15;font-weight:600;letter-spacing:-0.8px;color:${C.ink}">${esc(big)}</div>${small && `<div style="padding-top:4px;font-size:14px;line-height:1.5;color:${C.dim}">${esc(small)}</div>`}`;
  const cards: string[] = slot
    ? [card("In Bengaluru", ist(slot.at, { hour: "numeric", minute: "2-digit" }), slot.at.toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long" })), card("For the visitor", slot.time, `${slot.day}, ${slot.zone} time`)]
    : highlights.map(([k, v]) => card(k, v));

  return page(`${form}: ${lead.name}`, [slot && `${slot.day}, ${slot.time}`, ...highlights.map(([, v]) => v), lead.company, lead.email].filter(Boolean).join(" · "), [
    busy ? block(text("<b>You are busy at this time.</b> No meeting was made. Reply to the visitor with another time.", "font-size:15px;color:#7a1c00"), "#ffe9df", "16px 40px") : "",
    lead.trap ? block(text("<b>This may be spam.</b> It ticked a box people cannot see. No greeting was sent to this address.", "font-size:15px;color:#7a1c00"), "#ffe9df", "16px 40px") : "",
    block(`${table(`<tr><td style="font-size:20px;line-height:1;font-weight:800;letter-spacing:-1px;color:#ffffff">SUBUPEE</td><td align="right" style="font-size:13px;color:#b0b0b0">${esc(received)}</td></tr>`)}
<div style="padding-top:44px;font-size:16px;color:#aab5ff;font-weight:600">${esc(form)}</div>
<div class="big" style="padding:6px 0 0;font-size:44px;line-height:1.06;font-weight:600;letter-spacing:-1.8px;color:#ffffff;word-break:break-word">${esc(lead.name)}</div>
${lead.company ? text(esc(lead.company), "font-size:17px;color:#cfcfcf;padding-top:8px") : ""}`, C.ink),
    cards.length ? block(table(`<tr>${cards.map((x, i) => `<td class="col" width="50%" valign="top" style="padding-${i ? "left" : "right"}:12px">${x}</td>`).join("")}</tr>`), "#e6e9ff", "28px 40px") : "",
    block(button(`Reply to ${first}`, mail, C.blue) + (digits.length >= 10 ? button("WhatsApp", `https://wa.me/${digits}`) : "") + (calendar ? button("Add to calendar", calendar) : "") + (booked ? button("Join Google Meet", booked.link) : ""), C.white, "30px 40px 14px"),
    lead.notes ? block(`<div style="font-size:14px;color:${C.dim};padding-bottom:8px">Their message</div>${table(`<tr><td style="padding:20px 22px;border-radius:16px;background:${C.tint};font-size:16px;line-height:1.6;color:${C.ink};word-break:break-word">${esc(lead.notes).replace(/\r?\n/g, "<br>")}</td></tr>`)}`, C.white, "10px 40px 14px") : "",
    block(facts(rows.filter(([k]) => !shown.includes(k)).map(([k, v]) => [k, value(k, v)])), C.white, "10px 40px 34px"),
    block(`<div style="font-size:13px;line-height:1.6;color:${C.dim}">${lead.trap ? "" : booked ? "This call is on your Google Calendar, and the visitor is emailed the Google Meet link. Reply to them if the time does not suit you. " : "The visitor gets a thank-you email automatically. "}Replying to this email also goes straight to ${esc(lead.email)}.</div>`, C.tint, "20px 40px"),
  ].join("\n"));
}
