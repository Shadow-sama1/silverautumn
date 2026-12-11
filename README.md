# Silver-Autumn College of Technology

A responsive, UI-first institutional website and portal demo built with TanStack Start, TanStack Router, React, TypeScript and Tailwind CSS.

## Run locally

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Validate the project with:

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel

Import the repository into Vercel and set the build command to `npm run build`. The Vite configuration uses the TanStack Start plugin and Nitro's `vercel` preset to produce Vercel deployment output. No API credentials or environment variables are required for this demonstration. Test a production deployment after changing hosting settings.

## Brand and content configuration

- **Palette:** edit the `--primary` token in `src/styles.css` to change the theme from maroon (`#7A1F2B`) to navy (`#0F2A4A`). Related dark and tint tokens are defined alongside it.
- **Leadership:** edit the typed entries in `src/data/leadership.ts`. Replace the placeholder portrait URLs with supplied images in `public/images/leadership/`.
- **Address and map:** update the single `campusAddress` object in `src/data/site.ts`; the About page uses it for the address, directions and map search.
- **Programs and stories:** edit the typed fixtures in `src/data/site.ts`. The favicon, manifest, robots and sitemap are in `public/`.
- **Typography:** the demo loads Playfair Display and DM Sans through Google Fonts with browser fallback fonts. For an offline/fully self-hosted deployment, add licensed WOFF2 assets and replace the font import in `src/styles.css`.

## Demo behavior and production integration

The application intentionally runs without a backend. Mock operations use artificial delays and browser storage where available. No real API requests are made.

- Portal registration creates a sample portal number in local storage; the student and staff dashboards show illustrative schedules, grades, fees and result-upload states.
- Portal login, password recovery, uploads, results, notices and upload history are demonstrations. The spreadsheet picker is present, but file parsing, durable result storage and server-side validation are not implemented.
- Admin sign-in and the admin session are client-side demonstration logic only. The demo admin credential check is in `src/components/Admin.tsx`; replace it with server-side authentication and securely hashed credentials before any real deployment.
- Activity management is saved to local storage and published stories are reflected in the home-page news cards. Image previews use local object URLs, which are not durable storage.
- Portal number generation is random, local-only and not collision-safe.
- Demo users, grades, alumni, admissions dates, research metrics and institutional copy are illustrative placeholders; verify and replace them before launch.
- Add real authentication, access control, APIs, secure file storage, image processing, records retention, audit logging, user consent and validation before handling actual student or staff data.

## Project map

```text
src/
  components/   Shared site, content, portal and admin UI
  data/         Typed institutional fixtures
  lib/          Mock asynchronous and browser-storage helpers
  routes/       TanStack file-based routes
  router.tsx    Router configuration
  styles.css    Design tokens, responsive styles and print rules
public/         Favicon, manifest, robots and sitemap
```

All people, programs, dates, locations and results shown are fictional demo content.
