"use client";
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/data/portfolio";

export function Work() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const read = () => {
      const id = location.hash.match(/^#case-([1-3])$/);
      if (id) setIndex(Number(id[1]) - 1);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  function select(i: number) {
    const n = (i + projects.length) % projects.length;
    setIndex(n);
    history.replaceState(null, "", "#case-" + (n + 1));
  }
  const project = projects[index];
  return (
    <section className="wrap block work" id="work">
      {projects.map((_, i) => (
        <span key={i} className="anchor" id={"case-" + (i + 1)} />
      ))}
      <div className="eyebrow">Selected work</div>
      <div className="sectionHead">
        <h2>
          On the factory floor<span>.</span>
        </h2>
        <div className="pager">
          <span>0{index + 1} / 03</span>
          <button
            aria-label="Previous case study"
            onClick={() => select(index - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            aria-label="Next case study"
            onClick={() => select(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="choices" role="group" aria-label="Select a case study">
        {projects.map((p, i) => (
          <button
            key={p.name}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <span>0{i + 1}</span>
            {p.label}
            {index === i ? <ArrowDownRight /> : <ArrowUpRight />}
          </button>
        ))}
      </div>
      <div className="case" key={index} aria-live="polite">
        <div className="caseText">
          <div className="mono">{project.company}</div>
          <h3>{project.name}</h3>
          <p>{project.problem}</p>
          <p>{project.action}</p>
          <ul className="tags">
            {project.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <details>
            <summary>How to read the result</summary>
            <p>{project.takeaway}</p>
          </details>
        </div>
        <div className="plot">
          <div className="plotLabel mono">
            <span>{project.before}</span>
            <span>Fig. 0{index + 1}</span>
          </div>
          <div className="number">
            <ArrowDownRight aria-label="Reduction" />
            {project.result}
          </div>
          <div className="metric">{project.metric}</div>
          <div className="bars" aria-hidden="true">
            {["Before", "After"].map((item, i) => (
              <div key={item}>
                {item}
                <div className="track">
                  <div style={{ width: (i ? project.value : 100) + "%" }} />
                </div>
                <b>{i ? project.value : 100}</b>
              </div>
            ))}
          </div>
          <small>Relative index · Starting value = 100</small>
        </div>
      </div>
    </section>
  );
}
