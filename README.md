# Lohith Kumar Neerukonda, portfolio

The source of [lohithkumar.com](https://lohithkumar.com): one page of plain text covering work, research, projects and education.

- `content/site.ts` holds every word on the page. Edit that, not the markup.
- `app/page.tsx` is the page. `app/globals.css` holds the colours (light and dark) and link styles.
- It uses one typeface (Hanken Grotesk, through `next/font`) and ships no client components. Jobs open with the browser's `<details>` element.

```bash
npm install
npm run dev
npm run build
```

The page is static and deploys on Vercel. Canonical URLs, the sitemap and the share image use the Vercel production domain. Set `NEXT_PUBLIC_SITE_URL` to override it.
