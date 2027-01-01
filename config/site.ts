import type { NavLink } from "@/types/portfolio";

export const siteConfig = {
  name: "Suk Chanthea",
  firstName: "Chanthea",
  initials: "SCT",
  title: "Suk Chanthea — Full-Stack Developer",
  description:
    "Portfolio of Suk Chanthea, a full-stack developer in Phnom Penh building useful web applications and reliable backend systems.",
  email: "sukchanthea@gmail.com",
  phone: {
    display: "+855 70 538 417",
    href: "tel:+85570538417",
  },
  resumeUrl: "/resume.pdf",
  year: "2026",
} as const;

export const mailto = `mailto:${siteConfig.email}`;

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];
