"use client";

import { useEffect, useRef } from "react";
import { band } from "@/data/siteData";

/**
 * Two rows of giant words drifting in opposite directions. Scrolling speeds them up,
 * flips their direction to follow the scroll, and leans them into the motion.
 */
export default function VelocityBand() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!;
    const tracks = [...el.querySelectorAll<HTMLElement>(".vband-track")];
    let widths: number[] = [];
    const measure = () => { widths = tracks.map((t) => t.scrollWidth / 2); };
    measure();

    let raf = 0, visible = false, last = window.scrollY, then = performance.now();
    let x = 0, vel = 0, skew = 0, dir = 1;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000) || 0.016;
      then = now;
      const dy = window.scrollY - last;
      last = window.scrollY;
      vel += (dy / dt - vel) * 0.12; // smoothed scroll speed, px/s
      if (Math.abs(vel) > 40) dir = vel > 0 ? 1 : -1;
      x += (70 + Math.min(Math.abs(vel), 4000) * 0.3) * dt * dir;
      skew += (Math.max(-10, Math.min(10, -vel / 160)) - skew) * 0.1;
      tracks.forEach((t, i) => {
        const w = widths[i] || 1;
        const shift = i % 2 ? -x : x;
        const pos = ((shift % w) + w) % w;
        t.style.transform = `translate3d(${-pos}px,0,0) skewX(${i % 2 ? -skew : skew}deg)`;
      });
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { then = performance.now(); last = window.scrollY; raf = requestAnimationFrame(tick); }
    });
    io.observe(el);
    window.addEventListener("resize", measure);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("resize", measure); };
  }, []);

  return (
    <div ref={root} className="vband dark" aria-hidden="true">
      {[0, 1].map((row) => (
        <div key={row} className={`vband-row vband-row-${row}`}>
          <div className="vband-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="vband-copy">
                {[...band, ...band].map((w, i) => (
                  <span key={i} className="vband-word">{w}<i className="vband-star" /></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
