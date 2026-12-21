import { showEditorialNotes } from "@/config/public-env";
import { Icon } from "./Icon";

/**
 * Small inline label that flags copy MedihubX must review or confirm.
 * Hidden when NEXT_PUBLIC_SHOW_EDITORIAL_NOTES=false.
 */
export function EditorialNote({ children = "Editable content" }: { children?: React.ReactNode }) {
  if (!showEditorialNotes) return null;
  return (
    <span className="editorial-note">
      <Icon name="info" size={12} />
      {children}
    </span>
  );
}

export function NeedsConfirmation() {
  return <EditorialNote>Needs confirmation by MedihubX</EditorialNote>;
}
