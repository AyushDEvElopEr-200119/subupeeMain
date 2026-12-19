"use client";

import { useEffect, useRef } from "react";

const CELL = 3; // size of one dither pixel, in CSS pixels
// 4x4 ordered-dither thresholds, so the edge breaks up into a crisp pixel pattern.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/**
 * A slowly rolling, dithered edge between a light and a dark section.
 * `dark="bottom"` fills the lower part with the dark colour, `"top"` the upper part.
 */
export default function Seam({ dark }: { dark: "top" | "bottom" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, img: ImageData | null = null, raf = 0, visible = false, last = 0;
    const seed = Math.random() * 100;
    const rgb = [20, 20, 20];

    const size = () => {
      cols = Math.ceil(canvas.clientWidth / CELL);
      rows = Math.ceil(canvas.clientHeight / CELL);
      // Mid page change the canvas can be detached and measure zero; wait for a real size.
      if (cols < 1 || rows < 1) { img = null; return; }
      canvas.width = cols; canvas.height = rows;
      img = ctx.createImageData(cols, rows);
      paint(performance.now());
    };

    function paint(now: number) {
      if (!img) return;
      const t = reduce ? 0 : now / 1000;
      const d = img.data;
      for (let x = 0; x < cols; x++) {
        const u = x / cols;
        // A soft wave for the contour, and the width of the dithered band around it.
        const edge = 0.5 + Math.sin(u * 7 + t * 0.45 + seed) * 0.12 + Math.sin(u * 17 - t * 0.3 + seed * 2) * 0.06 + Math.sin(u * 41 + t * 0.8) * 0.02;
        const band = 0.28 + Math.sin(u * 5 - t * 0.2) * 0.06;
        for (let y = 0; y < rows; y++) {
          let v = y / rows;
          if (dark === "top") v = 1 - v;
          const density = Math.min(1, Math.max(0, (v - edge) / band + 0.5));
          const on = density > BAYER[(y & 3) * 4 + (x & 3)];
          const i = (y * cols + x) * 4;
          d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2]; d[i + 3] = on ? 255 : 0;
        }
      }
      ctx.putImageData(img, 0, 0);
    }

    const loop = (now: number) => {
      if (now - last > 50) { paint(now); last = now; } // ~20fps is plenty for a slow roll
      raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); };
  }, [dark]);

  return <canvas ref={ref} className={`seam seam-${dark}`} aria-hidden="true" />;
}
