"use client";

import { useState } from "react";
import { consoles } from "@/data/previews";
import CtaAction from "../CtaAction";
import DashboardScreen from "./DashboardScreens";

export default function DashboardPreview() {
  const [i, setI] = useState(0);
  const c = consoles[i];
  return (
    <div className="dash">
      <div className="dash-side">
        <div className="dash-list" role="group" aria-label="Choose a dashboard">
          {consoles.map((x, n) => (
            <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}><span>{String(n + 1).padStart(2, "0")}</span><b>{x.name}</b></button>
          ))}
        </div>
        <div className="dash-about" key={c.id}>
          <p>{c.text}</p>
          <CtaAction action={{ type: "access", title: "Request a sandbox login", topic: c.name }}>Request Sandbox Login</CtaAction>
        </div>
      </div>
      <DashboardScreen key={c.id} c={c} />
    </div>
  );
}
