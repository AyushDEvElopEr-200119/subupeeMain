import type { Metadata } from "next";
import Link from "next/link";
import Motion from "@/components/Motion";
import ProcessRail from "@/components/ProcessRail";
import Seam from "@/components/Seam";
import VelocityBand from "@/components/VelocityBand";
import { Arrow, CtaButton, ServiceArt } from "@/components/ui";
import { services, stack, steps } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Services",
  description: "Full-stack development, UI/UX design, API integrations and payment solutions from one team at Subupee Infotech.",
  alternates: { canonical: "/services" },
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServicesPage() {
  return (
    <>
    <main id="top" className="page">
      <section className="page-hero wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span>
        </nav>
        <p className="kicker">Services</p>
        <h1 className="page-title" data-split>Four services. <span className="dim">One team behind all of them.</span></h1>
        <div className="page-hero-foot">
          <p className="page-lead dim" data-reveal>Design, code, integrations and payments under one roof, so nothing gets lost between agencies. Pick one service, or let us handle the whole product.</p>
          <div className="hero-ctas" data-reveal>
            <CtaButton href="/#onboard" tone="blue" sub="Free intro call · No obligation">Start a project</CtaButton>
            <CtaButton href="/#pricing" tone="white">See pricing</CtaButton>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-label="All services">
        <ol className="svc-list">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="svc-row" data-card>
                <span className="svc-num">{pad(i + 1)}</span>
                <ServiceArt i={i} className="svc-art" />
                <div className="svc-main">
                  <h2 className="svc-name">{s.name}</h2>
                  <p className="svc-sub">{s.sub}</p>
                </div>
                <div className="svc-side">
                  <p>{s.text}</p>
                  <ul className="tags">{s.included.slice(0, 3).map((x) => <li key={x.t}>{x.t}</li>)}</ul>
                </div>
                <span className="svc-go" aria-hidden="true"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <VelocityBand />

      <section className="process-band dark">
        <Seam dark="bottom" />
        <div className="wrap">
          <div className="head">
            <p className="kicker">How every project runs</p>
            <h2 className="title" data-split>Five steps. <span className="dim">The same for every service.</span></h2>
          </div>
          <ProcessRail items={steps} />
          <div className="page-actions" data-reveal>
            <CtaButton href="/#process">See the process in motion</CtaButton>
          </div>
        </div>
      </section>
      <div className="seam-wrap"><Seam dark="top" /></div>

      <section className="section wrap">
        <h2 className="tools-title" data-split>The tools. <span className="dim">Chosen for the job, not the trend.</span></h2>
        <ul className="tool-cloud" data-grid>{stack.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </main>
    <Motion />
    </>
  );
}
