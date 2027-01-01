import { mailto, siteConfig } from "@/config/site";
import { ArrowIcon, SectionLabel } from "@/components/ui";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-inner">
        <SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel>
        <h2>Let&apos;s make<br /><span>it happen.</span></h2>
        <p>Have a project, an opportunity, or just want to say hello? My inbox is open.</p>
        <a className="button button-light" href={mailto}>
          Get in touch <ArrowIcon />
        </a>
        <div className="contact-decoration" aria-hidden="true">
          {siteConfig.initials}
          <span>.</span>
        </div>
      </div>
    </section>
  );
}
