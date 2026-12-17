# Design, review and publishing

## Current connection

Source: `abrany-tech/finpace`. Production branch: `main`. Cloudflare Worker: `finpace`. Production URL: https://www.finpace.tech/.

The verified dashboard build command is `pnpm run build`; the deploy command is `pnpm exec wrangler deploy --config wrangler.production.jsonc`. Production declares both `finpace.tech` and `www.finpace.tech` as custom domains. The existing root-to-www rule and HTTPS settings are managed in Cloudflare.

## Work on the redesign

1. Check out `design/finpace-redesign` and install with `pnpm install --frozen-lockfile`.
2. Edit the existing Astro components and CSS. Start with `src/components/home`, `src/components/Navigation.astro`, `src/components/Footer.astro` and `src/styles/global.css`.
3. Run `pnpm dev` for iterative work, then `pnpm build` and `pnpm preview` to review the production output locally.
4. Commit and push to the design branch. Keep the pull request in draft while design and implementation are incomplete.

A shared redesign preview has not been configured or deployed. Branch creation alone does not provide a hosted preview. Before deploying a shared preview, configure a separate Worker name, no production custom domains and preview-only noindex handling. Do not deploy the existing `wrangler.jsonc` or `wrangler.production.jsonc` from the design branch as a preview: both identify the production Worker `finpace`.

## Validate a release

- Review desktop, tablet and mobile layouts, navigation, keyboard interaction, focus and reduced motion.
- Compare generated URLs with the existing sitemap baseline and `PAGE_INVENTORY.json`. Check canonical URLs, titles, descriptions, sitemap, robots, Google verification, redirects and 404 behaviour.
- Verify local images, licensed fonts, PDFs and the whitepaper embed. Keep `deployment/assets` and `scripts/restore-large-assets.mjs` so the PDF can be rebuilt.
- Confirm real contact-form delivery to `missioncontrol@finpace.tech`, including reply-to behaviour and honest error states. Delivery remained unverified at project creation; see [migration status](../../deployment/STATUS.md).
- Connect a mailing-list provider before enabling newsletter signup, or remove that signup from the redesigned UI. The existing exported signup is disabled.
- If dependencies change, update and commit both `package.json` and `pnpm-lock.yaml`.

## Publish the finished redesign

1. Finish review, resolve release checks and merge the pull request into `main` when the redesign is ready to go live.
2. Open Cloudflare → Workers & Pages → finpace → Deployments.
3. Confirm the deployment corresponds to the merged commit and shows Ready. A Git push alone is not proof of a successful deployment.
4. Verify the live homepage, representative inner pages, downloads and contact delivery. Recheck both domain versions and HTTPS.
5. For a regression, roll back to the last working Cloudflare deployment, then revert or correct the Git change so the next automatic build remains consistent.

Ordinary website releases do not require changing Namecheap nameservers, iCloud mail records or the Mintlify docs record. See [MIGRATION.md](../../MIGRATION.md) for the existing hosting setup and DNS rollback information.
