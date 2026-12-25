import CtaAction from "../CtaAction";
import DotField from "../DotField";
import { PRELOAD_S } from "../preload";
import BlueprintLink from "../BlueprintLink";
import { CtaButton } from "../ui";
import { hero, site } from "@/data/siteData";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <DotField shape="mark" className="halftone" mode="fluid" live introDelay={0.2} holdUntil={PRELOAD_S - 0.3} />
      <div className="hero-inner wrap">
        <h1 className="hero-title" data-split>{hero.lead}<span className="dim">{hero.rest}</span></h1>
        <p className="hero-sub" data-reveal>{hero.sub}</p>
        <div className="hero-ctas" data-reveal>
          <CtaButton href="#ecommerce-suite" tone="blue">Explore Live Product Demos</CtaButton>
          <CtaAction action={{ type: "booking" }} tone="white">Book a 15-Min Discovery Call</CtaAction>
        </div>
        <div className="hero-extra" data-reveal><BlueprintLink /></div>
      </div>
      <div className="wordmark wrap" aria-hidden="true" data-letters data-drift>{site.name.toUpperCase()}</div>
    </section>
  );
}
