# Lohith Kumar Neerukonda, portfolio

The source of [lohithkumar.com](https://lohithkumar.com): a one-page overview, and five pages with the detail (work, projects, research, skills, about).

- `content/site.ts` holds every word on the site. Edit that, not the pages.
- `components/ui.tsx` has the shared page frame and layouts. `app/globals.css` has the colours (light and dark) and link styles.
- It uses one typeface (Hanken Grotesk, through `next/font`). Every page is static.

```bash
npm install
npm run dev
npm run build
npm run check:links
```

`check:links` requests every outside link in the content. GitHub runs it on each pull request, and on Mondays it also checks the published pages.

The site deploys on Vercel. Canonical URLs, the sitemap and the share image use the Vercel production domain. Set `NEXT_PUBLIC_SITE_URL` to override it.
