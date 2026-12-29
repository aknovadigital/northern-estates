# Northern Estates

One page, plain HTML, CSS and JavaScript. No build step. GitHub Pages serves the files as they are.

- `index.html`: all the text
- `assets/site.css`: the look
- `assets/site.js`: the scroll film, the lighting and the enquiry form

## Connect the enquiry form

Set `WHATSAPP` on the first lines of `assets/site.js` to the business number, digits only with the country code (`91XXXXXXXXXX`). The form then opens WhatsApp with the enquiry filled in. Until it is set, the form tells visitors that nothing has been sent.

After editing the CSS or JS, raise the `?v=` number in `index.html` so browsers fetch the new file.

## Preview

From the folder above this one:

    python3 -m http.server 4173

Then open http://localhost:4173/northern-estates/

## Photographs

From Unsplash, under the Unsplash licence: `1600585154340` (the house), `1600566753086` (living room, already used on the old site) `1494526585095` (front door, enquiry section) and `1613553507747` (courtyard villa, footer). The night and window versions were made from them.
