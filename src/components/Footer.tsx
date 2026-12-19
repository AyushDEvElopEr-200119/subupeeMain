import Link from "next/link";
import { closing, footerCols, nav, services, site } from "@/content";
import DotField from "./DotField";
import { Arrow, CtaButton, Mark } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

/** Closing call to action, site links and the dotted wordmark, shared by every page. */
export default function Footer() {
  const projectsCol = footerCols.find((c) => c.title === "Projects");
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="closing">
          <h2 className="closing-title" data-split>{closing.lead}<br /><span className="dim">{closing.rest}</span></h2>
          <div className="hero-ctas" data-reveal>
            <CtaButton href="/#contact" tone="blue" sub="Free intro call · No obligation">Start a project</CtaButton>
            <CtaButton href="/#pricing" tone="white">See pricing</CtaButton>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="bar brand" aria-label={`${site.name} home`}>
              <span className="tile"><Mark /></span>
              <span className="brand-name">{site.name.toUpperCase()}</span>
            </Link>
            <p className="dim">Design, development, APIs and payments. A tech agency that builds products to last.</p>
            <p className="status"><i className="live" />{site.status[0]}</p>
          </div>
          <div className="footer-col">
            <p className="kicker">Explore</p>
            <ul>{nav.map((l, i) => <li key={l.href}><Link href={l.href}><span>{pad(i + 1)}</span>{l.label}</Link></li>)}</ul>
          </div>
          <div className="footer-col">
            <p className="kicker">Services</p>
            <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          {projectsCol && (
            <div className="footer-col">
              <p className="kicker">Projects</p>
              <ul>{projectsCol.links.map((l) => <li key={l}><Link href="/#work">{l}</Link></li>)}</ul>
            </div>
          )}
        </div>
        <div className="footer-end">
          <span>© 2026 {site.legalName}. All rights reserved.</span>
          <a href="#top" className="to-top">Back to top <Arrow up /></a>
        </div>
      </div>
      <DotField shape={{ text: site.name.toUpperCase() }} className="footer-mark" step={4.5} radius={1.35} introDelay={0} mode="fluid" tracking={0.045} />
    </footer>
  );
}
