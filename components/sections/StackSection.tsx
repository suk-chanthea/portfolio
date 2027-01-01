import { highlightedSkillCount, skills } from "@/data";
import { SectionLabel } from "@/components/ui";

export function StackSection() {
  return (
    <section className="stack-section section-space" id="stack">
      <div className="section-shell stack-layout">
        <div className="stack-intro">
          <SectionLabel>MY TOOLKIT</SectionLabel>
          <h2>Tools for<br /><span>good work.</span></h2>
          <p className="body-copy">
            A growing set of tools I use to solve real problems and keep
            getting better at my craft.
          </p>
        </div>
        <div className="skill-cloud">
          {skills.map((skill, index) => (
            <span
              className={`skill-chip ${index < highlightedSkillCount ? "skill-chip-highlight" : ""}`}
              key={skill}
            >
              <span className="skill-chip-dot" />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
