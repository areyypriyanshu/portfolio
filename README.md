# Priyanshu Mandal — Portfolio

One-page recruiter portfolio for Priyanshu Mandal: QA tester and developer, Mumbai,
graduating 2027. Light editorial design with a bento proof strip, Indian halftone
background artwork, dark/light themes, and expandable project case studies.

## Stack

- Astro 5 + TypeScript (static output, near-zero JavaScript)
- Tailwind CSS 4 via `@tailwindcss/vite`
- Inter Variable + JetBrains Mono Variable, self-hosted via Fontsource
- Vanilla JS only for theme toggle, copy-email, scrollspy and reveal-on-scroll

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Replace project screenshots

Project content lives in `src/data/projects.ts`. Each project has an `image` path.
Real screenshots go in `public/images/projects/`; update the `image` and `imageAlt`
fields for that project. Recommended: WebP, 1280×800 (16:10), under ~250 KB.

Current state:

| Project | Image |
| --- | --- |
| TrackMyXpense | real screenshot(s) from trackmyxpense.in |
| Smart Print Network | `public/images/projects/smart-print-network.svg` (placeholder) |
| Plan My Trip | `public/images/projects/plan-my-trip.svg` (placeholder) |
| CloudLearn | `public/images/projects/cloudlearn.svg` (placeholder) |

To swap a placeholder: drop e.g. `smart-print-network.webp` into
`public/images/projects/`, then change that project's `image` in
`src/data/projects.ts` to `/images/projects/smart-print-network.webp` and write
descriptive `imageAlt` text.

## Background artwork

- Hero: `public/images/hero-bg.webp`
- Contact strip: `public/images/contact-bg.webp`

Artwork by Dev Sethi (@imsethidev), from his "20 Indian halftone backgrounds"
series, shared for project use:
https://x.com/imsethidev/status/2127660017847590983
Credit line is in the site footer; keep it.

## Resumes

- `public/resume-qa.pdf` — primary, linked from nav, hero and contact
- `public/resume-development.pdf` — secondary, linked from contact only

Replace the files to update; keep the same filenames.

## Domain: areyypriyanshu.runs-on.dev

Claimed 13 Dec 2026 on runs-on.dev (free developer subdomain registry,
no card). It currently serves the default GitHub profile card. Canonical
references already point at `https://areyypriyanshu.runs-on.dev` in
`astro.config.mjs`, `src/layouts/Layout.astro` and `public/robots.txt`.

To go live:
1. Deploy to Cloudflare Pages (below) and note the `*.pages.dev` subdomain.
2. In the Pages project settings, add custom domain
   `areyypriyanshu.runs-on.dev`.
3. At https://runs-on.dev/manage, set the record for `areyypriyanshu` to
   CNAME pointing at that `*.pages.dev` hostname (no trailing dot).
4. Wait for DNS + certificate, then verify https://areyypriyanshu.runs-on.dev

Note: this is a free subdomain, not an owned domain. Names can be
reclaimed if dormant. areyypriyanshu.tech was available via the GitHub
Student Pack as a future owned-domain upgrade; switching canonical URLs
is a three-file change.

## Deploy on Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, create a project from that repository.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Add the custom domain in the Pages project settings, then update the three
   canonical references above and redeploy.

No environment variables or server are needed; the site is fully static.
