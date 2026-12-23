# KaruKotha Client

Frontend for KaruKotha, an online handicraft marketplace. Built with Next.js (App Router), TypeScript, Tailwind CSS, and ESLint.

## Getting Started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Structure

- `src/app/layout.tsx` — root layout and metadata
- `src/app/page.tsx` — home route
- `src/app/globals.css` — global styles and Tailwind CSS entry
- `next.config.ts` — Next.js configuration
- `tsconfig.json` — TypeScript configuration and `@/*` path alias
- `eslint.config.mjs` — ESLint flat configuration

To learn more, see the [Next.js documentation](https://nextjs.org/docs).
