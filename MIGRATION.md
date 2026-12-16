# Finpace: Wix to Cloudflare

Prepared on 16 December 2026 for `abrany-tech/finpace` and `finpace.tech`.

**Current status, 16 December 2026:** the website is live on Cloudflare at https://www.finpace.tech/. Namecheap nameservers, Cloudflare DNS, both Worker custom domains and HTTPS redirects are already configured. Do not repeat the DNS deletion or nameserver steps for this completed migration. Contact-form delivery, normal mailbox delivery and the docs service still need final end-to-end confirmation. The footer newsletter form is disabled pending a mailing-list provider.

See [deployment/STATUS.md](deployment/STATUS.md) for verified deployment details and the remaining checks. For ordinary website updates, go directly to section 9.

This repository contains the website. Namecheap can remain the registrar. Cloudflare will provide DNS and website hosting; iCloud will continue to receive email; `docs.finpace.tech` will continue to use Mintlify.

## 1. What is prepared

- A static Astro build, with Node.js 24 and pnpm 9.10.0 pinned and a synchronized dependency lockfile.
- Cloudflare Worker name `finpace`, serving the `dist` directory. No server adapter is needed for these static pages.
- Local images, fonts, downloadable PDFs and the whitepaper embed. Their originals and checksums are recorded in `data/self-hosted-assets.json`.
- Contact delivery through FormSubmit to `missioncontrol@finpace.tech`, with a direct email link as a fallback. The recipient must activate FormSubmit and confirm a test has arrived.
- Canonical URLs under `https://www.finpace.tech`, without trailing slashes except the homepage, preserving the existing Wix URL paths.
- Finpace's existing Google Search Console verification tag.
- XML sitemaps and compatibility redirects for the three old Wix sitemap URLs.

The local build preserves all 51 unique URLs in the public Wix sitemap. A successful local build does not mean that Cloudflare deployment or domain migration has happened.

The 17 MB agentic whitepaper is stored as five smaller files under `deployment/assets` because the repository connection could not transfer it as one blob. `pnpm build` and `pnpm dev` automatically restore the original complete PDF and verify its SHA-256 hash before Astro runs. Its content and download URL are unchanged. Keep those parts and `scripts/restore-large-assets.mjs` in Git; the restored PDF itself is ignored.

## 2. Deploy a Cloudflare preview first

1. Sign in to the Cloudflare account you want to use, then open **Workers & Pages**.
2. Select **Create application**, connect GitHub, and select **abrany-tech/finpace**. If the repository is missing, use the GitHub installation's repository access settings to grant Cloudflare access to it.
3. Use these settings:

| Setting | Value |
| --- | --- |
| Application / Worker name | `finpace` |
| Production branch | `main` |
| Root directory | Repository root (leave empty or use `/`, according to the UI) |
| Build command | `pnpm run build` |
| Deploy command, initially | `pnpm exec wrangler deploy` |
| Node.js version | `24` (repository `.node-version`; set `NODE_VERSION=24` if the dashboard requests an override) |
| Package manager | `pnpm@9.10.0` from `package.json` |
| Static assets directory | `dist`, already configured in `wrangler.jsonc` |

This is a **Worker with static assets**. Do not select a Pages preset or supply a Pages output directory in place of the Worker deploy command.

4. Save and deploy. Cloudflare installs dependencies before running the build; the committed `pnpm-lock.yaml` must stay in sync with `package.json`.
5. Open the actual `workers.dev` URL shown in the deployment. Check the homepage, navigation, `/contact`, `/blog`, a blog article, `/agent-ui`, and both PDF download links. Check mobile layout too.
6. Resolve any build or asset errors before moving DNS. Wix can continue serving the domain during this stage.

The default `wrangler.jsonc` intentionally has no custom domains: the preview can deploy before the domain's Cloudflare DNS zone becomes active. Do not use the production config yet.

## 3. Add the domain and copy DNS

1. In Cloudflare, choose **Add a domain / Onboard a domain** and enter `finpace.tech`, without `www` or `https://`.
2. Select the Free plan unless you have another preference.
3. In Wix, open this domain's DNS records and compare **every record** with Cloudflare's imported records. Public DNS lookup cannot enumerate an entire zone.
4. Ensure the following known records are present. Keep the existing web records during DNS activation so the site continues using Wix until the Cloudflare preview is ready.

