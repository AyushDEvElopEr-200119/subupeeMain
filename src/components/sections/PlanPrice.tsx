"use client";

import { currencies, money, type Currency } from "@/data/siteData";
import { setCurrency, useCurrency } from "@/lib/currency";

/** Segmented switch above the plans. Native radios, so arrow keys work. */
export function CurrencySwitch() {
  const code = useCurrency();
  return (
    <fieldset className="cur">
      <legend className="sr">Show prices in</legend>
      {currencies.map((c) => (
        <label key={c.code}><input type="radio" name="currency" value={c.code} checked={code === c.code} onChange={() => setCurrency(c.code)} /><span aria-hidden="true">{c.tab}</span><span className="sr">{c.name}</span></label>
      ))}
      <p className="sr" role="status">Prices shown in {currencies.find((c) => c.code === code)!.name}.</p>
    </fieldset>
  );
}

/** Plain text price; the key replays a short fade when the currency changes. */
export function PlanPrice({ from }: { from: Record<Currency, number> }) {
  const code = useCurrency();
  return <strong key={code} className={code === "USD" ? "" : "cur-in"}>{money(from[code], code)}</strong>;
}
