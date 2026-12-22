import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Rebecca Aaland, Web Designer & Developer",
  description:
    "Meet Rebecca Aaland, a Rochester, Minnesota web developer who draws on experience in teaching, technical writing and business ownership.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="business-main">
        <section className="page-hero shell" data-reveal>
          <p className="eyebrow">About Rebecca</p>
          <h1>I turn complicated needs into practical, understandable solutions.</h1>
          <p>
            I’m Rebecca Aaland, a web developer and technical writer based in
            Rochester, Minnesota. I build websites and applications for
            businesses and organizations, and I work with agencies on contract
            projects.
          </p>
        </section>

        <section className="story-grid shell" data-reveal>
          <aside className="story-process" aria-labelledby="story-process-title">
            <p className="eyebrow" id="story-process-title">How I approach the work</p>
            <ol>
              <li><strong>Understand</strong><span>Start with the business goal and the customer.</span></li>
              <li><strong>Simplify</strong><span>Remove unnecessary complexity before adding more.</span></li>
              <li><strong>Build</strong><span>Create something clear, responsive, and useful.</span></li>
              <li><strong>Support</strong><span>Keep improving the site as the business changes.</span></li>
            </ol>
          </aside>

          <div className="story-copy">
            <h2>Clear communication and useful systems are part of how a business works.</h2>
            <p>
              I spent years teaching before moving into web development and
              business ownership. Teaching taught me how to listen, break down
              complicated information, and recognize when an explanation is not
              working. Running a service business taught me how much time,
              trust, communication, and clear expectations matter.
            </p>
            <p>
              I use those same skills when I test software and evaluate AI
              responses. I check the source behind a claim, follow the steps a
              user would take, and look for places where an instruction might
              leave someone guessing. You can see that approach in my{" "}
              <Link className="underline underline-offset-4" href="/writing-samples">writing samples</Link>.
            </p>
            <blockquote>
              My goal is not to sell the biggest project. It is to figure out
              what actually needs to work better and make the next step clear.
            </blockquote>
          </div>
        </section>

        <section className="plain-cta shell" data-reveal>
          <p className="eyebrow">Two sides of the work</p>
          <h2>Looking for my broader experience?</h2>
          <p>
            The business site stays focused on clients. My technical portfolio
            includes development work and writing samples, with a résumé
            available for employers and contract opportunities.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/portfolio">
              View portfolio ↗
            </Link>
            <Link className="button button-secondary" href="/work">
              Client work
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
