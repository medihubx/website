import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export interface BannerImage {
  /** Path under /public, e.g. "/images/about-team-meeting.webp". */
  src: string;
  /** CSS object-position for art direction, e.g. "center 40%". */
  position?: string;
  /** Photo credit shown in the banner corner (required for some licences, e.g. CC BY-SA). */
  credit?: PhotoCredit;
}

export interface PhotoCredit {
  /** What the photo shows, e.g. "Godavari ghats, Nashik". */
  caption: string;
  author: string;
  /** Source page of the photo. */
  href: string;
  /** Licence name, e.g. "Unsplash License" or "CC BY-SA 3.0". */
  license: string;
  licenseHref?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  note?: ReactNode;
  /** Photo banner: decorative background photo with a brand-colour overlay. */
  image?: BannerImage;
  /** Brand-pattern banner (used when there is no photo). */
  pattern?: boolean;
}

export function PageHeader({ eyebrow, title, lead, breadcrumbs, actions, note, image, pattern }: PageHeaderProps) {
  const variant = image ? " page-header--image" : pattern ? " page-header--pattern" : "";
  return (
    <div className={`page-header${variant}`}>
      {image && (
        <>
          {/* Decorative background photo: empty alt so screen readers skip it. */}
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="page-header__bg"
            style={{ objectPosition: image.position ?? "center" }}
          />
          <div className="page-header__overlay" aria-hidden="true" />
        </>
      )}
      <div className="container page-header__content">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && (
          <p className="eyebrow" style={{ marginTop: breadcrumbs ? "1.5rem" : 0 }}>
            {eyebrow}
          </p>
        )}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {note && <div style={{ marginTop: "1rem" }}>{note}</div>}
        {actions && <div className="btn-row">{actions}</div>}
      </div>
      {image?.credit && (
        <p className="page-header__credit">
          {image.credit.caption}. Photo:{" "}
          <a href={image.credit.href} target="_blank" rel="noopener noreferrer">
            {image.credit.author}
          </a>
          ,{" "}
          {image.credit.licenseHref ? (
            <a href={image.credit.licenseHref} target="_blank" rel="noopener noreferrer">
              {image.credit.license}
            </a>
          ) : (
            image.credit.license
          )}
        </p>
      )}
    </div>
  );
}
