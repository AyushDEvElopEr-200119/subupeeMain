import { createWriteStream, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import PDFDocument from "pdfkit";

/** Shared page setup for the PDFs in /public: A4, Inter, the site's colours, and a guard against overflow. */
export const C = { ink: "#111111", dim: "#5c5c5c", line: "#dedede", paper: "#f5f5f5", white: "#ffffff", accent: "#0022ff", tint: "#eceffe", onDark: "#b9b9b9" };
export const W = 595.28, H = 841.89, M = 46, INNER = W - M * 2;
const resolve = createRequire(path.resolve("package.json")).resolve;

type TextOptions = { size?: number; font?: "regular" | "medium" | "semibold" | "bold"; color?: string; width?: number; lead?: number; track?: number; link?: string; align?: "left" | "center" | "right"; max?: number };

export function createPdf(file: string, info: { Title: string; Subject: string }, pages: number) {
  const doc = new PDFDocument({ size: "A4", margin: 0, autoFirstPage: false, info: { ...info, Author: "Subupee Infotech" }, lang: "en", displayTitle: true });
  const out = path.resolve("public", file);
  mkdirSync(path.dirname(out), { recursive: true });
  const stream = doc.pipe(createWriteStream(out));
  for (const [name, weight] of [["regular", 400], ["medium", 500], ["semibold", 600], ["bold", 700]] as const) {
    doc.registerFont(name, resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
  }
  let page = 0;

  /** Draws text and returns the y just below it. Throws when it would pass `max` (default: above the page footer). */
  function text(value: string, x: number, y: number, o: TextOptions = {}) {
    const { size = 10, font = "regular", color = C.ink, width = W - M - x, lead = 0.32, track = -0.02, link, align, max = H - 58 } = o;
    doc.font(font).fontSize(size).fillColor(color);
    const options = { width, lineGap: size * (lead - 0.21), characterSpacing: size * track, align, link };
    const bottom = y + doc.heightOfString(value, options);
    if (bottom > max + 0.5) throw new Error(`Page ${page}: "${value.slice(0, 40)}…" ends at ${bottom.toFixed(0)}, past ${max.toFixed(0)}`);
    if (Math.max(...value.split(/\s+/).map((w) => doc.widthOfString(w, { characterSpacing: size * track }))) > width) throw new Error(`Page ${page}: a word in "${value.slice(0, 40)}" is wider than its column`);
    doc.text(value, x, y, options);
    return bottom;
  }
  const measure = (value: string, width: number, size: number, font: NonNullable<TextOptions["font"]> = "regular", lead = 0.32) =>
    doc.font(font).fontSize(size).heightOfString(value, { width, lineGap: size * (lead - 0.21), characterSpacing: size * -0.02 });

  const box = (x: number, y: number, w: number, h: number, fill: string, r = 14) => { doc.roundedRect(x, y, w, h, r).fill(fill); };
  const rule = (x: number, y: number, w: number, color = C.line) => { doc.moveTo(x, y).lineTo(x + w, y).lineWidth(0.7).strokeColor(color).stroke(); };

  /** The Subupee "S" stroke: 9 units wide on a 40-unit grid (same path as MARK_PATH in ui.tsx). */
  const mark = (x: number, y: number, size: number, color: string) => {
    doc.save().translate(x, y).scale(size / 40).path("M36 7H15a7.5 7.5 0 0 0 0 15h10a5.5 5.5 0 0 1 0 11H4").lineWidth(9).strokeColor(color).stroke().restore();
  };
  /** The same "S" printed as a halftone, like the hero of the site. */
  const halftone = (x: number, y: number, size: number, step: number, color: string) => {
    const k = 40 / size, seg = (px: number, py: number, x1: number, x2: number, yy: number) => Math.hypot(px - Math.min(Math.max(px, x1), x2), py - yy);
    for (let j = 0; j < size; j += step) for (let i = 0; i < size; i += step) {
      const u = i * k, v = j * k;
      const inside = (u <= 36 && u >= 4 && Math.min(seg(u, v, 15, 36, 7), seg(u, v, 15, 25, 22), seg(u, v, 4, 25, 33)) < 4.5 && u >= 4)
        || (u < 15 && Math.abs(Math.hypot(u - 15, v - 14.5) - 7.5) < 4.5) || (u > 25 && Math.abs(Math.hypot(u - 25, v - 27.5) - 5.5) < 4.5);
      if (inside) doc.circle(x + i, y + j, step * (0.2 + 0.24 * (i / size))).fill(color);
    }
  };

  function addPage(background: string = C.white) {
    doc.addPage(); page++;
    doc.rect(0, 0, W, H).fill(background);
    const dark = background !== C.white;
    text(`Page ${page} of ${pages}`, W - M - 100, H - 36, { size: 8, font: "medium", color: dark ? C.onDark : C.dim, width: 100, align: "right", max: H });
  }

  async function save() {
    if (page !== pages) throw new Error(`Expected ${pages} pages, made ${page}`);
    doc.end();
    await new Promise<void>((done, fail) => stream.on("finish", () => done()).on("error", fail));
    console.log(`public/${file}: ${pages} pages`);
  }
  return { doc, text, measure, box, rule, mark, halftone, addPage, save };
}
