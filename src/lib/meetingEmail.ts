import { company, config, site } from "@/data/siteData";
import { button, C, esc, LILAC, list, MID, page, row, small, table, text, tileTitle, type Slot } from "./emailKit";
import type { Mail } from "./mailer";
import type { Meeting } from "./meeting";

const MINUTES = 15;
const studio = () => process.env.LEADS_TO_EMAIL || "subupee@gmail.com";

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, "");
const end = (slot: Slot) => new Date(slot.at.getTime() + MINUTES * 60_000);

/** Calendar invite for the event already on the studio's calendar; the shared id keeps both as one event. */
function invite(to: string, { slot, link: meet, uid }: Meeting) {
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Subupee Infotech//Website//EN", "CALSCALE:GREGORIAN", "METHOD:REQUEST",
    "BEGIN:VEVENT", `UID:${uid}`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(slot.at)}`, `DTEND:${stamp(end(slot))}`,
    `SUMMARY:Discovery call with ${site.legalName}`, `LOCATION:${meet}`, `DESCRIPTION:Join with Google Meet: ${meet}`, `URL:${meet}`,
    `ORGANIZER;CN=${site.legalName}:mailto:${studio()}`, `ATTENDEE;ROLE=REQ-PARTICIPANT;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:${to}`,
    "STATUS:CONFIRMED", "SEQUENCE:0", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Discovery call", "TRIGGER:-PT15M", "END:VALARM", "END:VEVENT", "END:VCALENDAR",
  ].map((l) => l.replace(/(.{70})(?=.)/g, "$1\r\n ")).join("\r\n") + "\r\n"; // long lines must be folded
}

/** The second email of a booking: when the call is, and the Google Meet link to join it. */
export function meetingEmail(to: string, hello: string, meeting: Meeting): Mail {
  const { slot, link: meet } = meeting;
  const calendar = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: `Discovery call with ${site.legalName}`, dates: `${stamp(slot.at)}/${stamp(end(slot))}`, location: meet, details: `Join with Google Meet: ${meet}` })}`;
  const code = meet.replace("https://", "");
  const place = `${company.area}, ${company.city}, ${company.country}`;
  const why = `You are receiving this because a call was booked with this address on ${new URL(config.siteUrl).host}. If that was not you, you can ignore it.`;
  const how = ["Open the link at the call time. It works in any browser, with nothing to install.", "On a phone, use the free Google Meet app.", "Allow your microphone, then ask to join. We let you in."];
  const agenda = ["What you sell and who buys it", "The website, apps or integrations you need", "Your budget and timeline", "What we would build first, and your questions"];

  const rows = [
    row({ bg: C.blue, html: `<div style="font-size:22px;line-height:1;font-weight:800;letter-spacing:-1.1px;color:#ffffff">SUBUPEE</div>
<div class="big" style="padding:30px 0 14px;font-size:52px;line-height:1;font-weight:600;letter-spacing:-2.4px;color:#ffffff">Your Google Meet link.</div>
${text(esc(hello), "font-size:17px;font-weight:600;color:#ffffff;padding-bottom:4px")}${text(`Your ${MINUTES}-minute discovery call is booked. Join from the button below at the time shown.`, "color:#e3e7ff;padding-bottom:20px")}
${button("Join with Google Meet", meet, "#ffffff", C.ink)}${button("Add to Google Calendar", calendar, "#0019c2")}` }),
    row(
      { bg: LILAC, pad: "24px 36px", html: `${small("Time", C.dim)}<div style="font-size:40px;line-height:1.1;font-weight:600;letter-spacing:-1.6px;color:${C.ink}">${esc(slot.time)}</div>${small(`${slot.zone} time, ${MINUTES} minutes`, C.dim)}` },
      { bg: MID, pad: "24px 36px", html: `${small("Date", C.ink)}<div style="font-size:28px;line-height:1.3;font-weight:600;letter-spacing:-0.9px;color:${C.ink}">${esc(slot.day)}</div>` },
    ),
    row({ bg: C.ink, pad: "24px 36px", html: `${small("Meeting link", "#b0b0b0")}<div style="padding-top:4px;font-size:22px;line-height:1.4;font-weight:600;word-break:break-all"><a href="${esc(meet)}" style="color:#ffffff">${esc(code)}</a></div>` }),
    row(
      { bg: C.white, html: tileTitle("How to join") + table(how.map((x, i) => `<tr><td width="28" valign="top" style="padding:5px 0;font-size:15px;line-height:1.5;font-weight:700;color:${C.blue}">${i + 1}</td><td style="padding:5px 0;font-size:15px;line-height:1.5;color:${C.body}">${esc(x)}</td></tr>`).join("")) },
      { bg: C.tint, html: tileTitle("What we will talk about") + list(agenda, C.body, C.blue) },
    ),
    row({ bg: LILAC, pad: "26px 36px", html: `<div style="font-size:20px;line-height:1.3;font-weight:600;color:${C.ink};padding-bottom:4px">Need a different time?</div>${small("Reply to this email with a day and time that suits you and we will move the call.", C.ink)}` }),
    row({ bg: C.ink, html: `${text(`See you on the call,<br><b>Team ${esc(site.legalName)}</b>`, "color:#ffffff")}<div style="padding-top:16px;font-size:13px;line-height:1.6;color:#b0b0b0">${esc(site.legalName)}, ${esc(place)}<br>${esc(why)}</div>` }),
  ].join("\n");

  return {
    to, replyTo: studio(), subject: `Your Google Meet link: ${slot.day}, ${slot.time} | ${site.legalName}`,
    text: [
      hello, `Your ${MINUTES}-minute discovery call is booked.`, `${slot.day}, ${slot.time} (${slot.zone} time)\nJoin with Google Meet: ${meet}`,
      `How to join\n${how.map((x, i) => `${i + 1}. ${x}`).join("\n")}`, "Need a different time? Reply to this email and we will move the call.",
      `See you on the call,\nTeam ${site.legalName}`, `${place}\n${why}`,
    ].join("\n\n"),
    html: page("Your Google Meet link", `${slot.day}, ${slot.time} (${slot.zone} time). Join: ${code}`, rows, true),
    icalEvent: { method: "REQUEST", filename: "subupee-call.ics", content: invite(to, meeting) },
  };
}
