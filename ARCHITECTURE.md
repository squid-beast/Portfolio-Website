# Architecture

## Overview
Six static pages. `content/site.ts` exports the copy as plain data, and the pages render it at build time. The overview and the detail pages read the same objects, so they can't disagree. There is no database, API route or analytics.

```
content/site.ts --> app/page.tsx                overview
                --> app/{work,projects,research,skills,about}/page.tsx
                --> app/sitemap.ts
                --> scripts/check-links.ts      every outside link
```

## Directory map
```
content/site.ts             all copy, links, the page list and the site URL helper
components/ui.tsx           page frame, section and row layouts, page metadata
app/page.tsx                overview and JSON-LD (schema.org Person)
app/layout.tsx              font, default metadata, theme colours
app/globals.css             colour variables (light and dark) and links
app/not-found.tsx           404
app/opengraph-image.tsx     share image, rendered at build time
app/icon.svg, favicon.ico, apple-icon.png
app/robots.ts, sitemap.ts
scripts/check-links.ts      link check, plain Node
.github/workflows/check.yml types, build and links on pull requests; links weekly
next.config.ts              security headers
vercel.json                 tells Vercel to build with Next.js
```

## External services
- Vercel: hosting. Merging to `main` deploys production.
- Google Fonts: fetched at build time by `next/font` and by the share image.

## Gotchas
- `siteUrl` falls back to Vercel's production URL, then localhost. Set `NEXT_PUBLIC_SITE_URL` to override.
- A page that sets its own `openGraph` loses the inherited share image, so `pageMetadata` names it.
- `favicon.ico` and `apple-icon.png` are rendered from `icon.svg`. Regenerate them if the SVG changes.
- The share image falls back to a system font if Google Fonts is unreachable during the build.
- Update `profile.updated` when copy changes, because the sitemap uses it.
- LinkedIn and IJRAR refuse automated requests. The link check reports them as `refused` and doesn't fail.
- GitHub pauses scheduled workflows in a public repo after 60 days without activity. Re-enable the check in the Actions tab.
