"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { scroller } from "@/lib/scroller";
import { SCROLL_EVENT } from "@/lib/actions";
import { PRELOAD_S, preloadElapsed } from "./preload";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);
// The same curve the CSS uses as --ease-out, so scripted and CSS motion feel alike.
CustomEase.create("site-out", "0.22,1,0.36,1");

/**
 * Page-wide motion, driven by data attributes so sections stay server-rendered:
 * data-split    lines rise out of a mask         data-reveal  fade and rise
 * data-letters  characters rise one by one       data-drift   letters drift apart on scroll
 * The `.is-in` class (cards, kickers, plans) is added by an observer, so it also works with reduced motion.
 */
export default function Motion() {
  // Mark things as "in view" once: drives the CSS-only effects (pings, line art, odometers, ticks).
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".kicker:not(.is-in), [data-card], [data-plan]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true, lerp: 0.085, wheelMultiplier: 0.9 });
      scroller.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Buttons that jump to a section (see scrollToId) glide there too.
      const jump = (e: Event) => { const el = document.getElementById((e as CustomEvent<string>).detail); if (el) { e.preventDefault(); lenis.scrollTo(el); } };
      window.addEventListener(SCROLL_EVENT, jump);

      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      // Hero content waits for the preloader to lift; scrolling stays locked until then.
      const wait = Math.max(0, PRELOAD_S - 0.3 - preloadElapsed());
      if (wait > 0) { lenis.stop(); gsap.delayedCall(wait, () => lenis.start()); }
      const intro = (el: HTMLElement) => (el.closest(".hero, .page-hero") ? wait : 0);
      const at = (el: HTMLElement) => (el.closest(".hero, .page-hero") ? undefined : { trigger: el, start: "top 88%", once: true });

      all("[data-split]").forEach((el) =>
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "line", autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1, ease: "site-out", stagger: 0.08, delay: intro(el), scrollTrigger: at(el) }),
        }),
      );
      all("[data-reveal]").forEach((el) =>
        gsap.from(el, { autoAlpha: 0, y: 16, duration: 0.9, ease: "site-out", delay: intro(el) + (el.closest(".hero, .page-hero") ? 0.25 : 0), scrollTrigger: at(el) }),
      );

      all("[data-grid]").forEach((grid) =>
        gsap.from(grid.children, { autoAlpha: 0, y: 30, duration: 0.9, ease: "site-out", stagger: 0.06, scrollTrigger: { trigger: grid, start: "top 88%", once: true } }),
      );
      all(".plans").forEach((grid) =>
        gsap.from(grid.children, { autoAlpha: 0, y: 24, duration: 0.9, ease: "site-out", stagger: 0.1, scrollTrigger: { trigger: grid, start: "top 85%", once: true } }),
      );

      // Giant wordmarks: letters rise one after another, then drift apart at different speeds on scroll.
      all("[data-letters]").forEach((el) =>
        SplitText.create(el, {
          type: "chars", mask: "chars", autoSplit: true,
          onSplit: (s) => {
            const tweens = [gsap.from(s.chars, {
              yPercent: 105, duration: 1.1, ease: "site-out", stagger: 0.05, delay: intro(el) + (el.closest(".hero") ? 0.2 : 0), scrollTrigger: at(el),
            })];
            if (el.hasAttribute("data-drift")) {
              const speeds = [-0.06, 0.18, 0.04, 0.3, 0.12, 0.38, 0.22, 0.46, 0.08];
              // Move the mask wrappers, not the letters, so the masks don't clip the drift.
              tweens.push(gsap.to(s.masks.length ? s.masks : s.chars, {
                y: (i: number) => speeds[i % speeds.length] * el.offsetHeight, ease: "none",
                scrollTrigger: { trigger: el.closest(".hero"), start: "top top", end: "bottom top", scrub: true },
              }));
            }
            return tweens[0];
          },
        }),
      );

      if (document.querySelector(".hero")) gsap.to(".halftone", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      // The hero copy sinks and fades a little as the page scrolls away from it. Not on small
      // screens, where the hero is taller than the window and is still being read.
      if (innerWidth > 1000 && document.querySelector(".hero")) gsap.to(".hero-inner", { yPercent: 18, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

      // Thin progress bar along the top of the window.
      gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.4 } });

      // Section labels type themselves in with a quick scramble.
      all(".kicker").forEach((el) => {
        if (el.childElementCount || !el.textContent) return;
        // Keep the real label once, so an interrupted scramble can never become the "original".
        const text = (el.dataset.text ??= el.textContent);
        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·";
        el.setAttribute("aria-label", text);
        ScrollTrigger.create({
          trigger: el, start: "top 92%", once: true,
          onEnter: () => {
            const state = { p: 0 };
            gsap.to(state, {
              p: 1, duration: 0.7, ease: "none",
              onUpdate: () => {
                const shown = Math.floor(state.p * text.length);
                el.textContent = text.slice(0, shown) + [...text.slice(shown)].map((c) => (c === " " ? " " : glyphs[(Math.random() * glyphs.length) | 0])).join("");
              },
              onComplete: () => { el.textContent = text; },
            });
          },
        });
      });

      // Pinned sections and accordions change the page height, so trigger positions need refreshing.
      let timer = 0;
      const ro = new ResizeObserver(() => { clearTimeout(timer); timer = window.setTimeout(() => ScrollTrigger.refresh(), 200); });
      ro.observe(document.body);

      return () => {
        clearTimeout(timer); ro.disconnect(); window.removeEventListener(SCROLL_EVENT, jump); gsap.ticker.remove(tick); scroller.lenis = null; lenis.destroy();
        // Put back any label that was mid-scramble.
        all(".kicker[data-text]").forEach((k) => { k.textContent = k.dataset.text!; });
      };
    });
    // Pointer effects, only with a mouse or trackpad.
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const offs: (() => void)[] = [];
      const on = (el: Element, type: string, fn: (e: PointerEvent) => void) => {
        el.addEventListener(type, fn as EventListener);
        offs.push(() => el.removeEventListener(type, fn as EventListener));
      };

      // Magnetic buttons: they lean towards the pointer and spring back when it leaves.
      gsap.utils.toArray<HTMLElement>(".cta, .round, .control, .to-top").forEach((el) => {
        const strength = el.classList.contains("cta") ? 0.22 : 0.35;
        const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          mx((e.clientX - r.left - r.width / 2) * strength);
          my((e.clientY - r.top - r.height / 2) * strength);
        });
        on(el, "pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: "auto" }));
      });

      // Cards tilt in 3D under the pointer.
      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 8);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
          el.style.setProperty("--mx", `${e.clientX - r.left}px`);
          el.style.setProperty("--my", `${e.clientY - r.top}px`);
        });
        on(el, "pointerleave", () => { rx(0); ry(0); });
      });

      // Hero layers shift with the pointer for a sense of depth.
      const hero = document.querySelector(".hero");
      if (hero) {
        const hx = gsap.quickTo(".halftone", "x", { duration: 1.2, ease: "power3.out" });
        const hy = gsap.quickTo(".halftone", "y", { duration: 1.2, ease: "power3.out" });
        const wx = gsap.quickTo(".wordmark", "x", { duration: 1.4, ease: "power3.out" });
        on(hero, "pointermove", (e) => {
          const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
          hx(nx * -26); hy(ny * -18); wx(nx * 14);
        });
      }
      return () => offs.forEach((off) => off());
    });
  });
  return null;
}
