# Finpace migration status

Updated 16 December 2026.

- The initial Cloudflare Worker build and deployment succeeded. A later push to `main` also deployed automatically, confirming GitHub publishing.
- Preview: https://finpace.poul-shumskiy.workers.dev/
- GitHub repository: https://github.com/abrany-tech/finpace (production branch `main`).
- The `finpace.tech` DNS zone has been created on the Free plan.
- All ten service records in Wix's complete DNS settings have been compared with Cloudflare and match: three apex A records, three CNAMEs (www, Mintlify docs and iCloud DKIM), two iCloud MX records and two TXT records. Wix lists no SRV records. Imported A/CNAME records remain DNS only while Wix is the origin.
- Assigned Cloudflare nameservers: `monika.ns.cloudflare.com` and `syeef.ns.cloudflare.com`.
- The user saved the Namecheap nameserver change. The .tech registry RDAP now publishes `monika.ns.cloudflare.com` and `syeef.ns.cloudflare.com`, with no DNSSEC delegation. Cloudflare activation was still pending at the latest dashboard check.
- Former Wix nameservers: `ns6.wixdns.net` and `ns7.wixdns.net`.
- The `Finpace root to www` 301 redirect rule is saved and enabled, preserving paths and query strings. It takes effect when Cloudflare handles the domain traffic.
- The preview homepage, blog and corrected self-hosted whitepaper link were checked in Chrome.
- The contact-form delivery test timed out without a provider response; email delivery is not yet verified. The user confirmed that no FormSubmit activation email reached `missioncontrol@finpace.tech`, including Junk. Retest after the custom domain is connected.

Still to complete:

1. Wait for Cloudflare to mark the DNS zone Active; a nameserver check has been requested.
2. Replace only the Wix web records with the Worker's custom domains, switch the deploy command to the production config and verify the prepared root-to-www redirect.
3. Retest FormSubmit from the custom domain, activate it if requested and verify inbox delivery.
4. Recheck the live domain, email and Mintlify docs before stopping Wix hosting.

The exported footer contains a disabled newsletter signup. It needs a mailing-list provider connection if newsletter subscriptions are required; the contact-form integration is separate.

Verification limit: terminal HTTP checks of the preview were rejected with HTTP 403 / Cloudflare error 1010, while the Chrome preview loaded. All 51 old sitemap paths were validated in the local build; final checks on the custom domain remain pending.

See [MIGRATION.md](../MIGRATION.md) for all settings, DNS records, validation and rollback.
