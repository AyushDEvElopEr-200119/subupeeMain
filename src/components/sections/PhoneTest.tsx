import { encode } from "uqr";
import { config, phoneTest, storeReadiness } from "@/data/siteData";
import CtaAction from "../CtaAction";

/** QR code as one SVG path, drawn on the server from the link itself. */
function Qr({ url, label }: { url: string; label: string }) {
  const { data, size } = encode(url, { border: 2, ecc: "M" });
  const d = data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges"><path d={d} fill="#111" /></svg>;
}

export default function PhoneTest() {
  return (
    <div className="pt">
      <div className="pt-copy">
        <h3>Test on your phone. <span className="dim">Point your camera.</span></h3>
        <CtaAction small action={{ type: "access", title: "Get the app builds", topic: "Android APK and iOS TestFlight builds" }}>Request the App Builds</CtaAction>
      </div>
      <ul className="pt-codes">
        {phoneTest.map((p) => (
          <li key={p.id}>
            <Qr url={p.url || `${config.siteUrl}/?app=${p.id}#ecommerce-suite`} label={p.url ? `QR code for the ${p.name} build` : `QR code that opens the app preview on this site`} />
            <b>{p.name}</b>
            {p.url ? <a className="text-link" href={p.url}>{p.source}</a> : <span>Opens the web preview. {p.source} on request.</span>}
          </li>
        ))}
      </ul>
      <div className="pt-ready">
        <h4>Store readiness</h4>
        {storeReadiness.map((s, i) => <details key={s.name} name="store-ready" open={i === 0}><summary>{s.name}</summary><p>{s.text}</p></details>)}
      </div>
    </div>
  );
}
