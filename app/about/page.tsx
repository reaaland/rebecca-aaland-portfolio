import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Meet Rebecca Aaland, the web developer, writer, and business owner behind Aaland Web Design & Business Solutions in Rochester, Minnesota.",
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
            My background includes teaching, research and writing, running a
            small business, and frontend development. Those experiences shaped
            how I work now: understand the problem first, organize the
            information, explain things clearly, and build only what actually helps.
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
              I now bring those habits into developing digital solutions for businesses
              and organizations. My work includes custom websites, secure client
              portals, database integrations, focused improvements, and ongoing
              technical support. My research and writing background also supports
              clear documentation and communication.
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
