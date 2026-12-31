# Deploying MedihubX to Hostinger

The site is published as a **static website** (plain HTML, CSS, JS and images) plus one
small **PHP file** that emails form inquiries. This runs on any Hostinger web hosting
plan (Premium, Business, Cloud). No Node.js is needed on the server.

---

## 1. Build the upload package (on your computer)

```bash
npm install            # first time only
npm run build:hostinger
```

This creates:

| Output | What it is |
| --- | --- |
| `deploy/medihubx-hostinger.zip` | **The file you upload.** Everything for `public_html`. |
| `out/` | The same files, unzipped (use this if you upload by FTP). |

The build uses these production settings (in `scripts/build-hostinger.mjs`):

| Setting | Value |
| --- | --- |
| Site address | `https://medihubx.com` |
| Search-engine indexing | On (sitemap and robots.txt published). Privacy and Terms pages stay `noindex` until they are approved. |
| Draft / editorial labels | Shown (set `NEXT_PUBLIC_SHOW_EDITORIAL_NOTES` to `false` there once content is approved) |
| Form endpoint | `/inquiry.php` (emails `info@medihubx.com`) |
| Catalog / articles | Built-in sample content, clearly labelled |

Rebuild and re-upload after any content change.

## 2. Upload to Hostinger (replace the current site)

1. Log in to **hPanel → Websites → medihubx.com → File Manager**.
2. Open **`public_html`**.
3. **Back up the current site first:** select everything in `public_html` →
   **Compress** → download the archive (or use hPanel → Backups).
4. Delete the old files in `public_html`. Keep `.well-known` if it exists (used for SSL).
5. Click **Upload**, choose `deploy/medihubx-hostinger.zip`.
6. Right-click the uploaded zip → **Extract** → extract into `public_html` itself
   (the extract path should be `public_html`, **not** `public_html/medihubx-hostinger`).
7. Delete the zip from `public_html`.

When you're done, `public_html` should contain `index.html`, `.htaccess`, `inquiry.php`,
`404.html`, `sitemap.xml`, `robots.txt` and the folders `_next`, `about`, `contact`, `images`,
`products`, `solutions`, `team`, and so on.

> `.htaccess` is a hidden file. In File Manager, enable **Settings → Show hidden files**
> to check that it was extracted.

**FTP alternative:** upload the *contents* of the `out/` folder into `public_html`
with FileZilla (hPanel → Files → FTP Accounts shows the login details).

## 3. One-time Hostinger settings

1. **SSL:** hPanel → Security → **SSL** → make sure a certificate is active for
   `medihubx.com` and `www.medihubx.com`. The `.htaccess` file already forces HTTPS
   and redirects `www.medihubx.com` to `medihubx.com`.
2. **Email for the form:** enquiries go to `info@medihubx.com`, a Microsoft 365 (Outlook)
   mailbox. Set up the account that sends them:
   1. In File Manager, open the folder that contains `public_html` and create
      `medihubx-private` there, **next to** `public_html`, not inside it.
   2. In it, create `mail-config.php` with the contents of `hosting/mail-config.example.php`
      and fill in the sending account and its password. Never commit or email this file.
   3. Gmail: turn on 2-Step Verification and use an **App password**. Microsoft 365: an admin
      must allow **Authenticated SMTP** for the mailbox (off by default, and due to be retired).

   Without `mail-config.php` the form uses PHP's basic `mail()` from `no-reply@medihubx.com`,
   which Microsoft may reject because the domain's SPF record allows only Microsoft.
3. **PHP version:** hPanel → Advanced → **PHP Configuration** → PHP 8.1 or newer
   (7.4+ works).
4. **DNS:** managed at GoDaddy, not Hostinger. Don't change the MX records: they point to
   Microsoft 365. Keep only one SPF (`v=spf1`) record.
5. **CDN / caching:** if Hostinger CDN or LiteSpeed cache is on, **purge the cache**
   after each upload.

## 4. Check the live site

- [ ] `https://medihubx.com` loads; `http://` and `www.` redirect to it.
- [ ] Open About, Solutions, Products, a product page, Insights, Contact: all load.
- [ ] `https://medihubx.com/does-not-exist` shows the MedihubX "page not found".
- [ ] Old links redirect: `/services` → `/solutions/`, `/privacy` → `/privacy-policy/`.
- [ ] **Send a real test inquiry** from the Contact page, check it arrives in
      `info@medihubx.com`, then reply to it. The form shows "sent" only when the
      server accepted the email.
- [ ] Map on Contact/About shows the office.
- [ ] `https://medihubx.com/sitemap.xml` and `/robots.txt` open.
- [ ] Submit the sitemap in **Google Search Console** (property `https://medihubx.com`).

## 5. How the form works on Hostinger

`inquiry.php` (source: `hosting/hostinger/inquiry.php`):

- validates the same fields and limits as the website form;
- rejects bots (hidden honeypot field, minimum fill time of 2.5 s) and only accepts posts from the site itself;
- limits each visitor to 5 inquiries per 10 minutes;
- emails a plain-text summary to `info@medihubx.com` with **Reply-To** set to the sender;
- first saves a backup copy of each valid inquiry to `medihubx-private/enquiries-YYYY-MM.csv`, outside the public website (the folder is created automatically). These files hold personal data: limit who can open them and delete old months;
- sends through the account in `medihubx-private/mail-config.php`; failures are listed in `medihubx-private/send-errors.log` with the inquiry's reference;
- keeps short-lived rate-limit counters (hashed IP addresses) in the server's temp folder.

If the email cannot be sent, the visitor sees an error that gives them `info@medihubx.com` to email directly. They are never told it was sent.

To add a CAPTCHA (e.g. Cloudflare Turnstile) later: render its widget in
`src/components/InquiryForm.tsx`, send its token with the form data, and verify it at the
top of `inquiry.php` with your secret key. Add the CAPTCHA's domains to the
Content-Security-Policy in `hosting/hostinger/.htaccess`.

## 6. What changes compared to Node hosting

| Feature | Node hosting (`npm run build` + `npm start`) | Hostinger static (`npm run build:hostinger`) |
| --- | --- | --- |
| Form handler | `src/app/api/inquiry/route.node.ts` → webhook | `inquiry.php` → email |
| Redirects & security headers | `next.config.ts` | `hosting/hostinger/.htaccess` |
| Images | Resized on the fly (AVIF/WebP) | Pre-optimised WebP files served as-is |
| CMS content (`CONTENT_SOURCE=api`) | Refreshes every few minutes | Fetched **at build time**; rebuild and re-upload to update |

If you change redirects or the Content-Security-Policy, update both `next.config.ts`
and `hosting/hostinger/.htaccess`.
