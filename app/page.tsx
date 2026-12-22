import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Web Design & Custom Web Development in Rochester, MN",
  description:
    "Rebecca Aaland builds websites, client portals and custom web applications for businesses and organizations in Rochester, Minnesota and beyond.",
  path: "/",
});

const quickPaths = [
  {
    title: "I need a website",
    text: "Plan a new site or redesign an existing one so visitors can find your services, compare options and get in touch.",
    href: "/services#new-websites",
    link: "See website plans",
    className: "quick-card-web",
  },
  {
    title: "I need a portal or web app",
    text: "Give clients a secure place to share files, or bring records and reporting together in a dashboard for your team.",
    href: "/services#custom-development",
    link: "See custom apps",
    className: "quick-card-web",
  },
  {
    title: "I need updates or support",
    text: "Get help with a form, a content change or a mobile issue. Choose occasional updates or monthly Site Care.",
    href: "/site-care",
    link: "Compare support options",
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
              I’m Rebecca Aaland. I design websites and build custom web
              applications for businesses, organizations, and agencies. Whether
              your clients need a secure portal or your team needs a better way
              to track requests, I can build it, document it, and support it
              after launch.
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
                  {item.link} ↗︎
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section shell" aria-labelledby="work-title" data-reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2 id="work-title">Websites and applications in practice.</h2>
            </div>
            <p>
              See how businesses collect quote requests, manage access to
              private information, and track payments.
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
                See the Minnlawn rebuild ↗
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
                See the Majerus website ↗
              </Link>
            </article>

            <article>
              <span>Custom digital solutions</span>
              <h3>Web applications</h3>
              <p>
                See how I built a private membership platform and how I’m developing
                a dashboard that tracks unpaid invoices and payments.
              </p>
              <Link className="text-link" href="/work/woven-ties">
                Woven Ties membership platform ↗
              </Link>{" "}
              <Link className="text-link" href="/work/aaland-ledger">
                Aaland Ledger (in development) ↗
              </Link>
            </article>
          </div>
        </section>

        <section className="business-value-section shell" aria-labelledby="business-value-title" data-reveal>
          <div className="business-value-copy">
            <p className="eyebrow">Business technology support</p>
            <h2 id="business-value-title">Need a developer to work with your team?</h2>
            <p>
              I work with agencies and internal teams on contract development,
              database integrations, and technical documentation. Explore my{" "}
              <Link className="underline underline-offset-4" href="/portfolio">developer portfolio</Link>
              {" "}or read my{" "}
              <Link className="underline underline-offset-4" href="/writing-samples#technical-writing">technical writing samples</Link>.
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
                <h2 id="pricing-title">Website pricing and support options.</h2>
              </div>
              <p>
                These rates cover websites and routine support. I quote custom
                applications, portals, and agency projects separately based on scope.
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
              <h2 id="business-process-title">How we’ll plan your project.</h2>
            </div>
            <p>
              You do not need to diagnose the technical problem before reaching
              out. Tell me what your team or customers need to do, and I will
              help sort out the practical next step.
            </p>
          </div>

          <div className="business-process-grid">
            <article>
              <span>01</span>
              <h3>Send what you know</h3>
              <p>Share the task, who needs to do it, what gets in the way, and any deadline that matters.</p>
            </article>
            <article>
              <span>02</span>
              <h3>I review the options</h3>
              <p>I’ll identify what we can reuse, what needs to change, and where custom development would help.</p>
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
            Send a project brief, describe a workflow, or share a link to a page
            that needs attention. A few sentences are enough to start.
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
