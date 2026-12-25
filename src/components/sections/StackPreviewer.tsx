"use client";

import Image from "next/image";
import { useEffect, useReducer, useRef, useState } from "react";
import { heroProducts as products } from "@/data/previews";
import { money } from "@/data/siteData";

type Channel = "Web" | "App";
type Order = { id: number; product: number; channel: Channel };
type State = { orders: Order[]; revenue: number; count: number; stock: number[] };
const START: State = {
  orders: [{ id: 1042, product: 0, channel: "App" }, { id: 1041, product: 2, channel: "Web" }, { id: 1040, product: 1, channel: "Web" }],
  revenue: 8420, count: 96, stock: products.map((p) => p.stock),
};
function reduce(s: State, a: { product: number; channel: Channel }): State {
  return {
    orders: [{ id: s.orders[0].id + 1, ...a }, ...s.orders].slice(0, 3),
    revenue: s.revenue + products[a.product].price,
    count: s.count + 1,
    // The sample shelf refills itself, so the demo never sells out.
    stock: s.stock.map((n, i) => (i !== a.product ? n : n > 1 ? n - 1 : products[i].stock)),
  };
}

/** Every product photo, stacked; the active one wipes up over the last, like the Selected work preview. */
function Shots({ active, sizes }: { active: number; sizes: string }) {
  return products.map((p, i) => (
    <div key={p.id} className={`shot ${i === active ? "is-on" : ""}`}>
      <Image src={p.image} alt={i === active ? p.name : ""} fill sizes={sizes} />
    </div>
  ));
}

/** One sample store on three surfaces. Buying on the web shop or the phone sends the sale to the dashboard. */
export default function StackPreviewer() {
  const [s, order] = useReducer(reduce, START);
  const [web, setWeb] = useState(0);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const seen = useRef(false);

  useEffect(() => { setRunning(!matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!running) return;
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; });
    io.observe(root.current!);
    let n = 0;
    const id = setInterval(() => {
      if (!seen.current || document.hidden) return;
      order({ product: (n * 2 + 1) % products.length, channel: n % 2 ? "Web" : "App" });
      n++;
    }, 3800);
    return () => { io.disconnect(); clearInterval(id); };
  }, [running]);

  const p = products[web];
  const app = (web + 1) % products.length;
  const last = s.orders[0];
  return (
    <div ref={root} className="stackp" role="group" aria-label="Interactive preview of the commerce engine, using sample data">
      <div className="stackp-web">
        <Shots active={web} sizes="(max-width: 1000px) 60vw, 540px" />
        <div className="stackp-url"><i /><i /><i /><span>yourstore.com</span></div>
        <div className="stackp-info">
          <div className="stackp-name" key={p.id}><b>{p.name}</b><span>{money(p.price)} · {s.stock[web]} in stock</span></div>
          <div className="stackp-row">
            <button type="button" className="glass-btn" onClick={() => order({ product: web, channel: "Web" })}>Buy on web</button>
            <div className="stackp-picks">
              {products.map((x, i) => <button key={x.id} type="button" aria-pressed={i === web} aria-label={`Show ${x.name}`} onClick={() => setWeb(i)}><Image src={x.image} alt="" fill sizes="44px" /></button>)}
            </div>
          </div>
        </div>
      </div>

      <div className="stackp-phone">
        <Shots active={app} sizes="(max-width: 1000px) 40vw, 330px" />
        <span className="notch" aria-hidden="true" />
        <div className="stackp-info">
          <div className="stackp-name" key={app}><b>{products[app].name}</b><span>{money(products[app].price)} · {s.stock[app]} left</span></div>
          <button type="button" className="glass-btn" onClick={() => order({ product: app, channel: "App" })}>Buy in app</button>
        </div>
      </div>

      <div className="stackp-dash dark">
        <div className="stackp-bar">
          <b>Supervision dashboard</b>
          <button type="button" className="sync" onClick={() => setRunning(!running)} aria-label={running ? "Pause the live simulation" : "Play the live simulation"}>
            <i className={running ? "live" : "idle"} />{running ? "Syncing" : "Paused"}
          </button>
        </div>
        <dl className="stackp-kpis">
          <div><dt>Revenue</dt><dd key={s.revenue}>{money(s.revenue)}</dd></div>
          <div><dt>Orders</dt><dd key={s.count}>{s.count}</dd></div>
          <div><dt>Units left</dt><dd key={s.stock.join()}>{s.stock.reduce((a, b) => a + b, 0)}</dd></div>
        </dl>
        <ul className="stackp-orders">
          {s.orders.map((o) => (
            <li key={o.id}><span className="stackp-thumb"><Image src={products[o.product].image} alt="" fill sizes="30px" /></span><b>{products[o.product].name}</b><span className={`chan chan-${o.channel.toLowerCase()}`}>{o.channel}</span><span>{money(products[o.product].price)}</span></li>
          ))}
        </ul>
      </div>
      {s.count > START.count && <span key={s.count} className={`fly fly-${last.channel.toLowerCase()}`} aria-hidden="true">+{money(products[last.product].price)}</span>}
      <p className="stackp-note">Interactive preview with sample data. Try buying something.</p>
    </div>
  );
}
