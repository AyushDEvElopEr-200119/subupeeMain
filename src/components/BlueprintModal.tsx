"use client";

import { useState, type FormEvent } from "react";
import { downloads } from "@/data/siteData";
import { sendLead } from "@/lib/actions";
import CtaAction from "./CtaAction";
import { Field, Honeypot, SubmitButton, type FieldErrors } from "./LeadFields";

const { url } = downloads.blueprint;
function startDownload() {
  const a = document.createElement("a");
  a.href = url; a.download = url.slice(1);
  document.body.append(a); a.click(); a.remove();
}

/** Email form for the blueprint PDF. The file downloads by itself once the form is accepted. */
export default function BlueprintModal() {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<FieldErrors>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "");
    setBusy(true); setError(""); setFields({});
    const res = await sendLead({ leadType: "blueprint_download", name: get("name"), email: get("email"), company: get("company"), website: get("website") });
    setBusy(false);
    // Only a mistake in the form holds the file back. If our side fails, the visitor still gets what they asked for.
    if (!res.ok && res.fields) { setError(res.error); setFields(res.fields); return; }
    setDone(true);
    startDownload();
  }

  if (done) {
    return (
      <div role="status">
        <p className="kicker">Blueprint</p>
        <h2 className="dialog-title">Your download <span className="dim">has started.</span></h2>
        <p className="dim dialog-lead">Nothing happening? Use the link below.</p>
        <a className="wiz-pdf" href={url} download><b>2026 E-Commerce & App Blueprint</b><span>Download PDF</span></a>
        <div className="bp-next"><CtaAction action={{ type: "booking" }}>Book a 15-Min Live Walkthrough</CtaAction></div>
      </div>
    );
  }
  return (
    <>
      <p className="kicker">Free PDF, 5 pages</p>
      <h2 className="dialog-title">The 2026 <span className="nb">E-Commerce</span> <span className="dim">& App Blueprint.</span></h2>
      <p className="dim dialog-lead">What is in the suite, the 14-day roadmap, and what each tier costs.</p>
      <form className="booking" onSubmit={submit}>
        <Field label="Name" name="name" required minLength={2} autoComplete="name" error={fields.name} />
        <Field label="Work email" name="email" type="email" required autoComplete="email" error={fields.email} />
        <Field label="Company or store name" name="company" autoComplete="organization" error={fields.company} />
        <Honeypot />
        <SubmitButton busy={busy}>Download the PDF</SubmitButton>
        <p className="form-note dim" role="status">{error ? <span className="field-error">{error}</span> : "We may follow up once about your launch. No newsletter."}</p>
      </form>
    </>
  );
}
