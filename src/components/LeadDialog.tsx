"use client";

import { useEffect, useRef, useState } from "react";
import { phoneNumbers, siteConfig, telHref, whatsappHref } from "@/config/site";
import { track } from "@/lib/analytics";
import type { InquiryType } from "@/lib/inquiry";
import { Icon } from "./Icon";
import { InquiryForm } from "./InquiryForm";
import { WhatsAppIcon } from "./WhatsAppIcon";

const OPEN_EVENT = "mhx:open-lead-form";

interface OpenLeadDetail {
  /** Where the visitor opened the form (for privacy-safe analytics only). */
  source?: string;
  type?: InquiryType;
}

/** Opens the site-wide quick enquiry pop-up. Safe to call from any client component. */
export function openLeadForm(detail: OpenLeadDetail = {}) {
  window.dispatchEvent(new CustomEvent<OpenLeadDetail>(OPEN_EVENT, { detail }));
}

/** Site-wide "Get a quote" pop-up with the quick enquiry form. Mounted once in the root layout. */
export function LeadDialog({ submissionEnabled }: { submissionEnabled: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // Fresh form (and pre-selected category) each time the pop-up opens.
  const [session, setSession] = useState<{ key: number; type?: InquiryType }>({ key: 0 });
  const { contact } = siteConfig;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<OpenLeadDetail>).detail ?? {};
      setSession((s) => ({ key: s.key + 1, type: detail.type }));
      setOpen(true);
      track("open_lead_form", { source: detail.source, page: window.location.pathname });
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add("has-dialog");
    }
    if (!open && d.open) d.close();
  }, [open]);

  function onClose() {
    setOpen(false);
    document.documentElement.classList.remove("has-dialog");
  }

  return (
    <dialog
      ref={ref}
      className="lead-dialog"
      aria-labelledby="lead-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop (outside the panel) closes the pop-up.
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="lead-dialog__panel">
        <aside className="lead-dialog__intro">
          <p className="eyebrow">Quick enquiry</p>
          <h2 id="lead-dialog-title">Get a quote from MedihubX</h2>
          <p>
            Tell us what your hospital, pharmacy or institution needs. Our Pune team reviews each enquiry and confirms availability,
            pricing and supply terms with you directly.
          </p>
          <ul className="lead-dialog__points">
            <li>
              <Icon name="check" size={16} /> Medicines, surgical and medical consumables
            </li>
            <li>
              <Icon name="check" size={16} /> Bulk and repeat requirements
            </li>
            <li>
              <Icon name="check" size={16} /> Supply partnerships for manufacturers and distributors
            </li>
          </ul>
          <div className="lead-dialog__direct">
            <p>Prefer to talk now?</p>
            {contact.whatsapp && (
              <a
                className="lead-dialog__wa"
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("click_whatsapp", { source: "lead-dialog" })}
              >
                <WhatsAppIcon size={18} /> WhatsApp {contact.whatsapp}
              </a>
            )}
            {phoneNumbers(contact).map((p) => (
              <a key={p} href={telHref(p)} onClick={() => track("click_phone", { source: "lead-dialog" })}>
                <Icon name="phone" size={15} /> {p}
              </a>
            ))}
          </div>
        </aside>

        <div className="lead-dialog__form">
          <button type="button" className="lead-dialog__close" aria-label="Close enquiry form" onClick={() => ref.current?.close()}>
            <Icon name="close" size={18} />
          </button>
          {open && (
            <InquiryForm
              key={session.key}
              compact
              submissionEnabled={submissionEnabled}
              initialType={session.type}
              contactEmail={contact.email}
              submitLabel="Request a quote"
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
