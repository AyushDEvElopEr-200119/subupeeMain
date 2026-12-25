import "server-only";
import { readSlot, type Slot } from "./emailKit";
import type { Lead } from "./leadSchema";

/** A call that is on the studio's calendar, with its own Google Meet link. */
export type Meeting = { slot: Slot; link: string; uid: string };

/**
 * Asks the script in the studio's Google account (scripts/google-meet.gs) for a calendar event with a new
 * Google Meet link. "busy" when that time is taken; null when it is not a booking, not set up, or it failed.
 * A booking is never lost over this: without a link it arrives as a request to confirm by hand.
 */
export async function bookMeeting(lead: Lead): Promise<Meeting | "busy" | null> {
  const { GOOGLE_MEET_SCRIPT_URL: url, GOOGLE_MEET_SCRIPT_SECRET: secret } = process.env;
  const slot = lead.leadType === "booking" ? readSlot(lead.slot, lead.timezone) : null;
  if (!url || !secret || !slot || slot.at.getTime() < Date.now()) return null;
  try {
    const res = await fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20_000),
      body: JSON.stringify({ secret, start: slot.at.toISOString(), name: lead.name, email: lead.email }),
    });
    const data = (await res.json()) as { busy?: boolean; link?: string; uid?: string; error?: string };
    if (data.busy) return "busy";
    if (!data.uid || !/^https:\/\/meet\.google\.com\/[a-z-]+$/.test(data.link ?? "")) throw new Error(data.error || "no link in the answer");
    return { slot, link: data.link!, uid: data.uid };
  } catch (e) {
    console.error("[leads] Google Meet link not made:", e instanceof Error ? e.message : e);
    return null;
  }
}
