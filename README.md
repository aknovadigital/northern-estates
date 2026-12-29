# Northern Estates

One page, plain HTML, CSS and JavaScript. No build step. GitHub Pages serves the files as they are.

- `index.html`: all the text
- `assets/site.css`: the look
- `assets/site.js`: the scroll film, the lighting and the enquiry form

## Add the phone number

Set `PHONE` on the first lines of `assets/site.js` to the business number, digits only with the country code (`91XXXXXXXXXX`). That one change shows the number in the footer, switches on every Call and WhatsApp button, and makes the enquiry form open WhatsApp with the enquiry filled in. If WhatsApp uses a different number, set `WHATSAPP` as well. Until then the buttons say the number has not been added and the form says nothing has been sent.

After editing the CSS or JS, raise the `?v=` number in `index.html` so browsers fetch the new file.

## Preview

From the folder above this one:

    python3 -m http.server 4173

Then open http://localhost:4173/northern-estates/

## Photographs

From Unsplash, under the Unsplash licence: `1600585154340` (the house), `1600566753086` (living room, already used on the old site) `1494526585095` (front door, enquiry section) and `1613553507747` (courtyard villa, footer) and `1500382017468` (open field, Plots & Lands). The night and window versions were made from them.
