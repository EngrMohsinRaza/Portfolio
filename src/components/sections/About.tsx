import Image from "next/image";
import {
  BadgeCheck,
  Maximize2,
  Download,
  ArrowUpRight,
  FileText,
  MapPin,
} from "lucide-react";
import { experience } from "@/data/portfolio";
import { siteConfig as site } from "@/data/site";
import type { ResumeMeta } from "@/lib/resume-meta";

export function About() {
  return (
    <section id="about" className="about">
      <div className="wrap block">
        <div className="profileGrid">
          <figure className="portrait">
            <Image
              src="/mohsin-raza.webp"
              unoptimized
              alt="Muhammad Mohsin Raza"
              width={1080}
              height={1350}
            />
            <a
              className="portraitFull"
              href="/mohsin-raza-4k.jpg"
              target="_blank"
              rel="noopener"
              aria-label="Open 4K portrait in a new tab"
              title="Open 4K portrait"
            >
              <Maximize2 size={17} aria-hidden="true" />
            </a>
            <figcaption>
              <strong>Muhammad Mohsin Raza</strong>
              <span>
                <MapPin size={15} />
                {site.location}
              </span>
            </figcaption>
          </figure>
          <div>
            <div className="eyebrow">About me</div>
            <h2>
              Industrial engineering
              <br />
              and operations<span>.</span>
            </h2>
            <p>
              I’m an industrial engineer with nearly 11 years of experience in
              operations, Lean management, operational excellence, continuous
              improvement, production planning and supply chain management.
            </p>
            <p>
              I’m based in Dammam, Saudi Arabia, where I’ve worked as an
              Industrial Engineer at Al Hayat Carpet Factory since January 2025.
              My work includes forecasting capacity across 11 looms over 15 days
              and tracking orders split across multiple looms.
            </p>
            <p>
              Alongside my expertise in MS Excel, ERP systems and Google Sheets,
              I’ve built custom AI-driven web applications that work as mini-ERP
              systems for production, planning, attendance, dashboards and
              supply chain processes.
            </p>
            <div className="profileLinks">
              <a href="#systems">
                Try the mini-ERP demo <ArrowUpRight size={16} />
              </a>
              <a href="#experience">
                Career timeline <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="qualified" id="education">
          <div className="eyebrow">Education &amp; credentials</div>
          <div className="credentialsGrid">
            <article>
              <div className="emblem">
                <Image
                  src="/punjab-university.jpg"
                  width={547}
                  height={745}
                  unoptimized
                  alt="University of the Punjab crest"
                />
              </div>
              <div>
                <span>Education</span>
                <h3>BSc Industrial Engineering and Management</h3>
                <p>University of the Punjab · Lahore, Pakistan</p>
              </div>
            </article>
            <article>
              <div className="emblem sce">
                <Image
                  src="/saudi-council.svg"
                  width={220}
                  height={92}
                  unoptimized
                  alt="Saudi Council of Engineers logo"
                />
              </div>
              <div>
                <span>Professional registration</span>
                <h3>Registered Engineer</h3>
                <p>Saudi Council of Engineers (SCE)</p>
              </div>
            </article>
          </div>
          <div className="belt">
            <BadgeCheck size={20} />
            Lean Six Sigma Green Belt · BGMC
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience({ meta }: { meta: ResumeMeta }) {
  return (
    <section id="experience" className="wrap block">
      <div className="eyebrow">Experience</div>
      <h2>
        Career timeline<span>.</span>
      </h2>
      <div className="timeline">
        {experience.map((job, i) => (
          <details name="career" key={job.role} open={i === 0}>
            <summary>
              <span className="mono">{job.period}</span>
              <span className="job">
                {job.role}
                <small>
                  {job.company} · {job.location}
                </small>
              </span>
            </summary>
            <div>
              <p>{job.description}</p>
              <strong>{job.highlight}</strong>
            </div>
          </details>
        ))}
      </div>
      <div className="resume" id="resume">
        <FileText size={32} />
        <div>
          <h3>Curriculum vitae</h3>
          <p>
            {["PDF", meta.pages, meta.updated && "Updated " + meta.updated]
              .filter(Boolean)
              .join("  /  ")}
          </p>
        </div>
        <div className="actions">
          <a
            className="button outline"
            href={site.resume.path}
            rel="noopener"
            target="_blank"
          >
            View CV <ArrowUpRight />
          </a>
          <a
            className="button dark"
            href={site.resume.path}
            download={site.resume.fileName}
          >
            <Download /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
