import { projects } from "@/data";
import { ProjectCard } from "@/components/cards";
import { SectionHeading } from "@/components/ui";

export function WorkSection() {
  return (
    <section className="work-section section-space" id="work">
      <div className="section-shell">
        <SectionHeading
          label="SELECTED PROJECTS"
          title={<>Things I&apos;ve <span>made.</span></>}
          note="A few projects that reflect what I enjoy building."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
