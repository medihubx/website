"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { inquiryEndpoint } from "@/config/public-env";
import { track } from "@/lib/analytics";
import {
  emptyInquiry,
  inquiryFieldOrder,
  requiredFields,
  inquiryTypes,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryInput,
  type InquiryType,
  organizationTypes,
  type OrganizationType,
} from "@/lib/inquiry";
import { Icon } from "./Icon";
import { Notice } from "./Notice";

interface InquiryFormProps {
  /** True only when a real submission endpoint (INQUIRY_WEBHOOK_URL) is configured on the server. */
  submissionEnabled: boolean;
  initialType?: InquiryType;
  initialInterest?: string;
  initialOrganizationType?: OrganizationType;
  /** Shown as an alternative channel in demo mode / on errors, if configured. */
  contactEmail?: string;
  submitLabel?: string;
  interestLabel?: string;
  /** Quick enquiry layout (pop-up): no "interest" field, phone required, shorter notices. */
  compact?: boolean;
}

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "demo" }
  | { kind: "error"; message: string };

const fieldLabels: Record<InquiryField, string> = {
  name: "Full name",
  organization: "Organization name",
  email: "Business email",
  phone: "Contact number",
  organizationType: "Organization type",
  inquiryType: "Inquiry category",
  interest: "Product or service of interest",
  message: "Message",
  consent: "Consent",
};

