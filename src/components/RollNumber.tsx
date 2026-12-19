/**
 * A number whose digits roll up like an odometer. Each digit is a 0–9 strip;
 * the strips slide into place once a parent gains `.is-in` (see Motion).
 */
export default function RollNumber({ value }: { value: number }) {
  const text = value.toLocaleString("en-US");
  let n = 0;
  return (
    <span className="roll-num" aria-label={text}>
      {[...text].map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} aria-hidden="true">{ch}</span>;
        const idx = n++;
        return (
          <span key={i} className="digit" aria-hidden="true" style={{ "--d": Number(ch), "--i": idx } as React.CSSProperties}>
            <span className="digit-strip">{"0123456789".split("").map((d) => <span key={d}>{d}</span>)}</span>
          </span>
        );
      })}
    </span>
  );
}
