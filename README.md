# Blade & Barber — v3.0

A responsive, black-and-gold barbershop website template with an editorial visual style. Built with semantic HTML5, CSS3, vanilla JavaScript, Vite and Lucide Static icons. No backend is included. All business information, testimonials, prices, staff names and booking examples are fictional. The six bundled WebP images are AI-generated concept visuals, not photographs of an actual salon or its employees.

## Quick start (Windows)

1. Extract the `Blade-and-Barber-v3` folder to `D:\Projects\Blade-and-Barber-v3` (or any folder you prefer).
2. Install Node.js LTS (Node 22 recommended) from https://nodejs.org/ if needed.
3. Open PowerShell in the extracted folder:

```powershell
cd D:\Projects\Blade-and-Barber-v3
npm install
npm run dev
```

Open the URL shown in the terminal (normally http://127.0.0.1:5173). Use Ctrl+C to stop the server.

### Production build

```powershell
npm run build
npm run preview
```

Vite writes the production website to `dist/`. Deploy the contents of `dist/` to a static hosting provider. The relative base path enables hosting in a subdirectory. Use an HTTP server, not a `file://` URL, because the site uses JS modules.

### Offline preview (no npm installation)

If Node is installed but npm is unavailable, run `node scripts/preview.mjs` and open http://127.0.0.1:4173. This serves the source directly on your own computer, using text-symbol icon fallbacks instead of the Lucide package. It is not a production build or a production server. Stop it with Ctrl+C.

## Structure

```text
Blade-and-Barber-v3/
  index.html               all website sections and demo content
  images/                  AI-generated WebP visuals and SVG mark
  src/css/style.css        design tokens, layout, responsive styles
  src/js/main.js           navigation, gallery, booking demo, reveal effects
  src/js/booking.js        reusable sample hours and appointment slot rules
  src/js/icons.js          Lucide icons loaded in Vite builds
  scripts/preview.mjs      local source preview without dependencies
  scripts/check.mjs        dependency-free source checks
  scripts/booking.test.mjs  automated booking logic tests
  scripts/export.mjs       dependency-free static export
  static-export/           ready-made static website with fallback icons
  package.json             dependencies and scripts
  vite.config.js            build configuration
  README.md                this guide
  ASSET-LICENSES.md         asset information and redistribution notes
```

## Customize the template

- **Brand & content:** edit the brand, headings, contact details, opening hours, staff profiles, services and footer in `index.html`.
- **Colors & typography:** adjust the variables at the top of `src/css/style.css`. `--bg`, `--panel`, `--gold`, `--ink` and `--muted` control the main palette. The template uses system serif and sans-serif font stacks, so there is no external font download.
- **Images:** replace `images/studio.webp`, `detail.webp`, `haircut.webp` and `barber-1.webp` through `barber-3.webp` with your own images, updating the HTML paths, alternative text, dimensions and captions. For sharper large displays, replace the studio concept with a larger authorized image (around 1600 px wide or more). The bundled square images are approximately 500 px per side; CSS handles their crop. WebP or AVIF are good choices. Use only images you own or are authorized to redistribute. Remove the AI-generated captions only after replacing the concept images with genuine authorized photographs.
- **Prices:** change the service cards and matching `select` options in `index.html`. Keep each service ID aligned with its `data-service` link and update the service option’s `data-price` and `data-duration` attributes.
- **Booking:** the form is explicitly a local preview. It collects no personal information, sends no network requests and does not store anything. The schedule rules in `src/js/booking.js` reflect the example opening hours. Change the HOURS table and STEP interval, update the displayed opening hours and FAQ, and update each service option’s `data-duration` and `data-price` attributes when changing service details. The form calculates sample start times and end times, not real availability. Real bookings require a separate backend/provider, server-side validation, privacy disclosures and actual availability management. Do not describe the demo as live booking.
- **Gallery:** replace the gallery image sources and `data-caption` labels. The modal uses the actual image source so Vite's generated URLs work. Arrow keys, Escape and previous/next controls are supported. Set each gallery button’s `data-category` to `studio` or `styles`; the filter and lightbox follow the same subset.
- **SEO:** update the title, meta description, Open Graph fields and favicon in `index.html`. The demo includes `noindex, nofollow` so fictional business information is not indexed. Remove that tag only when publishing a real customized business website. Add your own canonical URL and social image only after choosing a real domain.
- **Accessibility:** maintain descriptive alt text, visible focus indicators, semantic headings and labels. Test keyboard navigation, contrast, zoom and mobile layouts before release. Reduced-motion preferences are respected.
- **Licensing:** review `ASSET-LICENSES.md`. Add the final license terms for your own product and retain relevant third-party notices when distributing it.

## Verification

`npm test` runs the source checks and six booking logic tests without installing dependencies. `node scripts/check.mjs` checks the presence of local image assets, required sections and demo safeguards. `node --check src/js/main.js` checks JavaScript syntax. These are source checks, not a complete browser or accessibility audit. Run `npm install`, `npm run build`, and test on desktop/mobile browsers before publishing. The v3 source checks and six booking tests passed. Chromium rendered an offline, in-memory copy of the site with the actual CSS, embedded local images and combined JavaScript at widths of 1440, 390 and 320 px without horizontal overflow or JavaScript errors. Gallery filtering, lightbox controls, booking preview and mobile navigation passed offline DOM tests. The normal localhost browser navigation was blocked by the environment, so the deployed website and Vite production build remain unverified.

## Version 3 changes

- Six locally bundled, optimized AI-generated WebP concept images replace the vector placeholders.
- Refined color palette, editorial serif typography, responsive cards and mobile layout.
- Static export included; run `npm run export` to regenerate it after editing the source. No npm packages needed for this command.
- Use `node scripts/preview.mjs` for the normal source preview or deploy the contents of `static-export/` to a static host. The export uses text icon fallbacks, whereas Vite adds Lucide icons.

## Version 2 changes

- Active navigation and reading-progress indicator, editorial hero details and featured service styling.
- Gallery filters and matching lightbox image counts.
- Responsive mobile appointment shortcut and collapsible FAQ.
- Sample appointment times calculated from the chosen date and duration, including closing-time rules and no past slots.
- Live estimated price, duration and end time. Nothing is submitted or stored.
- Added six automated tests for the date and time rules.

## Launch checklist

- Replace AI-generated demo visuals with your own appropriately licensed photographs for a real salon. Keep AI labeling if retaining the concept visuals.
- Replace all fictional names, prices, hours, contact information and sample testimonials.
- Connect a booking backend only if live appointments are needed.
- Run `npm test`, `npm run build` and `npm run preview`; verify on desktop and mobile.
- Review asset permissions and prepare your distribution license.
