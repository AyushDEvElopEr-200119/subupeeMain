"use client";

import { downloads } from "@/data/siteData";
import { runAction } from "@/lib/actions";

/** Quiet secondary call to action; opens the blueprint form. */
export default function BlueprintLink() {
  return (
    <button type="button" className="bp-link" onClick={() => runAction({ type: "blueprint" })}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
      <span>{downloads.blueprint.cta}</span>
    </button>
  );
}
