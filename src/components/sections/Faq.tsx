import CtaAction from "../CtaAction";
import FaqGroups from "../FaqGroups";

export default function Faq() {
  return (
    <section id="faq" className="section wrap faq">
      <div className="faq-side">
        <p className="kicker">FAQ</p>
        <h2 className="title" data-split>Your questions. <span className="dim">Straight answers.</span></h2>
        <p className="head-text dim" data-reveal>Something not covered here? Ask an engineer directly.</p>
        <div className="page-actions" data-reveal><CtaAction action={{ type: "booking" }} tone="dark">Book a 15-min call</CtaAction></div>
      </div>
      <FaqGroups />
    </section>
  );
}
