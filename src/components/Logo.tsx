import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

/**
 * Official MedihubX logo (from logo/Final Logo.pdf, exported to /public/brand).
 * `horizontal` = mark + wordmark side by side (header/footer).
 * `onDark` places the logo on a white plate so the slate and teal stay legible.
 */
export function Logo({ onDark = false, priority = false }: { onDark?: boolean; priority?: boolean }) {
  return (
    <Link href="/" className={`logo${onDark ? " logo--plate" : ""}`} aria-label={`${siteConfig.name} — home`}>
      <Image src="/brand/logo-mark.svg" alt="" width={40} height={40} className="logo__mark" priority={priority} />
      <Image src="/brand/logo-wordmark.svg" alt="" width={140} height={22} className="logo__wordmark" priority={priority} />
    </Link>
  );
}
