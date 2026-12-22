import { createPageMetadata } from "@/lib/site-metadata";
import Image from "next/image";
import Link from "next/link";
import { ExperienceIntro } from "@/components/experience-intro";
import { MinnlawnProjectVisual } from "@/components/minnlawn-project-visual";
import { SiteFooter } from "@/components/site-footer";
import { PortfolioHeader } from "@/components/portfolio-header";

export const metadata = createPageMetadata({
  title: "Rebecca Aaland | Full-Stack Developer Portfolio",
  description:
    "Explore web applications and client websites built by Rebecca Aaland, including a subscription platform, an invoicing dashboard and two service websites.",
  path: "/portfolio",
});

const projects = [
  {
    number: "01",
    label: "Co-founder · Full-stack developer",
    title: "Woven Ties",
    summary:
      "I built and launched a subscription platform where people can share photos and stories in private groups. I developed the invitation flow, membership controls, private photo access, and Stripe billing.",
    proof: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Stripe", "Cloudflare Workers"],
    href: "/work/woven-ties",
    visual: "woven",
  },
  {
    number: "02",
    label: "Web application · In development",
    title: "Aaland Ledger",
    summary:
      "Aaland Ledger is still in development and isn’t available to customers yet. The dashboard uses fictional transactions to show how unpaid invoices, expenses and reserves affect cash flow.",
    proof: ["Next.js", "React", "TypeScript", "Supabase", "Invoice tracking"],
    href: "/work/aaland-ledger",
    visual: "ledger",
  },
  {
    number: "03",
    label: "Client website · Full rebuild",
    title: "Minnlawn Lawn & Landscape",
    summary:
      "I replaced a GoDaddy template with a custom website that helps homeowners find seasonal services, read customer reviews, and request a quote.",
    testimonial: "“The site is now a powerful asset for my business.” — Yohan, Minnlawn",
    proof: [
      "Next.js",
      "TypeScript",
      "Responsive UI",
      "SEO",
      "Schema",
      "Forms",
      "Google reviews",
      "Netlify",
    ],
    href: "/work/minnlawn",
    visual: "minnlawn",
  },
  {
    number: "04",
    label: "Client website · Design and development",
    title: "Majerus Outdoor Services",
    summary:
      "I worked with the owner to organize concrete and seasonal services around the questions homeowners ask. Visitors can browse completed projects and request an estimate from their phone.",
    proof: ["Responsive design", "Project gallery", "Local SEO", "Structured data", "Search Console"],
    href: "/work/mos",
    visual: "mos",
  },
] as const;

