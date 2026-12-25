import BlueprintLink from "../BlueprintLink";
import CtaAction from "../CtaAction";
import { pricing, pricingNote } from "@/data/siteData";
import { CurrencySwitch, PlanPrice } from "./PlanPrice";

export default function Pricing() {
  return (
    <section id="pricing" className="section wrap">
      <div className="head">
        <p className="kicker">Pricing</p>
        <h2 className="title" data-split>Clear prices. <span className="dim">Agreed before we start.</span></h2>
        <p className="head-text dim" data-reveal>Two fixed-price launches, or a team of your own. Your written quote confirms the scope and the final figure.</p>
      </div>
      <CurrencySwitch />
      <div className="plans">
        {pricing.map((p, i) => (
          <article key={p.id} className={`plan plan-${i}`} data-plan>
            <div className="plan-top">
              <header><div><h3>{p.name}</h3><p>{p.note}</p></div>{p.badge && <span>{p.badge}</span>}</header>
              <p className="plan-price">
                {p.from === null ? <strong className="plan-quote">Custom quote</strong> : <><small>From</small> <PlanPrice from={p.from} /></>} <small>{p.terms}</small>
              </p>
            </div>
            <div className="plan-body">
              <ul className="checklist">{p.points.map((pt, j) => <li key={pt} style={{ "--i": j } as React.CSSProperties}>{pt}</li>)}</ul>
              <CtaAction action={{ type: "prefill", prefill: p.prefill }} tone={i === 1 ? "blue" : "dark"}>{p.cta}</CtaAction>
            </div>
          </article>
        ))}
      </div>
      <div className="price-foot"><p className="dim">{pricingNote}</p><BlueprintLink /></div>
    </section>
  );
}
