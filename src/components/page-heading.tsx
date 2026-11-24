import type { ReactNode } from "react";

export function PageHeading({
  eyebrow,
  title,
  description,
  icon,
  meta,
  action
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <header className="study-page-heading">
      <div className="study-page-heading-main">
        <span className="study-page-heading-icon" aria-hidden="true">{icon}</span>
        <div className="min-w-0">
          <p className="study-page-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="study-page-description">{description}</p>
          {meta && <p className="study-page-meta">{meta}</p>}
        </div>
      </div>
      {action && <div className="study-page-heading-action">{action}</div>}
    </header>
  );
}
