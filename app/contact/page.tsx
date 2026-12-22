import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createPageMetadata } from "@/lib/site-metadata";
import { ContactForm } from "./contact-form";

export const metadata = createPageMetadata({
  title: "Contact Rebecca Aaland",
  description:
    "Discuss a website, client portal, custom application or contract development project with Rebecca Aaland. Send a message by email or use the inquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="business-main">
        <section className="contact-page shell" data-reveal>
          <div className="contact-page-intro">
            <p className="eyebrow">Contact</p>
            <h1>Tell me about your project or contract role.</h1>
            <p>
              Share what you want to build or improve, who will use it, and
              any deadlines. For an agency or contract opportunity, tell me
              where your team could use help.
            </p>
            <div className="direct-email">
              <span>Prefer direct email?</span>
              <a href="mailto:rebecca@rebeccaiaaland.com">
                rebecca@rebeccaiaaland.com
              </a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
