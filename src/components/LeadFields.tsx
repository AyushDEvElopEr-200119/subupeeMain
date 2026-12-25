"use client";

import type { InputHTMLAttributes } from "react";

export type FieldErrors = Record<string, string[] | undefined>;

export function Field({ label, name, error, hint, ...input }: { label: string; name: string; error?: string[]; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = `err-${name}`;
  return (
    <label className="field">
      <span>{label}{!input.required && <small> (optional)</small>}</span>
      <input name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} {...input} />
      {error && <span className="field-error" id={id}>{error[0]}</span>}
      {hint && !error && <small>{hint}</small>}
    </label>
  );
}

/** Hidden from people and assistive tech; bots tend to fill it in. */
export const Honeypot = () => (
  <div className="trap" aria-hidden="true"><label><input type="checkbox" name="trap" tabIndex={-1} />Leave this unticked</label></div>
);

export function SubmitButton({ busy, children }: { busy: boolean; children: string }) {
  return (
    <button className={`cta cta-blue submit is-${busy ? "sending" : "idle"}`} disabled={busy}>
      <span>{busy ? "Sending…" : children}</span>
      <span className="cta-chip" aria-hidden="true">
        <svg className="icon icon-arrow" viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        <svg className="icon icon-spin" viewBox="0 0 16 16"><path d="M8 2a6 6 0 1 1-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      </span>
    </button>
  );
}
