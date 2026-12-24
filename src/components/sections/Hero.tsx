import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  BriefcaseBusiness,
  UsersRound,
  FileCheck2,
  PanelsTopLeft,
} from "lucide-react";
import { siteConfig as site } from "@/data/site";
import { report, format, pct, modes } from "@/data/mill";
import { siAdidas, siNike } from "simple-icons";
const stats = [
  { value: "10", label: "Years of experience", Icon: BriefcaseBusiness },
  { value: "50", label: "SOPs developed", Icon: FileCheck2 },
  {
    value: "500",
    label: "Workers trained in 10 Years of Experience",
    Icon: UsersRound,
  },
  { value: "15", label: "Apps & dashboards", Icon: PanelsTopLeft },
];
const baseline = report();
const cards = [
  {
    title: "Planned demand",
    value: format(baseline.demand),
    unit: "m²",
    data: baseline.data.map((d) => d.plan),
  },
  {
    title: "Target attainment",
    value: pct(baseline.attainment),
    data: baseline.data.map((d) => d.actual / d.target),
  },
  {
    title: "First-pass yield",
    value: pct(baseline.firstPass),
    data: baseline.data.map((d) => d.yieldRate),
  },
];
function Indicators() {
  return (
    <div className="indicators">
      {cards.map(({ title, value, unit, data }, i) => {
        const path = data
          .map((v, j) =>
            [
              j * 6,
              28 -
                (24 * (v - Math.min(...data))) /
                  (Math.max(...data) - Math.min(...data) || 1),
            ].join(","),
          )
          .join(" ");
        return (
          <a
            href={"#" + modes[i].toLowerCase()}
            className={"signal s" + i}
            key={title}
            aria-label={"Open " + modes[i] + " dashboard with simulated data"}
          >
            <span className="signalHead">
              {title}
              <ArrowUpRight size={14} />
            </span>
            <strong>
              {value}
              {unit && <small> {unit}</small>}
            </strong>
            <svg viewBox="-1 0 87 34" aria-hidden="true">
              {i === 0 ? (
                data.map((v, j) => (
                  <rect
                    x={j * 6}
                    y={32 - (30 * v) / Math.max(...data)}
                    width="3.8"
                    height={(30 * v) / Math.max(...data)}
                    key={j}
                    rx="1.1"
                    fill="currentColor"
                    opacity={0.48 + (0.52 * j) / data.length}
                  />
                ))
              ) : (
                <>
                  <defs>
                    <linearGradient
                      id={"spark" + i}
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop stopColor="currentColor" stopOpacity=".34" />
                      <stop
                        offset="1"
                        stopColor="currentColor"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <polygon
                    points={"0,34 " + path + " 84,34"}
                    fill={"url(#spark" + i + ")"}
                  />
                  <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                    points={path}
                  />
                </>
              )}
            </svg>
            <i aria-hidden="true" />
          </a>
        );
      })}
      <small className="demoNote">Simulated data · 11 looms</small>
    </div>
  );
}
export function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="hero">
        <div className="wrap heroInner">
          <div className="intro">
            <div className="location">
              <a
                href="#about"
                className="thumb"
                aria-label="About Muhammad Mohsin Raza"
              >
                <Image
                  src="/mohsin-raza.webp"
                  alt=""
                  width={52}
                  height={52}
                  unoptimized
                />
              </a>
              <span className="status">
                <i />
                {site.availability}
              </span>
              <span className="city">
                <MapPin size={14} />
                {site.location}
              </span>
            </div>
            <h1 id="intro">
              Muhammad
              <br />
              <span>Mohsin Raza</span>
            </h1>
            <p className="role">{site.title}</p>
            <p className="lead">
              I turn textile and carpet production data into practical decisions
              with interactive dashboards, Lean methods and custom AI-driven
              mini‑ERP systems.
            </p>
            <div className="actions">
              <a className="button primary" href="#dashboards">
                Explore dashboards <ArrowDown />
              </a>
              <a
                className="button outline"
                href={site.resume.path}
                download={site.resume.fileName}
              >
                <Download />
                Download CV
              </a>
            </div>
          </div>
          <div className="textile">
            <Image
              src="/fiber.webp"
              alt="Glowing turquoise warp and weft threads forming a woven fabric"
              unoptimized
              width={1536}
              height={1024}
              preload
            />
            <Indicators />
          </div>
        </div>
      </div>
      <div className="impact">
        <dl className="wrap">
          {stats.map(({ value, label, Icon }) => (
            <div className="stat" key={label}>
              <dt>
                <Icon aria-hidden="true" />
                {label}
              </dt>
              <dd>
                {value}
                <span>+</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
export function Brands() {
  return (
    <aside className="wrap brands" aria-label="Manufacturing brand experience">
      <div>
        <div className="eyebrow">Textiles &amp; carpets</div>
        <h3>Brands I’ve worked with</h3>
      </div>
      <div className="marks">
        {[siNike, siAdidas].map((icon) => (
          <svg
            role="img"
            aria-label={icon.title}
            viewBox="0 0 24 24"
            key={icon.title}
          >
            <path fill="currentColor" d={icon.path} />
          </svg>
        ))}
        <Image
          src="/levis.svg"
          alt="Levi’s"
          width={96}
          height={40}
          unoptimized
        />
        <Image
          src="/alhayat.webp"
          className="hayat"
          alt="Al Hayat Carpet"
          width={2089}
          height={753}
          unoptimized
        />
      </div>
    </aside>
  );
}
