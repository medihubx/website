import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  note?: ReactNode;
}

export function PageHeader({ eyebrow, title, lead, breadcrumbs, actions, note }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && <p className="eyebrow" style={{ marginTop: breadcrumbs ? "1.5rem" : 0 }}>{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {note && <div style={{ marginTop: "1rem" }}>{note}</div>}
        {actions && <div className="btn-row">{actions}</div>}
      </div>
    </div>
  );
}
