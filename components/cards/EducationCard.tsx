import type { Education } from "@/types/portfolio";

export function EducationCard({ item }: { item: Education }) {
  return (
    <article className={item.primary ? "education-card education-primary" : "education-card"}>
      <span className="education-year">{item.year}</span>
      <span className="education-icon">{item.icon}</span>
      <h3>{item.title}</h3>
      <p>{item.institution}</p>
    </article>
  );
}
