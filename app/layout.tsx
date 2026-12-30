import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suk Chanthea — Full-Stack Developer",
  description:
    "Portfolio of Suk Chanthea, a full-stack developer in Phnom Penh building useful web applications and reliable backend systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
