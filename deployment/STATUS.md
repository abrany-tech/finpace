# Finpace migration status

Updated 16 December 2026.

- Cloudflare DNS is Active. The .tech registry publishes `monika.ns.cloudflare.com` and `syeef.ns.cloudflare.com`.
- Both `finpace.tech` and `www.finpace.tech` are connected to the `finpace` Worker as production custom domains.
- The three Wix apex A records and the old `www` CNAME were replaced with Cloudflare-managed Worker records.
- The complete Wix DNS list was compared before cutover. The iCloud MX, SPF, Apple domain verification and DKIM records, plus the Mintlify `docs` CNAME, are retained as DNS only.
- Cloudflare's Universal SSL certificate covering the apex and wildcard is Active. Always Use HTTPS is enabled.
- The `Finpace root to www` 301 rule is enabled. Chrome confirmed that `http://finpace.tech/contact?migration_check=1` reaches `https://www.finpace.tech/contact?migration_check=1`.
- Live site: https://www.finpace.tech/
- Preview: https://finpace.poul-shumskiy.workers.dev/
- GitHub repository: https://github.com/abrany-tech/finpace (production branch `main`).
- Production build command: `pnpm run build`.
- Production deploy command: `pnpm exec wrangler deploy --config wrangler.production.jsonc`. Both custom domains are declared in that configuration for future deployments.

## Contact delivery still needs verification

Contact enquiries are addressed to `missioncontrol@finpace.tech` through FormSubmit. The preview request timed out; the first production test reported a browser fetch failure. The user had not received an activation email.

The request now uses standard URL-encoded fields to avoid a JSON CORS preflight. Seven response/error scenarios, safe acceptance handling, Unicode/special-character encoding and recipient/reply-to values passed local checks. A successful provider response and actual inbox receipt must still be confirmed after this update deploys. Activate FormSubmit if it requests confirmation.

The direct email link remains available on the contact page.

## Remaining checks

1. Confirm the production build of the request-format update succeeds and retains both custom domains.
2. Retest the live form and confirm inbox delivery.
3. Check Mintlify docs and normal iCloud email before stopping Wix hosting.

The exported footer contains a disabled newsletter signup. It needs a mailing-list provider connection if newsletter subscriptions are required; the contact-form integration is separate.

Verification limit: terminal HTTP checks of the preview and live domain were rejected with HTTP 403 / Cloudflare error 1010, while Chrome loaded the site. All 51 old sitemap paths were validated in the local build; the homepage, blog, contact page, self-hosted download link and production redirects were checked in Chrome.

See [MIGRATION.md](../MIGRATION.md) for all settings, DNS records, future publishing, validation and rollback.
