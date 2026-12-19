"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content";
import { Arrow, CtaButton } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Selected work as a big list of project names. With a mouse, hovering a row shows
 * its photo floating beside the cursor; the photo leans with the pointer's speed.
 * Rows slide in one after another as the list scrolls into view.
 */
export default function WorkList() {
  const list = useRef<HTMLUListElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  // Reveal rows as they enter the viewport.
  useEffect(() => {
    const rows = [...list.current!.querySelectorAll<HTMLElement>(".wl-row")];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.in = "";
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  // The preview trails the pointer and tilts with its horizontal speed.
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const ul = list.current!, pv = preview.current!;
    let x = 0, y = 0, cx = 0, cy = 0, rot = 0, raf = 0;
    const tick = () => {
      const dx = x - cx;
      cx += dx * 0.14;
      cy += (y - cy) * 0.14;
      rot += (Math.max(-14, Math.min(14, dx * 0.08)) - rot) * 0.12;
      pv.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${rot}deg)`;
      raf = Math.abs(dx) + Math.abs(y - cy) + Math.abs(rot) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const enter = (e: PointerEvent) => { cx = x = e.clientX; cy = y = e.clientY; };
    ul.addEventListener("pointerenter", enter);
    window.addEventListener("pointermove", move, { passive: true });
    return () => { ul.removeEventListener("pointerenter", enter); window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="work" className="section wrap worklist">
      <div className="wl-head">
        <div>
          <p className="kicker">Selected work</p>
          <h2 className="title" data-split>Real products. <span className="dim">Real clients.</span></h2>
        </div>
        <p className="head-text dim" data-reveal>{projects.length} products designed and built by our team, from booking platforms to company websites.</p>
      </div>

      <ul ref={list} className={`wl-list ${active >= 0 ? "has-active" : ""}`} onPointerLeave={() => setActive(-1)}>
        {projects.map((p, i) => (
          <li key={p.name} className={`wl-row ${active === i ? "is-active" : ""}`} style={{ "--i": i } as React.CSSProperties} onPointerEnter={() => setActive(i)}>
            <span className="wl-num">{pad(i + 1)}</span>
            <h3 className="wl-name"><span>{p.name}</span></h3>
            <span className="wl-kind">{p.kind}</span>
            <span className="wl-thumb"><Image src={p.image} alt="" fill sizes="96px" /></span>
            <span className="wl-arrow" aria-hidden="true"><Arrow /></span>
          </li>
        ))}
      </ul>

      <div className="wl-foot" data-reveal>
        <p className="dim">Have something similar in mind?</p>
        <CtaButton href="#contact" tone="blue">Start a similar project</CtaButton>
      </div>

      <div ref={preview} className={`wl-preview ${active >= 0 ? "is-on" : ""}`} aria-hidden="true">
        <div className="wl-preview-inner">
          {projects.map((p, i) => (
            <div key={p.name} className={`wl-shot ${active === i ? "is-on" : ""}`}>
              <Image src={p.image} alt="" fill sizes="360px" />
            </div>
          ))}
          <span className="wl-preview-label">{active >= 0 ? projects[active].kind : ""}</span>
        </div>
      </div>
    </section>
  );
}
