import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">{project.number} / PROJECT</span>
        <span className="project-year">{project.year}</span>
      </div>
      <div className={`project-visual project-visual-${project.number}`}>
        <span className="visual-orbit visual-orbit-a" />
        <span className="visual-orbit visual-orbit-b" />
        <span className="visual-core">{project.icon}</span>
        <span className="visual-corner visual-corner-a">✳</span>
        <span className="visual-corner visual-corner-b">↗</span>
      </div>
      <div className="project-info">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