| Type | Name in Cloudflare | Content / target | Priority | Proxy |
| --- | --- | --- | --- | --- |
| A | `@` | `185.230.63.107` | — | DNS only |
| A | `@` | `185.230.63.186` | — | DNS only |
| A | `@` | `185.230.63.171` | — | DNS only |
| CNAME | `www` | `cdn3.wixdns.net` | — | DNS only |
| MX | `@` | `mx01.mail.icloud.com` | 10 | DNS only |
| MX | `@` | `mx02.mail.icloud.com` | 20 | DNS only |
| TXT | `@` | `v=spf1 include:icloud.com ~all` | — | DNS only |
| TXT | `@` | `apple-domain=9xU3wK4e512G9MZT` | — | DNS only |
| CNAME | `sig1._domainkey` | `sig1.dkim.finpace.tech.at.icloudmailadmin.com` | — | DNS only |
| CNAME | `docs` | `cname.mintlify-dns.com` | — | DNS only |

For TXT records, enter the value itself in the dashboard; the UI may display quotes automatically. `@` means the root domain, `finpace.tech`. A TTL of Auto or 1 hour is suitable for these imported records.

`deployment/finpace.tech-records-before-cutover.txt` contains this starting set in BIND zone format. It began as a public DNS snapshot and was subsequently compared against the full Wix DNS screen: all ten service records matched. It is the **pre-cutover** set, including the former Wix website records, rather than the current Cloudflare zone. Do not import it into the already migrated zone. For any future migration, compare against the then-current full provider list to avoid duplicates and missing subdomains.

Do not copy the Wix apex NS records into Cloudflare. Do not remove iCloud, Mintlify, verification, or other service records during the website cutover. No DMARC record was visible in the initial public check; changing email policy is outside the hosting migration.

## 4. Change nameservers at Namecheap

1. Cloudflare shows two nameservers assigned specifically to this zone. Copy both exactly; do not use nameservers from another domain or example instructions.
2. In Namecheap, open **Domain List → finpace.tech → Manage → Domain → Nameservers**.
3. Select **Custom DNS**.
4. Replace `ns6.wixdns.net` and `ns7.wixdns.net` with the two assigned Cloudflare nameservers. Save with the checkmark.
5. Return to Cloudflare and request the nameserver check. Wait until the zone shows **Active**. Resolver caches can take up to 24–48 hours to update.

This changes DNS hosting; it does not transfer the domain registration or require an EPP/auth code. Namecheap's Advanced DNS entries are not authoritative while custom nameservers are used.

No DS/DNSSEC delegation was visible in the initial check. If DNSSEC has been enabled since then, remove the old provider's DS record before switching nameservers and enable Cloudflare DNSSEC after activation using Cloudflare's new DS values.

## 5. Point the website to the Worker

Proceed when the preview works and Cloudflare's zone is Active.

1. In **finpace.tech → DNS → Records**, remove only the three Wix apex A records (`185.230.63.107`, `.186`, `.171`) and the `www` CNAME to `cdn3.wixdns.net`.
2. Immediately open **Workers & Pages → finpace → Settings → Build** and change the deploy command to:

   ```sh
   pnpm exec wrangler deploy --config wrangler.production.jsonc
   ```

3. Retry the latest deployment. The production config declares both `finpace.tech` and `www.finpace.tech` as custom domains, so Cloudflare creates the corresponding Worker DNS records and certificates.
4. In the Worker's **Settings → Domains & Routes**, confirm both custom domains appear and become active. If the dashboard offers **Add → Custom domain** instead, adding each hostname there also works. Keep the production deploy command afterward so GitHub deployments use the same domain declarations.
5. If Cloudflare reports “already has externally managed DNS records”, check for a remaining A, AAAA or CNAME on that exact hostname. Remove only the conflicting web record. The apex MX and TXT records must stay.

The web record removal and domain attachment should be done together, after testing the preview, to minimize the cutover gap. Do not create an A record to a `workers.dev` address, and do not point a CNAME at the GitHub repository.

## 6. Preserve the canonical www hostname

The site's canonical URL is `https://www.finpace.tech`. To redirect the root domain to it, create a Cloudflare **Rules → Redirect Rules → Single Redirect** rule:

| Field | Value |
| --- | --- |
| Rule name | `Finpace root to www` |
| Match expression | `(http.host eq "finpace.tech")` |
| Target URL type | Dynamic |
| Target expression | `concat("https://www.finpace.tech", http.request.uri.path)` |
| Status code | `301` |
| Preserve query string | Enabled |

