import type { Experience } from "@/types/portfolio";

export function TimelineItem({ item }: { item: Experience }) {
  return (
    <article className="timeline-item">
      <div className="timeline-date">
        <span className={item.current ? "timeline-dot active" : "timeline-dot"} />
        {item.dates}
      </div>
      <div className="timeline-content">
        <div className="timeline-title">
          <div>
            <h3>{item.role}</h3>
            <p>{item.company}</p>
          </div>
          {item.current && <span className="current-badge">CURRENT</span>}
        </div>
        <p className="body-copy">{item.description}</p>
      </div>
    </article>
  );
}