const skills = [
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Responsive UI",
  "REST APIs",
  "Supabase",
  "PostgreSQL",
  "Stripe",
  "Git & GitHub",
  "Accessibility",
  "Troubleshooting",
  "Web applications",
] as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function WebpageAssembler() {
  return (
    <div className="hero-principles" aria-label="How I approach development">
      <article>
        <span className="hero-principle-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="2" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        </span>
        <h2>Problem first</h2>
        <p>
          I start by understanding the real goal and what success needs to look
          like.
        </p>
      </article>

      <article>
        <span className="hero-principle-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
          </svg>
        </span>
        <h2>Clean builds</h2>
        <p>I build with structure, clarity, and reusable components.</p>
      </article>

      <article>
        <span className="hero-principle-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 2.5 2.5L16 9" />
          </svg>
        </span>
        <h2>Test &amp; refine</h2>
        <p>I test what matters, fix what does not work, and keep improving.</p>
      </article>

      <article>
        <span className="hero-principle-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="4" width="12" height="16" rx="2" />
            <rect x="17" y="8" width="4" height="10" rx="1" />
          </svg>
        </span>
        <h2>Responsive by default</h2>
        <p>I design and build for different screen sizes and real users.</p>
      </article>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ExperienceIntro />
      <PortfolioHeader showResume />

      <main id="main-content" className="developer-portfolio">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-two" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span /> Full-stack developer · React · Next.js · TypeScript
            </p>

            <h1 id="hero-title">
              I build websites and{" "}
              <em>web applications.</em>
            </h1>

            <p className="hero-intro">
              I’m Rebecca Aaland, a full-stack developer and technical writer.
              I built membership and billing features for Woven Ties and a private
              portal where clients can submit requests and share files. I’m also
              developing Aaland Ledger, an invoicing dashboard.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" href="/resume">
                View my résumé <Arrow />
              </Link>

              <a className="button button-secondary" href="#work">
                View my work
              </a>
            </div>

            <div className="hero-status" aria-label="Current availability">
              <span className="status-light" />
              <p>Open to full-stack development, web design, and related technical opportunities.</p>
            </div>
          </div>

          <WebpageAssembler />
        </section>

        <section className="signal-strip" aria-label="Technical skills">
          <div className="signal-track">
            {[...skills, ...skills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                aria-hidden={index >= skills.length}
              >
                {skill} <b>+</b>
              </span>
            ))}
          </div>
        </section>

        <section
          className="services-section"
          aria-labelledby="services-title"
          data-reveal
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">01 / What I bring</p>
                <h2 id="services-title">
                  Technical work grounded in communication and problem-solving.
                </h2>
              </div>

              <p>
                My experience spans software development, real client work, and
                years of teaching. I bring both the technical skills to build
                and the communication skills to understand what people actually
                need.
              </p>
            </div>

            <div className="service-grid">
              <article>
                <span>01</span>
                <h3>Full-stack development</h3>
                <p>
                  I build React and Next.js interfaces and connect them to PostgreSQL databases, authentication, and subscription billing.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Testing and AI evaluation</h3>
                <p>
                  I test permissions, reproduce bugs and verify fixes. In my
                  work with DataAnnotation, I research AI-generated claims and
                  check whether the cited sources support the answers.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Clear communication</h3>
                <p>
                  Eighteen years of teaching taught me how to break complex
                  ideas into understandable steps, listen for what someone
                  needs, and explain technical decisions without unnecessary
                  jargon.
                </p>
              </article>
            </div>

            <Link className="section-link" href="/resume">
              View experience and résumé <Arrow />
            </Link>
          </div>
        </section>

        <section
          className="work-section shell"
          id="work"
          aria-labelledby="work-title"
          data-reveal
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / Selected work</p>
              <h2 id="work-title">Selected projects</h2>
            </div>

            <p>
              Two web applications I built and two websites I designed for Minnesota service businesses.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <Link
                className="project-card"
                href={project.href}
                key={project.title}
                data-reveal
              >
                <div
                  className={`project-visual project-visual-${project.visual}`}
                >
                  <div className="visual-topbar">
                    <span>{project.number} / CASE STUDY</span>
                    <span>REBECCA AALAND</span>
                  </div>

                  {project.visual === "minnlawn" ? (
                    <MinnlawnProjectVisual />
                  ) : project.visual === "ledger" ? (
                    <div style={{ width: "100%", maxWidth: 390, background: "#f5faf6", color: "#143d36", borderRadius: 18, padding: "8%", fontVariantNumeric: "tabular-nums" }}>
                      <small>Aaland Ledger · Sample figures</small>
                      <div style={{ marginTop: 24 }}>Available after reserve</div>
                      <div style={{ fontSize: "clamp(1.6rem, 4vw, 3rem)", fontWeight: 700 }}>$2,400</div>
                      {[
                        ["Collected", "$4,000"],
                        ["Expenses", "−$1,000"],
                        ["Reserve (20%)", "−$600"],
                      ].map(([name, amount]) => (
                        <div key={name} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", paddingTop: 12, marginTop: 12, borderTop: "1px solid #c3d6ce", gap: 6 }}>
                          <span>{name}</span><b>{amount}</b>
                        </div>
                      ))}
                    </div>
                  ) : project.visual === "woven" ? (
                    <div style={{ background: "#fff8ef", padding: "14% 9%", borderRadius: 18 }}>
                      <Image src="/woven-ties-wordmark.svg" alt="" width={670} height={137} />
                    </div>
                  ) : (
                    <div className="project-screenshot-frame">
                      <Image src="/mos.png" alt="Majerus Outdoor Services homepage" width={2020} height={778} className="project-screenshot" />
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <p className="project-eyebrow">{project.label}</p>

                  <div className="project-main">
                    <h3>{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                    {"testimonial" in project ? (
                      <blockquote className="project-quote">
                        {project.testimonial}
                      </blockquote>
                    ) : null}
                  </div>

                  <ul
                    className="tag-list"
                    aria-label={`${project.title} technologies and skills`}
                  >
                    {project.proof.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <span className="project-link">
                    Read the case study <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section
          className="journey-section"
          aria-labelledby="journey-title"
          data-reveal
        >
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">03 / The path here</p>
                <h2 id="journey-title">
                  Different experience, same problem-solving habit.
                </h2>
              </div>

              <p>
                Teaching, running a business, and building software all taught
                me the same thing: understand the problem, communicate clearly,
                and keep working until the solution makes sense.
              </p>
            </div>

            <ol className="journey-track">
              <li>
                <span>01</span>
                <strong>Science teacher</strong>
                <p>Make complicated ideas easier to understand.</p>
              </li>

              <li>
                <span>02</span>
                <strong>Business owner</strong>
                <p>Understand customers and solve practical problems.</p>
              </li>

              <li>
                <span>03</span>
                <strong>Product builder</strong>
                <p>Take an idea from concept to working software.</p>
              </li>

              <li>
                <span>04</span>
                <strong>Full-stack developer</strong>
                <p>Connect interfaces, data, payments, and deployment.</p>
              </li>
            </ol>
          </div>
        </section>

        <section
          className="principle-section shell"
          aria-labelledby="principle-title"
          data-reveal
        >
          <div className="principle-code" aria-hidden="true">
            <span>while (building) &#123;</span>
            <strong>build();</strong>
            <strong>test();</strong>
            <strong>improve();</strong>
            <strong>repeat();</strong>
            <span>&#125;</span>
          </div>

          <div className="principle-copy">
            <p className="eyebrow">04 / Working philosophy</p>
            <h2 id="principle-title">Build. Test. Improve. Repeat.</h2>

            <p>
              I work best by building through real problems, testing what works,
              and refining the result. Each project is a chance to make the next
              decision clearer, the interface more useful, and the final product
              stronger.
            </p>

            <Link className="text-link" href="/about">
              More about how I work <Arrow />
            </Link>

            <p>
              I also run Aaland Web Design & Business Solutions, where I build, improve, and support websites and digital systems for businesses and organizations. That client work gives me ongoing production experience while this portfolio stays focused on my development career.
            </p>

            <a
              className="text-link"
              href="/"
              target="_blank"
              rel="noreferrer"
            >
              Visit Aaland Web Design & Business Solutions <Arrow />
            </a>
          </div>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
          data-reveal
        >
          <div className="shell contact-inner">
            <p className="eyebrow">
              <span className="status-light" /> Open to full-stack development, web design,
              and related technical opportunities
            </p>

            <h2 id="contact-title">
              Looking for someone who can build, learn, and communicate clearly?
            </h2>

            <p>
              I would be glad to talk about the role, the team, and the problems
              you need someone to help solve.
            </p>

            <div className="contact-actions">
              <Link className="button button-primary" href="/contact">
                Contact me <Arrow />
              </Link>
              <a className="button button-secondary" href="/resume.pdf" download="Rebecca_Aaland_Resume.pdf">
                Download résumé (PDF)
              </a>
            </div>
          </div>
        </section>
        <section className="plain-cta shell" aria-labelledby="writing-title" data-reveal>
          <p className="eyebrow">Writing portfolio</p>
          <h2 id="writing-title">Technical writing and clear communication.</h2>
          <p>
            Explore setup instructions, troubleshooting, SEO and product content,
            plus a grant application submitted for my own business.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/writing-samples#technical-writing">
              Technical writing samples ↗
            </Link>
            <Link className="text-link" href="/writing-samples#grant-writing">
              Grant application sample ↗
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
