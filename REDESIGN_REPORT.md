# Redesign report

Branch: `redesign/mohali-premium-v2`. Nothing was pushed to `main` and nothing was deployed.

## What it is

One page with the text from the `main` site plus a Plots & Lands section: opening, three property stages, plots and lands, about, enquiry form, footer. The earlier multi-page version, with its extra pages and copy, is gone from this branch.

The design idea is one house at night, lit as the visitor scrolls.

1. **Opening.** Every window slowly starts to glow, together.
2. **Property options.** One scroll or swipe moves one section, and each stage then plays its own animation without further scrolling. The same house is drawn as a glowing plan (Pre-Launch), raised from the ground behind scaffolding and a crane (Under-Construction), and lit again (Ready-to-Move). The last option, Plots & Lands, moves to open land, where glowing plot boundaries draw themselves.
3. **About.** A dark living room that slowly lights up by itself once it is in view.
4. **Enquiry.** Another home, at its front door, gets brighter with each required field completed.
5. **Footer.** A different home, a courtyard villa at night. All its lights slowly come on together when it comes into view. It holds the phone number and office address with Call and WhatsApp buttons. Phones also have small Call and WhatsApp buttons on every section.

The lights glow on their own timing. Nothing follows the cursor and nothing stops when scrolling stops. With reduced motion, or without JavaScript, everything is shown as a still page.

## Checks, run locally on 29 December 2026

- No sideways scrolling or cut-off text at 360, 375, 390, 412, 430, 768, 1024, 1366, 1440 and 1920 px
- Menu, links, form validation, WhatsApp link, 404 page, old `v2` addresses, reduced motion and no JavaScript: pass
- Lighthouse, mobile: Performance 99, Accessibility 100, Best Practices 100, SEO 100
- Lighthouse, desktop: 100 in all four
- Tested in Chromium only. Not tested on a real phone or in Safari.

## Still needed

- **WhatsApp.** The site uses 98150 48282 for both calls and WhatsApp. Confirm it is on WhatsApp.
- **Domain.** Search and sharing tags use the current github.io address. Change them in `index.html`, `robots.txt` and `sitemap.xml` if a domain is added.

## Differences from `main`'s text

- The page title is "Property Dealer in Mohali | Northern Estates", from the brief.
- The repeated menu in the footer and the AKNOVA Digital credit were removed on request.
- The logo was replaced with a new one the client approved: an N under a gold roof. The old one is in the git history.
- Plots & Lands was added on request. Its description and link text are new and should be confirmed with the client.
- The form's developer note ("Please connect a lead destination…") was left out.
- Form error and status messages, and the 404 page, are new.
