// Illustrative carpet weaving scenario. No production records or client APIs.
export const modes = ["Planning", "Operations", "Quality"] as const;
export type Mode = (typeof modes)[number];
export const loomIds = Array.from({ length: 11 }, (_, i) => i + 1);
export const label = (id: number) => "Loom " + String(id).padStart(2, "0");
export const format = (v: number) => Math.round(v).toLocaleString("en-US");
export const pct = (v: number) => v.toFixed(1) + "%";
export const sales = [
  94, 103, 88, 78, 115, 131, 110, 98, 89, 118, 99, 86, 108, 121, 104,
];
export const defects = [
  "Weave faults",
  "Shade variation",
  "Edge defects",
  "Pile height",
];
// Each roll failing first inspection is assigned exactly one primary issue.
export function record(day: number, id: number, hours: number) {
  const rate = 10 + ((id * 7) % 11);
  const plan = Math.round(
    (rate * 20 * (sales[day - 1] + ((id * day * 13) % 27) - 13)) / 100,
  );
  const change = (id + day) % 6 === 0 ? 2 : (id * day) % 4 === 0 ? 1 : 0;
  const capacity = (hours - change) * rate;
  const idle =
    0.25 * (((day * id * 19 + day * 5 + id * 3) % 16) + (id === 6 ? 10 : 0));
  const target = rate * (20 - change);
  const actual = Math.round((20 - change - idle) * rate);
  const inspected = Math.round(actual / 11);
  const rejects = [13, 23, 31, 43].map((mod, j) =>
    Number((day * 13 + id * 5 + day * id + 7 * j) % mod < 3),
  );
  return { day, plan, capacity, target, actual, idle, inspected, rejects };
}
export function report(length = 15, loom = 0, hours = 20) {
  const ids = loom ? [loom] : loomIds;
  const data = Array.from({ length }, (_, i) => {
    const rows = ids.map((id) => record(i + 1, id, hours));
    const sum = (
      key: "plan" | "capacity" | "target" | "actual" | "idle" | "inspected",
    ) => rows.reduce((a, r) => a + r[key], 0);
    const rejects = defects.map((_, k) =>
      rows.reduce((a, r) => a + r.rejects[k], 0),
    );
    const failed = rejects.reduce((a, b) => a + b, 0);
    return {
      day: i + 1,
      plan: sum("plan"),
      capacity: sum("capacity"),
      target: sum("target"),
      actual: sum("actual"),
      attainment: (100 * sum("actual")) / sum("target"),
      idle: sum("idle"),
      inspected: sum("inspected"),
      rejects,
      failed,
      yieldRate: 100 * (1 - failed / sum("inspected")),
    };
  });
  const total = (
    key:
      | "plan"
      | "capacity"
      | "target"
      | "actual"
      | "idle"
      | "inspected"
      | "failed",
  ) => data.reduce((a, r) => a + r[key], 0);
  const supply = total("capacity"),
    demand = total("plan"),
    output = total("actual"),
    target = total("target"),
    inspected = total("inspected"),
    failed = total("failed");
  const risk = data.filter((r) => r.plan > r.capacity);
  const shortages = risk.reduce((a, r) => a + r.plan - r.capacity, 0);
  const causes = defects
    .map((text, k) => ({
      text,
      value: data.reduce((a, r) => a + r.rejects[k], 0),
    }))
    .sort((a, b) => b.value - a.value);
  const machines = loomIds.map((id) => {
    const series = data.map((r) => record(r.day, id, 20));
    const attain =
      (100 * series.reduce((a, r) => a + r.actual, 0)) /
      series.reduce((a, r) => a + r.target, 0);
    return { id, attain };
  });
  return {
    data,
    demand,
    supply,
    output,
    target,
    inspected,
    failed,
    firstPass: 100 * (1 - failed / inspected),
    utilization: (100 * demand) / supply,
    attainment: (100 * output) / target,
    downtime: total("idle"),
    risk,
    shortages,
    causes,
    machines,
  };
}
export type Report = ReturnType<typeof report>;
export function csv(mode: Mode, r: Report, loom: number, hours: number) {
  const title =
    mode === "Planning"
      ? ["Demand m2", "Capacity m2", "Scheduled hours per loom", "Shortfall m2"]
      : mode === "Operations"
        ? ["Output m2", "Target m2", "Lost hours", "Attainment %"]
        : [
            "Inspected rolls",
            "First-pass rolls",
            "First-pass yield %",
            ...defects,
          ];
  const rows = r.data.map((d) => [
    loom ? label(loom) : "All 11 looms",
    d.day,
    ...(mode === "Planning"
      ? [d.plan, d.capacity, hours, Math.max(0, d.plan - d.capacity)]
      : mode === "Operations"
        ? [d.actual, d.target, d.idle, ((d.actual / d.target) * 100).toFixed(2)]
        : [
            d.inspected,
            d.inspected - d.failed,
            d.yieldRate.toFixed(2),
            ...d.rejects,
          ]),
  ]);
  return [["Simulated scope", "Day", ...title], ...rows]
    .map((row) => row.join(","))
    .join("\r\n");
}
