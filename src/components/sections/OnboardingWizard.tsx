"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { money, pricing, site, templates, wizard, type Currency, type ModuleId, type PathId, type Prefill, type TemplateId } from "@/data/siteData";
import { ACTION_EVENT, sendLead, toast, type SiteAction } from "@/lib/actions";
import { useCurrency } from "@/lib/currency";
import BookingPanel from "../BookingPanel";
import { Field, Honeypot, SubmitButton, type FieldErrors } from "../LeadFields";
import { Arrow } from "../ui";

const STEPS = ["Choose your path", "Platforms and modules", "Timeline and budget", "Project brief"];
type Draft = { path: PathId | ""; modules: ModuleId[]; template: TemplateId | ""; reference: string; timeline: string; budget: string };
const EMPTY: Draft = { path: "", modules: [], template: "", reference: "", timeline: "", budget: "" };

/** Starting price for the current choices, taken from the published pricing. */
function estimate(d: Draft, currency: Currency) {
  if (!d.path) return { price: "Choose a path", note: "Your starting price appears here." };
  if (d.path !== "suite") return { price: "Custom quote", note: d.path === "pod" ? "Monthly or per sprint, agreed on the call." : "Fixed price once the scope is agreed." };
  const plan = pricing[d.modules.includes("android") || d.modules.includes("ios") ? 1 : 0];
  return { price: `From ${money(plan.from![currency], currency)}`, note: `${plan.name}, ${plan.terms}.${d.modules.includes("apis") ? " Custom APIs are quoted on top." : ""}` };
}

