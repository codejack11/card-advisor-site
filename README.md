# Tapright website

The public website for [Tapright](https://github.com/codejack11/tapright), an Android app for India that reads your bank messages on the phone, builds your wallet from them, and names the best card for each purchase.

Live at https://codejack11.github.io/card-advisor-site/

Two pages: the home page and the privacy policy. The privacy policy must stay at `/card-advisor-site/privacy.html`, because Google's sign-in consent screen for the app links to that address. The repository keeps the app's earlier name, Card advisor, for the same reason: renaming it would change that address.

## Run it

Needs Node 22 or newer.

```sh
npm install
npm run dev      # http://localhost:5173/card-advisor-site/
```

## Build it

```sh
npm run build    # writes dist/
npm run preview  # serves dist/ at http://localhost:4173/card-advisor-site/
```

The build type-checks, builds both pages, then renders the home page to HTML (`scripts/prerender.mjs`) so it reads before its script loads and without one.

## Deploy it

Pushing to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `dist/` to GitHub Pages. In the repository's settings, Pages must have its source set to **GitHub Actions**.

## Change it

| To change | Edit |
| --- | --- |
| The product name, app size, download link, source link | `src/site.config.ts` |
| The home page's sections and wording | `src/components/site/` |
| The privacy policy | `privacy.html` (plain HTML; update its date with it) |
| Colours, type scale, shadows, motion | `src/index.css` |
| Screenshots | `src/assets/screens/`, listed with their descriptions in `src/lib/screens.ts` |

The product name is written once, as `name` in `src/site.config.ts`. Both pages, their titles and the privacy policy read it from there. It also appears inside some screenshots, which would need retaking after a rename.

`downloadUrl` in `src/site.config.ts` is `null` until the app file has a public address. While it is `null` the page says the download is not public yet; set it to a URL and a download button appears.

Each screenshot is one 390 by 844 phone screen, saved as lossless WebP. To add one, crop it to that size, put it in `src/assets/screens/`, and add it to `src/lib/screens.ts` with a description for screen readers.

## How it is made

Vite, React, Tailwind CSS and shadcn/ui components (on Base UI), in `src/components/ui/`. The look follows the app: neutral colours with the card faces as the only colour, the Geist typeface, the app's type scale and an 8-point grid. Light and dark follow the system setting until a visitor picks one. Motion is switched off under `prefers-reduced-motion`.

The site sets no cookies and loads nothing from other sites: the typeface and every image are served from here.

## Credits

- Card catalogue in the app: the CardAdvisor India dataset, [cardadvisor.in/data](https://cardadvisor.in/data), licence CC BY 4.0. It is a separate project and not connected to this app.
- Typeface: Geist, SIL Open Font License.
- Icons: Lucide, ISC License.
