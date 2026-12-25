import Link from "next/link";
import { capabilities } from "@/data/siteData";
import { Arrow, ServiceArt } from "../ui";

const ART = [0, 1, 2, 3];

export default function Capabilities() {
  return (
    <section id="services" className="caps dark">
      <div className="wrap">
        <div className="head">
          <p className="kicker">Beyond templates</p>
          <h2 className="title" data-split>Built to your spec. <span className="dim">By the same five engineers.</span></h2>
        </div>
        <div className="caps-grid" data-grid>
          {capabilities.map((c, i) => (
            <Link key={c.title} href={c.href} className="card card-service" data-card>
              <ServiceArt i={ART[i]} />
              <h3>{c.title}</h3>
              <p className="dim">{c.text}</p>
              <ul className="tags">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <span className="card-more">Explore <Arrow /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
