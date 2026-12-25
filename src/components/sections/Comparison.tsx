import { comparison } from "@/data/siteData";

/** A real table. On small screens it scrolls sideways with the row names pinned. */
export default function Comparison() {
  return (
    <section id="compare" className="section wrap">
      <div className="head">
        <p className="kicker">Compare</p>
        <h2 className="title" data-split>Launch in days. <span className="dim">Own all of it.</span></h2>
      </div>
      <div className="cmp" role="region" aria-labelledby="cmp-title" tabIndex={0}>
        <table>
          <caption id="cmp-title" className="sr">Subupee 14-Day Engine compared with a traditional agency and DIY SaaS</caption>
          <thead><tr><td />{comparison.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>
            {comparison.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th>{r.cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
      <p className="cmp-note dim">{comparison.note}</p>
    </section>
  );
}
