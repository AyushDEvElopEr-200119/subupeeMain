"use client";

import { useEffect, useRef } from "react";
import { MARK_PATH, MARK_STROKE } from "./ui";
import { preloadElapsed } from "./preload";

const REACH = 90; // radius of the ring the pointer opens ("ring" mode)
const BRUSH = 80; // radius the pointer sweeps dots along with it ("fluid" mode)
const SPRING = 0.018; // pull back home per frame ("fluid" mode)
const DAMP = 0.9; // velocity kept per frame ("fluid" mode)

/**
 * A shape drawn as a grid of dots: the Subupee "S" or a line of text. Dots ripple in once.
 * "ring": the pointer pushes dots outward into a ring that follows it.
 * "fluid": moving the pointer sweeps dots along its path like a liquid; they fade while
 *          displaced and spring back home in elastic folds over a couple of seconds.
 * live (fluid only): dots assemble from a scattered swarm, a soft sheen sweeps across every
 *          few seconds, sizes breathe gently, and dots near the pointer swell like a spotlight.
 *          Keeps drawing while on screen.
 * Otherwise draws only while something is moving.
 */
export default function DotField({ shape, step = 7, radius = 2.2, className, introDelay = 0.9, mode = "ring", tracking = 0, live = false, holdUntil = 0, fit = "bleed", gusts = [] }: {
  shape: "mark" | { text: string }; step?: number; radius?: number; className?: string; introDelay?: number;
  mode?: "ring" | "fluid"; tracking?: number; live?: boolean;
  /** Seconds into the preloader before the intro may begin. */
  holdUntil?: number;
  /** "bleed": the mark runs off the right edge (hero). "contain": the whole mark, centred. */
  fit?: "bleed" | "contain";
  /** Fluid only: seconds after the intro starts at which an invisible gust sweeps through the dots. */
  gusts?: number[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const text = typeof shape === "object" ? shape.text : null;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots = new Float32Array(0); // home positions, x/y pairs
    let pos = new Float32Array(0), vel = new Float32Array(0); // fluid mode state
    const fluid = mode === "fluid";
    let last = { x: 0, y: 0, ok: false }; // previous pointer sample, for its velocity
    let w = 0, h = 0, dpr = 1, raf = 0, color = "#0022ff";
    let start = 0; // set when the field first scrolls into view
    let delay = introDelay; // introDelay, plus whatever is left of holdUntil at start
    let visible = false;
    // Fluid mode writes pixels straight into one buffer: thousands of canvas arcs per frame
    // are too slow where the canvas is not GPU accelerated.
    let img: ImageData | null = null, px = new Uint32Array(0), rgb = 0;
    const stamps = new Map<number, { half: number; cov: Uint8Array }>(); // anti-aliased discs by radius
    const alive = fluid && live && !reduce;
    const ptr = { x: -1e4, y: -1e4, sx: -1e4, sy: -1e4, on: 0, target: 0 };

    function build() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      if (!w || !h) return;
      color = getComputedStyle(canvas).color;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const mask = document.createElement("canvas");
      mask.width = Math.ceil(w); mask.height = Math.ceil(h);
      const m = mask.getContext("2d")!;
      if (text) {
        // Fit the word to the full width, sitting on the bottom edge.
        const fam = getComputedStyle(document.body).fontFamily;
        const mm = m as CanvasRenderingContext2D & { letterSpacing?: string };
        m.font = `800 100px ${fam}`;
        mm.letterSpacing = `${tracking * 100}px`;
        // Trailing tracking after the last letter is not part of the word.
        const k = w / (m.measureText(text).width - tracking * 100);
        m.font = `800 ${100 * k}px ${fam}`;
        mm.letterSpacing = `${tracking * 100 * k}px`;
        m.textBaseline = "alphabetic";
        m.fillText(text, 0, h * 0.97);
      } else {
        // The stroked mark spans x 3–36 and y 2.5–37.5 in its own units.
        if (fit === "contain") {
          const s = Math.min(w / 33, h / 35) * 0.94;
          m.setTransform(s, 0, 0, s, (w - 33 * s) / 2 - 3 * s, (h - 35 * s) / 2 - 2.5 * s);
        } else {
          const s = Math.min((w * 1.08) / 33, (h * 0.86) / 35);
          m.setTransform(s, 0, 0, s, w * 0.05 - 3 * s, (h - 35 * s) / 2 - 2.5 * s);
        }
        m.lineWidth = MARK_STROKE;
        m.stroke(new Path2D(MARK_PATH));
      }
      const data = m.getImageData(0, 0, mask.width, mask.height).data;
      const out: number[] = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          if (data[(Math.floor(y) * mask.width + Math.floor(x)) * 4 + 3] > 120) out.push(x, y);
        }
      }
      dots = new Float32Array(out);
      pos = new Float32Array(out);
      vel = new Float32Array(out.length);
      if (fluid) {
        img = ctx.createImageData(canvas.width, canvas.height);
        px = new Uint32Array(img.data.buffer);
        const [cr, cg, cb] = (color.match(/\d+/g) || ["0", "34", "255"]).map(Number);
        rgb = (cb << 16) | (cg << 8) | cr; // little-endian RGBA as one number, alpha added per pixel
      }
      if (alive && !start) {
        // Before the intro: scatter every dot outward from home; springs pull them in.
        for (let i = 0; i < pos.length; i += 2) {
          const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 260;
          pos[i] += Math.cos(a) * d; pos[i + 1] += Math.sin(a) * d;
        }
      }
    }

    function draw(now: number) {
      const t = start ? (now - start) / 1000 : 0;
      ptr.on += (ptr.target - ptr.on) * 0.14;
      ptr.sx += (ptr.x - ptr.sx) * 0.22;
      ptr.sy += (ptr.y - ptr.sy) * 0.22;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      if (fluid) { drawFluid(t); return; }
      ctx.beginPath();
      let animating = !start && !reduce;
      for (let i = 0; i < dots.length; i += 2) {
        let x = dots[i], y = dots[i + 1];
        let r = radius;
        if (!reduce) {
          const p = start ? Math.min(1, Math.max(0, (t - delay - (x / w) * 0.7 - (y / h) * 0.15) / 0.45)) : 0;
          if (p < 1) animating = true;
          r *= p * p * (3 - 2 * p);
          if (ptr.on > 0.01) {
            const dx = x - ptr.sx, dy = y - ptr.sy;
            const d = Math.hypot(dx, dy);
            if (d < REACH) {
              // Push dots out toward the rim, so they pile up into a ring.
              const push = (REACH - d) * 0.9 * ptr.on;
              x += (dx / (d || 1)) * push;
              y += (dy / (d || 1)) * push;
              r *= 1 + 0.25 * ptr.on * (1 - d / REACH);
            }
          }
        }
        if (r > 0.15) {
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      const settling = Math.abs(ptr.target - ptr.on) > 0.01 || Math.hypot(ptr.x - ptr.sx, ptr.y - ptr.sy) > 0.5;
      raf = !reduce && start && (animating || settling) ? requestAnimationFrame(draw) : 0;
    }

    // Fluid: springs pull each dot home; displaced dots are drawn fainter, in three alpha bands.
    // Coverage of a disc of radius rr device pixels, cached in quarter-pixel steps.
    function stamp(rr: number) {
      const key = Math.round(rr * 4);
      let s = stamps.get(key);
      if (!s) {
        const r = key / 4, half = Math.ceil(r + 0.5), size = half * 2 + 1;
        const cov = new Uint8Array(size * size);
        for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
          const c = r + 0.5 - Math.hypot(x - half, y - half);
          cov[y * size + x] = c >= 1 ? 255 : c <= 0 ? 0 : Math.round(c * 255);
        }
        stamps.set(key, s = { half, cov });
      }
      return s;
    }

    function drawFluid(t: number) {
      if (!img) return;
      px.fill(0);
      const W = canvas.width, H = canvas.height;
      if (!reduce && start) blow(t);
      let animating = !start && !reduce;
      let moving = false;
      for (let i = 0; i < dots.length; i += 2) {
        let r = radius;
        if (!reduce) {
          const hx = dots[i], hy = dots[i + 1];
          const p = start ? Math.min(1, Math.max(0, (t - delay - (hx / w) * 0.7 - (hy / h) * 0.15) / 0.45)) : 0;
          if (p < 1) animating = true;
          r *= p * p * (3 - 2 * p);
          if (alive) {
            // A sheen travelling diagonally every ~6s, over a slow breathing wave.
            const u = (hx / w) * 0.7 + (hy / h) * 0.3;
            const sweep = ((t * 0.17) % 1.5) - 0.25;
            const g = Math.exp(-(((u - sweep) / 0.07) ** 2));
            r *= 0.86 + 0.14 * Math.sin(t * 1.3 - hx * 0.012 - hy * 0.007) + 0.5 * g;
            if (ptr.on > 0.01) {
              const dx = pos[i] - ptr.sx, dy = pos[i + 1] - ptr.sy;
              const d2 = dx * dx + dy * dy;
              if (d2 < 22500) { const k = 1 - Math.sqrt(d2) / 150; r *= 1 + 0.7 * ptr.on * k * k; }
            }
          }
          let vx = vel[i], vy = vel[i + 1];
          if ((!alive || p > 0) && (vx || vy || pos[i] !== hx || pos[i + 1] !== hy)) {
            vx = (vx + (hx - pos[i]) * SPRING) * DAMP;
            vy = (vy + (hy - pos[i + 1]) * SPRING) * DAMP;
            pos[i] += vx; pos[i + 1] += vy;
            if (Math.abs(vx) + Math.abs(vy) < 0.01 && Math.abs(hx - pos[i]) + Math.abs(hy - pos[i + 1]) < 0.05) {
              pos[i] = hx; pos[i + 1] = hy; vx = vy = 0;
            } else moving = true;
            vel[i] = vx; vel[i + 1] = vy;
          }
        }
        if (r <= 0.15) continue;
        const off = Math.abs(pos[i] - dots[i]) + Math.abs(pos[i + 1] - dots[i + 1]);
        // Displaced dots are drawn fainter, in three alpha steps.
        const a = off < 6 ? 1 : off < 30 ? 0.55 : 0.28;
        const { half, cov } = stamp(r * dpr);
        const cx = Math.round(pos[i] * dpr), cy = Math.round(pos[i + 1] * dpr), size = half * 2 + 1;
        for (let y = 0; y < size; y++) {
          const py = cy - half + y;
          if (py < 0 || py >= H) continue;
          const row = py * W, crow = y * size;
          for (let x = 0; x < size; x++) {
            const c = cov[crow + x];
            if (!c) continue;
            const pxx = cx - half + x;
            if (pxx < 0 || pxx >= W) continue;
            const al = a === 1 ? c : (c * a) | 0;
            if (al > px[row + pxx] >>> 24) px[row + pxx] = ((al << 24) | rgb) >>> 0;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      const gustsLeft = gusts.some((g) => t < g + delay + GUST_S);
      raf = !reduce && start && (animating || moving || gustsLeft || (alive && visible)) ? requestAnimationFrame(draw) : 0;
    }

    // Gusts: an invisible pointer crosses the field along a gentle wave, alternating direction.
    const GUST_S = 1.1, GUST_Y = [0.3, 0.64, 0.46, 0.22, 0.76];
    const gustPrev: ({ x: number; y: number } | null)[] = gusts.map(() => null);
    function gustAt(k: number, q: number) {
      const dir = k % 2 ? -1 : 1;
      const x = w * (0.5 + dir * (q * 1.3 - 0.65));
      const y = h * (GUST_Y[k % GUST_Y.length] + Math.sin(q * Math.PI * 2) * 0.07);
      return { x, y };
    }
    function blow(t: number) {
      let active = false;
      gusts.forEach((g0, k) => {
        const g = g0 + delay, q = (t - g) / GUST_S;
        if (q < 0 || q > 1) { gustPrev[k] = null; return; }
        active = true;
        const p = gustAt(k, q), prev = gustPrev[k];
        if (prev) push(p.x, p.y, p.x - prev.x, p.y - prev.y, 1.1);
        gustPrev[k] = p;
      });
      return active;
    }

    // Fluid: dots near the pointer pick up its velocity (stronger near the centre) plus a light outward nudge.
    function sweep(x: number, y: number) {
      if (!last.ok) { last = { x, y, ok: true }; return; }
      const mx = x - last.x, my = y - last.y;
      last = { x, y, ok: true };
      push(x, y, mx, my, 0.42);
    }

    // Dots within BRUSH of (x, y) pick up the motion (mx, my), scaled by gain.
    function push(x: number, y: number, mx: number, my: number, gain: number) {
      const speed = Math.hypot(mx, my);
      if (speed < 0.5) return;
      const cap = Math.min(1, 60 / speed); // very fast flicks do not throw dots off screen
      for (let i = 0; i < dots.length; i += 2) {
        const dx = pos[i] - x, dy = pos[i + 1] - y;
        if (dx > BRUSH || dx < -BRUSH || dy > BRUSH || dy < -BRUSH) continue;
        const d = Math.hypot(dx, dy);
        if (d >= BRUSH) continue;
        const f = (1 - d / BRUSH) ** 2;
        vel[i] += (mx * gain * cap + (dx / (d || 1)) * 0.6) * f;
        vel[i + 1] += (my * gain * cap + (dy / (d || 1)) * 0.6) * f;
      }
    }

    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top;
      const inside = ptr.x > 0 && ptr.y > 0 && ptr.x < r.width && ptr.y < r.height;
      if (fluid) {
        if (alive) {
          if (inside && ptr.target === 0 && ptr.on < 0.05) { ptr.sx = ptr.x; ptr.sy = ptr.y; }
          ptr.target = inside ? 1 : 0;
        }
        if (inside && start) { sweep(ptr.x, ptr.y); kick(); } else last.ok = false;
        return;
      }
      if (inside && ptr.target === 0 && ptr.on < 0.05) { ptr.sx = ptr.x; ptr.sy = ptr.y; }
      ptr.target = inside ? 1 : 0;
      if (inside || ptr.on > 0.01) kick();
    };
    const leave = () => { ptr.target = 0; kick(); };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !start) { start = performance.now(); canvas.dataset.ready = ""; delay = introDelay + Math.max(0, holdUntil - (holdUntil ? preloadElapsed() : 0)); }
      if (visible) kick();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { build(); cancelAnimationFrame(raf); raf = 0; draw(performance.now()); });
    ro.observe(canvas);
    if (!reduce && matchMedia("(hover: hover)").matches) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [text, step, radius, introDelay, mode, tracking, live, holdUntil, fit, gusts.join()]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
