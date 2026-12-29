# Redesign report

Branch: `redesign/mohali-premium-v2`. Nothing was pushed to `main` and nothing was deployed.

## What it is

One page with only the text from the `main` site: opening, three property stages, about, enquiry form, footer. The earlier multi-page version, with its extra pages and copy, is gone from this branch.

The design idea is one house at night, lit as the visitor scrolls.

1. **Opening.** Every window slowly starts to glow, together.
2. **Three stages.** Each stage plays its own animation when it is reached, without further scrolling. The same house is drawn as a glowing plan (Pre-Launch), raised from the ground behind scaffolding and a crane (Under-Construction), and lit again (Ready-to-Move).
3. **About.** A dark living room that slowly lights up by itself once it is in view.
4. **Enquiry.** The house gets brighter with each required field completed.
5. **Footer.** A silhouette against a night-blue sky. The sky and all the windows slowly glow together when it comes into view.

The lights glow on their own timing. Nothing follows the cursor and nothing stops when scrolling stops. With reduced motion, or without JavaScript, everything is shown as a still page.

## Checks, run locally on 29 December 2026

- No sideways scrolling or cut-off text at 360, 375, 390, 412, 430, 768, 1024, 1366, 1440 and 1920 px
- Menu, links, form validation, WhatsApp link (with a sample number), 404 page, old `v2` addresses, reduced motion and no JavaScript: pass
- Lighthouse, mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100
- Lighthouse, desktop: 100 in all four
- Tested in Chromium only. Not tested on a real phone or in Safari.

## Still needed

- **WhatsApp number.** The form cannot deliver enquiries until it is set in `assets/site.js`. Until then it says that nothing has been sent.
- **Domain.** Search and sharing tags use the current github.io address. Change them in `index.html`, `robots.txt` and `sitemap.xml` if a domain is added.

## Differences from `main`'s text

- The page title is "Property Dealer in Mohali | Northern Estates", from the brief.
- The form's developer note ("Please connect a lead destination…") was left out.
- Form error and status messages, and the 404 page, are new.
