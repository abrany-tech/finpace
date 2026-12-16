# Finpace migration status

Updated 16 December 2026.

- The initial Cloudflare Worker build and deployment succeeded.
- Preview: https://finpace.poul-shumskiy.workers.dev/
- GitHub repository: https://github.com/abrany-tech/finpace (production branch `main`).
- The `finpace.tech` DNS zone has been created on the Free plan.
- Ten known Wix DNS records have been imported. All imported A/CNAME records were set to DNS only while Wix remains the origin; iCloud MX/TXT records are retained.
- Assigned Cloudflare nameservers: `monika.ns.cloudflare.com` and `syeef.ns.cloudflare.com`.
- Existing public nameservers at setup: `ns6.wixdns.net` and `ns7.wixdns.net`.

Still to complete:

1. Compare Cloudflare's imported records with the full Wix DNS record list, including any uncommon subdomains.
2. Change the nameservers at Namecheap and wait for Cloudflare activation.
3. Replace only the Wix web records with the Worker's custom domains, switch the deploy command to the production config and add the root-to-www redirect.
4. Activate FormSubmit for `missioncontrol@finpace.tech` if required and verify inbox delivery.
5. Recheck the live domain, email and Mintlify docs before stopping Wix hosting.

The exported footer contains a disabled newsletter signup. It needs a mailing-list provider connection if newsletter subscriptions are required; the contact-form integration is separate.

See [MIGRATION.md](../MIGRATION.md) for all settings, DNS records, validation and rollback.
