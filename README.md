# BH FS Consulting Website

Multi-page business website for **BH FS Consulting Services LLC** (`bridgh.net`), built with TanStack Start, React 19, TypeScript, Tailwind CSS v4, and Nitro, configured for **Netlify** deployment and **Netlify Forms**.

## Architecture

- **Routes (`src/routes/`)**: File-based TanStack Router routes for `/`, `/food-safety`, `/janitorial-sanitation`, `/about`, `/insights`, `/insights/understanding-haccp`, `/insights/sqf-certification-preparation`, `/insights/importance-of-sanitation-procedures`, and `/contact`, wrapped by `src/routes/__root.tsx`.
- **Content (`src/data/`)**: Centralized business copy and service definitions in `src/data/site.ts`, editorial insights articles in `src/data/insights.ts`, and image metadata in `src/data/images.ts`.
- **Assets (`public/` & `src/assets/`)**: Local static photography in `public/images/`, favicon in `public/favicon.svg`, temporary brand logo lockup in `public/bh-fs-logo.svg`, and asset pointer files in `src/assets/`.
- **Forms**: Consultation enquiries validate client-side via `src/lib/enquiry-schema.ts` and submit to Netlify Forms using static detection markup in `public/netlify-form.html` (no backend database or email server).

## Netlify Deployment

Configured in `netlify.toml` and `vite.config.ts`:

- **Build command**: `bun run build` (uses `bun.lock`)
- **Publish directory**: `dist`
- **Nitro preset**: `netlify` (`NITRO_PRESET = "netlify"` and `nitro.preset = "netlify"` in `vite.config.ts`)
- **Forms**: Enable Netlify Forms detection in your Netlify site dashboard; submissions from `bridgh.net` and `*.netlify.app` POST to `/netlify-form.html`, which also provides static detection markup.

## Scripts

- `bun run dev` — Start local Vite dev server
- `bun run build` — Production build via Vite + Nitro
- `bun run lint` — Run ESLint
- `bun run test` — Run Vitest suite
