import { capabilityStatusLabel, type CapabilityStatus } from "@/content/solutions";

/**
 * Truth label for capabilities that are not confirmed as implemented.
 * Always shown (not tied to the editorial-notes flag), so the site never
 * presents an unverified feature as live.
 */
export function StatusBadge({ status }: { status: CapabilityStatus }) {
  if (status === "confirmed") return null;
  return <span className={`status-badge status-badge--${status}`}>{capabilityStatusLabel[status]}</span>;
}
