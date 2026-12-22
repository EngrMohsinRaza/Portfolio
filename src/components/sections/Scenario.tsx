import { useState } from "react";
import {
  type Report,
  type Mode,
  type Settings,
  standard,
  format,
  pct,
} from "@/data/mill";
type FieldProps = {
  title: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onSet: (v: number) => void;
};
function Field({ title, unit, value, min, max, onSet }: FieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const bad =
    draft !== null &&
    (!draft ||
      !Number.isInteger(Number(draft)) ||
      Number(draft) < min ||
      Number(draft) > max);
  return (
    <label className="scenarioField">
      <span>{title}</span>
      <span className="fieldInput">
        <input
          type="number"
          inputMode="numeric"
          aria-label={title}
          aria-invalid={bad}
          value={draft ?? value}
          min={min}
          max={max}
          step={1}
          onChange={(e) => {
            const s = e.target.value;
            setDraft(s);
            const v = Number(s);
            if (s && Number.isInteger(v) && v >= min && v <= max) onSet(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          onBlur={() => setDraft(null)}
        />
        <small>{unit}</small>
      </span>
      {bad && (
        <em role="alert">
          Enter a whole number from {min} to {format(max)}.
        </em>
      )}
    </label>
  );
}
export function Scenario({
  r,
  base,
  mode,
  change,
  hours,
  setHours,
}: {
  r: Report;
  base: Report;
  mode: Mode;
  change: (v: Partial<Settings>) => void;
  hours: number;
  setHours: (n: number) => void;
}) {
  const { extra, efficiency, saved, prevent, goal } = r.settings;
  const planning = mode === "Planning",
    ops = mode === "Operations";
  const remaining = r.supply - r.demand;
  const worst = r.data.reduce((a, b) =>
    a.plan - a.capacity > b.plan - b.capacity ? a : b,
  );
  const needed = Math.max(
    0,
    Math.ceil((r.inspected * goal) / 100) - (r.inspected - r.failed),
  );
  const example = planning
    ? "Try a rush order"
    : ops
      ? "Try saving 45 min"
      : "Try 50% fewer defects";
  const changed = planning
    ? extra !== 0 || efficiency !== standard.efficiency || hours !== 20
    : ops
      ? saved !== 0
      : prevent !== 0 || goal !== 98;
  function preset() {
    if (planning) {
      change({ extra: Math.round(base.demand * 0.1), efficiency: 92 });
      setHours(22);
    } else if (ops) change({ saved: 45 });
    else change({ prevent: 50, goal: 98 });
  }
  function reset() {
    if (planning) {
      change({ extra: 0, efficiency: 92 });
      setHours(20);
    } else if (ops) change({ saved: 0 });
    else change({ prevent: 0, goal: 98 });
  }
  const insight = planning
    ? [
        remaining < 0
          ? format(-remaining) + " m² short overall"
          : remaining === 0
            ? "Total capacity matches demand"
            : format(remaining) + " m² spare overall",
        r.risk.length
          ? "Day " +
            worst.day +
            " has the largest gap of " +
            format(worst.plan - worst.capacity) +
            " m². " +
            (remaining < 0
              ? hours < 24
                ? "Add hours or move part of the order to a later date."
                : "Looms are at 24 hours. Split the order or negotiate a later date."
              : "Check whether you can weave some orders earlier.")
          : "All daily orders fit the schedule. Confirm yarn and staffing before release.",
      ]
    : ops
      ? [
          "+" + format(r.output - base.output) + " m² of output",
          (base.downtime - r.downtime).toFixed(1) +
            " loom hours recovered. Target attainment moves from " +
            pct(base.attainment) +
            " to " +
            pct(r.attainment) +
            ".",
        ]
      : [
          needed
            ? format(needed) +
              (needed === 1 ? " more roll" : " more rolls") +
              " must pass"
            : "Yield target met",
          (base.failed === r.failed
            ? format(r.failed) +
              (r.failed === 1 ? " roll needs review. " : " rolls need review. ")
            : format(base.failed - r.failed) +
              (base.failed - r.failed === 1
                ? " fewer flagged roll. "
                : " fewer flagged rolls. ")) +
            format(r.inspected - r.failed) +
            " of " +
            format(r.inspected) +
            " rolls pass the first inspection.",
        ];
  return (
    <div className="whatIf">
      <div className="ask">
        <div>
          <h4>
            {planning
              ? "Can we fit another order?"
              : ops
                ? "What if we reduce downtime?"
                : "Can we reach the quality target?"}
          </h4>
          <p>
            {planning
              ? "The extra order is spread evenly over the selected days. Efficiency reduces rated output after planned changeovers."
              : ops
                ? "Recover up to this many minutes of unplanned downtime per loom each day. The target uses a 20-hour schedule."
                : "Set a first-pass yield target, then model how many defects you could prevent before inspection."}
          </p>
        </div>
        <div className="examples">
          <button onClick={preset}>{example}</button>
          {changed && <button onClick={reset}>Undo changes</button>}
        </div>
      </div>
      <div className="scenarioInputs">
        {planning ? (
          <>
            <Field
              title="Extra order"
              min={0}
              max={100000}
              unit="m²"
              value={extra}
              onSet={(v) => change({ extra: v })}
            />
            <Field
              title="Daily loom hours"
              min={16}
              max={24}
              unit="h"
              value={hours}
              onSet={setHours}
            />
            <Field
              title="Efficiency"
              min={50}
              max={100}
              unit="%"
              value={efficiency}
              onSet={(v) => change({ efficiency: v })}
            />
          </>
        ) : ops ? (
          <Field
            title="Stop time saved"
            min={0}
            max={180}
            unit="min"
            value={saved}
            onSet={(v) => change({ saved: v })}
          />
        ) : (
          <>
            <Field
              title="Target yield"
              min={80}
              max={100}
              unit="%"
              value={goal}
              onSet={(v) => change({ goal: v })}
            />
            <Field
              title="Defects prevented"
              min={0}
              max={100}
              unit="%"
              value={prevent}
              onSet={(v) => change({ prevent: v })}
            />
          </>
        )}
        <div className="scenarioOutcome" role="status">
          <strong>{insight[0]}</strong>
          <span>{insight[1]}</span>
        </div>
      </div>
    </div>
  );
}
