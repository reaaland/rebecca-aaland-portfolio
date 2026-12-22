import Link from "next/link";
import { education, experience, projects, resumeHeadline, resumeSummary, skills } from "@/lib/resume-content";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = {
  ...createPageMetadata({
    title: "Rebecca Aaland | Résumé",
    description:
      "Rebecca Aaland’s experience in full-stack development, AI evaluation, technical writing, quality assurance and education.",
    path: "/resume",
  }),
  robots: {
    index: false,
    follow: true,
  },
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="resume-hero shell" data-reveal>
          <div>
            <p className="eyebrow">Résumé</p>
            <h1>Rebecca Aaland</h1>
            <p>{resumeHeadline}</p>
          </div>

          <a
            className="button button-dark"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View résumé PDF ↗
          </a>
        </section>

        <div className="resume-layout shell">
          <aside data-reveal>
            <section>
              <h2>Contact</h2>
              <a href="mailto:rebecca@rebeccaiaaland.com">
                rebecca@rebeccaiaaland.com
              </a>
              <p>Rochester, Minnesota</p>
              <p>Open to remote work</p>
              <a
                href="https://www.linkedin.com/in/rebecca-aaland-494169411"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/reaaland"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </section>

            <section>
              <h2>Skills</h2>
              {skills.map((skill) => <p key={skill}>{skill}</p>)}
            </section>
            <section>
              <h2>Education</h2>
              {education.map((entry) => <p key={entry}>{entry}</p>)}
            </section>
          </aside>

          <div className="resume-main">
            <section data-reveal>
              <p className="eyebrow">Professional summary</p>
              <p className="resume-summary">{resumeSummary}</p>
            </section>
            <section data-reveal>
              <p className="eyebrow">Professional experience</p>
              {experience.map((job) => (
                <article key={job.organization}>
                  <h2>{job.title}</h2>
                  <span>{job.organization} · {job.dates}</span>
                  <p>{job.detail}</p>
                </article>
              ))}
            </section>
            <section data-reveal>
              <p className="eyebrow">Selected applications</p>
              {projects.map((project) => (
                <article key={project.path}>
                  <h2><Link href={project.path}>{project.title} ↗</Link></h2>
                  <p>{project.detail}</p>
                </article>
              ))}
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
