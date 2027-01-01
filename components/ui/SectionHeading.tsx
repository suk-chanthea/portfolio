import type { ReactNode } from "react";
import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  note?: string;
};

export function SectionHeading({ label, title, note }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <SectionLabel>{label}</SectionLabel>
        <h2>{title}</h2>
      </div>
      {note && <p className="heading-note">{note}</p>}
    </div>
  );
}
