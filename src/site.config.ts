/**
 * Everything about the product that the site states as a fact lives here.
 * Renaming the product is one edit: `name`.
 * This file is also read by vite.config.ts, so keep it free of imports.
 */
export const site = {
  /** The product name. Used by both pages, their titles and the privacy policy. */
  name: 'Tapright',
  /** What the app was called until December 2026. The privacy policy and the update note say so. */
  formerName: 'Card advisor',

  tagline: 'The right card, every time you pay.',
  description:
    'An Android app for India that reads your bank messages on the phone, builds your wallet from them, and names the best card for each purchase.',

  minAndroid: 'Android 10 or newer',
  apkFileName: 'tapright.apk',
  apkSize: '14 MB',
  cardsInCatalogue: 282,

  /** The app file. This address always serves the newest release, so no version is written on the site. */
  downloadUrl: 'https://github.com/codejack11/tapright/releases/latest/download/tapright.apk',
  /** The app's source code and issue tracker. */
  sourceUrl: 'https://github.com/codejack11/tapright',

  /** Where the site is served. `base` must match the repository name. */
  origin: 'https://codejack11.github.io',
  base: '/card-advisor-site/',
} as const
