import Link from "next/link";
import { PortfolioHeader } from "@/components/portfolio-header";
import { SiteFooter } from "@/components/site-footer";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Woven Ties | Membership Platform Development",
  description:
    "See how Rebecca Aaland developed private groups, invitation flows, photo access controls and subscription billing for the Woven Ties web application.",
  path: "/work/woven-ties",
});

export default function WovenTiesCaseStudy() {
  return (
    <>
      <PortfolioHeader />
      <main id="main-content">
        <section className="case-hero">
          <div className="shell">
            <p className="eyebrow">Full-stack development · Launched December 2026</p>
            <h1>Woven Ties</h1>
            <p className="case-lede">
              My co-founder had an idea for a private place where friends and
              families could collect photos and tell the stories behind them.
              I built the application and took it from concept to launch.
            </p>
            <div className="case-meta">
              <div><span>My role</span><strong>Co-founder and developer</strong></div>
              <div><span>Product</span><strong>Private group spaces</strong></div>
              <div><span>Membership</span><strong>Free and paid plans</strong></div>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="https://woven-ties.com">Visit Woven Ties ↗</a>
              <Link className="button button-secondary" href="/portfolio#work">Back to selected work</Link>
            </div>
          </div>
        </section>
        <section className="case-body shell">
          <aside className="case-sidebar">
            <p className="eyebrow">Technology</p>
            <ul>
              <li>Next.js and TypeScript</li>
              <li>Supabase and PostgreSQL</li>
              <li>Stripe</li>
              <li>Resend</li>
              <li>Cloudflare Workers</li>
            </ul>
          </aside>
          <div className="case-narrative">
            <section>
              <p className="eyebrow">01 / Invitations</p>
              <h2>Give people a choice about joining.</h2>
              <p>
                An invitation can arrive before someone has an account.
                I built a flow that carries the invitation through email or
                Google sign-in, then lets the recipient review and accept it
                before joining the space.
              </p>
            </section>
            <section>
              <p className="eyebrow">02 / Privacy</p>
              <h2>What happens to a saved photo link when someone leaves?</h2>
              <p>
                Removing a photo from someone’s screen still leaves the question
                of whether an old link works. I routed photo requests through a
                server that checks current membership before returning the image.
                I also disabled direct storage reads and tested both paths.
              </p>
            </section>
            <section>
              <p className="eyebrow">03 / Membership</p>
              <h2>Let members manage their own plans and memories.</h2>
              <p>
                I integrated Stripe Checkout and the customer portal for monthly
                and annual subscriptions. I also built a personal export tool so
                members can download their memories, including photos, in a ZIP file.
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
