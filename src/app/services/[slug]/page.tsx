import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqGroups from "@/components/FaqGroups";
import Motion from "@/components/Motion";
import Seam from "@/components/Seam";
import { Arrow, CtaButton, ServiceArt } from "@/components/ui";
import { projects, services } from "@/data/siteData";

type Props = { params: Promise<{ slug: string }> };

const pad = (n: number) => String(n).padStart(2, "0");

// Every part of this page depends on the slug, and all four pages are prerendered, so a
// navigation here waits for the ready page instead of showing an empty placeholder.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.intro, alternates: { canonical: `/services/${slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const i = services.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = services[i];
  const next = services[(i + 1) % services.length];
  const work = projects.filter((p) => (s.work as string[]).includes(p.name));

  return (
    <>
    <main id="top" className="page">
      <section className="page-hero wrap">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/services">Services</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{s.name}</span>
        </nav>
        <div className="svc-hero-grid">
          <div>
            <p className="kicker">Service {pad(i + 1)}</p>
            <h1 className="page-title" data-split>{s.title} <span className="dim">{s.sub}</span></h1>
            <p className="page-lead dim" data-reveal>{s.intro}</p>
            <div className="hero-ctas" data-reveal>
              <CtaButton href="/#onboard" tone="blue" sub="Free intro call · No obligation">Start a project</CtaButton>
              <CtaButton href="/#pricing" tone="white">See pricing</CtaButton>
            </div>
          </div>
          <div className="svc-hero-art" data-card aria-hidden="true">
            <ServiceArt i={i} className="big-art" />
            <span className="svc-hero-num">{pad(i + 1)}</span>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="head">
          <p className="kicker">What’s included</p>
          <h2 className="title" data-split>Everything you need. <span className="dim">Nothing you don’t.</span></h2>
        </div>
        <ol className="inc-grid" data-grid>
          {s.included.map((x, j) => (
            <li key={x.t} className="inc-card" data-tilt>
              <span className="inc-num">{pad(j + 1)}</span>
              <h3>{x.t}</h3>
              <p className="dim">{x.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="deliver dark">
        <Seam dark="bottom" />
        <div className="wrap deliver-grid">
          <div className="deliver-side">
            <p className="kicker">How we deliver it</p>
            <h2 className="title" data-split>Four steps. <span className="dim">No surprises.</span></h2>
            <p className="head-text dim" data-reveal>Every step ends with something you can see and approve before we move on.</p>
          </div>
          <ol className="deliver-list">
            {s.steps.map((x, j) => (
              <li key={x.t} className="deliver-row" data-card>
                <span className="deliver-num">{pad(j + 1)}</span>
                <div>
                  <h3>{x.t}</h3>
                  <p className="dim">{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="seam-wrap"><Seam dark="top" /></div>

      <section className="section wrap">
        <p className="kicker">Tools</p>
        <h2 className="tools-title" data-split>The stack. <span className="dim">Chosen for the job.</span></h2>
        <ul className="tool-cloud" data-grid>{s.tools.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      {work.length > 0 && (
        <section className="section wrap">
          <div className="head">
            <p className="kicker">Related work</p>
            <h2 className="title" data-split>Built by our team. <span className="dim">For real clients.</span></h2>
          </div>
          <ul className="work-grid" data-grid>
            {work.map((p) => (
              <li key={p.name}>
                <Link href="/#work" className="work-card">
                  <span className="work-frame"><Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 90vw, 33vw" /></span>
                  <span className="work-meta"><b>{p.name}</b><span className="dim">{p.kind}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section wrap faq">
        <div className="faq-side">
          <p className="kicker">FAQ</p>
          <h2 className="title" data-split>Questions about <span className="dim">{s.name}.</span></h2>
          <p className="head-text dim" data-reveal>Something else on your mind? Ask on a free intro call.</p>
        </div>
        <FaqGroups groups={[{ group: s.name, items: s.faqs }]} />
      </section>

      <section className="section wrap">
        <Link href={`/services/${next.slug}`} className="next-svc" data-card>
          <span className="next-label">Next service</span>
          <span className="next-name">{next.name}</span>
          <span className="svc-go" aria-hidden="true"><Arrow /></span>
        </Link>
      </section>
    </main>
    <Motion />
    </>
  );
}
