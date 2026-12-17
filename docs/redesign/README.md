# Finpace website redesign

Project created 17 December 2026.

[Open the ChatGPT project workspace](https://chatgpt.com/space/page_6b23740771948191910c58a84ef20916) · [Live website](https://www.finpace.tech/) · [Design brief](DESIGN_BRIEF.md) · [Page inventory](PAGE_INVENTORY.json) · [Publishing workflow](PUBLISHING.md)

## Working branches

- `design/finpace-redesign`: design and implementation work, starting from `186e381b5634092eeca74adda2a4d3249df57d6d`.
- `main`: production; Cloudflare automatically builds and deploys this branch.

The initial project setup adds documentation only. The first design milestone is a responsive homepage and a shared component system. No revised page design or branch preview has been deployed as part of this setup.

## First milestone

- [x] Review the existing homepage, theme tokens and source structure.
- [x] Create the redesign workspace and source branch.
- [x] Record page templates, source inventory and publishing workflow.
- [ ] Develop the first homepage design in desktop and mobile layouts.
- [ ] Define navigation, typography, colour, spacing and reusable components.
- [ ] Review the direction and refine the homepage.
- [ ] Extend the chosen system across priority page templates.
- [ ] Verify routes, forms, assets, accessibility and performance.
- [ ] Merge the completed release into main and verify Cloudflare deployment.

## Continue locally

Use Node.js 24 and pnpm 9.10.0, as pinned in the repository.

```sh
git switch design/finpace-redesign
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` and `pnpm preview` to inspect the production output locally. The build restores the split whitepaper PDF automatically.

## Initial scope

Start with the homepage, navigation and footer, a platform/solution template, an audience template, blog/resource pages and the contact page. Keep existing page paths unless an explicit redirect map accompanies a change. The design brief is a proposal, not final approved creative direction.
