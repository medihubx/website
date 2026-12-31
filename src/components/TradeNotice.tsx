import { Notice } from "./Notice";

/** Shown on every catalog page. The catalog lists prescription medicines, so it addresses trade buyers only. */
export function TradeNotice() {
  return (
    <Notice title="For licensed trade buyers only">
      This catalog is for licensed pharmacies, hospitals, clinics and distributors. It is not an offer to sell medicines to the public, and it is
      not medical advice. Prescription medicines are supplied only against valid licences.
    </Notice>
  );
}
