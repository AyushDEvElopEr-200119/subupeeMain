"use client";

import { useEffect, useRef } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Steps on a rail: a thin line fills with blue as the section scrolls through the
 * viewport, and each step's dot lights up once the fill reaches it. The line runs
 * across the top of the cards, or down their left edge when they stack on phones.
 */
export default function ProcessRail({ items }: { items: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const line = root.querySelector<HTMLElement>(".prail-line")!;
    const steps = [...root.querySelectorAll<HTMLElement>(".prail-step")];
    const dots = steps.map((s) => s.querySelector<HTMLElement>(".prail-dot")!);
    let raf = 0, stops: number[] = [], vertical = false, shown = -1;

    // Where each dot sits along the line, as a fraction of its length.
    const measure = () => {
      const l = line.getBoundingClientRect();
      vertical = l.height > l.width;
      stops = dots.map((d) => {
        const r = d.getBoundingClientRect();
        return vertical ? (r.top + r.height / 2 - l.top) / l.height : (r.left + r.width / 2 - l.left) / l.width;
      });
    };

    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const r = root.getBoundingClientRect();
      // Starts when the rail is low in the viewport and completes as it nears the top.
      const from = vh * 0.85, span = vertical ? Math.max(r.height, vh * 0.75) : vh * 0.6;
      const p = Math.min(1, Math.max(0, (from - r.top) / span));
      if (Math.abs(p - shown) < 0.001) return;
      shown = p;
      root.style.setProperty("--progress", p.toFixed(3));
      steps.forEach((s, i) => { s.toggleAttribute("data-passed", p >= stops[i] - 0.005); });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };

    const ro = new ResizeObserver(() => { measure(); shown = -1; queue(); });
    ro.observe(root);
    addEventListener("scroll", queue, { passive: true });
    measure(); update();
    return () => { ro.disconnect(); removeEventListener("scroll", queue); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className="prail">
      <div className="prail-line" aria-hidden="true" />
      <ol className="prail-steps">
        {items.map((s, i) => (
          <li key={s.title} className="prail-step" data-card style={{ "--d": i } as React.CSSProperties}>
            <div className="prail-top"><span>Step {pad(i + 1)}</span><span className="prail-dot" /></div>
            <h3>{s.title}</h3>
            <p className="dim">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
