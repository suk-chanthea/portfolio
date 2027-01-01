import { aboutFacts } from "@/data";
import { SectionLabel } from "@/components/ui";

export function AboutSection() {
  return (
    <section className="about section-shell section-space" id="about">
      <div className="about-heading">
        <SectionLabel>A LITTLE ABOUT ME</SectionLabel>
        <h2>
          Curious by nature.
          <br />
          <span>Developer by choice.</span>
        </h2>
      </div>
      <div className="about-content">
        <p className="about-lead">
          I&apos;m a developer who enjoys turning complex problems into
          dependable, straightforward software.
        </p>
        <p className="body-copy">
          My experience spans backend development, APIs, and web applications.
          I care about how things work under the hood — and about making the
          finished product feel simple for the people using it.
        </p>
        <div className="about-facts">
          {aboutFacts.map((fact) => (
            <div key={fact.label}>
              <span className="fact-number">
                {fact.value}
                {fact.suffix && <span>{fact.suffix}</span>}
              </span>
              <span className="fact-label">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
