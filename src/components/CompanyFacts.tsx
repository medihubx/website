import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/seo";

/** Statutory company information, as recorded with the Ministry of Corporate Affairs. */
export function CompanyFacts() {
  const { company, legalName } = siteConfig;
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Registered name", value: legalName },
    { label: "Corporate Identification Number (CIN)", value: <span className="mono">{company.cin}</span> },
    { label: "Registration number", value: <span className="mono">{company.registrationNumber}</span> },
    { label: "Date of incorporation", value: <time dateTime={company.incorporationDate}>{formatDate(company.incorporationDate)}</time> },
    { label: "Registrar", value: company.registrar },
    { label: "Company class", value: company.companyClass },
    { label: "Company category", value: company.companyCategory },
    ...(company.showShareCapital
      ? [
          { label: "Authorised share capital", value: company.authorisedCapital },
          { label: "Paid-up capital", value: company.paidUpCapital },
        ]
      : []),
  ];
  return (
    <dl className="spec-list facts">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