Deploy the rule and confirm `https://finpace.tech/contact?test=1` goes to `https://www.finpace.tech/contact?test=1`. Keep both Worker custom domains attached. Domain-level redirects are not supported in the static assets `_redirects` file; that file handles the old sitemap paths only.

## 7. Activate and verify the contact form

1. Open the newly deployed `/contact` page and submit a clearly labelled migration test using an email address you control.
2. Open **missioncontrol@finpace.tech**, including Junk, and click FormSubmit's **Activate Form** link if requested. Do not share that activation link publicly.
3. Submit a second test after activation. Confirm the full name, sender email and message arrive in the inbox and that Reply addresses the submitted email.
4. Confirm the page shows a success message only after the provider accepts the request. Provider acceptance alone does not prove inbox delivery.

If the email is missing, check Junk and activation first, then inspect the browser's Network response and the `Finpace contact delivery` console message. The user-facing error includes a direct email fallback. Do not replace mail DNS records to troubleshoot FormSubmit.

## 8. Final checks before stopping Wix hosting

- `https://www.finpace.tech` loads with HTTPS, and `https://finpace.tech` redirects to it.
- Important old page and blog URLs load; slash variants normalize to the slashless URL.
- Images, Inter/Avenir/Bree fonts, PDF downloads and the whitepaper embed work.
- `/robots.txt`, `/sitemap.xml`, `/sitemap-index.xml` and `/sitemap-0.xml` return their actual text/XML, rather than a homepage fallback.
- `/pages-sitemap.xml`, `/blog-posts-sitemap.xml` and `/blog-categories-sitemap.xml` redirect to the new sitemap.
- The homepage retains Finpace's Google verification tag and the canonical hostname is correct.
- `https://docs.finpace.tech` still opens Mintlify.
- A normal external test email arrives at the existing iCloud mailbox, and a contact-form enquiry arrives too.
- A made-up URL returns a real 404 response.

Keep Wix hosting available until these checks pass. Turning off Wix auto-renewal is a separate billing action; the migration does not cancel it automatically. Keep the domain renewal at Namecheap enabled.

## 9. Publish future updates from GitHub

Cloudflare's Git connection publishes pushes to `main` automatically after the configured build succeeds.

For local changes:

```sh
git pull --ff-only
pnpm install --frozen-lockfile
# Edit the website source.
pnpm build
git add <the-files-you-changed>
git commit -m "Describe the website update"
git push origin main
```

When changing dependencies, run `pnpm install` locally and commit both `package.json` and `pnpm-lock.yaml`. Do not bypass frozen-lockfile checks to conceal a mismatched lockfile.

For a new site-builder export, merge the content into the repository root and retain the Cloudflare configuration, Node/pnpm pins, synchronized lockfile, form integration, SEO verification, `deployment/assets`, the asset restoration script and build command, `public/media`, `public/fonts`, `public/_pagesmith/fonts`, `public/embeds` and `_redirects`. A replacement export can overwrite these migration fixes. Avoid an extra enclosing ZIP directory. Do not commit `node_modules`, `dist`, `.env` or Cloudflare credentials.

After pushing, open **Workers & Pages → finpace → Deployments**, wait for the newest commit to succeed, and verify the production site. If it fails, inspect the first actual build error; a failed deployment does not publish the new version.

## 10. Rollback

For a bad content update, use the Worker's previous successful deployment/rollback control, then fix or revert the Git commit so the next automatic build remains consistent.

To temporarily restore Wix hosting, remove the Worker's two custom domain bindings and restore the three Wix apex A records and `www` CNAME from the snapshot as DNS only. Disable the root-to-www rule if it interferes. Keep iCloud and Mintlify records in place. Cloudflare can remain the DNS provider; switching nameservers back is unnecessary for this rollback.

## Official references

- [Cloudflare Git builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
- [Worker custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [Static asset HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
- [Static asset redirects](https://developers.cloudflare.com/workers/static-assets/redirects/)
- [Namecheap nameserver changes](https://www.namecheap.com/support/knowledgebase/article.aspx/767/10/how-to-change-dns-for-a-domain/)
- [Wix DNS records](https://support.wix.com/en/article/managing-dns-records-in-your-wix-account)
- [FormSubmit AJAX documentation](https://formsubmit.co/ajax-documentation)
