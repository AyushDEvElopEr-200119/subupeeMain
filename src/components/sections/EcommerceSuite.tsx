"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Seam from "../Seam";
import AppPreview from "./AppPreview";
import DashboardPreview from "./DashboardPreview";
import StackPreviewer from "./StackPreviewer";
import StorefrontShowcase from "./StorefrontShowcase";

const TABS = [
  { id: "stores", label: "Storefronts", count: "5+" },
  { id: "dashboards", label: "Dashboards", count: "5" },
  { id: "apps", label: "Android & iOS apps", count: "5+" },
];

/** `phoneTest` is server-rendered (its QR codes are drawn at build time) and sits under the app preview. */
export default function EcommerceSuite({ phoneTest }: { phoneTest: ReactNode }) {
  const [tab, setTab] = useState(0);
  // Scanned from a QR code (?app=…): go straight to the app preview.
  useEffect(() => { if (new URLSearchParams(location.search).has("app")) setTab(2); }, []);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const keys = (e: KeyboardEvent) => {
    const to = { ArrowRight: tab + 1, ArrowLeft: tab - 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + TABS.length) % TABS.length;
    setTab(n);
    refs.current[n]?.focus();
  };
  const panel = (i: number) => ({ id: `panel-${TABS[i].id}`, role: "tabpanel", "aria-labelledby": `tab-${TABS[i].id}`, hidden: tab !== i });

  return (
    <section id="ecommerce-suite" className="approach dark suite">
      <Seam dark="bottom" />
      <div className="wrap">
        <div className="suite-head">
          <div>
            <p className="kicker">The ready-to-use commerce engine</p>
            <h2 className="title" data-split>Try it here. <span className="dim">Launch it in 14 days.</span></h2>
          </div>
          <p className="head-text dim" data-reveal>Storefronts, dashboards and apps on one backend. Rebrand it, connect payments and shipping, and go live. The previews below use sample data.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Commerce engine" onKeyDown={keys}>
          {TABS.map((t, i) => (
            <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}>
              <span>{t.count}</span>{t.label}
            </button>
          ))}
        </div>
        <div {...panel(0)}><StorefrontShowcase /></div>
        <div {...panel(1)}><DashboardPreview /></div>
        <div {...panel(2)}><AppPreview />{phoneTest}</div>
        <div className="sync-demo">
          <div className="sync-copy" data-reveal>
            <h3>One sale. <span className="dim">Every screen updates.</span></h3>
            <p className="dim">Buy something on the web store or in the app. The order, revenue and stock reach the dashboard straight away.</p>
          </div>
          <div data-reveal><StackPreviewer /></div>
        </div>
      </div>
    </section>
  );
}