export function InquiryForm({
  submissionEnabled,
  initialType,
  initialInterest,
  initialOrganizationType,
  contactEmail,
  submitLabel = "Send inquiry",
  interestLabel = fieldLabels.interest,
  compact = false,
}: InquiryFormProps) {
  const formType = compact ? "quick" : "full";
  const required = new Set(requiredFields(formType));
  const validate = (v: InquiryInput): InquiryErrors => validateInquiry({ ...v, formType });
  /** Label suffix for fields the visitor may skip. */
  const opt = (f: InquiryField) => (required.has(f) ? null : <span className="optional">(optional)</span>);
  const req = (f: InquiryField) => (required.has(f) ? { required: true, "aria-required": true as const } : {});
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [values, setValues] = useState<InquiryInput>({
    ...emptyInquiry,
    inquiryType: initialType ?? "",
    organizationType: initialOrganizationType ?? "",
    interest: initialInterest ?? "",
  });
  // Time the form became interactive, sent with the submission for the server's spam timing check.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof InquiryInput>(key: K, value: InquiryInput[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    // After the first submit attempt, re-validate as the user corrects fields.
    if (attempted) setErrors(validate(next));
    if (status.kind === "demo" || status.kind === "error") setStatus({ kind: "idle" });
  }

  function focusAfterRender(el: React.RefObject<HTMLElement | null>) {
    requestAnimationFrame(() => el.current?.focus());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      focusAfterRender(summaryRef);
      return;
    }

    if (!submissionEnabled) {
      // Truthful demo behaviour: nothing is sent, and we say so.
      setStatus({ kind: "demo" });
      focusAfterRender(resultRef);
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch(inquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formType, fillMs: Date.now() - startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: InquiryErrors; mode?: string };
      if (res.ok) {
        // Only the categories go to analytics, never the visitor's details or message.
        track("generate_lead", { inquiry_type: values.inquiryType, organization_type: values.organizationType, page: window.location.pathname });
        setStatus({ kind: "success" });
        setValues({ ...emptyInquiry });
        setAttempted(false);
      } else if (data.mode === "demo") {
        setStatus({ kind: "demo" });
      } else if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        focusAfterRender(summaryRef);
        return;
      } else {
        setStatus({ kind: "error", message: data.message ?? "Your inquiry could not be sent. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Your inquiry could not be sent because of a network problem. Check your connection and try again." });
    }
    focusAfterRender(resultRef);
  }

  const errorList = inquiryFieldOrder.filter((f) => errors[f]);
  const submitting = status.kind === "submitting";

  const describedBy = (f: InquiryField, hint?: boolean) =>
    [hint ? id(`${f}-hint`) : null, errors[f] ? id(`${f}-error`) : null].filter(Boolean).join(" ") || undefined;

  const fieldClass = (f: InquiryField, extra = "") => `field field--${f}${errors[f] ? " field--invalid" : ""}${extra ? ` ${extra}` : ""}`;

  const fieldError = (f: InquiryField) =>
    errors[f] ? (
      <p className="field-error" id={id(`${f}-error`)}>
        <Icon name="alert" size={14} style={{ marginTop: "0.2rem", flex: "none" }} />
        {errors[f]}
      </p>
    ) : null;

  if (status.kind === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} className="stack">
        <Notice tone="success" title="Thank you — your inquiry has been submitted." role="status">
          MedihubX has received your details and will respond using the contact information you provided. Submitting an inquiry does not
          confirm availability, pricing or an order.
        </Notice>
        <button type="button" className="btn" onClick={() => setStatus({ kind: "idle" })}>
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-busy={submitting} aria-describedby={!submissionEnabled ? id("demo") : undefined}>
      {!submissionEnabled && compact && (
        <p className="form-demo-note" id={id("demo")}>
          <Icon name="alert" size={14} /> Demo mode: this form is not connected yet, so nothing is sent. Please call or WhatsApp us instead.
        </p>
      )}
      {!submissionEnabled && !compact && (
        <Notice title="Demo mode — inquiries are not being sent" id={id("demo")}>
          This website is not yet connected to a submission service, so this form cannot deliver messages to MedihubX.
          {contactEmail ? (
            <>
              {" "}
              Please email <a href={`mailto:${contactEmail}`}>{contactEmail}</a> instead.
            </>
          ) : (
            " The site owner needs to configure INQUIRY_WEBHOOK_URL (see README)."
          )}
        </Notice>
      )}

      {errorList.length > 0 && (
        <div className="error-summary" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby={id("summary-title")}>
          <h2 id={id("summary-title")}>
            {errorList.length === 1 ? "There is 1 problem with your inquiry" : `There are ${errorList.length} problems with your inquiry`}
          </h2>
          <ul>
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#${id(f)}`}>{errors[f]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className={fieldClass("name")}>
          <label htmlFor={id("name")}>
            {fieldLabels.name} {opt("name")}
          </label>
          <input
            id={id("name")}
            className="input"
            name="name"
            autoComplete="name"
            {...req("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
          />
          {fieldError("name")}
        </div>

        <div className={fieldClass("organization")}>
          <label htmlFor={id("organization")}>
            {fieldLabels.organization} {opt("organization")}
          </label>
          <input
            id={id("organization")}
            className="input"
            name="organization"
            autoComplete="organization"
            {...req("organization")}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={describedBy("organization")}
            value={values.organization}
            onChange={(e) => update("organization", e.target.value)}
          />
          {fieldError("organization")}
        </div>

        <div className={fieldClass("email")}>
          <label htmlFor={id("email")}>
            {fieldLabels.email} {opt("email")}
          </label>
          <input
            id={id("email")}
            className="input"
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            {...req("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
          />
          {fieldError("email")}
        </div>

        <div className={fieldClass("phone")}>
          <label htmlFor={id("phone")}>
            {fieldLabels.phone} {opt("phone")}
          </label>
          <input
            id={id("phone")}
            className="input"
            type="tel"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            {...req("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
          {fieldError("phone")}
        </div>

        <div className={fieldClass("organizationType")}>
          <label htmlFor={id("organizationType")}>
            {fieldLabels.organizationType} {opt("organizationType")}
          </label>
          <select
            id={id("organizationType")}
            className="select"
            name="organizationType"
            {...req("organizationType")}
            aria-invalid={Boolean(errors.organizationType)}
            aria-describedby={describedBy("organizationType")}
            value={values.organizationType}
            onChange={(e) => update("organizationType", e.target.value as OrganizationType | "")}
          >
            <option value="">Select…</option>
            {organizationTypes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {fieldError("organizationType")}
        </div>

        <div className={fieldClass("inquiryType")}>
          <label htmlFor={id("inquiryType")}>
            {fieldLabels.inquiryType} {opt("inquiryType")}
          </label>
          <select
            id={id("inquiryType")}
            className="select"
            name="inquiryType"
            {...req("inquiryType")}
            aria-invalid={Boolean(errors.inquiryType)}
            aria-describedby={describedBy("inquiryType")}
            value={values.inquiryType}
            onChange={(e) => update("inquiryType", e.target.value as InquiryType | "")}
          >
            <option value="">Select…</option>
            {inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          {fieldError("inquiryType")}
        </div>

        {!compact && (
        <div className={fieldClass("interest", "span-2")}>
          <label htmlFor={id("interest")}>
            {interestLabel} <span className="optional">(optional)</span>
          </label>
          <input
            id={id("interest")}
            className="input"
            name="interest"
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={describedBy("interest", true)}
            value={values.interest}
            onChange={(e) => update("interest", e.target.value)}
          />
          <p className="hint" id={id("interest-hint")}>
            A product name or code, category, or service.
          </p>
          {fieldError("interest")}
        </div>
        )}

        <div className={fieldClass("message", "span-2")}>
          <label htmlFor={id("message")}>
            {fieldLabels.message} {opt("message")}
          </label>
          <textarea
            id={id("message")}
            className="textarea"
            name="message"
            {...req("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message", true)}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
          />
          <p className="hint" id={id("message-hint")}>
            {compact
              ? "Products, quantities and delivery location. Please do not include patient information."
              : "Include quantities, specifications, systems or timelines if relevant. Please do not include patient information."}
          </p>
          {fieldError("message")}
        </div>

        <div className={fieldClass("consent", "span-2")}>
          <label className="checkbox" htmlFor={id("consent")}>
            <input
              id={id("consent")}
              type="checkbox"
              name="consent"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describedBy("consent")}
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
            />
            <span>
              I agree that MedihubX may use these details to respond to my inquiry, as described in the{" "}
              <Link href="/privacy-policy">privacy policy</Link>.
            </span>
          </label>
          {fieldError("consent")}
        </div>

        {/* Honeypot for basic spam filtering; hidden from people and assistive tech. */}
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={id("website")}>Leave this field empty</label>
          <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
        </div>
      </div>

      <div ref={resultRef} tabIndex={-1}>
        {status.kind === "demo" && (
          <Notice tone="warning" title="Your inquiry was not sent" role="alert">
            Your details passed validation, but this site is running in demo mode and has no submission service configured, so
            nothing was delivered to MedihubX. Your entries are still in the form.
            {contactEmail && (
              <>
                {" "}
                You can email <a href={`mailto:${contactEmail}`}>{contactEmail}</a> directly.
              </>
            )}
          </Notice>
        )}
        {status.kind === "error" && (
          <Notice tone="error" title="Something went wrong" role="alert">
            {status.message}
            {contactEmail && (
              <>
                {" "}
                Alternatively, email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
              </>
            )}
          </Notice>
        )}
      </div>

      <div className="btn-row" style={{ alignItems: "center" }}>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            submitLabel
          )}
        </button>
        <p className="small muted">All fields are required unless marked optional.</p>
      </div>
    </form>
  );
}
