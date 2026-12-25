import { z } from "zod";
import { config } from "@/data/siteData";
import { deliverLead } from "@/lib/deliverLead";
import { leadSchema } from "@/lib/leadSchema";
import { createRateLimit } from "@/lib/rateLimit";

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

  // A filled honeypot is a bot: answer as usual, deliver nothing.
  if (parsed.data.website) return Response.json({ ok: true });

  if (!(await deliverLead(parsed.data))) return fail(503, `We could not send this right now. Please write to ${config.email}.`);
  return Response.json({ ok: true }, { status: 201 });
}
