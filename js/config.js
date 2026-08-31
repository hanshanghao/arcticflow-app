/* ============================================================
   Arctic Flow — White-label configuration
   ------------------------------------------------------------
   EDIT THIS ONE FILE to rebrand the whole site (name, domain,
   colors, links, email, etc.). No other file needs to change.

   Every value below is applied automatically at load time by
   js/main.js. If a value is left empty, the original default
   is used so the site never breaks.
   ============================================================ */

window.AF_CONFIG = {
  /* ---- Brand -------------------------------------------------- */
  brandName: 'Arctic Flow',        // full brand name
  shortName: 'ArcticFlow',         // short / compact name (PWA, OG)
  tagline: 'AC business',          // used in the hero headline ("Your <tagline>, in perfect flow.")
  defaultDomain: 'www.arcticflow.app', // canonical / sitemap domain

  /* ---- Contact -------------------------------------------------- */
  supportEmail: 'support@arcticflow.app',
  privacyEmail: 'privacy@arcticflow.app',
  legalEmail: 'legal@arcticflow.app',

  /* ---- Store / app links ----------------------------------------- */
  appStoreUrl: 'https://apps.apple.com/app/arctic-flow/id000000000',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=app.arcticflow',
  webAppUrl: '#pricing',           // "start free on web" / product link

  /* ---- Waitlist / lead-capture form ------------------------------- */
  /* Paste your Formspree (or similar) endpoint here. Leave empty to
     disable the form and show a "mailto" fallback instead. */
  formEndpoint: '',

  /* ---- Social ------------------------------------------------------ */
  socialX: 'https://x.com/arcticflowapp',
  socialLinkedIn: 'https://www.linkedin.com/company/arcticflowapp',
  socialInstagram: 'https://www.instagram.com/arcticflowapp',

  /* ---- Legal -------------------------------------------------------- */
  companyName: 'Arctic Flow Inc.',
  jurisdiction: 'State of Delaware, USA',
  copyrightCompany: 'Arctic Flow Inc.',

  /* ---- Metrics shown in the hero ----------------------------------- */
  /* Adjust these to real numbers. Use data-count, data-decimals,
     data-prefix and data-suffix semantics. */
  stats: [
    { count: 12, decimals: 0, prefix: '', suffix: 'k+', label: 'Jobs booked daily' },
    { count: 98.6, decimals: 1, prefix: '', suffix: '%', label: 'On-time completion' },
    { count: 4.2, decimals: 1, prefix: '$', suffix: 'M', label: 'Processed monthly' },
    { count: 4.9, decimals: 1, prefix: '', suffix: '', label: 'Average rating' }
  ],

  /* ---- Theme ---------------------------------------------------------- */
  /* RGB values (no rgba() wrapper, no # — just three numbers).
     Leave null to keep the original ice-blue palette. */
  theme: {
    accent: null,   // primary accent, e.g. [34, 211, 238]
    accent2: null,  // secondary accent, e.g. [59, 130, 246]
    bg: null        // page background, e.g. [4, 11, 22]
  }
};
