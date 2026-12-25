import { readiness } from "@/data/siteData";

export default function GlobalReadiness() {
  return (
    <section id="global" className="ready dark">
      <div className="wrap">
        <div className="ready-head">
          <p className="kicker">Global readiness</p>
          <h2 data-split>Ready for your market. <span className="dim">Payments, tax and shipping included.</span></h2>
        </div>
        <dl>
          {readiness.map((r) => (
            <div key={r.title} className="ready-row" data-card>
              <dt>{r.title}</dt>
              <dd>
                {r.groups.map((g, i) => (
                  <div key={i}>
                    {g.label && <span className="ready-label">{g.label}</span>}
                    <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
