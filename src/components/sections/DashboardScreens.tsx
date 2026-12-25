"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { applications, channels, heroProducts, orderStages, queue, reorderPoint, roles, stockLevels, stores, warehouses, type Console, type ConsoleId, type Role } from "@/data/previews";
import { money } from "@/data/siteData";

type Kpi = { label: string; value: ReactNode; note: string };
type ScreenProps = { c: Console };

/** Shared frame: halftone chart, two figures, the working area, and who may do what. */
function Frame({ c, kpis, title, children }: { c: Console; kpis: [Kpi, Kpi]; title: string; children: ReactNode }) {
  const [role, setRole] = useState<Role>("Owner");
  const canEdit = c.permissions[0].roles.includes(role);
  return (
    <div className="scr" role="region" aria-label={`${c.name}, sample data`}>
      <DotChart c={c} />
      <dl className="scr-kpis">
        {kpis.map((k) => <div key={k.label}><dt>{k.label}</dt><dd key={String(k.value)}>{k.value}</dd><dd className="scr-note">{k.note}</dd></div>)}
      </dl>
      <section className="scr-work">
        <header><h3>{title}</h3>{!canEdit && <span className="scr-lock">Read only for viewers</span>}</header>
        {/* A disabled fieldset switches off every control inside it at once. */}
        <fieldset disabled={!canEdit}>{children}</fieldset>
      </section>
      <div className="scr-roles">
        <fieldset className="scr-seg">
          <legend>View as</legend>
          {roles.map((r) => <label key={r}><input type="radio" name={`role-${c.id}`} checked={role === r} onChange={() => setRole(r)} /><span>{r}</span></label>)}
        </fieldset>
        <ul>{c.permissions.map((p) => { const ok = p.roles.includes(role); return <li key={p.label} className={ok ? "is-ok" : ""}><span className="sr">{ok ? "Allowed: " : "No access: "}</span><i aria-hidden="true" />{p.label}</li>; })}</ul>
      </div>
    </div>
  );
}

/** Columns printed as halftone dots, from zero. Pointing at one puts its value in the headline. */
function DotChart({ c }: { c: Console }) {
  const { label, note, labels, values, prefix = "", total } = c.chart;
  const [at, setAt] = useState(-1);
  const max = Math.max(...values);
  const show = (n: number) => prefix + n.toLocaleString("en-US");
  const rest = total ? values.reduce((a, b) => a + b, 0) : values[values.length - 1];
  const lit = at < 0 ? (total ? -1 : values.length - 1) : at;
  return (
    <figure className="dc">
      <figcaption><span>{at < 0 ? label : labels[at]}</span><strong>{show(at < 0 ? rest : values[at])}</strong><span className="dc-note">{at < 0 ? note : label.replace(/ (today|this week|in June).*/, "")}</span></figcaption>
      <ul onPointerLeave={() => setAt(-1)}>
        {values.map((v, n) => (
          <li key={labels[n]} tabIndex={0} aria-label={`${labels[n]}: ${show(v)}`} className={lit < 0 || lit === n ? "is-lit" : ""} onPointerEnter={() => setAt(n)} onFocus={() => setAt(n)} onBlur={() => setAt(-1)}>
            <span className="dc-track"><i style={{ height: `${(v / max) * 100}%`, animationDelay: `${n * 0.05}s` }} /></span>
            <small>{labels[n]}</small>
          </li>
        ))}
      </ul>
    </figure>
  );
}

const Thumb = ({ product }: { product: number }) => <span className="scr-thumb"><Image src={heroProducts[product].image} alt="" fill sizes="56px" /></span>;

