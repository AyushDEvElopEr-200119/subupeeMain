"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { config, nav, site } from "@/data/siteData";
import { runAction } from "@/lib/actions";
import { Mark } from "./ui";

/** Wide screens show the links inline; below 1140px they move into the menu. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const [hl, setHl] = useState<{ y: number; h: number; on: boolean }>({ y: 0, h: 0, on: false });
  const path = usePathname();

  // Close the menu whenever the page changes.
  useEffect(() => { setOpen(false); }, [path]);

  useEffect(() => {
    if (!open) { setHl((s) => ({ ...s, on: false })); return; }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  // The highlight pill slides to whichever link the pointer or focus is on.
  const point = (el: HTMLElement) => {
    const top = list.current!.getBoundingClientRect().top;
    const r = el.getBoundingClientRect();
    setHl({ y: r.top - top, h: r.height, on: true });
  };
  const book = () => { setOpen(false); runAction({ type: "booking" }); };

  return (
    <>
      <header className="header">
        <Link href="/" className="bar brand" aria-label={`${site.name} home`}>
          <span className="tile"><Mark /></span>
          <span className="brand-name">{site.name.toUpperCase()}</span>
        </Link>
        <nav className="bar nav-inline" aria-label="Main">
          {nav.map((l) => <Link key={l.href} href={l.href} className="control">{l.label}</Link>)}
        </nav>
        <div className="bar actions">
          <Link href="/#ecommerce-suite" className="control nav-demos">Live Demos</Link>
          <button type="button" className="control control-book" onClick={book}>Book Demo</button>
          <button type="button" className={`control menu-btn ${open ? "is-open" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
            <span className="burger" aria-hidden="true"><i /><i /></span>
            <span className="menu-word">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>
      <div className={`menu-shade ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} />
      <nav id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-label="Menu" inert={!open}>
        <span className={`menu-hl ${hl.on ? "is-on" : ""}`} style={{ transform: `translateY(${hl.y}px)`, height: hl.h }} aria-hidden="true" />
        <ul ref={list} onPointerLeave={() => setHl((s) => ({ ...s, on: false }))}>
          {[...nav, { label: "Start Project", href: "/#onboard" }].map((l, i) => (
            <li key={l.href} style={{ animationDelay: `${0.06 + i * 0.04}s` }}>
              <Link href={l.href} onClick={() => setOpen(false)} onPointerEnter={(e) => point(e.currentTarget)} onFocus={(e) => point(e.currentTarget)}>
                <span className="menu-index">{String(i + 1).padStart(2, "0")}</span>
                <span>{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-foot">
          <span className="dim">Say hello</span>
          <a href={`mailto:${config.email}`}>{config.email}</a>
        </div>
      </nav>
    </>
  );
}
