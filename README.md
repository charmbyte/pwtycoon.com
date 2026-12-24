# Pro Wrestling Tycoon — Marketing Site

Official marketing website for **Pro Wrestling Tycoon**, built with Vite, React 19, TypeScript, React Router, Tailwind CSS v4, and deployed to GitHub Pages.

## Development

```bash
pnpm install
pnpm dev
```

## Scripts

- `pnpm dev` — start local dev server
- `pnpm lint` — run oxlint
- `pnpm build` — typecheck, production build, and prerender
- `pnpm preview` — preview production build
- `pnpm sync:updates` — pull the latest update notes from Steam into the Updates section

## Updating content

Copy lives in `src/data/site.ts`. It follows the [Steam store page](https://store.steampowered.com/app/5039120/) and the game repo (`../pwtycoon`).

- **Price, release, languages, requirements:** `PRICE`, `GAME_DETAILS`, and `SYSTEM_REQUIREMENTS`
- **Features:** `FEATURE_SECTIONS` and `WORLDS`, adapted from `docs/steam-store-description.txt` in the game repo
- **Updates:** run `pnpm sync:updates` to put the three newest Steam updates in `src/data/updates.json`, then review and commit it. New entries use the first sentence of each note and have no title, so add a `title` and tighten the `items` if you like. Later syncs keep your edits
- **Screenshots:** export each image from the game repo's `media/screenshots/` as WebP to `public/screenshots/<id>.webp` (1920×1080) and `public/screenshots/thumbs/<id>.webp` (800×450), then list it in `SCREENSHOTS`
- **Feature crops:** `public/features/`, cut from the same screenshots
- **Trailer:** `public/trailer/` holds a 1080p60 file, a 720p30 file for phones, and the poster. Both are compressed from the master, which is over GitHub's 100 MB file limit. Details are in `TRAILER`
- **Logo and art:** `public/brand/` and `public/art/` (`og.jpg` is the social share image)

## Search engines

`pnpm build` prerenders each page to plain HTML (`scripts/prerender.mjs`), so crawlers don't need JavaScript. It also writes `sitemap.xml` and `404.html`.

- **Titles, descriptions, and structured data:** `src/data/seo.ts`. Price, languages, and release date also appear in the structured data there, so keep them in step with Steam.
- **New pages:** add the route in `src/App.tsx` and an entry to `PAGES` in `src/data/seo.ts`.

## Deployment

Pushes to `main` deploy via `.github/workflows/deploy.yml`. Custom domain: `pwtycoon.com` (`public/CNAME`).
