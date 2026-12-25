# Subupee Infotech website

Next.js (App Router), React and TypeScript, with GSAP and Lenis for motion.

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run generate:pdf         # rebuild the blueprint PDF in public/
npm run generate:nda         # rebuild the mutual NDA in public/
```

## Where things live

| Path | What it is |
|---|---|
| `src/data/siteData.ts` | Contact and company details, links, prices in five currencies, time zones, QR links, templates, case studies, team, FAQ |
| `src/data/previews.ts` | Sample figures inside the interactive previews |
| `src/components/sections/` | One file per home page section |
| `src/app/api/leads/route.ts` | Receives every form: validation, honeypot, rate limit |
| `src/lib/deliverLead.ts` | Emails each lead to the studio, thanks the visitor, optional webhook |
| `scripts/` | Writes the blueprint and NDA PDFs. Stops with an error if any text would overflow |
| `src/app/subupee-capability-summary.pdf/` | The PDF, generated from `siteData.ts` at build time |

## Before launch

1. Set `GMAIL_APP_PASSWORD` for subupee@gmail.com. Every form then emails the details there and a thank-you to the visitor (designs in `src/lib/greeting.ts` and `src/lib/leadEmail.ts`). Set up `scripts/google-meet.gs` and `GOOGLE_MEET_SCRIPT_URL` + `GOOGLE_MEET_SCRIPT_SECRET` to give every booking its own Google Meet link, sent in a second email (`src/lib/meetingEmail.ts`). Without it, or `LEADS_WEBHOOK_URL`, production answers forms with an error. In development, leads are printed to the terminal.
2. Set `NEXT_PUBLIC_CALENDLY_URL`. Until then visitors propose a time, which arrives as a lead.
3. In `siteData.ts`, add team names and profile links, demo URLs and case study screenshots.
4. Set `NEXT_PUBLIC_WHATSAPP_NUMBER`. The floating button stays hidden without it.
5. In `siteData.ts`, fill in `company.registration` (GSTIN), `config.profiles` (LinkedIn, GitHub, X, Clutch) and `phoneTest` (APK and TestFlight links). Until then the QR codes open the web preview.
6. Have a lawyer review the NDA wording in `scripts/generate-nda-pdf.ts`.

Prices per currency are fixed amounts in `siteData.ts`, not live conversions. Run `npm run generate:pdf` after changing USD prices or contact details.

Every form posts JSON with a `leadType`: `project`, `booking`, `access` or `blueprint_download`. If delivery fails, a blueprint visitor still gets the PDF; the failure is in the server log.

The rate limit is kept in memory per server instance. On a host that runs many instances, back it with a shared store.
