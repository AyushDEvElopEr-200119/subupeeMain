"use client";

import Image from "next/image";
import { useState } from "react";
import { team } from "@/data/siteData";

/**
 * Five tall panels printed in blue dots. The active one widens and its dots open into the full photo.
 * Hover needs real pointer movement: a widening panel slides others under a resting mouse, which
 * would otherwise steal the panel from keyboard focus.
 */
export default function CrewPanels() {
  const [active, setActive] = useState(0);
  return (
    <ul className="crew" data-grid>
      {team.map((m, i) => (
        <li key={m.role} className={`crew-panel ${active === i ? "is-on" : ""}`} onPointerMove={(e) => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) setActive(i); }}>
          <Image src={m.photo || m.image} alt={m.photo && m.name ? `Portrait of ${m.name}` : m.alt} fill sizes="(max-width: 1000px) 92vw, 560px" />
          <span className="crew-dots" aria-hidden="true" />
          <span className="crew-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div className="crew-copy">
            <h3><button type="button" aria-expanded={active === i} onClick={() => setActive(i)} onFocus={() => setActive(i)}>{m.name || m.role}</button></h3>
            <div className="crew-more">
              {m.name && <p>{m.role}</p>}
              <p>{m.focus}</p>
              {(m.linkedin || m.github) && (
                <p className="crew-links">
                  {m.linkedin && <a className="text-link" href={m.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                  {m.github && <a className="text-link" href={m.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
                </p>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
