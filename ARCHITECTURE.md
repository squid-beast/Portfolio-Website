# Architecture

## Overview
A single static page. `content/site.ts` exports the copy as plain data, and `app/page.tsx` renders it on the server at build time. No client components, API routes, database or analytics.

## Directory map
```
content/site.ts             all copy, links and the site URL helper
app/page.tsx                the page and its JSON-LD (schema.org Person)
app/layout.tsx              font, metadata, theme colours
app/globals.css             colour variables (light and dark), links, details
app/not-found.tsx           404
app/opengraph-image.tsx     share image, rendered at build time
app/icon.svg, favicon.ico, apple-icon.png
app/robots.ts, sitemap.ts
next.config.ts              security headers
```

## External services
- Vercel: hosting. Merging to `main` deploys production.
- Google Fonts: fetched at build time by `next/font` and by the share image.

## Gotchas
- `siteUrl` falls back to Vercel's production URL, then localhost. Set `NEXT_PUBLIC_SITE_URL` to override.
- `favicon.ico` and `apple-icon.png` are rendered from `icon.svg`. Regenerate them if the SVG changes.
- The share image falls back to a system font if Google Fonts is unreachable during the build.
- Update `profile.updated` when copy changes, because the sitemap uses it.
