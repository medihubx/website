#!/usr/bin/env node
/**
 * Build the static site for Hostinger (or any Apache host with PHP).
 *
 *   npm run build:hostinger
 *
 * 1. Runs `next build` as a static export (STATIC_EXPORT=true) with the
 *    production settings below (they override .env files).
 * 2. Adds hosting/hostinger/* (.htaccess, inquiry.php) to the output.
 * 3. Checks the output and writes deploy/medihubx-hostinger.zip.
 *
 * Upload: extract the zip's contents into public_html (see DEPLOY-HOSTINGER.md).
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const deployDir = join(root, "deploy");
const zipPath = join(deployDir, "medihubx-hostinger.zip");

/** Production settings for the Hostinger build. Edit here, or override in the shell. */
const productionEnv = {
  STATIC_EXPORT: "true",
  NEXT_PUBLIC_SITE_URL: "https://medihubx.com",
  ALLOW_INDEXING: "true",
  NEXT_PUBLIC_SHOW_EDITORIAL_NOTES: "true",
  NEXT_PUBLIC_INQUIRY_ENDPOINT: "/inquiry.php",
  CONTENT_SOURCE: "demo",
};
const env = { ...process.env, NODE_ENV: "production" };
for (const [k, v] of Object.entries(productionEnv)) env[k] = process.env[`HOSTINGER_${k}`] ?? v;

const step = (msg) => console.log(`\n▸ ${msg}`);
const fail = (msg) => {
  console.error(`\n✖ ${msg}`);
  process.exit(1);
};

step("Settings");
for (const k of Object.keys(productionEnv)) console.log(`  ${k}=${env[k]}`);

step("Cleaning previous output");
rmSync(out, { recursive: true, force: true });
// A static export cannot reuse a Node build's cache safely.
rmSync(join(root, ".next"), { recursive: true, force: true });

step("Building static export (next build)");
const build = spawnSync(process.execPath, [join(root, "node_modules", "next", "dist", "bin", "next"), "build"], {
  cwd: root,
  env,
  stdio: "inherit",
});
if (build.status !== 0) fail("next build failed");
if (!existsSync(join(out, "index.html"))) fail("Static export missing: out/index.html not found");

step("Adding Hostinger files (.htaccess, inquiry.php)");
cpSync(join(root, "hosting", "hostinger"), out, { recursive: true });
const gtmRaw = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim().toUpperCase();
if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || gtmRaw !== "OFF") {
  // Allow Google Analytics 4 / Tag Manager in the Content-Security-Policy (they load only after visitor consent).
  const htPath = join(out, ".htaccess");
  const ga = " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";
  const ht = readFileSync(htPath, "utf8")
    .replace("script-src 'self' 'unsafe-inline'", "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com")
    .replace("img-src 'self' data: blob:", `img-src 'self' data: blob:${ga}`)
    .replace("connect-src 'self'", `connect-src 'self'${ga}`);
  writeFileSync(htPath, ht);
  console.log("  Google Analytics allowed in the Content-Security-Policy");
}

step("Checking output");
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(relative(out, p).replaceAll("\\", "/"));
  }
};
walk(out);
const required = [
  "index.html",
  "404.html",
  ".htaccess",
  "inquiry.php",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "about/index.html",
  "solutions/index.html",
  "solutions/pharmaceutical-distribution/index.html",
  "solutions/medical-supplies/index.html",
  "solutions/hospitals-pharmacies/index.html",
  "solutions/warehouse-inventory/index.html",
  "technology/index.html",
  "products/index.html",
  "partners/index.html",
  "insights/index.html",
  "contact/index.html",
  "service-areas/index.html",
  "service-areas/nashik/index.html",
  "privacy-policy/index.html",
  "terms-and-conditions/index.html",
];
if (!/<loc>https:\/\/medihubx\.com\/about\/<\/loc>/.test(readFileSync(join(out, "sitemap.xml"), "utf8"))) {
  fail("sitemap.xml URLs should end in / for the static export");
}
const missing = required.filter((f) => !files.includes(f));
if (missing.length) fail(`Missing from output: ${missing.join(", ")}`);

const sitemap = readFileSync(join(out, "sitemap.xml"), "utf8");
if (!sitemap.includes("https://medihubx.com/")) fail("sitemap.xml does not use https://medihubx.com");
if (/localhost/.test(sitemap) || /localhost:3000/.test(readFileSync(join(out, "index.html"), "utf8"))) {
  fail("Output still references localhost — check NEXT_PUBLIC_SITE_URL");
}
const totalBytes = files.reduce((n, f) => n + statSync(join(out, f)).size, 0);
console.log(`  ${files.length} files, ${(totalBytes / 1024 / 1024).toFixed(1)} MB — all required pages present`);

step("Creating zip");
mkdirSync(deployDir, { recursive: true });
rmSync(zipPath, { force: true });
// Windows 10+ ships bsdtar (System32\tar.exe), which writes real zip files; macOS tar is bsdtar too.
// bsdtar's * includes dotfiles such as .htaccess.
// GNU tar (Linux, Git Bash) can't write zips, so fall back to `zip` there.
const tarBin =
  process.platform === "win32" ? join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe") : "tar";
let zipped = spawnSync(tarBin, ["-a", "-c", "-f", zipPath, "*"], { cwd: out, stdio: "inherit", shell: false });
if (zipped.status !== 0 || !existsSync(zipPath)) {
  rmSync(zipPath, { force: true });
  zipped = spawnSync("zip", ["-qr", zipPath, "."], { cwd: out, stdio: "inherit" });
}
const haveZip = zipped.status === 0 && existsSync(zipPath);
if (haveZip) console.log(`  ${relative(root, zipPath)} (${(statSync(zipPath).size / 1024 / 1024).toFixed(1)} MB)`);
else console.warn("  Could not create a zip automatically. Upload the contents of the out/ folder instead.");

console.log(`
✔ Hostinger build ready.
  Upload: ${haveZip ? `extract ${relative(root, zipPath)} into public_html` : "upload the contents of out/ into public_html"}.
  See DEPLOY-HOSTINGER.md for step-by-step instructions.
`);
