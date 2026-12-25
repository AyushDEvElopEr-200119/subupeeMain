import { partners } from "@/data/siteData";
import { Arrow } from "../ui";

/** One wide panel per partner, the whole panel linking to their site. Add more in siteData.ts. */
export default function Partners() {
  return (
    <section id="partners" className="section wrap">
      <div className="head">
        <p className="kicker">Partners</p>
        <h2 className="title" data-split>Our partners. <span className="dim">Beyond the storefront.</span></h2>
      </div>
      <ul className="partners">
        {partners.map((p) => (
          <li key={p.name} data-card>
            <a className="partner dark" href={p.url} target="_blank" rel="noopener noreferrer">
              <span className="partner-top"><span>{p.kind}</span><span className="partner-go">{new URL(p.url).host}<Arrow /></span></span>
              <b>{p.name}</b>
              <span className="partner-foot">
                <span>{p.text}</span>
                <span className="partner-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</span>
              </span>
              <span className="sr">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
