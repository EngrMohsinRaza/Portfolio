"use client";
import { useState } from "react";
import {
  Layers,
  ClipboardList,
  UsersRound,
  ChartNoAxesCombined,
  Truck,
  ArrowRight,
  PanelsTopLeft,
  ChevronDown,
  Boxes,
  Table2,
  FileSpreadsheet,
  Code2,
} from "lucide-react";
import { format } from "@/data/mill";
const areas = [
  {
    name: "Planning",
    Icon: ClipboardList,
    title: "Order allocation",
    detail:
      "Split a carpet order between two looms. Each allocation stays linked to the parent order so planners can check the total before production starts.",
  },
  {
    name: "Production",
    Icon: Layers,
    title: "Production tracking",
    detail:
      "Compare completed area with each loom’s share of the order. The remaining balance helps supervisors prioritize the next shift.",
  },
  {
    name: "Attendance",
    Icon: UsersRound,
    title: "Shift coverage",
    detail:
      "Check required staffing against attendance before assigning operators. A shortage in one section can hold up the rest of the order.",
  },
  {
    name: "Dashboards",
    Icon: ChartNoAxesCombined,
    title: "Management reporting",
    detail:
      "Bring order progress, staffing and yarn availability into one view. The lowest coverage figure tells the shift lead where to investigate first.",
  },
  {
    name: "Supply chain",
    Icon: Truck,
    title: "Material availability",
    detail:
      "Compare required yarn against stock allocated to this order. A material shortage can be addressed before the scheduled loom change.",
  },
];
const orders = [
  {
    id: "WO-2401",
    style: "Indigo runner",
    area: 2400,
    team: [7, 4, 3],
    stock: [1450, 850, 610],
    progress: [0.84, 0.56],
  },
  {
    id: "WO-2402",
    style: "Diamond weave",
    area: 3600,
    team: [8, 5, 2],
    stock: [2150, 1150, 790],
    progress: [0.57, 0.8],
  },
  {
    id: "WO-2403",
    style: "Sandstone rug",
    area: 1800,
    team: [8, 5, 3],
    stock: [1250, 670, 525],
    progress: [0.98, 0.89],
  },
];
const skills = [
  {
    name: "MS Excel",
    Icon: FileSpreadsheet,
    use: "Capacity models and work studies",
  },
  {
    name: "Google Sheets",
    Icon: Table2,
    use: "Shared production and order records",
  },
  {
    name: "ERP systems",
    Icon: Boxes,
    use: "Orders, materials and traceability",
  },
  { name: "Power BI", Icon: ChartNoAxesCombined, use: "Performance reporting" },
  {
    name: "AI-driven web apps",
    Icon: Code2,
    use: "Custom planning and workflow tools",
  },
];
function initialOrder(order: (typeof orders)[number]) {
  const share = Math.round(order.area * 0.6);
  return {
    share,
    made: order.progress.map((p, i) =>
      Math.round(p * (i ? order.area - share : share)),
    ),
    team: order.team,
    stock: order.stock,
  };
}
export function Systems() {
  const [tab, setTab] = useState(0);
  const [index, setIndex] = useState(0);
  const { area, style, id } = orders[index];
  const [scenario, setScenario] = useState(() => orders.map(initialOrder));
  const { share, made, team, stock } = scenario[index];
  function edit(change: Partial<ReturnType<typeof initialOrder>>) {
    setScenario((all) =>
      all.map((state, i) => (i === index ? { ...state, ...change } : state)),
    );
  }
  const split = [share, area - share];
  const remaining = area - made[0] - made[1];
  const increment = Math.min(100, remaining);
  function addOutput() {
    const a = Math.min(split[0] - made[0], increment);
    edit({ made: [made[0] + a, made[1] + increment - a] });
  }

  const required = [8, 5, 3];
  const yarn = [0.6, 0.32, 0.24].map((n) => Math.round(n * area));
  const total = (s: number[]) => s.reduce((a, b) => a + b, 0);
  const coverage = (s: number[], need: number[]) =>
    Math.round(
      (100 * s.reduce((a, b, i) => a + Math.min(b, need[i]), 0)) / total(need),
    );
  const rows = [
    split.map(
      (n, i) =>
        [
          "Split " + (i ? "B" : "A") + "  ·  Loom 0" + (i ? 7 : 3),
          n,
          area,
          "m²",
        ] as const,
    ),
    made.map((n, i) => ["Loom 0" + (i ? 7 : 3), n, split[i], "m²"] as const),
    team.map(
      (n, i) =>
        [
          ["Weaving", "Finishing", "Inspection"][i],
          n,
          required[i],
          "people",
        ] as const,
    ),
    [
      coverage(made, split),
      coverage(team, required),
      coverage(stock, yarn),
    ].map(
      (n, i) =>
        [
          ["Order completed", "Staffing covered", "Yarn covered"][i],
          n,
          100,
          "%",
        ] as const,
    ),
    stock.map(
      (n, i) =>
        [["Pile yarn", "Warp yarn", "Weft yarn"][i], n, yarn[i], "kg"] as const,
    ),
  ][tab];
  const notes = [
    "Allocated " + format(area) + " m² across two linked work orders.",
    format(area - total(made)) + " m² left to weave.",
    total(team) === total(required)
      ? "All scheduled positions covered."
      : total(required) - total(team) + " open positions on this shift.",
    Math.round((total(made) / area) * 100) + "% of the order woven.",
    stock.every((n, i) => n >= yarn[i])
      ? "All yarn requirements covered."
      : format(yarn.reduce((a, n, i) => a + Math.max(0, n - stock[i]), 0)) +
        " kg of yarn still required.",
  ];
  return (
    <section id="systems">
      <div className="wrap block">
        <div className="eyebrow">Digital manufacturing</div>
        <h2>
          Custom mini‑ERP systems<span>.</span>
        </h2>
        <p className="copy">
          I combine expertise in MS Excel, Google Sheets and ERP systems with
          custom AI-driven web applications. Try a sample order across five
          workflows. Changes stay in this demo.
        </p>
        <div className="system">
          <div
            className="sysTabs"
            role="group"
            aria-label="Application modules"
          >
            {areas.map(({ name, Icon }, i) => (
              <button
                key={name}
                aria-pressed={tab === i}
                onClick={() => setTab(i)}
              >
                <Icon size={20} />
                {name}
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
          <div className="sysText" aria-live="polite">
            <span className="mono">Module 0{tab + 1} / 05</span>
            <h3>{areas[tab].title}</h3>
            <p>{areas[tab].detail}</p>
            <button onClick={() => setTab((tab + 1) % 5)}>
              Next module <ArrowRight size={16} />
            </button>
          </div>
          <div className="appView">
            <div className="appTop">
              <span>
                <PanelsTopLeft size={16} />
                Order demo
              </span>
              <div>
                <select
                  aria-label="Example order"
                  value={index}
                  onChange={(e) => setIndex(+e.target.value)}
                >
                  {orders.map(({ id }, i) => (
                    <option value={i} key={id}>
                      {id}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} />
              </div>
            </div>
            <div className="sample">
              <div className={"swatch fabric" + index} />
              <div>
                <h4>{style}</h4>
                <small>
                  {format(area)} m² · {id}
                </small>
              </div>
            </div>
            <div key={tab + "-" + index} className="readings">
              {rows.map(([title, n, max, unit]) => (
                <div key={title}>
                  {title}
                  <b>
                    {format(n)} / {format(max)} {unit}
                  </b>
                  <div>
                    <i
                      style={{ width: Math.min(100, (100 * n) / max) + "%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="result" aria-live="polite">
              {notes[tab]}
            </div>
            <div className="tryOrder">
              {tab === 0 && (
                <label>
                  Loom 03 allocation <b>{format(share)} m²</b>
                  <input
                    aria-label="Loom 03 allocation"
                    type="range"
                    min={made[0]}
                    max={area - made[1]}
                    disabled={!remaining}
                    value={share}
                    onChange={(e) => edit({ share: +e.target.value })}
                  />
                </label>
              )}
              {tab === 1 && (
                <button disabled={!remaining} onClick={addOutput}>
                  {remaining ? "Record " + increment + " m²" : "Order complete"}
                </button>
              )}
              {tab === 2 && (
                <button
                  disabled={total(team) === total(required)}
                  onClick={() => edit({ team: required })}
                >
                  {total(team) === total(required)
                    ? "Shift covered"
                    : "Fill open positions"}
                </button>
              )}
              {tab === 3 && (
                <button onClick={() => setTab(1)}>Update production</button>
              )}
              {tab === 4 && (
                <button
                  disabled={stock.every((n, i) => n >= yarn[i])}
                  onClick={() =>
                    edit({ stock: stock.map((n, i) => Math.max(n, yarn[i])) })
                  }
                >
                  {stock.every((n, i) => n >= yarn[i])
                    ? "Stock available"
                    : "Receive missing yarn"}
                </button>
              )}
              <button
                className="reset"
                onClick={() => edit(initialOrder(orders[index]))}
              >
                Reset order
              </button>
            </div>
          </div>
        </div>
        <div className="skills">
          {skills.map(({ name, use, Icon }) => (
            <div key={name}>
              <Icon />
              <h4>{name}</h4>
              <p>{use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
