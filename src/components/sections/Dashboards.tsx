"use client";
import { useState, useRef, useEffect } from "react";
import {
  CalendarDays,
  Activity,
  ShieldCheck,
  Download,
  Expand,
  Shrink,
  ChevronDown,
  Lightbulb,
  RotateCcw,
  Layers3,
} from "lucide-react";
import {
  type Report,
  type Mode,
  report,
  format,
  pct,
  modes,
  loomIds,
  label,
  csv,
} from "@/data/mill";

import { Scenario } from "./Scenario";
import { standard } from "@/data/mill";

const icons = [CalendarDays, Activity, ShieldCheck];
function Trend({ r, mode }: { r: Report; mode: Mode }) {
  const [day, setDay] = useState(4);
  const days = r.data.length;
  const index = Math.min(days - 1, day);
  const planning = mode === "Planning",
    quality = mode === "Quality";
  const unit = quality ? "%" : "m²";
  const a = r.data.map((d) =>
    planning ? d.plan : quality ? d.yieldRate : d.actual,
  );
  const b = r.data.map((d) =>
    planning ? d.capacity : quality ? r.goal : d.target,
  );
  const step = quality
    ? Math.max(1, Math.ceil((100 - Math.min(...a, r.goal, 97)) / 4))
    : Math.ceil(Math.max(...a, ...b) / 4 / (a[0] > 700 ? 250 : 25)) *
      (a[0] > 700 ? 250 : 25);
  const max = quality ? 100 : step * 4;
  const min = max - step * 4;
  const y = (n: number) => (200 * (max - n)) / (max - min);
  const x = (i: number) => (600 * (i + 0.5)) / days;
  const pos = (v: number, i: number) => x(i) + "," + y(v);
  const points = a.map(pos).join(" ");
  const secondary = planning
    ? "Capacity"
    : quality
      ? "Target yield"
      : "Production target";
  const primary = planning
    ? "Order demand"
    : quality
      ? "First-pass yield"
      : "Woven output";
  const reading = (n: number) => (quality ? pct(n) : format(n) + " m²");
  const selected =
    primary +
    " " +
    reading(a[index]) +
    " · " +
    secondary +
    " " +
    reading(b[index]);
  return (
    <div className="chart tile">
      <div className="chartHeader">
        <h4>
          {planning
            ? "Daily capacity plan"
            : quality
              ? "First-pass quality"
              : "Daily production"}
        </h4>
        <span className="mono">{unit} / DAY</span>
      </div>
      <div className="legend">
        <span>{primary}</span>
        <span>{secondary}</span>
      </div>
      <div className="graph">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="rule" style={{ top: i * 25 + "%" }}>
            <span>{format(max - step * i)}</span>
          </div>
        ))}
        <svg
          viewBox="0 0 600 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--a)" stopOpacity=".46" />
              <stop offset="1" stopColor="var(--a)" stopOpacity=".01" />
            </linearGradient>
            <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#65f7e2" />
              <stop offset="1" stopColor="#087fb1" stopOpacity=".4" />
            </linearGradient>
          </defs>
          {mode === "Operations" ? (
            a.map((n, i) => (
              <rect
                key={i}
                x={x(i) - 150 / days}
                y={y(n)}
                width={300 / days}
                height={200 - y(n)}
                rx="3"
                fill="url(#bar)"
                opacity={index === i ? 1 : 0.78}
              />
            ))
          ) : (
            <>
              <polygon
                points={x(0) + ",200 " + points + " " + x(days - 1) + ",200"}
                fill="url(#area)"
              />
              <polyline
                points={points}
                stroke="var(--a)"
                strokeWidth="2.8"
                vectorEffect="non-scaling-stroke"
                fill="none"
                strokeLinejoin="round"
              />
            </>
          )}
          <polyline
            points={b.map(pos).join(" ")}
            stroke="#b69bff"
            strokeWidth="2.3"
            vectorEffect="non-scaling-stroke"
            fill="none"
            strokeDasharray="6 5"
          />
        </svg>
        {a.map((n, i) => (
          <div
            className={"mark " + (i === index ? "current" : "")}
            key={i}
            style={{ left: x(i) / 6 + "%" }}
          >
            <i style={{ top: y(n) / 2 + "%" }} />
            {(days < 9 || i % 2 === 0) && (
              <small>{String(i + 1).padStart(2, "0")}</small>
            )}
          </div>
        ))}
        <input
          type="range"
          aria-label="Inspect day"
          aria-valuetext={"Day " + (index + 1) + ", " + selected}
          min="1"
          max={days}
          value={index + 1}
          onChange={(e) => setDay(Number(e.target.value) - 1)}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            if (e.pointerType === "mouse")
              setDay(
                Math.min(
                  days - 1,
                  Math.max(
                    0,
                    Math.floor(((e.clientX - rect.left) * days) / rect.width),
                  ),
                ),
              );
          }}
        />
      </div>
      <div className="cursorInfo">
        <b>Day {index + 1}</b>
        <span>{selected}</span>
      </div>
    </div>
  );
}
function Metrics({ r, mode }: { r: Report; mode: Mode }) {
  const values =
    mode === "Planning"
      ? [
          ["Order demand", format(r.demand), "m²"],
          ["Available capacity", format(r.supply), "m²"],
          ["Capacity load", pct(r.utilization), ""],
          ["Overloaded days", r.risk.length, "/ " + r.data.length],
        ]
      : mode === "Operations"
        ? [
            ["Woven output", format(r.output), "m²"],
            ["Target attainment", pct(r.attainment), ""],
            ["Lost loom hours", Number(r.downtime.toFixed(2)), "h"],
            ["Output gap", format(r.target - r.output), "m²"],
          ]
        : [
            ["First-pass yield", pct(r.firstPass), ""],
            ["Inspected rolls", format(r.inspected), ""],
            ["Passed first time", format(r.inspected - r.failed), ""],
            ["Flagged rolls", format(r.failed), ""],
          ];
  return (
    <dl className="metrics">
      {values.map(([text, value, unit]) => (
        <div key={text}>
          <dt>{text}</dt>
          <dd>
            {value} <small>{unit}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Inspector({
  r,
  mode,
  hours,
  setHours,
  loom,
  setLoom,
}: {
  r: Report;
  mode: Mode;
  hours: number;
  setHours: (v: number) => void;
  loom: number;
  setLoom: (v: number) => void;
}) {
  if (mode === "Planning")
    return (
      <div className="inspector tile">
        <h4>Capacity simulator</h4>
        <div className="gauge">
          <svg viewBox="0 0 220 120" aria-hidden="true">
            <defs>
              <linearGradient id="dial">
                <stop stopColor="#327ffd" />
                <stop offset=".72" stopColor="#49ffe0" />
                <stop offset="1" stopColor="#ffbf82" />
              </linearGradient>
            </defs>
            <path
              d="M14 107a96 96 0 0 1 192 0"
              pathLength="100"
              fill="none"
              stroke="#1c3147"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M14 107a96 96 0 0 1 192 0"
              pathLength="100"
              fill="none"
              stroke="url(#dial)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={Math.min(100, r.utilization / 1.5) + " 100"}
            />
            <path d="M153 32.5l10-17.3" stroke="#fcfcff" strokeWidth="2.7" />
          </svg>
          <div>
            <strong>{pct(r.utilization)}</strong>
            <small>Demand / capacity</small>
          </div>
        </div>
        <div className="ticks">
          <span>0%</span>
          <span>100% at white mark</span>
          <span>150%+</span>
        </div>
        <label className="adjust">
          Hours per loom per day <b>{hours} h</b>
          <input
            type="range"
            min="16"
            max="24"
            value={hours}
            onChange={(e) => setHours(+e.target.value)}
          />
        </label>
        <p>
          Move the slider to adjust daily hours. A load above 100% means demand
          exceeds the period’s capacity.
        </p>
      </div>
    );
  if (mode === "Operations")
    return (
      <div className="inspector tile">
        <h4>Attainment by loom</h4>
        <div className="fleet">
          {r.machines.map(({ id, attain }) => (
            <button
              key={id}
              onClick={() => setLoom(loom === id ? 0 : id)}
              aria-pressed={id === loom}
              style={{
                color:
                  attain < 85
                    ? "#ffc18b"
                    : attain < 90
                      ? "#84bbff"
                      : "var(--a)",
              }}
            >
              {label(id)}
              <strong>{pct(attain)}</strong>
            </button>
          ))}
          <button onClick={() => setLoom(0)} aria-pressed={loom === 0}>
            All looms
            <Layers3 size={18} />
          </button>
        </div>
        <p>
          Choose a loom to inspect its output. Amber marks attainment below 85%.
        </p>
      </div>
    );
  return (
    <div className="inspector tile">
      <h4>Primary defects</h4>
      <div className="faults">
        {r.causes.map((c) => (
          <div key={c.text}>
            {c.text}
            <b>{c.value}</b>
            <div>
              <i
                style={{
                  width: (100 * c.value) / (r.causes[0].value || 1) + "%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p>
        Each flagged roll counts once, under its main defect. The first-pass
        target is {r.goal}%.
      </p>
    </div>
  );
}
function advice(mode: Mode, r: Report) {
  if (mode === "Planning") {
    if (!r.risk.length)
      return "Every day fits the available capacity. Confirm yarn availability before releasing the plan.";
    const spare = r.shortages + r.supply - r.demand;
    const overloaded =
      r.risk.length === 1 ? "One day is" : r.risk.length + " days are";
    return (
      overloaded +
      " overloaded by a total of " +
      format(r.shortages) +
      " m². " +
      (spare
        ? "Other days have " +
          format(spare) +
          " m² of spare capacity. Check due dates before moving work."
        : "No other day has spare capacity. Check staffing and yarn before extending loom hours.")
    );
  }
  if (mode === "Quality") {
    const worst = r.data.reduce((a, b) => (a.yieldRate < b.yieldRate ? a : b));
    return r.failed
      ? "Day " +
          worst.day +
          " had the lowest first-pass yield at " +
          pct(worst.yieldRate) +
          ". The most frequent issue across this period was " +
          r.causes[0].text.toLowerCase() +
          " (" +
          pct((100 * r.causes[0].value) / r.failed) +
          " of flagged rolls)."
      : "Every inspected roll passed the first check. Keep the next scheduled sample.";
  }
  const worst = r.data.reduce((a, b) =>
    a.actual / a.target < b.actual / b.target ? a : b,
  );
  if (r.downtime === 0)
    return "All modeled stop time has been recovered. Output now matches the scheduled target.";
  return (
    "Day " +
    worst.day +
    " had the lowest attainment at " +
    pct(worst.attainment) +
    ". Review " +
    Number(worst.idle.toFixed(2)) +
    " lost loom hours that day before extending the schedule."
  );
}
export function Dashboards() {
  const [mode, setMode] = useState<Mode>("Planning");
  const [length, setLength] = useState(15);
  const [loom, setLoom] = useState(0);
  const [hours, setHours] = useState(20);
  const [large, setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [inputs, setInputs] = useState(standard);
  const base = report(length, loom, 20);
  const r = report(length, loom, hours, {
    ...inputs,
    saved: mode === "Operations" ? inputs.saved : 0,
    prevent: mode === "Quality" ? inputs.prevent : 0,
  });

  useEffect(() => {
    const sync = () => {
      const tab = modes.find((m) => "#" + m.toLowerCase() === location.hash);
      if (tab) setMode(tab);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (large) dialog.current?.showModal();
  }, [large]);
  function choose(m: Mode) {
    setMode(m);
    history.replaceState(history.state, "", "#" + m.toLowerCase());
  }
  function download() {
    const u = URL.createObjectURL(
      new Blob([csv(mode, r, loom, hours)], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = u;
    a.download = "simulated-" + mode.toLowerCase() + "-" + length + "d.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 10000);
  }
  const board = (
    <div className="board">
      <div className="command">
        <div className="boardTabs" role="group" aria-label="Dashboard views">
          {modes.map((m, i) => {
            const Icon = icons[i];
            return (
              <button
                aria-pressed={mode === m}
                key={m}
                onClick={() => choose(m)}
              >
                <Icon size={18} />
                {m}
              </button>
            );
          })}
        </div>
        <div className="tools">
          <span>
            <select
              aria-label="Loom"
              value={loom}
              onChange={(e) => setLoom(+e.target.value)}
            >
              <option value="0">All 11 looms</option>
              {loomIds.map((id) => (
                <option key={id} value={id}>
                  {label(id)}
                </option>
              ))}
            </select>
            <ChevronDown />
          </span>
          <span>
            <select
              aria-label="Period"
              value={length}
              onChange={(e) => setLength(+e.target.value)}
            >
              <option value="7">7 days</option>
              <option value="15">15 days</option>
            </select>
            <ChevronDown />
          </span>
          <button
            aria-label="Reset filters"
            title="Reset filters"
            onClick={() => {
              setLength(15);
              setHours(20);
              setLoom(0);
              setInputs(standard);
            }}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Download CSV"
            title="Download CSV"
            onClick={download}
          >
            <Download />
          </button>
          <button
            aria-label={large ? "Exit expanded view" : "Expand dashboard"}
            title={large ? "Exit expanded view" : "Expand dashboard"}
            onClick={() => (large ? dialog.current?.close() : setLarge(true))}
          >
            {large ? <Shrink /> : <Expand />}
          </button>
        </div>
      </div>
      <div className="boardLine">
        <strong>
          <i />
          {mode === "Planning"
            ? "Production planning"
            : mode === "Operations"
              ? "Loom operations"
              : "Quality management"}
        </strong>
        <span>Simulated data</span>
      </div>
      <Scenario
        key={mode}
        mode={mode}
        r={r}
        base={base}
        change={(v) => setInputs((s) => ({ ...s, ...v }))}
        hours={hours}
        setHours={setHours}
      />
      <Metrics mode={mode} r={r} />
      <div className="charts">
        <Trend mode={mode} r={r} />
        <Inspector {...{ r, mode, hours, setHours, loom, setLoom }} />
      </div>
      <div className="advice" aria-live="polite">
        <Lightbulb />
        {advice(mode, r)}
      </div>
    </div>
  );
  return (
    <section id="dashboards" className="wrap block dash">
      {modes.map((m) => (
        <span key={m} className="anchor" id={m.toLowerCase()} />
      ))}
      <div className="eyebrow">Data analytics</div>
      <h2>
        Factory dashboards<span>.</span>
      </h2>
      <p className="copy">
        Choose a dashboard, then edit the figures or try a preset. Each
        simulation starts with the same 11 carpet looms. Select a day on the
        chart to see its numbers.
      </p>
      {large ? <div className="boardSpace" /> : board}
      <dialog
        aria-label="Expanded factory dashboard"
        ref={dialog}
        onClose={() => setLarge(false)}
      >
        {large && board}
      </dialog>
    </section>
  );
}
