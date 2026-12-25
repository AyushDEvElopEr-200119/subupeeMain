import Link from "next/link";

/** The Subupee "S": one thick stroke, so it can be drawn, masked or sampled. */
export const MARK_PATH = "M36 7H15a7.5 7.5 0 0 0 0 15h10a5.5 5.5 0 0 1 0 11H4";
export const MARK_STROKE = 9;

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d={MARK_PATH} fill="none" stroke="currentColor" strokeWidth={MARK_STROKE} />
    </svg>
  );
}

export function Arrow({ up, left }: { up?: boolean; left?: boolean }) {
  const r = up ? -90 : left ? 180 : 0;
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true" style={r ? { rotate: `${r}deg` } : undefined}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function CtaCopy({ children, sub }: { children: string; sub?: string }) {
  return (
    <span className="cta-copy">
      <span className="cta-label">{children}</span>
      {sub && <small>{sub}</small>}
    </span>
  );
}

/**
 * Pill button. On hover the arrow disc grows to fill the whole pill (a clipped,
 * colour-inverted copy of the label) and the arrow slides out and back in.
 */
export function CtaButton({ href, children, sub, tone = "blue", small }: {
  href: string; children: string; sub?: string; tone?: "blue" | "white" | "dark" | "graphite"; small?: boolean;
}) {
  return (
    <Link href={href} className={`cta cta-${tone} ${small ? "cta-sm" : ""}`}>
      <CtaCopy sub={sub}>{children}</CtaCopy>
      <span className="cta-reveal" aria-hidden="true"><CtaCopy sub={sub}>{children}</CtaCopy></span>
      <span className="cta-chip" aria-hidden="true"><Arrow /></span>
    </Link>
  );
}

/** Line art for the four services, in the order of `services`; drawn in with stroke-dashoffset. */
export const SERVICE_ART = [
  "M8 22 32 10l24 12-24 12z M8 34l24 12 24-12 M8 46l24 12 24-12",
  "M6 10h52v38H6z M6 20h52 M30 28l16 7-7 2-2 7z",
  "M22 6v12 M42 6v12 M14 18h36v10a18 18 0 0 1-36 0z M32 46v12",
  "M4 14h56v36H4z M4 25h56 M12 40h14 M44 40h8",
];

export function ServiceArt({ i, className = "card-art" }: { i: number; className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" aria-hidden="true"><path d={SERVICE_ART[i % SERVICE_ART.length]} pathLength="1" /></svg>;
}
