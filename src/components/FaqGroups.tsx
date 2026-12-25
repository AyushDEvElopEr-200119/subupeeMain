"use client";

import { useState } from "react";
import { faqGroups } from "@/data/siteData";

type Group = { group: string; items: { q: string; a: string }[] };

export default function FaqGroups({ groups = faqGroups }: { groups?: Group[] }) {
  const [open, setOpen] = useState("0-0");
  return (
    <div className="faq-groups">
      {groups.map((g, gi) => (
        <div key={g.group} className="faq-group" data-stagger>
          <p className="kicker">{g.group}</p>
          {g.items.map((f, i) => {
            const id = `${gi}-${i}`;
            const isOpen = open === id;
            return (
              <div key={f.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${id}`} onClick={() => setOpen(isOpen ? "" : id)}>
                    {f.q}
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${id}`} className="fold" inert={!isOpen}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
