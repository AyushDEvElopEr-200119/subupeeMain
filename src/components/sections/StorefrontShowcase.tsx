"use client";

import Image from "next/image";
import { useState } from "react";
import { storefronts } from "@/data/previews";
import { money, templates } from "@/data/siteData";
import { runAction } from "@/lib/actions";
import CtaAction from "../CtaAction";

type Template = (typeof templates)[number];
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Template names as a big list, like Selected work. The open one shows its details, and its
 * working storefront wipes in on the stage beside the list. Below 1000px the storefront sits
 * inside the open item instead (the same element, placed by CSS).
 */
export default function StorefrontShowcase() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="show">
      {templates.map((t, i) => (
        <li key={t.id} className={`show-item ${open === i ? "is-open" : ""}`}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`show-${t.id}`} onClick={() => setOpen(i)}>
              <span className="show-num">{pad(i + 1)}</span><span className="show-name">{t.name}</span><span className="show-for">{t.audience}</span>
            </button>
          </h3>
          <div id={`show-${t.id}`} className="show-fold" inert={open !== i}>
            <div>
              <p className="dim">{t.text}</p>
              <ul className="tags">{t.modules.map((m) => <li key={m}>{m}</li>)}</ul>
              <Stage t={t} />
              <Actions t={t} />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Actions({ t }: { t: Template }) {
  return (
    <div className="show-actions">
      <CtaAction small action={{ type: "prefill", prefill: { path: "suite", template: t.id, modules: t.audience === "B2C" ? ["web", "admin", "payments"] : ["web", "b2b", "admin", "payments"] } }}>Select This Template</CtaAction>
      {t.previewUrl
        ? <a className="text-link" href={t.previewUrl} target="_blank" rel="noopener noreferrer">Launch Live Preview<span className="sr"> of {t.name} (opens a new tab)</span></a>
        : <button type="button" className="text-link" onClick={() => runAction({ type: "access", title: "Get the live preview", topic: `${t.name} storefront` })}>Request Live Preview<span className="sr"> of {t.name}</span></button>}
      {t.videoUrl && <a className="text-link" href={t.videoUrl} target="_blank" rel="noopener noreferrer">Watch video<span className="sr"> of {t.name} (opens a new tab)</span></a>}
    </div>
  );
}

function Stage({ t }: { t: Template }) {
  const shop = storefronts[t.id];
  const [chip, setChip] = useState(0);
  const [cart, setCart] = useState(0);
  const [trade, setTrade] = useState(shop.trade === "only");
  const price = (n: number) => money(trade ? Math.round(n * 0.7) : n);

  return (
    <div className="shop" role="group" aria-label={`${t.name}, sample storefront`} style={{ "--shop": shop.color } as React.CSSProperties}>
      <div className="shop-cover"><Image src={shop.cover} alt={shop.alt} fill sizes="(max-width: 1000px) 92vw, 820px" /></div>
      <div className="shop-top"><b>{shop.brand}</b><span className="shop-cart" aria-live="polite">Cart <i key={cart}>{cart}</i></span></div>
      <p className="shop-headline">{shop.headline}</p>
      <div className="shop-tray">
        <div className="shop-chips">
          {shop.chips.map((c, i) => <button key={c} type="button" aria-pressed={chip === i} onClick={() => setChip(i)}>{c}</button>)}
          {shop.trade === "switch" && <button type="button" className="shop-trade" aria-pressed={trade} onClick={() => setTrade(!trade)}>Trade prices</button>}
          {shop.trade === "only" && <span className="shop-trade">10+ cases: 30% off</span>}
        </div>
        <ul className="shop-items">
          {shop.items.map((x) => (
            <li key={x.name} className={chip && x.chip !== chip ? "is-out" : ""} inert={!!chip && x.chip !== chip}>
              <div className="shop-photo"><Image src={x.image} alt={x.name} fill sizes="(max-width: 1000px) 30vw, 240px" /></div>
              <b>{x.name}</b>
              <span className="shop-price">{price(x.price)}{trade && <s>{money(x.price)}</s>}</span>
              <button type="button" aria-label={`Add ${x.name} to cart`} onClick={() => setCart(cart + 1)}>+</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
