import { experience } from "@/data";
import { TimelineItem } from "@/components/cards";
import { SectionHeading } from "@/components/ui";

export function ExperienceSection() {
  return (
    <section className="experience section-shell section-space" id="experience">
      <SectionHeading
        label="THE JOURNEY SO FAR"
        title={<>Where I&apos;ve <span>grown.</span></>}
        note="Learning by building, one challenge at a time."
      />
      <div className="timeline">
        {experience.map((item) => (
          <TimelineItem key={item.role} item={item} />
        ))}
      </div>
    </section>
  );
}
