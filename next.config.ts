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
 * Content Security Policy.
 * - Scripts: Next.js App Router injects inline bootstrap scripts, so 'unsafe-inline'
 *   is required unless you move to a nonce-based CSP via proxy/middleware.
 * - Frames: only the Google Maps embed on Contact/About.
 * - Images: self, data/blob URLs and any CMS image hosts.
 * Add hosts here if you introduce analytics, a CAPTCHA or other third-party services.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${imageHosts.map((h) => ` https://${h}`).join("")}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageHosts.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
  /** Old URLs from the first version of the site. */
  async redirects() {
    return [
      { source: "/services", destination: "/solutions", permanent: true },
      { source: "/solutions/healthcare", destination: "/solutions/pharmaceutical-distribution", permanent: true },
      { source: "/solutions/technology", destination: "/technology", permanent: true },
      { source: "/media", destination: "/insights", permanent: true },
      { source: "/media/:slug", destination: "/insights/:slug", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }]),
        ],
      },
    ];
  },
};

export default nextConfig;
