/**
 * Everything about the product that the site states as a fact lives here.
 * Renaming the product is one edit: `name`.
 * This file is also read by vite.config.ts, so keep it free of imports.
 */
export const site = {
  /** The product name. Used by both pages, their titles and the privacy policy. */
  name: 'Card advisor',

  tagline: 'The right card, every time you pay.',
  description:
    'An Android app for India that reads your bank messages on the phone, builds your wallet from them, and names the best card for each purchase.',

  version: '2.1',
  versionDate: '29 December 2026',
  minAndroid: 'Android 10 or newer',
  apkFileName: 'card-advisor.apk',
  apkSize: '14 MB',
  cardsInCatalogue: 282,

  /**
   * Public address of the app file. Leave as null until the file is somewhere
   * visitors can reach: the section then says so instead of showing a button.
   */
  downloadUrl: null as string | null,

  /** Where the site is served. `base` must match the repository name. */
  origin: 'https://codejack11.github.io',
  base: '/card-advisor-site/',
} as const
