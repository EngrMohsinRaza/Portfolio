import Image from "next/image";
import {
  BadgeCheck,
  GraduationCap,
  Download,
  ArrowUpRight,
  FileText,
} from "lucide-react";
import { experience } from "@/data/portfolio";
import { siteConfig as site } from "@/data/site";
import type { ResumeMeta } from "@/lib/resume-meta";
export function About() {
  return (
    <section id="about" className="about">
      <div className="wrap block aboutGrid">
        <div className="photo">
          <Image
            src="/carpet.webp"
            alt="Illustration of a teal patterned carpet being woven on a loom"
            unoptimized
            width={1536}
            height={1024}
          />
        </div>
        <div>
          <div className="eyebrow">About me</div>
          <h2>
            From thread to <br />
            throughput<span>.</span>
          </h2>
          <p>
            My work starts on the production floor. I watch where material
            waits, listen to operators and use data to find the constraint.
          </p>
          <p>
            In Pakistan I balanced apparel lines and built tools for staffing
            decisions. In Dammam I’ve worked on a 15-day capacity forecast
            across 11 carpet looms, order and split-order tracking, standard
            procedures and operator training.
          </p>
          <ul className="credentials">
            <li>
              <BadgeCheck />
              Lean Six Sigma Green Belt · BGMC
            </li>
            <li>
              <BadgeCheck />
              Registered Engineer · Saudi Council of Engineers
            </li>
            <li>
              <GraduationCap />
              BSc Industrial Engineering and Management · University of the
              Punjab
            </li>
          </ul>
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
