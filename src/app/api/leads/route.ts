import { z } from "zod";
import { config } from "@/data/siteData";
import { deliverLead, greetVisitor, mayGreet } from "@/lib/deliverLead";
import { leadSchema } from "@/lib/leadSchema";
import { bookMeeting } from "@/lib/meeting";
import { createRateLimit } from "@/lib/rateLimit";

/** Making a Meet link and sending three emails takes a few seconds. */
export const maxDuration = 60;
const MAX_BYTES = 20_000;
const limit = createRateLimit(8, 10 * 60_000);
const fail = (status: number, error: string, extra: object = {}, headers?: HeadersInit) => Response.json({ ok: false, error, ...extra }, { status, headers });

export async function POST(request: Request) {
  // JSON only: browsers then need a CORS preflight, so other sites cannot post here.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "Send JSON.");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
  const wait = limit(ip);
  if (wait) return fail(429, "Too many requests. Please try again in a few minutes.", {}, { "Retry-After": String(wait) });

  if (Number(request.headers.get("content-length")) > MAX_BYTES) return fail(413, "That message is too long.");
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return fail(413, "That message is too long.");
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return fail(400, "The request could not be read."); }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return fail(422, "Please check the highlighted fields.", { fields: z.flattenError(parsed.error).fieldErrors });

  // Likely a bot, or too many tries: the studio still gets it, but nothing goes to the address it typed.
  const lead = parsed.data;
  const greet = mayGreet(lead);
  const booked = greet ? await bookMeeting(lead) : null;
  if (!(await deliverLead(lead, booked))) return fail(503, `We could not send this right now. Please write to ${config.email}.`);
  const meeting = greet && (await greetVisitor(lead, booked === "busy" ? null : booked));
  return Response.json({ ok: true, meeting }, { status: 201 });
}
