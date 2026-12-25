"use client";

import { useEffect, useRef } from "react";
import { scrollPage } from "@/lib/scroller";

/**
 * Page scrollbar for mouse users: a dotted track with a blue thumb. Drag it, or click the track to
 * travel there. Touch screens keep their own, and the wheel and keyboard scroll the page natively.
 */
export default function ScrollBar() {
  const bar = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = bar.current!, t = thumb.current!, root = document.documentElement;
    let size = 0, grab = 0, idle = 0;
    const max = () => root.scrollHeight - innerHeight;
    const draw = () => {
      const room = track.clientHeight;
      size = Math.max(52, (innerHeight / root.scrollHeight) * room);
      track.classList.toggle("is-off", max() < 2);
      t.style.height = `${size}px`;
      t.style.transform = `translateY(${(scrollY / Math.max(1, max())) * (room - size)}px)`;
    };
    const onScroll = () => {
      draw();
      track.classList.add("is-moving");
      clearTimeout(idle);
      idle = window.setTimeout(() => track.classList.remove("is-moving"), 700);
    };
    const go = (y: number, smooth: boolean) => scrollPage(((y - track.getBoundingClientRect().top - grab) / (track.clientHeight - size)) * max(), smooth);
    const down = (e: PointerEvent) => {
      if (e.button) return;
      e.preventDefault();
      const box = t.getBoundingClientRect();
      const onThumb = e.clientY >= box.top && e.clientY <= box.bottom;
      grab = onThumb ? e.clientY - box.top : size / 2;
      if (!onThumb) return go(e.clientY, true);
      track.setPointerCapture(e.pointerId);
      track.classList.add("is-drag");
    };
    const move = (e: PointerEvent) => { if (track.classList.contains("is-drag")) go(e.clientY, false); };
    const up = () => track.classList.remove("is-drag");

    const ro = new ResizeObserver(draw); // the page grows and shrinks as panels open
    ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", draw);
    track.addEventListener("pointerdown", down);
    track.addEventListener("pointermove", move);
    track.addEventListener("lostpointercapture", up);
    return () => {
      clearTimeout(idle);
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", draw);
      track.removeEventListener("pointerdown", down);
      track.removeEventListener("pointermove", move);
      track.removeEventListener("lostpointercapture", up);
    };
  }, []);

  return <div ref={bar} className="sb" aria-hidden="true"><span ref={thumb} /></div>;
}