function StoresScreen({ c }: ScreenProps) {
  const [on, setOn] = useState(stores.map(() => true));
  const live = on.filter(Boolean).length;
  const top = Math.max(...stores.map((s) => s.orders));
  return (
    <Frame c={c} title="Stores" kpis={[{ label: "Stores live", value: `${live}/${stores.length}`, note: live === stores.length ? "All online" : `${stores.length - live} paused` }, { label: "Team members", value: "38", note: "4 invited" }]}>
      <ul className="scr-rows">
        {stores.map((s, n) => (
          <li key={s.name} className={`st ${on[n] ? "" : "is-off"}`}>
            <div><b>{s.name}</b><span>{s.market}</span></div>
            <div className="st-orders"><span className="meter"><i style={{ width: `${(s.orders / top) * 100}%` }} /></span><span>{s.orders} orders</span></div>
            <button type="button" role="switch" aria-checked={on[n]} aria-label={`${s.name} live`} className="sw" onClick={() => setOn(on.map((v, k) => (k === n ? !v : v)))}><i /><span aria-hidden="true">{on[n] ? "Live" : "Paused"}</span></button>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function OrdersScreen({ c }: ScreenProps) {
  const [stage, setStage] = useState(queue.map((q) => q.stage));
  const count = (n: number) => stage.filter((s) => s === n).length;
  return (
    <Frame c={c} title="Order queue" kpis={[{ label: "To pack", value: count(0), note: count(0) ? "Due today" : "Queue is clear" }, { label: "Average dispatch", value: "5.2 h", note: "Target 6 h" }]}>
      <div className="kan">
        {orderStages.map((name, n) => (
          <div key={name} className="kan-col">
            <h4>{name}<span>{count(n)}</span></h4>
            <ul>
              {queue.map((q, k) => stage[k] === n && (
                <li key={q.id}>
                  <Thumb product={q.product} />
                  <div><b>{q.id}</b><span>{q.customer}</span></div>
                  {n < 2
                    ? <button type="button" className="act" aria-label={`Mark ${q.id} as ${orderStages[n + 1].toLowerCase()}`} onClick={() => setStage(stage.map((s, x) => (x === k ? s + 1 : s)))}>{n ? "Deliver" : "Ship"}</button>
                    : <span className="done">{money(heroProducts[q.product].price)}</span>}
                </li>
              ))}
            </ul>
            {!count(n) && <p className="kan-empty">Nothing here</p>}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function StockScreen({ c }: ScreenProps) {
  const [levels, setLevels] = useState(stockLevels);
  const low = levels.flat().filter((n) => n < reorderPoint).length;
  const top = Math.max(...stockLevels.flat());
  /** Half the gap between the fullest and the emptiest warehouse moves across. */
  const transfer = (row: number) => setLevels(levels.map((r, k) => {
    if (k !== row) return r;
    const hi = r.indexOf(Math.max(...r)), lo = r.indexOf(Math.min(...r)), move = Math.floor((r[hi] - r[lo]) / 2);
    return r.map((n, x) => (x === hi ? n - move : x === lo ? n + move : n));
  }));
  return (
    <Frame c={c} title="Stock by warehouse" kpis={[{ label: "Low stock", value: low, note: low ? `Below ${reorderPoint} units` : "Every shelf is covered" }, { label: "SKUs tracked", value: "2,340", note: "3 warehouses" }]}>
      <ul className="scr-rows">
        {levels.map((r, k) => {
          const short = r.some((n) => n < reorderPoint);
          return (
            <li key={heroProducts[k].id} className="wh">
              <Thumb product={k} /><b>{heroProducts[k].name}</b>
              <ul className="wh-levels">
                {r.map((n, x) => <li key={x} className={n < reorderPoint ? "is-low" : ""}><span>{warehouses[x]}<b>{n}{n < reorderPoint && " low"}</b></span><span className="meter"><i style={{ width: `${(n / top) * 100}%` }} /></span></li>)}
              </ul>
              {short ? <button type="button" className="act" aria-label={`Transfer ${heroProducts[k].name} to ${warehouses[r.indexOf(Math.min(...r))]}`} onClick={() => transfer(k)}>Transfer</button> : <span className="done">Balanced</span>}
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function VendorsScreen({ c }: ScreenProps) {
  const [done, setDone] = useState<("" | "Approved" | "Declined")[]>(applications.map(() => ""));
  const waiting = done.filter((d) => !d).length;
  const set = (n: number, v: "" | "Approved" | "Declined") => setDone(done.map((d, k) => (k === n ? v : d)));
  return (
    <Frame c={c} title="Applications" kpis={[{ label: "Active vendors", value: 26 + done.filter((d) => d === "Approved").length, note: waiting ? `${waiting} waiting for review` : "Nothing to review" }, { label: "Next payout", value: "$18,240", note: "Friday" }]}>
      <ul className="ven">
        {applications.map((v, n) => (
          <li key={v.name} className={done[n] ? `is-${done[n].toLowerCase()}` : ""}>
            <span className="ven-mark" aria-hidden="true">{v.name[0]}</span>
            <b>{v.name}</b><span>{v.category}, {v.listings} listings</span>
            <div className="ven-acts">
              {done[n]
                ? <><strong role="status">{done[n]}</strong><button type="button" className="undo" aria-label={`Undo ${v.name}`} onClick={() => set(n, "")}>Undo</button></>
                : <><button type="button" className="act" aria-label={`Approve ${v.name}`} onClick={() => set(n, "Approved")}>Approve</button><button type="button" className="act act-soft" aria-label={`Decline ${v.name}`} onClick={() => set(n, "Declined")}>Decline</button></>}
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function RevenueScreen({ c }: ScreenProps) {
  const [targets, setTargets] = useState(channels.map((x) => x.target));
  const step = (n: number, by: number) => setTargets(targets.map((t, k) => (k === n ? Math.min(90000, Math.max(2000, t + by)) : t)));
  const met = channels.filter((x, n) => x.revenue >= targets[n]).length;
  return (
    <Frame c={c} title="Channels against target" kpis={[{ label: "On target", value: `${met}/${channels.length}`, note: met === channels.length ? "Every channel" : "Channels this month" }, { label: "Average order", value: "$74", note: "+$3 on May" }]}>
      <ul className="scr-rows">
        {channels.map((x, n) => {
          const ok = x.revenue >= targets[n];
          return (
            <li key={x.name} className="ch">
              <div><b>{x.name}</b><span className={ok ? "tone-ok" : "tone-low"}>{ok ? "On target" : `${money(targets[n] - x.revenue)} short`}</span></div>
              <strong>{money(x.revenue)}</strong>
              <span className="meter meter-target"><i style={{ width: `${(x.revenue / 90000) * 100}%` }} /><u style={{ left: `${(targets[n] / 90000) * 100}%` }} /></span>
              <div className="ch-step">
                <button type="button" aria-label={`Lower ${x.name} target`} onClick={() => step(n, -2000)}>−</button>
                <span><small>Target</small>{money(targets[n])}</span>
                <button type="button" aria-label={`Raise ${x.name} target`} onClick={() => step(n, 2000)}>+</button>
              </div>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

const SCREENS: Record<ConsoleId, (p: ScreenProps) => ReactNode> = { super: StoresScreen, orders: OrdersScreen, stock: StockScreen, vendors: VendorsScreen, revenue: RevenueScreen };

export default function DashboardScreen({ c }: ScreenProps) {
  const Screen = SCREENS[c.id];
  return <Screen c={c} />;
}
