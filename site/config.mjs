/**
 * Business details. This is the only place they are defined.
 *
 * Anything left empty is hidden across the whole site (buttons, footer, structured data),
 * so nothing unverified is ever shown. Fill in real values only, then run `npm run build`.
 */
export default {
  name: 'Northern Estates',

  // Public address of the site, with a trailing slash. Used for canonicals, sitemap, sharing
  // and the 404 page. Change it when a custom domain is connected.
  siteUrl: 'https://aknovadigital.github.io/northern-estates/',

  // Digits only with country code, e.g. '91XXXXXXXXXX'. Turns on every WhatsApp button and
  // makes the enquiry form open WhatsApp with the message filled in.
  whatsapp: '',
  // International format, e.g. '+91XXXXXXXXXX'. Turns on every Call button.
  phone: '',
  email: '',

  // { street, locality, region, postalCode }
  address: null,
  // { lat, lng } from the verified Google Business Profile
  geo: null,
  mapsUrl: '',
  // e.g. [{ days: ['Monday','Tuesday'], opens: '10:00', closes: '18:00', label: 'Mon–Tue, 10 am – 6 pm' }]
  hours: [],
  // Full profile URLs, e.g. { Instagram: 'https://…' }
  social: {},
  // RERA Punjab agent registration number
  reraAgentNumber: '',

  // Google Search Console token (content value of the meta tag)
  googleSiteVerification: '',

  serviceArea: 'Mohali, Punjab',

  // Credit already present on the original site.
  credit: 'AKNOVA Digital',
};
