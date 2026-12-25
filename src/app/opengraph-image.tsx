import { ImageResponse } from "next/og";
import { site } from "@/data/siteData";

export const alt = "Subupee Infotech: launch a B2C/B2B storefront and mobile apps in 14 days";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#141414", color: "#fff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, letterSpacing: -1 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 18, background: "#0022ff" }}>
          <svg width="38" height="38" viewBox="0 0 40 40"><path d="M36 7H15a7.5 7.5 0 0 0 0 15h10a5.5 5.5 0 0 1 0 11H4" fill="none" stroke="#fff" strokeWidth="9" /></svg>
        </div>
        SUBUPEE
      </div>
      <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, letterSpacing: -3 }}>Your storefront and mobile apps, live in 14 days.</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#b9b9b9" }}>
        <span>{site.tagline}</span><span>5-engineer team</span>
      </div>
    </div>,
    size,
  );
}