export default function OnboardingWizard() {
  const currency = useCurrency();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Draft>(EMPTY);
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<FieldErrors>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const choosePath = (path: PathId, more: Partial<Prefill> = {}) => setD((x) => ({
    ...x, path, modules: more.modules ?? wizard.defaults[path],
    template: path === "suite" ? more.template ?? (more.reference === undefined ? x.template : "") : "", reference: more.reference ?? "",
  }));

  // Buttons elsewhere (templates, pricing, case studies) fill in the first step and move on to the second.
  useEffect(() => {
    const on = (e: Event) => {
      const a = (e as CustomEvent<SiteAction>).detail;
      if (a.type !== "prefill") return;
      choosePath(a.prefill.path, { ...a.prefill, reference: a.prefill.reference ?? "" });
      setSent(null); setError(""); setStep(1);
    };
    window.addEventListener(ACTION_EVENT, on);
    return () => window.removeEventListener(ACTION_EVENT, on);
  }, []);

  // After Continue or Back, move focus to the new step's heading so keyboard and screen reader users follow along.
  useEffect(() => { if (moved.current) heading.current?.focus({ preventScroll: true }); moved.current = false; }, [step, sent]);
  const go = (n: number) => { moved.current = true; setError(""); setStep(n); };

  const problem = [
    d.path ? "" : "Choose a path to continue.",
    d.modules.length ? "" : "Choose at least one module.",
    d.timeline && d.budget ? "" : "Choose a timeline and a budget range.",
  ][step];

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 3) { if (problem) setError(problem); else go(step + 1); return; }
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    setBusy(true); setError(""); setFields({});
    const res = await sendLead({
      leadType: "project", currency, path: d.path as PathId, modules: d.modules, template: d.template || undefined, reference: d.reference,
      timeline: d.timeline, budget: d.budget, name: get("name"), email: get("email"), company: get("company"), phone: get("phone"), notes: get("notes"), website: get("website"),
    });
    setBusy(false);
    if (!res.ok) { setError(res.error); setFields(res.fields ?? {}); return; }
    moved.current = true;
    setSent({ name: get("name"), email: get("email") });
    toast("Brief sent. Pick a time for your call.");
  }

  const est = estimate(d, currency);
  const radio = (name: "timeline" | "budget", options: string[]) => (
    <div className="pills">{options.map((o) => <label key={o} className="pill"><input type="radio" name={name} checked={d[name] === o} onChange={() => { setD({ ...d, [name]: o }); setError(""); }} /><span>{o}</span></label>)}</div>
  );

  return (
    <section id="onboard" className="section wrap contact">
      <div className="contact-side">
        <p className="kicker">Start your project</p>
        <h2 className="title" data-split>Four steps. <span className="dim">Then we talk.</span></h2>
        <p className="contact-lead dim" data-reveal>See a starting price as you choose, send the brief, and book your call on the last screen.</p>
        <dl className="est" aria-live="polite">
          <div className="est-price"><dt>Starting price</dt><dd>{est.price}</dd><dd className="dim">{est.note}</dd></div>
          {d.path && <div><dt>Path</dt><dd>{wizard.paths.find((p) => p.id === d.path)!.name}</dd></div>}
          {d.template && <div><dt>Template</dt><dd>{templates.find((t) => t.id === d.template)!.name}</dd></div>}
          {d.reference && <div><dt>Similar to</dt><dd>{d.reference}</dd></div>}
          {d.modules.length > 0 && <div><dt>Modules</dt><dd>{d.modules.map((m) => wizard.modules.find((x) => x.id === m)!.name).join(", ")}</dd></div>}
        </dl>
      </div>

      {sent ? (
        <div className="form wiz">
          <h3 ref={heading} tabIndex={-1} className="wiz-title">Thanks, {sent.name.split(" ")[0]}. Your brief is in.</h3>
          <p className="dim">Now book your 15-minute discovery call, and we will come prepared.</p>
          <BookingPanel known={sent} />
          <a className="wiz-pdf" href={site.pdf} download><b>Capability & Onboarding Summary</b><span>Download PDF</span></a>
        </div>
      ) : (
        <form className="form wiz" onSubmit={submit}>
          <ol className="wiz-steps" aria-label="Progress">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "is-done" : ""}>
                <button type="button" disabled={i >= step} onClick={() => go(i)} aria-label={`Step ${i + 1}: ${s}`}><span /></button>
              </li>
            ))}
          </ol>
          <div>
            <p className="wiz-count">Step {step + 1} of {STEPS.length}</p>
            <h3 ref={heading} tabIndex={-1} className="wiz-title">{STEPS[step]}</h3>
          </div>

          {step === 0 && (
            <fieldset><legend className="sr">Path</legend>
              <div className="choices">
                {wizard.paths.map((p) => <label key={p.id} className="choice"><input type="radio" name="path" checked={d.path === p.id} onChange={() => { choosePath(p.id); setError(""); }} /><span><b>{p.name}</b><small>{p.text}</small></span></label>)}
              </div>
            </fieldset>
          )}
          {step === 1 && (
            <>
              <fieldset><legend>What should it include?</legend>
                <div className="choices">
                  {wizard.modules.map((m) => <label key={m.id} className="choice"><input type="checkbox" checked={d.modules.includes(m.id)} onChange={(e) => { setD({ ...d, modules: e.target.checked ? [...d.modules, m.id] : d.modules.filter((x) => x !== m.id) }); setError(""); }} /><span><b>{m.name}</b></span></label>)}
                </div>
              </fieldset>
              {d.path === "suite" && (
                <label className="field"><span>Template <small>(optional)</small></span>
                  <select value={d.template} onChange={(e) => setD({ ...d, template: e.target.value as TemplateId | "" })}><option value="">Help me choose</option>{templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select>
                </label>
              )}
            </>
          )}
          {step === 2 && (
            <>
              <fieldset><legend>When do you want to launch?</legend>{radio("timeline", wizard.timelines)}</fieldset>
              <fieldset><legend>Budget range (USD)</legend>{radio("budget", wizard.budgets)}</fieldset>
            </>
          )}
          {step === 3 && (
            <>
              <div className="form-row">
                <Field label="Name" name="name" required minLength={2} autoComplete="name" error={fields.name} />
                <Field label="Work email" name="email" type="email" required autoComplete="email" error={fields.email} />
              </div>
              <div className="form-row">
                <Field label="Company or store URL" name="company" autoComplete="organization" error={fields.company} />
                <Field label="WhatsApp or phone" name="phone" type="tel" autoComplete="tel" error={fields.phone} />
              </div>
              <label className="field"><span>Notes <small>(optional)</small></span><textarea name="notes" rows={4} maxLength={4000} placeholder="What are you launching, and what matters most?" /></label>
              <Honeypot />
            </>
          )}

          <div className="wiz-foot">
            {step > 0 && <button type="button" className="round" aria-label="Back" onClick={() => go(step - 1)}><Arrow left /></button>}
            {step < 3 ? <button className="cta cta-blue"><span>Continue</span><span className="cta-chip" aria-hidden="true"><Arrow /></span></button> : <SubmitButton busy={busy}>Send brief and book a call</SubmitButton>}
          </div>
          <p className="form-note dim" role="status">{error ? <span className="field-error">{error}</span> : step === 3 ? "We only use your details to reply to this brief." : "No commitment. You can change everything on the call."}</p>
        </form>
      )}
    </section>
  );
}
