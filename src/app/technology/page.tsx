import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { Notice } from "@/components/Notice";
import { PageHeader } from "@/components/PageHeader";
import { PlatformMockup } from "@/components/PlatformMockup";
import { StatusBadge } from "@/components/StatusBadge";
import { SupplyFlow } from "@/components/SupplyFlow";
import { technologyCopy } from "@/content/pages";
import { platformFlow, platformModules } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Healthcare Supply Chain Technology Platform",
  description:
    "MedihubX's web-based application for pharmaceutical distribution: pharmacy and hospital order management, stock records and warehouse coordination.",
  path: "/technology",
  image: { src: "/images/order-processing-tablet.webp", alt: "Two people checking stock information on a tablet beside storage shelves" },
});

export default function TechnologyPage() {
  const { intro, positioning, flow, modules, mockup, cta } = technologyCopy;
  const unconfirmed = platformModules.some((m) => m.status !== "confirmed");

  return (
    <>
      <PageHeader
        eyebrow={intro.eyebrow}
        title={intro.title}
        lead={intro.body}
        breadcrumbs={[{ label: "Technology Platform" }]}
        image={{ src: "/images/order-processing-tablet.webp", position: "center 45%" }}
        actions={
          <>
            <Link href="/contact?type=technology-platform" className="btn btn--primary">
              Discuss your requirements <Icon name="arrow" className="arrow" />
            </Link>
            <a href="#modules" className="btn btn--on-dark">
              View modules
            </a>
          </>
        }
      />

      <section className="section" aria-labelledby="positioning-title">
        <div className="container split split--media">
          <div className="stack-lg">
            <div className="stack">
              <p className="eyebrow">Positioning</p>
              <h2 id="positioning-title">{positioning.title}</h2>
              <p className="lead">{positioning.body}</p>
            </div>
            <ul className="check-list">
              {positioning.points.map((pt) => (
                <li key={pt}>
                  <Icon name="check" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="media-photo">
            <Image
              src="/images/clinician-workstation.webp"
              alt="Healthcare staff member using several computer screens at a workstation"
              fill
              sizes="(min-width: 900px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="flow-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">{flow.eyebrow}</p>
            <h2 id="flow-title">{flow.title}</h2>
            <p className="lead">{flow.body}</p>
          </div>
          <SupplyFlow steps={platformFlow} note={flow.note} onDark />
        </div>
      </section>

      <section id="modules" className="section section--alt section--pattern" aria-labelledby="modules-title">
        <div className="container stack-lg">
          <div className="section-head">
            <p className="eyebrow">{modules.eyebrow}</p>
            <h2 id="modules-title">{modules.title}</h2>
            <p className="lead">{modules.body}</p>
          </div>
          <ul className="grid grid--3 capability-grid" style={{ listStyle: "none" }}>
            {platformModules.map((m, i) => (
              <li key={m.title} className="card capability">
                <div className="capability__head">
                  <span className="icon-badge icon-badge--sm" aria-hidden="true">
                    <Icon name={m.icon} size={18} />
                  </span>
                  <StatusBadge status={m.status} />
                </div>
                <h3>
                  <span className="capability__num">{String(i + 1).padStart(2, "0")}</span> {m.title}
                </h3>
                <p>{m.body}</p>
              </li>
            ))}
          </ul>
          {unconfirmed && (
            <Notice tone="info" title="About these labels">
              “To be confirmed” means the module is described as the application is intended to support it, and has not yet been confirmed
              as implemented in the live system. MedihubX confirms which functions are available to each customer during onboarding.
            </Notice>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="mockup-title">
        <div className="container split split--media">
          <div className="stack">
            <p className="eyebrow">Interface</p>
            <h2 id="mockup-title">{mockup.title}</h2>
            <p className="lead">{mockup.body}</p>
          </div>
          <PlatformMockup />
        </div>
      </section>

      <FaqSection group="technology" />
      <CtaBand
        title={cta.title}
        body={cta.body}
        primary={{ href: "/contact?type=technology-platform", label: "Discuss Your Supply Chain Requirements" }}
        secondary={{ href: "/partners", label: "Become a Supply Partner" }}
        image="/images/video-call-meeting.webp"
      />
    </>
  );
}
