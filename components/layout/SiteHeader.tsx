import { mailto, navLinks, siteConfig } from "@/config/site";
import { ArrowIcon, Wordmark } from "@/components/ui";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Wordmark ariaLabel={`${siteConfig.firstName}, home`} />
      <nav className="main-nav" aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href={mailto}>
        Let&apos;s talk <ArrowIcon />
      </a>
    </header>
  );
}
