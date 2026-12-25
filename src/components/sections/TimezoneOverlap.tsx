"use client";

import { useEffect, useState } from "react";
import { officeZone, overlaps, teamTools } from "@/data/siteData";

const DAY = 1440;
const SCALE = { from: 8 * 60, to: 24 * 60 }; // the part of the Bengaluru day the bars cover
const clocks = new Map<string, Intl.DateTimeFormat>();
/** Weekday and minutes since midnight in a time zone. */
function local(now: Date, zone: string) {
  if (!clocks.has(zone)) clocks.set(zone, new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }));
  const p = Object.fromEntries(clocks.get(zone)!.formatToParts(now).map((x) => [x.type, x.value]));
  return { day: p.weekday, min: Number(p.hour) * 60 + Number(p.minute) };
}
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const clock = (m: number) => { const t = ((m % DAY) + DAY) % DAY; return `${Math.floor(t / 60) % 12 || 12}:${String(t % 60).padStart(2, "0")} ${t < 720 ? "AM" : "PM"}`; };
const place = (m: number) => `${Math.min(100, Math.max(0, ((m - SCALE.from) / (SCALE.to - SCALE.from)) * 100))}%`;

function status(day: string, min: number, from: number, to: number) {
  const off = day === "Sat" || day === "Sun";
  if (!off && min >= from && min < to) return { on: true, text: "Overlapping now" };
  if (!off && min < from) { const n = from - min; return { on: false, text: `Starts in ${n >= 60 ? `${Math.floor(n / 60)}h ` : ""}${n % 60}m` }; }
  return { on: false, text: off || day === "Fri" ? "Back on Monday" : `Back tomorrow, ${clock(from)}` };
}

/**
 * Live Bengaluru time beside the daily overlap with each region. The server and the first
 * browser render show no time at all, so the clock can never cause a hydration mismatch.
 */
export default function TimezoneOverlap() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const office = now && local(now, officeZone.zone);

  return (
    <div className="tz">
      <div className="tz-now">
        <h3>Live in {officeZone.name}</h3>
        <p className="tz-clock">{office ? <time>{clock(office.min)}</time> : <span aria-hidden="true">--:--</span>} <small>{officeZone.short}</small></p>
        <p className="tz-tools-label">Daily communication</p>
        <ul className="tags">{teamTools.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <ul className="tz-list">
        {overlaps.map((o) => {
          const from = minutes(o.from), to = minutes(o.to);
          const there = now && local(now, o.zone);
          // Minutes Bengaluru is ahead right now, so daylight saving moves the bar by itself.
          const ahead = office && there ? (office.min - there.min + DAY) % DAY : 0;
          const s = there && status(there.day, there.min, from, to);
          return (
            <li key={o.region}>
              <div className="tz-row"><b>{o.region}</b><span>{there ? `${clock(there.min)} there` : "\u00a0"}</span></div>
              <p>{o.text}{o.hours && <span className="dim"> · {o.hours}</span>}</p>
              <div className="tz-bar" aria-hidden="true">
                {office && <><i style={{ left: place(from + ahead), right: `calc(100% - ${place(to + ahead)})` }} />{office.min >= SCALE.from && <u style={{ left: place(office.min) }} />}</>}
              </div>
              <div className="tz-row tz-small">
                <span className={s?.on ? "is-on" : ""}>{s?.text ?? "\u00a0"}</span>
                <span>{office ? `${clock(from + ahead)} – ${clock(to + ahead)} ${officeZone.short}` : "\u00a0"}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
