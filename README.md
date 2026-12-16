# Finpace website

Astro site for https://www.finpace.tech, prepared for Cloudflare Workers with static assets.

## Local development

Use Node.js 24 and pnpm 9.10.0 (also pinned in `.node-version` and `package.json`).

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

## Build and deployment

```sh
pnpm build
pnpm exec wrangler deploy
```

The default configuration deploys a preview on Cloudflare's assigned `workers.dev` hostname. After the Cloudflare zone is active and the old Wix web records have been removed, bind the production hostnames with:

```sh
pnpm exec wrangler deploy --config wrangler.production.jsonc
```

See [MIGRATION.md](MIGRATION.md) for dashboard settings, the Namecheap nameserver change, email and docs records to preserve, form activation, validation, rollback and publishing future updates.
