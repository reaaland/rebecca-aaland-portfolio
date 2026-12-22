import Link from "next/link";
import { PortfolioHeader } from "@/components/portfolio-header";
import { SiteFooter } from "@/components/site-footer";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Aaland Ledger | Invoicing Dashboard in Development",
  description:
    "Aaland Ledger is still in development. See how Rebecca Aaland uses fictional transactions to test an invoicing and cash flow dashboard.",
  path: "/work/aaland-ledger",
});

export default function LedgerCaseStudy() {
  return (
    <>
      <PortfolioHeader />
      <main id="main-content">
        <section className="case-hero">
          <div className="shell">
            <p className="eyebrow">Web application · In development</p>
            <h1>Aaland Ledger</h1>
            <p className="case-lede">
              <strong>Aaland Ledger is still in development and isn’t available to customers yet.</strong>
            </p>
            <p className="case-lede">
              I’m building this dashboard to answer a question for business owners.
              After expenses and reserves, how much of the money I’ve collected is available?
              All figures shown here are fictional examples.
            </p>
            <div className="case-meta">
              <div><span>My role</span><strong>Product designer and developer</strong></div>
              <div><span>Audience</span><strong>Owner-operated service businesses</strong></div>
              <div><span>Focus</span><strong>Invoices, expenses, and cash flow</strong></div>
            </div>
            <div className="hero-actions">
              <Link className="button button-secondary" href="/portfolio#work">Back to selected work</Link>
            </div>
          </div>
        </section>
        <section className="case-body shell">
          <aside className="case-sidebar">
            <p className="eyebrow">Technology</p>
            <ul>
              <li>Next.js and React</li>
              <li>TypeScript</li>
              <li>Supabase</li>
              <li>Cloudflare Workers</li>
            </ul>
          </aside>
          <div className="case-narrative">
            <section>
              <p className="eyebrow">01 / Invoicing</p>
              <h2>Separate money owed from money received.</h2>
              <p>
                I connected client records with invoices so an owner can create an
                invoice for a service, track its status, and see which payments
                are overdue. The dashboard keeps outstanding amounts separate
                from the money the business has collected.
              </p>
            </section>
            <section>
              <p className="eyebrow">02 / Dashboard design</p>
              <h2>Make the math easy to follow.</h2>
              <p>
                Take a sample month with $4,000 collected and $1,000 in expenses.
                If the owner chooses to reserve 20% of the remaining $3,000,
                the dashboard shows $600 set aside and $2,400 available.
                Owners can change that percentage themselves.
              </p>
            </section>
            <section>
              <p className="eyebrow">03 / Product guidance</p>
              <h2>Explain each figure where it appears.</h2>
              <p>
                I wrote short guides for tasks like creating a first invoice and
                choosing a reserve. The reserve guide explains that the figure
                reflects the owner’s preference and does not calculate taxes owed.
              </p>
            </section>
            <Link className="section-link" href="/portfolio#work">Return to the portfolio ↗</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
