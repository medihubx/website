import type { ReactNode } from "react";
import { Icon } from "./Icon";

interface NoticeProps {
  tone?: "warning" | "info" | "error" | "success";
  title?: string;
  children: ReactNode;
  role?: "status" | "alert";
  id?: string;
  className?: string;
}

export function Notice({ tone = "warning", title, children, role, id, className }: NoticeProps) {
  const toneClass = tone === "warning" ? "" : ` notice--${tone}`;
  return (
    <div className={`notice${toneClass}${className ? ` ${className}` : ""}`} role={role} id={id}>
      <Icon name={tone === "success" ? "check" : tone === "error" ? "alert" : "info"} className="notice__icon" />
      <div style={{ display: "grid", gap: "0.25rem" }}>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  );
}

/** Shown wherever bundled sample content is displayed. */
export function DemoContentNotice({ kind }: { kind: "products" | "articles" }) {
  return (
    <Notice title={kind === "products" ? "Sample catalog" : "Placeholder articles"}>
      {kind === "products"
        ? "These entries are demonstration data, not real products. No catalog data source is connected yet. "
        : "These articles are layout placeholders, not MedihubX news or announcements. "}
      Connect a content source to replace them (see the README).
    </Notice>
  );
}
