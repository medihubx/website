import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/FaqSection";
import { Icon, type IconName } from "@/components/Icon";
import { MaharashtraMap } from "@/components/MaharashtraMap";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { phoneNumbers, siteConfig, telHref } from "@/config/site";
import { getLocation, locationHref, regions, serviceLocations } from "@/content/locations";
import { solutionHref } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceLocations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[city]">): Promise<Metadata> {
  const loc = getLocation((await params).city);
  if (!loc) return {};
  return pageMetadata({
    title: loc.seo.title,
    description: loc.seo.description,
    path: locationHref(loc.slug),
    image: { src: loc.image.src, alt: loc.image.alt },
  });
}

const focusCards: { key: "pharma" | "medical" | "hospitals" | "warehouse"; title: string; href: string; icon: IconName }[] = [
  { key: "pharma", title: "Pharmaceutical distribution", href: solutionHref("pharmaceutical-distribution"), icon: "pill" },
  { key: "medical", title: "Medical & surgical supplies", href: solutionHref("medical-supplies"), icon: "box" },
  { key: "hospitals", title: "Hospital & pharmacy supply", href: solutionHref("hospitals-pharmacies"), icon: "hospital" },
  { key: "warehouse", title: "Warehouse & stock coordination", href: solutionHref("warehouse-inventory"), icon: "warehouse" },
];

export default async function LocationPage({ params }: PageProps<"/service-areas/[city]">) {
  const loc = getLocation((await params).city);
  if (!loc) notFound();

  const region = regions[loc.region];
  const isHome = loc.slug === "pune-pimpri-chinchwad";
  const nearby = serviceLocations.filter((l) => l.region === loc.region && l.slug !== loc.slug);
  const others = serviceLocations.filter((l) => l.region !== loc.region);
  const inquiryHref = `/contact?type=general&interest=${encodeURIComponent(`Supply to ${loc.name}`)}`;
  const [phone] = phoneNumbers();

  return (
    <>
      <PageHeader
        eyebrow={`Service area · ${region.name}`}
        title={loc.title}
        lead={loc.lead}
        breadcrumbs={[{ label: "Service areas", href: "/service-areas" }, { label: loc.name }]}
        image={loc.image}
        actions={
          <>
            <Link href={inquiryHref} className="btn btn--primary">
              Request a quote for {loc.name} <Icon name="arrow" className="arrow" />
            </Link>
            {phone && (
              <a href={telHref(phone)} className="btn btn--on-dark">
                <Icon name="phone" size={16} /> {phone}
              </a>
            )}
          </>
        }
      />

      {/* Local context + map */}
      <section className="section" aria-labelledby="context-title">
        <div className="container split loc-intro">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">{loc.name}</p>
              <h2 id="context-title">How MedihubX works with buyers in {loc.name}</h2>
              {loc.context.map((p) => (
                <p key={p.slice(0, 40)} className="lead">
                  {p}
                </p>
              ))}
            </div>
            {loc.alsoKnownAs && (
              <p className="muted">Also searched as: {loc.alsoKnownAs.join(", ")}.</p>
            )}
          </div>
          <MaharashtraMap highlight={loc.slug} />
        </div>
      </section>

      {/* What we coordinate */}
      <section className="section section--alt" aria-labelledby="focus-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">Solutions</p>
            <h2 id="focus-title">What MedihubX coordinates for {loc.name}</h2>
          </div>
          <ul className="grid grid--2 loc-focus" style={{ listStyle: "none" }}>
            {focusCards.map((c) => (
              <li key={c.key} className="card loc-focus__card">
                <span className="icon-badge" aria-hidden="true">
                  <Icon name={c.icon} size={22} />
                </span>
                <h3>
                  <Link href={c.href} className="stretched-link">
                    {c.title}
                  </Link>
                </h3>
                <p>{loc.focus[c.key]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Local facts */}
      <section className="section" aria-labelledby="facts-title">
        <div className="container split split--top">
          <div className="stack">
            <p className="eyebrow">Local information</p>
            <h2 id="facts-title">{loc.name} at a glance</h2>
            <p className="lead">Public information that is useful when planning supply. Sources are linked.</p>
          </div>
          <div>
            <dl className="loc-facts">
              {loc.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>
                    {f.value}
                    {f.source && (
                      <>
                        {" "}
                        <a href={f.source.href} target="_blank" rel="noopener noreferrer" className="loc-facts__src">
                          Source: {f.source.label}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How supply is arranged */}
      <section className="section section--alt section--pattern" aria-labelledby="how-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title">How supply to {loc.name} is arranged</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Share your requirement</h3>
              <p>Send your product list or categories, approximate quantities, ordering frequency and delivery address in {loc.name}.</p>
            </li>
            <li>
              <h3>MedihubX confirms what it can supply</h3>
              <p>We check availability, documentation and terms, and ask for your licence details where regulated products are involved.</p>
            </li>
            <li>
              <h3>Supply coordinated {isHome ? "from our office" : "from Pune"}</h3>
              <p>
                {isHome
                  ? "Orders are coordinated by the team at our Kasarwadi office, with dispatch arrangements confirmed for each order."
                  : `Orders are coordinated by our team in Pimpri-Chinchwad, Pune. Dispatch arrangements and timelines for ${loc.name} are agreed for each order.`}
              </p>
            </li>
          </ol>
          <Notice tone="info" title="About coverage">
            {isHome
              ? `${siteConfig.name}'s office is in Kasarwadi, Pimpri-Chinchwad. `
              : `${siteConfig.name} does not have an office or warehouse in ${loc.name}; supply is coordinated from Pimpri-Chinchwad, Pune. `}
            Availability, delivery arrangements and terms are confirmed for each inquiry, and regulated products are supplied only within the
            licences {siteConfig.name} holds.
          </Notice>
        </div>
      </section>

      <FaqSection id={`loc-${loc.slug}`} data={{ title: `Questions from buyers in ${loc.name}`, items: loc.faqs }} />

      {/* Other markets */}
      <section className="section section--alt" aria-labelledby="nearby-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">Service areas</p>
            <h2 id="nearby-title">Other focus markets</h2>
            <p className="lead">More areas we work with across Maharashtra, all coordinated from our Pune office.</p>
          </div>
          <ul className="loc-links" style={{ listStyle: "none" }}>
            {[...nearby, ...others].map((l) => (
              <li key={l.slug}>
                <Link href={locationHref(l.slug)} className="chip">
                  <Icon name="pin" size={14} /> {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/service-areas" className="chip">
                All of Maharashtra <Icon name="arrow" size={14} />
              </Link>
            </li>
          </ul>
          <div className="loc-cta card">
            <div className="stack">
              <h3>Supplying hospitals or pharmacies in {loc.name}?</h3>
              <p>Tell us what you need and MedihubX will confirm availability and terms.</p>
            </div>
            <div className="btn-row">
              <Link href={inquiryHref} className="btn btn--primary">
                Send an inquiry <Icon name="arrow" className="arrow" />
              </Link>
              <Link href="/partners#partner-inquiry" className="btn">
                Become a supply partner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
