import { SiteFooter, SiteHeader } from "@/components/layout";
import {
  AboutSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
  StackSection,
  Ticker,
  WorkSection,
} from "@/components/sections";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <Ticker />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <StackSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
