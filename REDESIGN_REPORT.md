# Redesign report

Branch: `redesign/mohali-premium-v2`. Nothing has been merged or deployed.

## Needed before launch

1. **A WhatsApp number.** The repository contains no phone, WhatsApp, email or address, so the enquiry form cannot reach the business. (The old form could not either: it thanked the visitor and discarded the details.) Until a number is added in `site/config.mjs`, the form prepares the message and says plainly that it has not been sent. Adding it turns on WhatsApp sending and the WhatsApp buttons. Adding `phone` turns on the Call buttons.
2. **RERA Punjab agent number**, if registered. It then shows in the footer.
3. **Office address, map link, hours, social links**, if they should be public. They feed the contact list and structured data.
4. **Custom domain**, if there is one. Set `siteUrl`, rebuild, and add a `CNAME` file. No domain or `CNAME` exists in the repository today, so canonicals and sharing use the GitHub Pages address.
5. **Read the policy pages and guides.** Privacy, terms and disclaimer are plain-language drafts, not legal advice.

## What changed

- One page became 21: home, properties, three stages, three property types, three localities, two guides, their index pages, about, contact, policies and a 404 page.
- New design in midnight green, ivory and champagne gold, with Cormorant Garamond and Manrope.
- The homepage centrepiece follows one house through the three stages the business offers: a floor plan, a structure going up, a finished home. The drawings trace themselves as the visitor scrolls. On phones it is a normal swipe.
- Also new: slideshow with pause and manual controls, search panel (a bottom sheet on phones) that carries choices into the enquiry form, full-screen mobile menu, dropdown menus, mobile action bar and page transitions.

## Kept from the original

- Business name and wordmark. The lettering, spacing and two colours are the same, converted to outlines.
- The Pre-Launch, Under-Construction and Ready-to-Move wording and enquiry links.
- About and enquiry text, required form fields and budget ranges.
- `#home`, `#properties`, `#about` and `#contact` links, and the AKNOVA Digital credit.
- `/v2/`, `/v2-preview/` and `/v2-rebuild/` now forward to the homepage. The style test page `v2-rebuild/style-check.html` was removed.

There was no database, admin panel, analytics, verification code, `CNAME` or workflow to preserve.

## Left out on purpose

| Item in the brief | Reason |
| --- | --- |
| Listings, filters, property pages, gallery and lightbox, property sharing | You confirmed there are no listings |
| Selling, renting and leasing | You asked for the three stages instead |
| Testimonials and statistics | None exist. The testimonial section appears when real ones are added |
| BHK, villa, rental and other sector pages | They would be thin without listings or area-specific content |
| Apartment, House and Offer structured data | It must describe real listings |

## SEO

- Unique title, description and single H1 on every page, with canonicals and Open Graph images.
- JSON-LD: RealEstateAgent, WebSite, BreadcrumbList, ItemList, Service, Article, and page types.
- Clean folder URLs, `sitemap.xml` with 20 pages, `robots.txt`, noindexed 404 page.
- On a GitHub project address, search engines do not read `robots.txt` from the sub-folder. Submit the sitemap in Search Console. A custom domain fixes this.
- Set `googleSiteVerification` to verify the site.

## Performance and testing

Measured with Lighthouse against the local preview. Hosted results will differ.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home, mobile | 98 | 100 | 100 | 100 | 2.3 s | 0 |
| Home, desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 |
| Aerocity, mobile | 100 | 100 | 100 | 100 | 1.7 s | 0.001 |

- AVIF and WebP in four sizes with separate phone crops, self-hosted fonts, no third-party requests. Animation code loads after the page and is skipped for reduced motion.
- No sideways overflow on any page at 360, 375, 390, 412, 430, 768, 1024, 1366, 1440 and 1920 px.
- Passed in Chromium: menu, search sheet, form validation, copy, WhatsApp link, slideshow controls, stage buttons, 404, redirects, no-JavaScript and reduced-motion views. No console errors.
- `npm run check` passes: 846 internal references, metadata, headings, structured data syntax, sitemap and a credential scan.

**Not tested:** Safari, Firefox, real phones, frame rate on low-end hardware, INP (needs real visitors), and Google's Rich Results test.

## Photographs and facts

Photographs are from Unsplash and are illustrative. The footer says so. Replace them with the business's own through `site/data/stock.json` when available.

Locality and buying facts were checked against search results from these sources in December 2026:
[GMADA IT policy](https://www.gmada.gov.in/sites/default/files/3NOTIFICATION-IT-POLICY-18-4-15_789103069.pdf),
[Tribune on Aerotropolis](https://www.tribuneindia.com/news/chandigarh/gmada-to-start-work-on-new-township-in-may-381666),
[Tribune on PR-7](https://www.tribuneindia.com/news/chandigarh/from-september-take-airport-road-to-new-chandigarh-511639/amp),
[Aerocity listing guide](https://propertywala.com/gmada-aerocity-mohali),
[RERA Punjab](https://rera.punjab.gov.in),
[Taxmann on GST](https://www.taxmann.com/post/blog/gst-on-real-estate/).
The points about the 10% advance limit, the 70% project account, the five-year defect period and refunds for delay come from general knowledge of the RERA Act, 2016 and were not looked up. Have them confirmed.

## Preview

```bash
git checkout redesign/mohali-premium-v2
npm install
npm run preview
```

Open http://localhost:4173/northern-estates/

## Deploy

GitHub Pages publishes whichever branch is chosen in Settings → Pages. The latest deployment came from `main`. Fill in `site/config.mjs`, run `npm run build` and `npm run check`, commit, then merge into `main`. No build step is needed on GitHub.

## Roll back

Revert the merge commit on `main`. The previous site is commit `e5062b1`.
