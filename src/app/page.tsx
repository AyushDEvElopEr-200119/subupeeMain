import Image from "next/image";
import Link from "next/link";
import BuildRail from "@/components/BuildRail";
import ContactForm from "@/components/ContactForm";
import DotField from "@/components/DotField";
import { PRELOAD_S } from "@/components/preload";
import FaqGroups from "@/components/FaqGroups";
import Motion from "@/components/Motion";
import ProcessDial from "@/components/ProcessDial";
import RollNumber from "@/components/RollNumber";
import Seam from "@/components/Seam";
import VelocityBand from "@/components/VelocityBand";
import WorkList from "@/components/WorkList";
import { Arrow, CtaButton, Mark, ServiceArt } from "@/components/ui";
import { approach, hero, pricing, principles, reveal, services, site, stack } from "@/content";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <>
      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <DotField shape="mark" className="halftone" mode="fluid" live introDelay={0.2} holdUntil={PRELOAD_S - 0.75} />
          <div className="hero-inner wrap">
            <ul className="status" data-reveal>
              {site.status.map((s, i) => <li key={s}>{i === 0 && <i className="live" />}{s}</li>)}
            </ul>
            <h1 className="hero-title" data-split>{hero.lead} <span className="dim">{hero.rest}</span></h1>
            <div className="hero-ctas" data-reveal>
              <CtaButton href="#contact" tone="blue" sub="Free intro call · No obligation">Start a project</CtaButton>
              <CtaButton href="#work" tone="white">See the work</CtaButton>
            </div>
          </div>
          <div className="wordmark wrap" aria-hidden="true" data-letters data-drift>{site.name.toUpperCase()}</div>
        </section>

        <section id="approach" className="approach dark">
          <Seam dark="bottom" />
          <div className="wrap">
            <p className="kicker">Approach</p>
            <p className="statement" data-words>
              {approach.before} <span className="accent">{approach.accent}</span> {approach.after}
            </p>
            <div className="approach-grid">
              <article className="card card-hero" data-card>
                <span className="tile tile-lg"><Mark /></span>
                <div>
                  <h2 className="card-title">{approach.card.title}<br /><span className="dim">{approach.card.sub}</span></h2>
                  <p className="dim">{approach.card.text}</p>
                  <CtaButton href="#contact" tone="white" small>Talk to us</CtaButton>
                </div>
              </article>
              {services.map((s, i) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card card-service" data-card data-tilt>
                  <span className="num">{pad(i + 1)}</span>
                  <h3>{s.title}<br /><span className="dim">{s.sub}</span></h3>
                  <ServiceArt i={i} />
                  <p className="dim">{s.text}</p>
                  <span className="card-more">Explore <Arrow /></span>
                </Link>
              ))}
            </div>

            <div className="tools">
              <h2 className="tools-title" data-split>The tools. <span className="dim">Chosen for the job, not the trend.</span></h2>
              <div className="marquee" aria-label="Tools we work with">
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1}>{stack.map((t) => <li key={t}>{t}</li>)}</ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <VelocityBand />

        <ProcessDial />

        <div className="seam-wrap"><Seam dark="top" /></div>
        <WorkList />

        <BuildRail />

        <section id="principles" className="section wrap principles">
          <div className="head">
            <p className="kicker">How we work</p>
            <h2 className="title" data-split>Five promises. <span className="dim">Kept on every project.</span></h2>
          </div>
          <ol className="stack" data-stack>
            {principles.map((p, i) => (
              <li key={p.title} className={`stack-card stack-${i}`} style={{ "--i": i } as React.CSSProperties}>
                <div className="stack-inner">
                  <div className="stack-top">
                    <span className="stack-tag">{p.tag}</span>
                    <span className="stack-num">{pad(i + 1)} / {pad(principles.length)}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="stack-big" aria-hidden="true">{pad(i + 1)}</span>
                  <span className="stack-shade" aria-hidden="true" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="zoom" data-zoom aria-label={`${reveal.lead} ${reveal.rest}`}>
          <div className="zoom-pin">
            <div className="zoom-media">
              <div className="zoom-img"><Image src={reveal.image} alt={reveal.alt} fill sizes="100vw" /></div>
              <span className="zoom-shade" />
            </div>
            <div className="zoom-copy wrap">
              <h2 className="zoom-title"><span>{reveal.lead}</span><span>{reveal.rest}</span></h2>
              <p>{reveal.text}</p>
              <CtaButton href="#contact" tone="white">Start a project</CtaButton>
            </div>
          </div>
        </section>

        <section id="pricing" className="section wrap">
          <div className="head">
            <p className="kicker">Pricing</p>
            <h2 className="title" data-split>Pick a plan. <span className="dim">Or build your own.</span></h2>
            <p className="head-text dim" data-reveal>One fixed price per project, agreed before any work starts. Choose the size that fits, or let us work it out together.</p>
          </div>
          <div className="plans">
            {pricing.plans.map((p, i) => (
              <article key={p.name} className={`plan plan-${i}`} data-plan data-tilt>
                <div className="plan-top">
                  <header>
                    <h3>{p.name}</h3>
                    <span>{p.note}</span>
                  </header>
                  <div className="plan-price">
                    {p.from === null ? (
                      <><small>Price</small><strong>On request</strong></>
                    ) : (
                      <><small>From</small><strong>{pricing.currency}<RollNumber value={p.from} /></strong><small>/project</small></>
                    )}
                  </div>
                </div>
                <div className="plan-body">
                  <p className="plan-text dim">{p.text}</p>
                  <ul className="checklist">{p.points.map((pt, j) => <li key={pt} style={{ "--i": j } as React.CSSProperties}>{pt}</li>)}</ul>
                  <CtaButton href="#contact" tone={i === 0 ? "graphite" : i === 1 ? "blue" : "dark"}>{p.cta}</CtaButton>
                </div>
              </article>
            ))}
          </div>
          <div className="banner" data-reveal>
            <p>Have something else in mind? <span className="dim">Let’s scope it together.</span></p>
            <CtaButton href="#contact" tone="blue">Book a free call</CtaButton>
          </div>
        </section>

        <section id="faq" className="section wrap faq">
          <div className="faq-side">
            <p className="kicker">FAQ</p>
            <h2 className="title" data-split>Your questions. <span className="dim">Our answers.</span></h2>
            <p className="head-text dim" data-reveal>Not on the list? Ask in the form below and we will reply within one day.</p>
          </div>
          <FaqGroups />
        </section>

        <section id="contact" className="section wrap contact">
          <div className="contact-side">
            <p className="kicker">Contact</p>
            <h2 className="title" data-split>Another question? <span className="dim">Let’s talk.</span></h2>
            <p className="contact-lead dim" data-reveal>Got a project, or just a question about one? Send it over and we will get back to you within one day.</p>
            <ul className="status status-col" data-reveal>
              {site.status.map((s, i) => <li key={s}>{i === 0 && <i className="live" />}{s}</li>)}
            </ul>
          </div>
          <ContactForm />
        </section>
      </main>
      <Motion />
    </>
  );
}
