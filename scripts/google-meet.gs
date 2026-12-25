/**
 * Google Apps Script, not part of the website build. It runs inside the studio's Google account and
 * makes one calendar event with its own Google Meet link for every booking on the website.
 *
 * Set up once at script.google.com, signed in as the studio:
 *   1. New project, paste this file, and put the SHA-256 (hex) of GOOGLE_MEET_SCRIPT_SECRET below.
 *      Only that fingerprint is kept here, so reading this script does not reveal the secret.
 *   2. Services (+), Google Calendar API, Add.
 *   3. Deploy, New deployment, Web app. Execute as: Me. Who has access: Anyone.
 *   4. Put the web app address (it ends in /exec) in GOOGLE_MEET_SCRIPT_URL.
 */
const SECRET_SHA256 = "PASTE_THE_FINGERPRINT_HERE";
const MINUTES = 15;

function sha256(text) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text).map((b) => ((b + 256) % 256).toString(16).padStart(2, "0")).join("");
}

function doPost(e) {
  const reply = (data) => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse(e.postData.contents);
    if (sha256(String(body.secret)) !== SECRET_SHA256) return reply({ error: "not allowed" });

    const start = new Date(body.start);
    const wait = start.getTime() - Date.now();
    if (!(wait > 0 && wait < 30 * 24 * 3600 * 1000)) return reply({ error: "bad time" });
    const end = new Date(start.getTime() + MINUTES * 60000);

    lock.waitLock(8000); // two visitors at the same moment cannot take the same time
    const window = { timeMin: start.toISOString(), timeMax: end.toISOString(), items: [{ id: "primary" }] };
    if (Calendar.Freebusy.query(window).calendars.primary.busy.length) return reply({ busy: true });

    const event = Calendar.Events.insert({
      summary: "Discovery call: " + String(body.name).slice(0, 100),
      description: "Booked on the website by " + body.email,
      start: { dateTime: start.toISOString() }, end: { dateTime: end.toISOString() },
      attendees: [{ email: body.email }],
      conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
    }, "primary", { conferenceDataVersion: 1, sendUpdates: "none" }); // the website sends the emails

    return reply({ link: event.hangoutLink, uid: event.iCalUID });
  } catch (err) {
    return reply({ error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
