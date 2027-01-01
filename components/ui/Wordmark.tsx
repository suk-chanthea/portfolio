import { siteConfig } from "@/config/site";

export function Wordmark({ ariaLabel }: { ariaLabel?: string }) {
  return (
    <a className="wordmark" href="#home" aria-label={ariaLabel}>
      {siteConfig.initials}
      <span>.</span>
    </a>
  );
}
