/** A very small PDF writer: Helvetica text, filled boxes and lines on A4 pages. No dependencies. */
export const A4 = { w: 595, h: 842 };

// Helvetica advance widths for characters 32–126, in thousandths of the font size.
const W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
// Typographic characters mapped to their WinAnsi codes.
const WIN: Record<string, number> = { "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97, "·": 0xb7, "→": 0x96 };

const width = (s: string, size: number, bold: boolean) => [...s].reduce((n, c) => n + (W[c.charCodeAt(0) - 32] ?? 556), 0) / 1000 * size * (bold ? 1.07 : 1);
const escape = (s: string) => [...s].map((c) => {
  const code = WIN[c] ?? c.charCodeAt(0);
  if (code > 255) return "?";
  return /[\\()]/.test(c) ? `\\${c}` : code > 126 ? `\\${code.toString(8).padStart(3, "0")}` : c;
}).join("");
const rgb = (hex: string) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)).join(" ");

export class Pdf {
  private pages: string[][] = [];
  page() { this.pages.push([]); return this; }
  private op(s: string) { this.pages[this.pages.length - 1].push(s); }
  rect(x: number, y: number, w: number, h: number, color: string) { this.op(`${rgb(color)} rg ${x} ${A4.h - y - h} ${w} ${h} re f`); }

  /** Draws wrapped text with its first baseline at `y`; returns the y just below the last line. */
  text(s: string, x: number, y: number, o: { size?: number; bold?: boolean; color?: string; max?: number; lead?: number } = {}) {
    const { size = 10, bold = false, color = "#111111", max = A4.w - x - 48, lead = size * 1.4 } = o;
    const lines: string[] = [];
    let line = "";
    for (const word of s.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (line && width(next, size, bold) > max) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
    lines.forEach((l, i) => this.op(`BT /${bold ? "B" : "R"} ${size} Tf ${rgb(color)} rg ${x} ${(A4.h - y - i * lead).toFixed(1)} Td (${escape(l)}) Tj ET`));
    return y + lines.length * lead;
  }

  build(title: string) {
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R /Lang (en) >>",
      `<< /Type /Pages /Count ${this.pages.length} /Kids [${this.pages.map((_, i) => `${6 + i * 2} 0 R`).join(" ")}] >>`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
      `<< /Title (${escape(title)}) >>`,
    ];
    this.pages.forEach((ops, i) => {
      const body = ops.join("\n");
      objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.w} ${A4.h}] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents ${7 + i * 2} 0 R >>`);
      objs.push(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    });
    let out = "%PDF-1.4\n";
    const at = objs.map((o, i) => { const pos = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return pos; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((p) => `${String(p).padStart(10, "0")} 00000 n \n`).join("")}`;
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return out; // ASCII only, so string offsets equal byte offsets
  }
}
