"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { builds } from "@/content";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Pinned section: scrolling down slides the row of cards sideways.
 * Each photo drifts inside its frame and cards ease up as they reach the centre.
 * Below 900px it is a plain vertical list.
 */
export default function BuildRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = section.current!, tr = track.current!, br = bar.current!;
    const cards = [...tr.querySelectorAll<HTMLElement>(".rail-card")];
    const media = cards.map((c) => c.querySelector<HTMLElement>(".rail-media")!);
    const small = matchMedia("(max-width: 900px)");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let travel = 0, centres: number[] = [], raf = 0, current = -1;

    const measure = () => {
      if (small.matches) {
        el.style.height = "";
        tr.style.transform = "";
        cards.forEach((c, i) => { c.style.transform = ""; media[i].style.transform = ""; });
        return;
      }
      travel = Math.max(0, tr.scrollWidth - window.innerWidth);
      el.style.height = `${travel + window.innerHeight}px`;
      centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      update();
    };
    const update = () => {
      raf = 0;
      if (small.matches) return;
      const top = -el.getBoundingClientRect().top;
      const p = travel ? Math.min(1, Math.max(0, top / travel)) : 0;
      const x = p * travel;
      tr.style.transform = `translate3d(${-x}px,0,0)`;
      br.style.transform = `scaleX(${p})`;
      const vw = window.innerWidth;
      let best = 0, bestD = Infinity;
      centres.forEach((c, i) => {
        const off = (c - x - vw / 2) / vw; // -0.5 … 0.5 while on screen
        if (Math.abs(off) < bestD) { bestD = Math.abs(off); best = i; }
        if (still.matches) return;
        const lift = Math.max(0, 1 - Math.abs(off) * 1.6);
        cards[i].style.transform = `translate3d(0, ${(1 - lift) * 36}px, 0) rotate(${off * 3}deg)`;
        media[i].style.transform = `translate3d(${off * -14}%, 0, 0) scale(1.25)`;
      });
      if (best !== current) { current = best; setActive(best); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section id="build" ref={section} className="rail">
      <div className="rail-pin">
        <div className="rail-head wrap">
          <p className="kicker is-in">What we build</p>
          <span key={active} className="counter caption-in"><b>{pad(active + 1)}</b> / {pad(builds.length)}</span>
        </div>
        <div ref={track} className="rail-track">
          <div className="rail-intro">
            <h2 className="title" data-split>What we build. <span className="dim">Products people use every day.</span></h2>
            <p className="head-text dim" data-reveal>Each one is a kind of product we have already shipped for a client. Keep scrolling to see them.</p>
          </div>
          {builds.map((b, i) => (
            <article key={b.title} className="rail-card">
              <div className="rail-frame">
                <div className="rail-media"><Image src={b.image} alt={b.alt} fill sizes="(max-width: 900px) 90vw, 520px" /></div>
                <span className="rail-num">{pad(i + 1)}</span>
              </div>
              <h3>{b.title}</h3>
              <p className="dim">{b.text}</p>
              <ul className="tags">{b.examples.map((e) => <li key={e}>{e}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="rail-bar wrap" aria-hidden="true"><span ref={bar} /></div>
      </div>
    </section>
  );
}
