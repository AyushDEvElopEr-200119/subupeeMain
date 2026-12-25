/**
 * Building blocks for the two form emails. Mail apps only agree on tables and inline styles, so
 * everything is built from those; the few classes below only stack columns on phones.
 */
export const C = { blue: "#0022ff", ink: "#111111", body: "#3d3d3d", dim: "#666666", paper: "#f0f0f0", tint: "#f5f5f5", line: "#e4e4e4", white: "#ffffff" };
const FONT = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const table = (rows: string, style = "") => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;${style}">${rows}</table>`;
export const text = (s: string, style = "") => `<div style="font-size:16px;line-height:1.55;color:${C.body};${style}">${s}</div>`;

/** One full-width block of the email. */
export const block = (html: string, bg: string = C.white, pad = "40px") =>
  `<tr><td class="pad" style="padding:${pad};background:${bg}">${html}</td></tr>`;

export const button = (label: string, href: string, bg: string = C.ink, color: string = C.white) =>
  `<table role="presentation" class="btn" cellpadding="0" cellspacing="0" border="0" style="display:inline-block;margin:0 8px 10px 0"><tr><td style="border-radius:100px;background:${bg}"><a href="${esc(href)}" style="display:inline-block;padding:15px 26px;font-size:15px;line-height:1.2;font-weight:600;color:${color};text-decoration:none">${esc(label)}</a></td></tr></table>`;

/** Label and value lines, divided by hairlines. */
export const facts = (rows: [string, string][]) =>
  table(rows.map(([k, v], i) => {
    const edge = i ? `border-top:1px solid ${C.line};` : "";
    return `<tr><td class="key" width="150" valign="top" style="${edge}padding:13px 16px 13px 0;font-size:14px;line-height:1.5;color:${C.dim}">${esc(k)}</td><td class="val" valign="top" style="${edge}padding:13px 0;font-size:15px;line-height:1.5;font-weight:600;color:${C.ink};word-break:break-word">${v}</td></tr>`;
  }).join(""));

export const LILAC = "#e6e9ff", MID = "#c5ccff";
export const tileTitle = (t: string, color: string = C.ink) => `<div style="font-size:30px;line-height:1.1;font-weight:600;letter-spacing:-1.1px;color:${color};padding-bottom:16px">${esc(t)}</div>`;
export const small = (t: string, color: string = C.body) => text(esc(t), `font-size:15px;color:${color}`);

/* The design is a mosaic: every section is a full-width row of coloured tiles that touch, with no space between them. */
export type Tile = { html: string; bg: string; width?: string; pad?: string; photo?: string };
export const row = (...tiles: Tile[]) =>
  `<tr><td style="padding:0">${table(`<tr>${tiles.map((t) => `<td class="tile${t.photo ? " photo" : ""}"${t.photo ? ` background="${esc(t.photo)}"` : ""} width="${t.width ?? `${Math.floor(100 / tiles.length)}%`}" valign="top" style="padding:${t.pad ?? "32px 36px"};background:${t.bg}${t.photo ? ` url('${esc(t.photo)}') center/cover no-repeat` : ""}">${t.html}</td>`).join("")}</tr>`)}</td></tr>`;

export const list = (items: string[], color: string, mark: string) =>
  table(items.map((x) => `<tr><td width="24" valign="top" style="padding:5px 0;font-size:15px;line-height:1.5;font-weight:700;color:${mark}">&#10003;</td><td style="padding:5px 0;font-size:15px;line-height:1.5;color:${color}">${esc(x)}</td></tr>`).join(""));

/** `bleed` runs the design to the edges of the message; otherwise it is a centred card. */
export const page = (title: string, preview: string, rows: string, bleed = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(title)}</title>
<style>
a{color:${C.blue}}
@media (max-width:560px){
.outer{padding:0!important}.shell{border-radius:0!important}
.pad{padding:32px 22px!important}
.col{display:block!important;width:100%!important;padding:0 0 12px!important;box-sizing:border-box}
.tile{display:block!important;width:100%!important;box-sizing:border-box;padding-left:22px!important;padding-right:22px!important}
.half{display:inline-block!important;width:50%!important;box-sizing:border-box}
.photo{height:220px!important}
.big{font-size:38px!important;letter-spacing:-1.4px!important}
.key,.val{display:block!important;width:100%!important;box-sizing:border-box}.key{padding:12px 0 0!important}.val{padding:2px 0 12px!important;border-top:0!important}
.btn,.btn td,.btn a{display:block!important;text-align:center}.btn{margin:0 0 10px!important}.btn tbody,.btn tr{display:block!important}
}
</style></head>
<body style="margin:0;padding:0;background:${bleed ? C.white : C.paper}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preview)}${"&#847;&zwnj;&nbsp;".repeat(60)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${bleed ? C.white : C.paper}"><tr><td class="outer" align="center" style="padding:${bleed ? "0" : "32px 12px"}">
<table role="presentation" class="shell" width="100%" cellpadding="0" cellspacing="0" border="0" style="${bleed ? "" : "max-width:620px;border-radius:26px;overflow:hidden;"}font-family:${FONT};text-align:left">
${rows}
</table></td></tr></table></body></html>`;

const SLOT = /^[A-Za-z]+, ([A-Za-z]+ \d{1,2}, \d{4}), (\d{2}:\d{2})$/;
export type Slot = { day: string; time: string; zone: string; at: Date };

/** Reads the time the booking form sends. Null for anything else, so free text never passes as a date. */
export function readSlot(slot: string, zone: string): Slot | null {
  const m = SLOT.exec(slot);
  if (!m) return null;
  const wall = new Date(`${m[1]} ${m[2]} UTC`);
  if (Number.isNaN(wall.getTime())) return null;
  try {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(wall).map((p) => [p.type, Number(p.value)]));
    const shown = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    return {
      day: wall.toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }),
      time: wall.toLocaleTimeString("en-US", { timeZone: "UTC", hour: "numeric", minute: "2-digit" }),
      zone: zone.split("/").pop()!.replace("Calcutta", "India").replace("Kolkata", "India").replace(/_/g, " "), at: new Date(wall.getTime() - (shown - wall.getTime())),
    };
  } catch { return null; } // not a real time zone
}
