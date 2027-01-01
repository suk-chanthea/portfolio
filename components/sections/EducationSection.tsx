import { education } from "@/data";
import { EducationCard } from "@/components/cards";
import { SectionHeading } from "@/components/ui";

export function EducationSection() {
  return (
    <section className="education section-shell section-space">
      <SectionHeading
        label="ALWAYS IN PROGRESS"
        title={<>Learning <span>never stops.</span></>}
      />
      <div className="education-grid">
        {education.map((item) => (
          <EducationCard key={item.title} item={item} />
        ))}
      </div>
      <div className="personal-note">
        <span className="note-icon">✳</span>
        <p>
          <strong>Outside of code</strong> I volunteered at Sunday school from
          2018 to 2022, sharing lessons and supporting children&apos;s learning.
        </p>
      </div>
    </section>
  );
}
