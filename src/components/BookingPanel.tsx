"use client";

import { useState, type FormEvent } from "react";
import { config } from "@/data/siteData";
import { sendLead, toast } from "@/lib/actions";
import { Field, Honeypot, SubmitButton, type FieldErrors } from "./LeadFields";

const TIMES = ["09:00", "11:00", "14:00", "16:00", "18:00"];

/** The next five weekdays, in the visitor's own time zone. */
function nextDays() {
  const days: Date[] = [];
  const d = new Date();
  while (days.length < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6) days.push(new Date(d));
  }
  return days;
}

/** Calendly when NEXT_PUBLIC_CALENDLY_URL is set; otherwise the visitor proposes a time and it arrives as a lead. */
export default function BookingPanel({ known }: { known?: { name: string; email: string } }) {
  const [days] = useState(nextDays);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [linkSent, setLinkSent] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<FieldErrors>({});

  if (config.calendlyUrl) {
    return <iframe className="booking-frame" src={config.calendlyUrl} title="Book a 15-minute discovery call" loading="lazy" />;
  }

  const label = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!time) { setError("Choose a time first."); return; }
    const d = new FormData(e.currentTarget);
    const slot = `${label(days[day])}, ${time}`;
    setBusy(true); setError(""); setFields({});
    const res = await sendLead({
      leadType: "booking", slot, timezone, trap: String(d.get("trap") ?? ""),
      name: known?.name ?? String(d.get("name")), email: known?.email ?? String(d.get("email")),
    });
    setBusy(false);
    if (res.ok) { setDone(slot); setLinkSent(Boolean(res.meeting)); toast(res.meeting ? "Call booked." : "Call request sent."); } else { setError(res.error); setFields(res.fields ?? {}); }
  }

  if (done) {
    return (
      <div className="booking-done" role="status">
        <b>{linkSent ? "Call booked for" : "Call requested for"} {done}</b>
        <p className="dim">{timezone} time. {linkSent ? "Your Google Meet link is in your inbox. Check Spam if you do not see it." : "We will confirm by email, or suggest the nearest free slot."}</p>
      </div>
    );
  }
  return (
    <form className="booking" onSubmit={submit}>
      <fieldset>
        <legend>Pick a day</legend>
        <div className="pills">
          {days.map((d, i) => (
            <label key={i} className="pill"><input type="radio" name="day" checked={day === i} onChange={() => setDay(i)} />
              <span>{d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span></label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Pick a time <span className="dim">{timezone}</span></legend>
        <div className="pills">
          {TIMES.map((t) => <label key={t} className="pill"><input type="radio" name="time" checked={time === t} onChange={() => { setTime(t); setError(""); }} /><span>{t}</span></label>)}
        </div>
      </fieldset>
      {!known && (
        <div className="form-row">
          <Field label="Name" name="name" required minLength={2} autoComplete="name" error={fields.name} />
          <Field label="Work email" name="email" type="email" required autoComplete="email" error={fields.email} />
        </div>
      )}
      <Honeypot />
      <SubmitButton busy={busy}>Book this time</SubmitButton>
      <p className="form-note dim" role="status">{error ? <span className="field-error">{error}</span> : "A 15-minute video call. The details arrive by email."}</p>
    </form>
  );
}
