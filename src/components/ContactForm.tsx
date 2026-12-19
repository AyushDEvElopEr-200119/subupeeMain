"use client";

import { useRef, useState, type FormEvent } from "react";
import { contactServices, pricing, site } from "@/content";

type State = "idle" | "sending" | "sent" | "error";
const LABELS: Record<State, string> = { idle: "Send message", sending: "Sending…", sent: "Message ready", error: "Check the form" };

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const timer = useRef(0);

  // No backend yet: after a short "sending" beat, opens the visitor's mail app with the message filled in.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = `${d.get("first")} ${d.get("last")}`.trim();
    const lines = [
      d.get("message"), "",
      `Project size: ${d.get("size") || "Not given"}`,
      `Services: ${d.getAll("services").join(", ") || "Not given"}`, "",
      name, d.get("company"), d.get("email"),
    ].filter((l) => l !== null);
    const href = `mailto:${site.email}?subject=${encodeURIComponent(`New project from ${name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setState("sending");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setState("sent");
      window.location.href = href;
    }, 900);
  }

  const invalid = () => {
    setState("error");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1400);
  };

  return (
    <form className="form" onSubmit={submit} onInvalidCapture={invalid} data-reveal>
      <div className="form-row">
        <label className="field">First name<input name="first" required autoComplete="given-name" /></label>
        <label className="field">Last name<input name="last" autoComplete="family-name" /></label>
      </div>
      <div className="form-row">
        <label className="field">Work email<input name="email" type="email" required autoComplete="email" /></label>
        <label className="field">Company name<input name="company" autoComplete="organization" /></label>
      </div>
      <label className="field">Project size
        <select name="size" defaultValue="">
          <option value="" disabled>Choose a project size</option>
          {pricing.plans.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name} {p.from === null ? "(price on request)" : `(from ${pricing.currency}${p.from.toLocaleString("en-US")})`}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label className="field">Message<textarea name="message" required rows={4} placeholder="What are you planning?" /></label>
      <fieldset>
        <legend>What do you need? <span className="dim">Select all that apply</span></legend>
        <div className="choices">
          {contactServices.map((s) => (
            <label key={s.name} className="choice">
              <input type="checkbox" name="services" value={s.name} />
              <span><b>{s.name}</b><small>{s.text}</small></span>
            </label>
          ))}
        </div>
      </fieldset>
      <button className={`cta cta-blue submit is-${state}`} disabled={state === "sending"}>
        <span className="submit-labels">
          {(Object.keys(LABELS) as State[]).map((k) => (
            <span key={k} className={k === state ? "is-on" : ""} aria-hidden={k !== state}>{LABELS[k]}</span>
          ))}
        </span>
        <span className="cta-chip" aria-hidden="true">
          <svg className="icon icon-arrow" viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          <svg className="icon icon-spin" viewBox="0 0 16 16"><path d="M8 2a6 6 0 1 1-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          <svg className="icon icon-check" viewBox="0 0 16 16"><path d="m3.5 8.4 3 3 6-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" pathLength="1" /></svg>
          <svg className="icon icon-alert" viewBox="0 0 16 16"><path d="M8 3.5v5.5M8 11.5v1" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </span>
      </button>
      <p className="form-note dim" role="status">
        {state === "sent"
          ? `Your mail app should now be open. If not, write to ${site.email}.`
          : state === "error" ? "Please fill in the highlighted fields." : "Opens a ready-to-send message in your mail app."}
      </p>
    </form>
  );
}
