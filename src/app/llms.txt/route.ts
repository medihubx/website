import { siteUrl } from "@/config/public-env";
import { phoneNumbers, siteConfig } from "@/config/site";
import { locationHref, serviceLocations } from "@/content/locations";
import { solutionAreas } from "@/content/solutions";

/**
 * /llms.txt — a short, plain-language map of the site for AI assistants (proposal at https://llmstxt.org).
 * It is optional and no search engine guarantees it is used; the pages themselves remain the source of truth.
 * Generated at build time from the same configuration as the site, so it never drifts from the pages.
 */
export const dynamic = "force-static";

const slash = process.env.STATIC_EXPORT === "true" ? "/" : "";
const link = (path: string) => `${siteUrl}${path}${slash}`;

export function GET() {
  const { address, contact, company } = siteConfig;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.legalName} (CIN ${company.cin}) is a business-to-business pharmaceutical distribution and healthcare supply-chain company based in Pune, Maharashtra, India. It works with pharmacies, hospitals, healthcare institutions, manufacturers and distributors on medicines distribution, medical and surgical supplies, procurement coordination, and warehouse and inventory management, supported by its own web-based operations application.`,
    "",
    "Important context:",
    "- MedihubX is not an online pharmacy and does not sell to patients or give medical advice.",
    "- Product availability, terms and documentation are confirmed directly with MedihubX for each inquiry; the website shows no prices or live stock.",
    "- Regulated pharmaceutical activities are carried out only within the licences MedihubX holds and the rules of each region.",
    "",
    "## Solutions",
    ...solutionAreas.map((a) => `- [${a.name}](${link(`/solutions/${a.slug}`)}): ${a.summary}`),
    `- [Technology platform](${link("/technology")}): How the company's web-based application supports orders, stock and warehouse coordination.`,
    "",
    "## Service areas (Maharashtra focus markets; supply coordinated from Pune and confirmed per inquiry)",
    `- [All service areas](${link("/service-areas")}): How MedihubX works with buyers outside Pune.`,
    ...serviceLocations.map((l) => `- [${l.name}](${link(locationHref(l.slug))}): ${l.summary}`),
    "",
    "## Company",
    `- [About MedihubX](${link("/about")}): Purpose, mission, values, directors and registered company details.`,
    `- [Supply partners](${link("/partners")}): How manufacturers, distributors and suppliers can work with MedihubX.`,
    `- [Contact](${link("/contact")}): Inquiry form for supply, procurement and partnership requests.`,
    "",
    "## Contact details",
    ...(address ? [`- Office: ${address.lines.join(", ")}`] : []),
    ...(contact.email ? [`- Email: ${contact.email}`] : []),
    ...phoneNumbers().map((p) => `- Phone: ${p}`),
    "",
    "## Optional",
    `- [Product catalogue](${link("/products")}): Trade catalogue for licensed pharmacies, hospitals and distributors. It shows no prices or stock levels; availability is confirmed on inquiry.`,
    `- [Insights](${link("/insights")}): Articles on pharmaceutical distribution and healthcare supply chains.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
