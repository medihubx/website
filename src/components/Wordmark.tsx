import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Text-based BX wordmark. Replace with an <Image> of the official logo once
 * real brand assets are supplied (place them in /public/brand/).
 */
export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`wordmark${light ? " wordmark--light" : ""}`} aria-label={`${siteConfig.name} home`}>
      <span className="wordmark__mark" aria-hidden="true">
        B<span>X</span>
      </span>
      <span aria-hidden="true">{siteConfig.name}</span>
    </Link>
  );
}
