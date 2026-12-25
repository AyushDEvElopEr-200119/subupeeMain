"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/data/siteData";

const pad = (n: number) => String(n).padStart(2, "0");
const ANGLE = 22; // degrees between numbers on the dial

// One line icon per step, drawn in a 100x100 box and sampled into particles.
const ICONS = [
  "M14 24h72v42H46L30 80V66H14z M32 40h36 M32 52h22", // a chat bubble: the call
  "M28 10h32l14 14v66H28z M60 10v14h14 M38 44h26 M38 56h26 M38 68h16", // a document: scope and quote
  "M18 82l8-24 42-42 16 16-42 42z M60 24l16 16 M26 58l16 16", // a pen: design
  "M38 26L14 50l24 24 M62 26l24 24-24 24 M57 18L43 82", // brackets: build
  "M50 8c15 12 20 32 15 54H35C30 40 35 20 50 8z M35 62L22 76l15 2 M65 62l13 14-15 2 M44 80v12 M56 80v12 M50 30a6 6 0 1 0 .01 0", // a rocket: launch
];
const COUNT = 1500;

function sample(path: string, size: number): Float32Array {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.scale(size / 100, size / 100);
  g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
  g.stroke(new Path2D(path));
  const d = g.getImageData(0, 0, size, size).data;
  const pts: number[] = [];
  for (let y = 0; y < size; y += 2) for (let x = 0; x < size; x += 2) if (d[(y * size + x) * 4 + 3] > 100) pts.push(x / size, y / size);
  // Spread COUNT particles over the shape's points.
  const out = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    const k = Math.floor(Math.random() * (pts.length / 2)) * 2;
    out[i * 2] = pts[k] + (Math.random() - 0.5) * 0.012;
    out[i * 2 + 1] = pts[k + 1] + (Math.random() - 0.5) * 0.012;
  }
  return out;
}

/** Pinned section: scrolling turns the dial, focuses one step and re-forms the particle icon. */
export default function ProcessDial() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [f, setF] = useState(0); // continuous position, 0 … steps-1
  const active = Math.round(f);
  const activeRef = useRef(0);
  activeRef.current = active;

  useEffect(() => {
    const el = section.current!;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const run = el.offsetHeight - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
      setF(p * (steps.length - 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Particles drift toward the active icon, with a little life of their own.
  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = ICONS.map((p) => sample(p, 200));
    const pos = new Float32Array(COUNT * 2).map(() => Math.random());
    const vel = new Float32Array(COUNT * 2);
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false, shown = -1;
    const color = getComputedStyle(cv).color;

    const size = () => {
      w = cv.clientWidth; h = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = h * dpr;
    };
    const frame = (now: number) => {
      const target = shapes[activeRef.current];
      if (shown !== activeRef.current) {
        // A small burst when the icon changes, so the particles visibly scatter first.
        for (let i = 0; i < vel.length; i++) vel[i] += (Math.random() - 0.5) * 0.02;
        shown = activeRef.current;
      }
      const t = now / 1000;
      const s = Math.min(w, h) * 0.78, ox = (w - s) / 2, oy = (h - s) / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (let i = 0; i < COUNT; i++) {
        const ix = i * 2, iy = ix + 1;
        const tx = target[ix] + Math.sin(t * 1.3 + i) * 0.003, ty = target[iy] + Math.cos(t * 1.1 + i * 1.7) * 0.003;
        vel[ix] = (vel[ix] + (tx - pos[ix]) * 0.012) * 0.86;
        vel[iy] = (vel[iy] + (ty - pos[iy]) * 0.012) * 0.86;
        pos[ix] += vel[ix]; pos[iy] += vel[iy];
        if (reduce) { pos[ix] = target[ix]; pos[iy] = target[iy]; }
        ctx.globalAlpha = 0.55 + (i % 5) * 0.09;
        ctx.fillRect(ox + pos[ix] * s, oy + pos[iy] * s, 1.8, 1.8);
      }
      raf = visible && !reduce ? requestAnimationFrame(frame) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    const ro = new ResizeObserver(() => { size(); if (!raf) frame(performance.now()); });
    ro.observe(cv);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="process" ref={section} className="pdial dark" style={{ height: `${steps.length * 80 + 60}vh` }}>
      <div className="pdial-pin">
        <div className="pdial-head wrap">
          <p className="kicker is-in">How it works</p>
          <h2 className="pdial-title">From first call <span className="dim">to launch.</span></h2>
          <span className="counter"><b>{pad(active + 1)}</b> / {pad(steps.length)}</span>
        </div>

        <div className="pdial-dial" aria-hidden="true">
          <svg viewBox="-500 -500 1000 1000"><circle r="470" /></svg>
          <div className="pdial-ring" style={{ transform: `rotate(${-f * ANGLE}deg)` }}>
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <span key={s.title} className={`pdial-num ${on ? "is-on" : ""}`} style={{ transform: `rotate(${i * ANGLE}deg) translateX(calc(var(--dial-r) * 0.94))` }}>
                  <i /><span>{pad(i + 1)}</span>
                </span>
              );
            })}
          </div>
        </div>

        <ol className="pdial-steps" style={{ transform: `translateY(calc(${-f} * var(--step-h)))` }}>
          {steps.map((s, i) => {
            const d = Math.min(1, Math.abs(i - f));
            return (
              <li key={s.title} className="pdial-step" aria-current={i === active ? "step" : undefined} style={{ filter: `blur(${d * 7}px)`, opacity: 1 - d * 0.62 }}>
                <p className="kicker kicker-accent">Step {pad(i + 1)}</p>
                <h3>{s.title}</h3>
                <p className="dim">{s.text}</p>
                <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            );
          })}
        </ol>

        <canvas ref={canvas} className="pdial-particles" aria-hidden="true" />
      </div>
    </section>
  );
}
