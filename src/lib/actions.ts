import type { Prefill } from "@/data/siteData";
import type { LeadInput } from "./leadSchema"; // types only, so zod stays out of the browser bundle

/** What a button anywhere on the site can ask for. Plain data, so server components can pass it along. */
export type SiteAction =
  | { type: "booking" }
  | { type: "blueprint" }
  | { type: "access"; topic: string; title: string; kicker?: string; done?: string }
  | { type: "prefill"; prefill: Prefill };

export const ACTION_EVENT = "subupee:action";
export const TOAST_EVENT = "subupee:toast";
export const SCROLL_EVENT = "subupee:scroll";

export function runAction(action: SiteAction) {
  window.dispatchEvent(new CustomEvent<SiteAction>(ACTION_EVENT, { detail: action }));
  if (action.type === "prefill") scrollToId("onboard");
}
export const toast = (message: string) => window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));

/** Smooth scroll through Lenis when it is running (Motion answers the event), else a plain jump. */
export function scrollToId(id: string) {
  const unhandled = window.dispatchEvent(new CustomEvent<string>(SCROLL_EVENT, { detail: id, cancelable: true }));
  if (unhandled) document.getElementById(id)?.scrollIntoView();
}

/** `meeting`: a Google Meet link was emailed to the visitor. */
export type LeadResult = { ok: true; meeting?: boolean } | { ok: false; error: string; fields?: Record<string, string[] | undefined> };
export async function sendLead(lead: LeadInput): Promise<LeadResult> {
  try {
    const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    return await res.json();
  } catch {
    return { ok: false, error: "The connection failed. Your details are still here, so please try again." };
  }
}
