import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EditorialNote } from "@/components/EditorialNote";
import { PageHeader } from "@/components/PageHeader";
import { siteConfig } from "@/config/site";
import { directors, initials } from "@/content/leadership";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Leadership – Board of Directors | MedihubX",
  description:
    "The board of directors of Medihubx Private Limited: each director's designation, areas of expertise and message to healthcare partners.",
  path: "/leadership",
  image: { src: "/team/abhijeet-runwal.webp", alt: "Portrait of a MedihubX director" },
});

export default function LeadershipPage() {
  return (
    <>
      <PageHeader
        eyebrow="Board of directors"
        title="Leadership team"
        lead={`${siteConfig.legalName} is led by its board of directors, each responsible for a specific part of the business.`}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Leadership" }]}
        image={{ src: "/images/about-team-meeting.webp", position: "center 35%" }}
      />

      <section className="section" aria-label="Directors">
        <div className="container">
          <ul className="portfolio-grid" role="list">
            {directors.map((d, i) => (
              <li key={d.id} className="portfolio-card">
                <div className="portfolio-card__photo">
                  {d.photo ? (
                    <Image src={d.photo.src} alt={d.photo.alt || d.name} fill sizes="(min-width: 1000px) 33vw, (min-width: 640px) 45vw, 90vw" />
                  ) : (
                    <span className="portfolio-card__initials" aria-hidden="true">
                      {initials(d.name)}
                    </span>
                  )}
                </div>
                <div className="portfolio-card__body">
                  <p className="portfolio-card__no">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="portfolio-card__name">{d.name}</h2>
                  <p className="portfolio-card__designation">{d.designation}</p>
                  <p className="portfolio-card__expertise">
                    <span>Areas of expertise:</span> {d.expertise}
                  </p>
                  <h3 className="portfolio-card__title">{d.messageTitle}</h3>
                  {d.message.map((p) => (
                    <p key={p} className="portfolio-card__text">
                      {p}
                    </p>
                  ))}
                  {!d.messageApproved && <EditorialNote>Draft message — awaiting approval by {d.name.split(" ")[0]}</EditorialNote>}
                </div>
              </li>
            ))}
          </ul>
          <p className="portfolio-back">
            <Link href="/about#leadership" className="btn btn--link">
              Back to About Us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
