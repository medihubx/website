import type { NextConfig } from "next";

/**
 * Remote image hosts (e.g. your CMS/CDN) must be allow-listed for next/image.
 * Set CONTENT_IMAGE_HOSTS to a comma-separated list of hostnames.
 */
const imageHosts = (process.env.CONTENT_IMAGE_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

const isDev = process.env.NODE_ENV !== "production";

/**
 * STATIC_EXPORT=true (set by `npm run build:hostinger`) produces a static site
 * in /out for plain web hosting such as Hostinger shared hosting:
 * - no Node server: redirects and security headers move to hosting/hostinger/.htaccess
 * - images are served as the pre-optimised WebP files (no image server)
 * - the Node inquiry route (route.node.ts) is excluded; the form posts to
 *   NEXT_PUBLIC_INQUIRY_ENDPOINT (the PHP handler) instead
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

/**
 * Content Security Policy.
 * - Scripts: Next.js App Router injects inline bootstrap scripts, so 'unsafe-inline'
 *   is required unless you move to a nonce-based CSP via proxy/middleware.
 * - Frames: only the Google Maps embed on Contact/About.
 * - Images: self, data/blob URLs and any CMS image hosts.
 * Add hosts here if you introduce analytics, a CAPTCHA or other third-party services.
 */
/**
 * Google Analytics 4 / Tag Manager hosts. Allowed when GA4 is configured or GTM is active
 * (GTM is on by default with the MedihubX container; NEXT_PUBLIC_GTM_ID=off disables it).
 */
const gtmRaw = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim().toUpperCase();
const gtmOn = gtmRaw !== "OFF";
const gaOn = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()) || gtmOn;
const gaScript = gaOn ? " https://www.googletagmanager.com" : "";
const gaConnect = gaOn ? " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com" : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${gaScript}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${imageHosts.map((h) => ` https://${h}`).join("")}${gaConnect}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}${gaConnect}`,
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/** Old URLs from the first version of the site (mirrored in hosting/hostinger/.htaccess). */
const legacyRedirects = [
  { source: "/services", destination: "/solutions", permanent: true },
  { source: "/solutions/healthcare", destination: "/solutions/pharmaceutical-distribution", permanent: true },
  { source: "/products/sample-suture-material", destination: "/products/sample-sterilisation-pouches", permanent: true },
  { source: "/solutions/technology", destination: "/technology", permanent: true },
  { source: "/media", destination: "/insights", permanent: true },
  { source: "/media/:slug", destination: "/insights/:slug", permanent: true },
  { source: "/privacy", destination: "/privacy-policy", permanent: true },
  { source: "/terms", destination: "/terms-and-conditions", permanent: true },
];

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]),
];

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      trailingSlash: true,
      poweredByHeader: false,
      // Route files named route.node.ts (the Node-only inquiry API) are not routes in this mode.
      pageExtensions: ["tsx", "ts"],
      images: { unoptimized: true },
    }
  : {
      poweredByHeader: false,
      pageExtensions: ["tsx", "ts", "node.ts"],
      images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: imageHosts.map((hostname) => ({ protocol: "https" as const, hostname })),
      },
      async redirects() {
        return legacyRedirects;
      },
      async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
      },
    };

export default nextConfig;
