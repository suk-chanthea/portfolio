import { mailto, siteConfig } from "@/config/site";
import { ArrowIcon, Wordmark } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="site-footer section-shell">
      <Wordmark />
      <p>Designed & built with care by {siteConfig.name}</p>
      <div className="footer-links">
        <a href={mailto}>
          Email <ArrowIcon />
        </a>
        <a href={siteConfig.phone.href}>
          Call <ArrowIcon />
        </a>
      </div>
      <span className="copyright">© {siteConfig.year}</span>
    </footer>
  );
}
