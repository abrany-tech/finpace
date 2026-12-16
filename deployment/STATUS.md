# Finpace migration status

Updated 16 December 2026.

- The initial Cloudflare Worker build and deployment succeeded. A later push to `main` also deployed automatically, confirming GitHub publishing.
- Preview: https://finpace.poul-shumskiy.workers.dev/
- GitHub repository: https://github.com/abrany-tech/finpace (production branch `main`).
- The `finpace.tech` DNS zone has been created on the Free plan.
- Ten known Wix DNS records have been imported. All imported A/CNAME records were set to DNS only while Wix remains the origin; iCloud MX/TXT records are retained.
- Assigned Cloudflare nameservers: `monika.ns.cloudflare.com` and `syeef.ns.cloudflare.com`.
- Existing public nameservers at setup: `ns6.wixdns.net` and `ns7.wixdns.net`.
- The `Finpace root to www` 301 redirect rule is saved and enabled, preserving paths and query strings. It takes effect when Cloudflare handles the domain traffic.
- The preview homepage, blog and corrected self-hosted whitepaper link were checked in Chrome.
- The contact-form delivery test timed out without a provider response; email delivery is not yet verified.

Still to complete:

1. Compare Cloudflare's imported records with the full Wix DNS record list, including any uncommon subdomains.
2. Change the nameservers at Namecheap and wait for Cloudflare activation.
3. Replace only the Wix web records with the Worker's custom domains, switch the deploy command to the production config and verify the prepared root-to-www redirect.
4. Activate FormSubmit for `missioncontrol@finpace.tech` if required and verify inbox delivery.
5. Recheck the live domain, email and Mintlify docs before stopping Wix hosting.

The exported footer contains a disabled newsletter signup. It needs a mailing-list provider connection if newsletter subscriptions are required; the contact-form integration is separate.

Verification limit: terminal HTTP checks of the preview were rejected with HTTP 403 / Cloudflare error 1010, while the Chrome preview loaded. All 51 old sitemap paths were validated in the local build; final checks on the custom domain remain pending.

See [MIGRATION.md](../MIGRATION.md) for all settings, DNS records, validation and rollback.
