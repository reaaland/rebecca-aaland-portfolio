import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Web Development & Business Technology Solutions",
  description:
    "Professional web development, custom digital solutions, website improvements, and ongoing technical support for businesses and organizations.",
  path: "/",
});

const quickPaths = [
  {
    title: "I need a website",
    text: "Custom, responsive websites for businesses and organizations that need a clear, professional digital presence.",
    href: "/services#new-websites",
    link: "Explore website builds",
    className: "quick-card-web",
  },
  {
    title: "I need website updates",
    text: "Focused improvements, content changes, mobile fixes, forms, new sections, and other practical updates.",
    href: "/services#website-updates",
    link: "Explore website updates",
    className: "quick-card-web",
  },
  {
    title: "I want ongoing Site Care",
    text: "Reliable monthly support to keep a website updated, working well, and easier to maintain.",
    href: "/site-care",
    link: "Explore Site Care",
    className: "quick-card-web",
  },
] as const;

const pricing = [
  {
    title: "Website Builds",
    price: "Starting at $1,500",
    text: "From focused professional websites to more involved custom builds, with a defined SEO foundation included in each tier.",
  },
  {
    title: "As-needed Website Support",
    price: "$75/hour",
    text: "For occasional small updates or troubleshooting when you do not need a monthly plan.",
  },
  {
    title: "Site Care",
    price: "$100/month",
    text: "Monthly checks, a short summary, and up to 60 minutes of small updates for one website.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="business-main business-home">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-two" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span /> Based in Rochester, Minnesota · Serving clients locally and beyond
            </p>

            <h1 id="hero-title">
              Technology That Works for Your Business
              <em> Thoughtfully designed. Technically sound.</em>
            </h1>

            <p className="hero-intro">
              Professional web development, custom digital solutions, and technical
              services designed around your organization’s needs. From modern
              websites and secure client portals to custom applications and ongoing
              technical support, Aaland Web Design &amp; Business Solutions helps
              businesses and organizations build, improve, and manage their digital
              presence. Built to support your growth.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" href="/services">
                View services ↗
              </Link>
              <Link className="button button-secondary" href="/pricing">
                See pricing
              </Link>
            </div>
          </div>

          <div className="hero-principles business-choice-grid" aria-label="Choose the kind of support you need">
            {quickPaths.map((item) => (
              <article className={item.className} key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <Link className="text-link" href={item.href}>
                  {item.link} ↗
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section shell" aria-labelledby="work-title" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected client work</p>
              <h2 id="work-title">Built around real business needs.</h2>
            </div>
            <p>
              Explore selected client websites built around distinct goals, features,
              and technical requirements.
            </p>
          </div>

          <div className="service-grid">
            <article>
              <span>Client rebuild</span>
              <h3>Minnlawn Lawn &amp; Landscape</h3>
              <p>
                A custom rebuild with seasonal content, quote functionality,
                Google review integration, search work, and launch support.
              </p>
              <Link className="text-link" href="/work/minnlawn">
                View case study ↗
              </Link>
            </article>

            <article>
              <span>Client build</span>
              <h3>Majerus Outdoor Services</h3>
              <p>
                A responsive multi-page website with clearer service paths,
                project proof, a custom contact flow, and a foundational local
                SEO setup including Search Console.
              </p>
              <Link className="text-link" href="/work/mos">
                View case study ↗
              </Link>
            </article>

            <article>
              <span>Custom digital solutions</span>
              <h3>Beyond the website.</h3>
              <p>
                Explore my technical experience with authentication, client portals,
                database integrations, and business applications.
              </p>
              <Link className="text-link" href="/portfolio">
                View technical portfolio ↗
              </Link>
            </article>
          </div>
        </section>

        <section className="business-value-section shell" aria-labelledby="business-value-title" data-reveal>
          <div className="business-value-copy">
            <p className="eyebrow">Business technology support</p>
            <h2 id="business-value-title">Practical technology built around your goals.</h2>
            <p>
              Organizations have different needs: a new website, improvements to
              existing systems, or a custom digital solution. I start with what
              is already working and build from there.
            </p>
          </div>

          <div className="business-value-grid">
            <article>
              <span>01</span>
              <h3>Start in writing</h3>
              <p>You can send the details first. A phone call is not required just to find out whether the project fits.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Existing sites are welcome</h3>
              <p>I can review and improve a website I did not originally build instead of automatically recommending a replacement.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Know the price first</h3>
              <p>You will know the scope and price before I begin work that changes your cost.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Stay supported</h3>
              <p>Use $75/hour as-needed support when that is enough, or $100/month Site Care when you want ongoing help.</p>
            </article>
          </div>
        </section>

        <section className="services-section business-pricing-band" aria-labelledby="pricing-title" data-reveal>
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Pricing at a glance</p>
                <h2 id="pricing-title">Know the starting point before you reach out.</h2>
              </div>
              <p>
                Clear starting prices make it easier to decide whether a project
                fits your budget before we spend time discussing the details.
              </p>
            </div>

            <div className="service-grid">
              {pricing.map((item) => (
                <article key={item.title}>
                  <span>{item.price}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <Link className="section-link" href="/pricing">
              See full pricing ↗
            </Link>
          </div>
        </section>

        <section className="business-process-section shell" aria-labelledby="business-process-title" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 id="business-process-title">A clear path from “something needs to change” to a finished update.</h2>
            </div>
            <p>
              You do not need to diagnose the technical problem before reaching
              out. Tell me what you want the website to do better, and I will
              help sort out the practical next step.
            </p>
          </div>

          <div className="business-process-grid">
            <article>
              <span>01</span>
              <h3>Send what you know</h3>
              <p>Share the website, the problem, the change you want, and any deadline that matters.</p>
            </article>
            <article>
              <span>02</span>
              <h3>I review the best path</h3>
              <p>I look at what can be improved before recommending a larger project than you need.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Get a written next step</h3>
              <p>You receive a clear response about scope, pricing, and what I need from you to move forward.</p>
            </article>
          </div>
        </section>

        <section className="plain-cta business-final-cta shell" data-reveal>
          <p className="eyebrow">Simple next step</p>
          <h2>Tell me what you need to work better.</h2>
          <p>
            You do not need to know the technical solution first. Start with the
            website, the problem, or the change you need.
          </p>
          <Link className="button button-dark" href="/contact">
            Contact Rebecca ↗
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
