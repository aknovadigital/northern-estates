# Northern Estates

One page, plain HTML, CSS and JavaScript. No build step. GitHub Pages serves the files as they are.

- `index.html`: all the text
- `assets/site.css`: the look
- `assets/site.js`: the scroll film, the lighting and the enquiry form

## Phone number and address

The number is in two places: `PHONE` at the top of `assets/site.js` (every button and the enquiry form) and `index.html` (search for `9815048282` and `98150 48282`), so the links work without JavaScript. If WhatsApp ever uses a different number, set `WHATSAPP` as well. The address is in `index.html`: enquiry section, footer and the search data in the head.

After editing the CSS or JS, raise the `?v=` number in `index.html` so browsers fetch the new file.

## Preview

From the folder above this one:

    python3 -m http.server 4173

Then open http://localhost:4173/northern-estates/

## Photographs

From Unsplash, under the Unsplash licence: `1600585154340` (the house), `1600566753086` (living room, already used on the old site) `1494526585095` (front door, enquiry section) and `1613553507747` (courtyard villa, footer) and `1500382017468` (open field, Plots & Lands). The night and window versions were made from them.
