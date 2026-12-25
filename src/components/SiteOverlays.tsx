"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { whatsappUrl } from "@/data/siteData";
import { ACTION_EVENT, TOAST_EVENT, sendLead, toast, type SiteAction } from "@/lib/actions";
import BlueprintModal from "./BlueprintModal";
import BookingPanel from "./BookingPanel";
import Dialog from "./Dialog";
import { Field, Honeypot, SubmitButton, type FieldErrors } from "./LeadFields";
import WhatsAppButton from "./WhatsAppButton";

/** Booking, access and blueprint windows, the chat button and the toast. Mounted once in the layout; opened by runAction(). */
export default function SiteOverlays() {
  const [action, setAction] = useState<SiteAction | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const a = (e as CustomEvent<SiteAction>).detail;
      setAction(a.type === "prefill" ? null : a);
    };
    window.addEventListener(ACTION_EVENT, on);
    return () => window.removeEventListener(ACTION_EVENT, on);
  }, []);
  // Ignore a window's late close event when another one has already replaced it.
  const close = (type: SiteAction["type"]) => () => setAction((a) => (a?.type === type ? null : a));

  return (
    <>
      <Dialog open={action?.type === "booking"} onClose={close("booking")} label="Book a 15-minute discovery call" side>
        <p className="kicker">Discovery call</p>
        <h2 className="dialog-title">15 minutes. <span className="dim">Straight to the point.</span></h2>
        <p className="dim dialog-lead">Tell us what you are launching. You will speak to an engineer and leave with a clear next step.</p>
        <BookingPanel />
        {whatsappUrl && <p className="dialog-alt">Prefer chat? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>}
      </Dialog>
      <Dialog open={action?.type === "access"} onClose={close("access")} label={action?.type === "access" ? action.title : "Request access"}>
        {action?.type === "access" && <AccessForm {...action} />}
      </Dialog>
      <Dialog open={action?.type === "blueprint"} onClose={close("blueprint")} label="Get the 2026 E-Commerce & App Blueprint">
        <BlueprintModal />
      </Dialog>
      <WhatsAppButton />
      <Toast />
    </>
  );
}

function AccessForm({ topic, title, kicker = "Demo access", done: doneText = "We will send the access details to your inbox." }: Extract<SiteAction, { type: "access" }>) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<FieldErrors>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "");
    setBusy(true); setError(""); setFields({});
    const res = await sendLead({ leadType: "access", topic, name: get("name"), email: get("email"), company: get("company"), website: get("website") });
    setBusy(false);
    if (res.ok) { setDone(true); toast("Request sent."); } else { setError(res.error); setFields(res.fields ?? {}); }
  }

  return (
    <>
      <p className="kicker">{kicker}</p>
      <h2 className="dialog-title">{title}</h2>
      <p className="dim dialog-lead">{topic}</p>
      {done ? (
        <div className="booking-done" role="status"><b>Request received</b><p className="dim">{doneText}</p></div>
      ) : (
        <form className="booking" onSubmit={submit}>
          <Field label="Name" name="name" required minLength={2} autoComplete="name" error={fields.name} />
          <Field label="Work email" name="email" type="email" required autoComplete="email" error={fields.email} />
          <Field label="Company or store URL" name="company" autoComplete="organization" error={fields.company} />
          <Honeypot />
          <SubmitButton busy={busy}>Send request</SubmitButton>
          <p className="form-note dim" role="status">{error ? <span className="field-error">{error}</span> : "We only use your details to reply."}</p>
        </form>
      )}
    </>
  );
}

function Toast() {
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  useEffect(() => {
    const el = ref.current!;
    let timer = 0;
    const on = (e: Event) => {
      setText((e as CustomEvent<string>).detail);
      // A popover sits in the top layer, so the toast also shows above an open dialog.
      if (el.matches(":popover-open")) el.hidePopover();
      el.showPopover();
      clearTimeout(timer);
      timer = window.setTimeout(() => el.hidePopover(), 4500);
    };
    window.addEventListener(TOAST_EVENT, on);
    return () => { clearTimeout(timer); window.removeEventListener(TOAST_EVENT, on); };
  }, []);
  return <div ref={ref} popover="manual" className="toast" role="status"><i className="live" />{text}</div>;
}
