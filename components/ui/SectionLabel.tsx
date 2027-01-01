import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label">
      <span className="label-dot" />
      {children}
    </p>
  );
}
