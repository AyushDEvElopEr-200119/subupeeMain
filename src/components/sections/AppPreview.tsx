"use client";

import Image from "next/image";
import { useState } from "react";
import { appScreens, heroProducts as products, roomPhoto, type ScreenId } from "@/data/previews";
import { appDemos, money } from "@/data/siteData";
import CtaAction from "../CtaAction";

const STAGES = ["Order confirmed", "Packed", "Out for delivery", "Delivered"];
const ADDRESSES = [{ name: "Home", text: "18 Alder Street" }, { name: "Studio", text: "Unit 4, Mill Yard" }];

const Shot = ({ src, size = "130px" }: { src: string; size?: string }) => <span className="ph-shot"><Image src={src} alt="" fill sizes={size} /></span>;

export default function AppPreview() {
  const [os, setOs] = useState<"iOS" | "Android">("iOS");
  const [screen, setScreen] = useState<ScreenId>("home");
  const [pick, setPick] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [room, setRoom] = useState(false);
  const [qty, setQty] = useState([1, 0, 1]);
  const [address, setAddress] = useState(0);
  const [gateway, setGateway] = useState("Stripe");
  const [paid, setPaid] = useState(false);
  const [stage, setStage] = useState(1);
  const [pushes, setPushes] = useState(["Your order #1042 has been packed."]);
  const total = qty.reduce((n, q, i) => n + q * products[i].price, 0);
  const p = products[pick];
  const go = (s: ScreenId) => { setScreen(s); setPaid(false); };

  const views: Record<ScreenId, React.ReactNode> = {
    home: (
      <>
        <h4>Good morning</h4>
        <div className="ph-promo">Free delivery this week</div>
        <div className="ph-grid">{products.map((x, i) => <button key={x.id} type="button" onClick={() => { setPick(i); go("product"); }}><Shot src={x.image} /><b>{x.name}</b><span>{money(x.price)}</span></button>)}</div>
      </>
    ),
    product: (
      <>
        <button type="button" className={`ph-zoom ${zoom ? "is-zoomed" : ""} ${room ? "is-room" : ""}`} aria-pressed={zoom} aria-label={`Zoom ${p.name}`} onClick={() => setZoom(!zoom)}>{room && <Image className="ph-room" src={roomPhoto} alt="" fill sizes="260px" />}<Shot src={p.image} size="600px" /></button>
        <div className="ph-seg"><button type="button" aria-pressed={!room} onClick={() => setRoom(false)}>Studio</button><button type="button" aria-pressed={room} onClick={() => setRoom(true)}>In your room</button></div>
        <h4>{p.name}</h4><span>{money(p.price)}</span>
        <button type="button" className="mini-btn" onClick={() => { setQty(qty.map((q, i) => (i === pick ? q + 1 : q))); go("cart"); }}>Add to cart</button>
      </>
    ),
    cart: (
      <>
        <h4>Cart</h4>
        {products.map((x, i) => qty[i] > 0 && (
          <div key={x.id} className="ph-line"><Shot src={x.image} /><b>{x.name}</b>
            <span className="ph-qty"><button type="button" aria-label={`Remove one ${x.name}`} onClick={() => setQty(qty.map((q, k) => (k === i ? q - 1 : q)))}>−</button>{qty[i]}<button type="button" aria-label={`Add one ${x.name}`} onClick={() => setQty(qty.map((q, k) => (k === i ? q + 1 : q)))}>+</button></span>
          </div>
        ))}
        {!total && <p className="ph-empty">Your cart is empty. Add something from the home feed.</p>}
        <h5>Deliver to</h5>
        {ADDRESSES.map((a, i) => <button key={a.name} type="button" className="ph-option" aria-pressed={address === i} onClick={() => setAddress(i)}><b>{a.name}</b><span>{a.text}</span></button>)}
        <button type="button" className="mini-btn" disabled={!total} onClick={() => go("checkout")}>Checkout, {money(total)}</button>
      </>
    ),
    checkout: (
      <>
        <h4>{paid ? "Payment complete" : "Checkout"}</h4>
        {paid ? (
          <><div className="ph-paid" aria-hidden="true">✓</div><p>Test payment of {money(total)} through {gateway}.</p><button type="button" className="mini-btn" onClick={() => go("tracking")}>Track order</button></>
        ) : (
          <>
            <div className="ph-seg">{["Stripe", "Razorpay"].map((g) => <button key={g} type="button" aria-pressed={gateway === g} onClick={() => setGateway(g)}>{g}</button>)}</div>
            {(gateway === "Stripe" ? ["Card", "Apple Pay or Google Pay"] : ["UPI", "Card or net banking"]).map((m) => <div key={m} className="ph-option"><b>{m}</b></div>)}
            <div className="ph-sum"><span>Total</span><b>{money(total)}</b></div>
            <button type="button" className="mini-btn" disabled={!total} onClick={() => setPaid(true)}>Pay (test mode)</button>
          </>
        )}
      </>
    ),
    tracking: (
      <>
        <h4>Order #1042</h4>
        <ol className="ph-track">{STAGES.map((s, i) => <li key={s} className={i <= stage ? "is-done" : ""} aria-current={i === stage ? "step" : undefined}>{s}</li>)}</ol>
        <button type="button" className="mini-btn" onClick={() => setStage((stage + 1) % STAGES.length)}>{stage === STAGES.length - 1 ? "Start again" : "Next update"}</button>
      </>
    ),
    push: (
      <>
        <h4>Notifications</h4>
        <ul className="ph-push">{pushes.map((m, i) => <li key={pushes.length - i}><b>Your store</b>{m}</li>)}</ul>
        <button type="button" className="mini-btn" onClick={() => setPushes([["Your everyday tote is back in stock.", "Out for delivery: arriving by 4 pm.", "A 10% code is waiting for you."][pushes.length % 3], ...pushes].slice(0, 4))}>Send a sample</button>
      </>
    ),
  };

  return (
    <div className="apps">
      <div className="apps-list">
        <div className="ph-seg apps-os" role="group" aria-label="Platform">{(["iOS", "Android"] as const).map((o) => <button key={o} type="button" aria-pressed={os === o} onClick={() => setOs(o)}>{o}</button>)}</div>
        {appScreens.map((s) => <button key={s.id} type="button" className="apps-item" aria-pressed={screen === s.id} onClick={() => go(s.id)}><b>{s.name}</b><span>{s.text}</span></button>)}
      </div>
      <div className={`phone phone-${os.toLowerCase()}`} role="region" aria-label={`${os} app preview, sample data`}>
        <div className="phone-status" aria-hidden="true"><span>9:41</span><i /><span>5G</span></div>
        <div className="phone-view" key={screen}>{views[screen]}</div>
        <div className="phone-tabs">
          {(["home", "cart", "tracking", "push"] as const).map((s) => <button key={s} type="button" aria-pressed={screen === s} onClick={() => go(s)}>{{ home: "Home", cart: "Cart", tracking: "Orders", push: "Alerts" }[s]}</button>)}
        </div>
        <span className="phone-home" aria-hidden="true" />
      </div>
      <div className="apps-side">
        <h3>5+ native Android & iOS apps, <span className="dim">one shared backend.</span></h3>
        <p className="dim">Orders, stock and customers stay in step with the web store and dashboards. We rebrand the apps and prepare them for both stores.</p>
        <div className="hero-ctas">
          <CtaAction action={{ type: "access", title: "Request an app demo", topic: `Android APK or iOS TestFlight build (viewing ${os})` }}>Request APK / TestFlight Demo</CtaAction>
          {appDemos.apkUrl && <a className="text-link" href={appDemos.apkUrl}>Download APK</a>}
          {appDemos.testflightUrl && <a className="text-link" href={appDemos.testflightUrl} target="_blank" rel="noopener noreferrer">Open TestFlight</a>}
          {appDemos.videoUrl && <a className="text-link" href={appDemos.videoUrl} target="_blank" rel="noopener noreferrer">Watch video</a>}
        </div>
      </div>
    </div>
  );
}
