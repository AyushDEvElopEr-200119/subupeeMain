"use client";

import Image from "next/image";
import type { Project } from "@/data/siteData";
import CtaAction from "../CtaAction";
import Dialog from "../Dialog";

/** Case study drawer: problem, architecture, outcome, features and stack. */
export default function SelectedWorkModal({ project: p, onClose }: { project: Project | null; onClose: () => void }) {
  const shots = p ? (p.screenshots.length ? p.screenshots : [{ src: p.image, alt: p.alt }]) : [];
  return (
    <Dialog open={!!p} onClose={onClose} label={p ? `${p.name} case study` : "Case study"} side>
      {p && (
        <article className="case">
          <p className="kicker">{p.kind}</p>
          <h2 className="dialog-title">{p.name}</h2>
          {shots.map((s) => <div key={s.src} className="case-shot"><Image src={s.src} alt={s.alt} fill sizes="(max-width: 700px) 92vw, 600px" /></div>)}
          <h3>The problem</h3><p>{p.problem}</p>
          <h3>What we built</h3><p>{p.built}</p>
          <h3>The outcome</h3>
          <dl className="case-out">{p.outcome.map((o) => <div key={o.label}><dt>{o.label}</dt><dd>{o.value}</dd></div>)}</dl>
          <h3>Core features shipped</h3>
          <ul className="case-list">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <h3>Tech stack</h3>
          <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="case-end">
            <CtaAction onRun={onClose} action={{ type: "prefill", prefill: { ...p.similar, reference: `${p.name} (${p.kind})` } }}>Build Something Similar</CtaAction>
            {p.liveUrl && <a className="text-link" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit live site</a>}
          </div>
        </article>
      )}
    </Dialog>
  );
}
