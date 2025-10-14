# SevenX CRM Marketing Site

Production-ready marketing website for SevenX CRM (7XCRM), a bilingual (English/Vietnamese) life insurance agency CRM built with Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui, next-intl, and Contentlayer.

## Getting started

```bash
pnpm install # or npm install
pnpm dev     # or npm run dev
```

### Core scripts

- `pnpm dev` – start the development server
- `pnpm build` – create a production build (runs Contentlayer)
- `pnpm start` – run the production server
- `pnpm lint` – run ESLint
- `pnpm typecheck` – strict TypeScript check
- `pnpm test` – execute unit tests with Vitest
- `pnpm e2e` – run Playwright smoke tests

## Architecture highlights

- **Internationalization** with `next-intl`, automatic locale detection, and a persistent language switcher cookie.
- **Server Components first** design with server actions for the contact form (Zod validation, honeypot, optional hCaptcha, rate limiting).
- **Contentlayer + MDX** for localized guides and insights, rendered with responsive typography.
- **SEO & analytics ready**: dynamic Open Graph image endpoint, sitemap, robots, manifest, configurable GA4/Meta Pixel/Hotjar slots.
- **Testing & CI**: Vitest + Testing Library, Playwright smoke test, and GitHub Actions workflow for lint/typecheck/test/build.
- **Deployment** optimized for Vercel with `vercel.json` and security middleware headers.

## Environment variables

Refer to `.env.example` for optional analytics, locale cookie, hCaptcha, and Upstash rate limiting credentials. Leave empty to disable features in development.

## License

All rights reserved © SevenX CRM.
