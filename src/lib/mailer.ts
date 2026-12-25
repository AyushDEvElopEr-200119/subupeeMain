import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/siteData";

export type Mail = { to: string; replyTo: string; subject: string; text: string; html?: string; icalEvent?: { method: string; filename: string; content: string } };

const user = process.env.SMTP_USER || "subupee@gmail.com";
// Google shows app passwords in groups of four; the spaces are not part of them.
const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");
const port = Number(process.env.SMTP_PORT) || 465;

export const mailReady = Boolean(pass);

let transport: ReturnType<typeof nodemailer.createTransport> | undefined;

/** Sends from the studio's own mailbox (Gmail unless SMTP_HOST says otherwise). Throws when it is refused. */
export async function sendMail(mail: Mail) {
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com", port, secure: port === 465, requireTLS: true,
    auth: { user, pass }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
  });
  await transport.sendMail({ from: { name: site.legalName, address: user }, ...mail });
}
