import Image from "next/image";
import {
  ArrowDown,
  Download,
  MapPin,
  BriefcaseBusiness,
  UsersRound,
  FileCheck2,
  PanelsTopLeft,
} from "lucide-react";
import { siteConfig as site } from "@/data/site";
import { projects } from "@/data/portfolio";
const stats = [
  { value: "10", label: "Years of experience", icon: BriefcaseBusiness },
  { value: "50", label: "SOPs developed", icon: FileCheck2 },
  { value: "500", label: "Workers trained", icon: UsersRound },
  { value: "15", label: "Apps & dashboards", icon: PanelsTopLeft },
];
function Assembly() {
  return (
    <div className="drawing">
      <svg
        className="construction"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth=".85">
          <circle cx="300" cy="300" r="256" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="232" strokeOpacity=".48" />
          <path d="M27 300H573 M300 10V590" strokeDasharray="8 6" />
          {[
            [55, 55],
            [545, 55],
            [545, 545],
            [55, 545],
            [300, 44],
            [300, 556],
            [44, 300],
            [556, 300],
          ].map(([x, y]) => (
            <path
              key={x + "-" + y}
              d={`M${x - 6} ${y}h12 M${x} ${y - 6}v12`}
              strokeWidth="1.3"
            />
          ))}
        </g>
      </svg>
      <Image
        src="/assembly.webp"
        alt="Exploded illustration of a steel gear and orange bearing assembly"
        className="gear"
        width={1254}
        height={1254}
        unoptimized
        preload
      />
      <svg
        className="leaders"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M420 160l59-59h93 M180 311l-58-58H15 M417 432l55 55h114"
          stroke="currentColor"
        />
      </svg>
      {projects.map((item, i) => (
        <a
          key={item.label}
          className={"pin pin" + i}
          href={"#case-" + (i + 1)}
          aria-label={"Explore " + item.label + " case study"}
        >
          <span className="target" />
          <span className="callout">{item.label}</span>
        </a>
      ))}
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
              <span className="status">
                <i />
                {site.availability}
              </span>
              <span className="city">
                <MapPin size={15} />
                {site.location}
              </span>
            </div>
            <h1 id="intro">
              Muhammad
              <br />
              Mohsin Raza<span>.</span>
            </h1>
            <p className="role">{site.title}</p>
            <p className="lead">
              I improve manufacturing processes and build the dashboards and
              digital tools that help production teams make better decisions.
            </p>
            <div className="actions">
              <a className="button primary" href="#work">
                Explore work <ArrowDown />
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
          <Assembly />
        </div>
      </div>
      <div className="impact">
        <dl className="wrap">
          {stats.map(({ value, label, icon: Icon }) => (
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
