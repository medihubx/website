"use client";

import { siteConfig, telHref, whatsappHref } from "@/config/site";
import { track } from "@/lib/analytics";
import { Icon } from "./Icon";
import { openLeadForm } from "./LeadDialog";
import { WhatsAppIcon } from "./WhatsAppIcon";

/**
 * Site-wide contact shortcuts.
 * Desktop/tablet: floating WhatsApp button and an "Enquire now" tab on the right edge.
 * Mobile: a bottom action bar with Call, WhatsApp and Enquire.
 */
export function FloatingActions() {
  const { contact } = siteConfig;
  const wa = contact.whatsapp;

  return (
    <>
      {wa && (
        <a
          className="wa-float"
          href={whatsappHref(wa)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with MedihubX on WhatsApp (${wa})`}
          onClick={() => track("click_whatsapp", { source: "floating" })}
        >
          <WhatsAppIcon size={30} />
          <span className="wa-float__label" aria-hidden="true">
            Chat on WhatsApp
          </span>
        </a>
      )}

      <button type="button" className="enquire-tab" onClick={() => openLeadForm({ source: "side-tab" })}>
        <Icon name="mail" size={16} />
        <span>Enquire Now</span>
      </button>

      <nav className="action-bar" aria-label="Quick contact">
        {contact.phone && (
          <a href={telHref(contact.phone)} className="action-bar__btn" onClick={() => track("click_phone", { source: "action-bar" })}>
            <Icon name="phone" size={18} />
            <span>Call</span>
          </a>
        )}
        {wa && (
          <a
            href={whatsappHref(wa)}
            target="_blank"
            rel="noopener noreferrer"
            className="action-bar__btn action-bar__btn--wa"
            onClick={() => track("click_whatsapp", { source: "action-bar" })}
          >
            <WhatsAppIcon size={20} />
            <span>WhatsApp</span>
          </a>
        )}
        <button type="button" className="action-bar__btn action-bar__btn--primary" onClick={() => openLeadForm({ source: "action-bar" })}>
          <Icon name="mail" size={18} />
          <span>Enquire Now</span>
        </button>
      </nav>
    </>
  );
}
