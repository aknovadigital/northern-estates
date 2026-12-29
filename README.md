# Northern Estates

Website for Northern Estates, Mohali. It is a static site hosted on GitHub Pages.

The HTML in the repository root is **generated**. Edit the files in `site/`, then rebuild.

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, address, domain | `site/config.mjs` |
| Page text | `site/lib/content.mjs` (services, areas, guides), `site/lib/pages.mjs` (layouts) |
| Styles and behaviour | `site/assets/` |
| Photographs | `site/data/stock.json`, then `npm run images` |
| Testimonials (real ones only) | `site/data/testimonials.json`: `[{ "quote": "", "name": "", "detail": "" }]` |

```bash
npm install
npm run build     # generate the site
npm run check     # links, metadata, structured data, sitemap
npm run preview   # http://localhost:4173/northern-estates/
```

See [REDESIGN_REPORT.md](REDESIGN_REPORT.md) for the redesign notes.
