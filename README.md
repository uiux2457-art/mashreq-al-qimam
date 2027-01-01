# Mashreq Al Qimam EST.

A bilingual Next.js site for a business consultancy in Jeddah. English lives at `/` and Arabic at `/ar`. Both languages have 18 routes, including 11 service detail pages. The language switch keeps the current page.

## Run locally

Use Node.js 22.16 or newer and npm. Run the commands in this folder.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. For a production server, run `npm run build` followed by `npm start`. This project uses a Node.js API route and requires a writable filesystem for consultations.

## Consultation requests

The browser posts JSON to `/api/consultations`. Only a confirmed write returns HTTP 201 and a reference. Validation, request size limits, a hidden spam field, same-site checks and in-process rate limits are included.

- By default, each request creates a separate JSON file in `.data/consultations/`. Its filename begins with the eight characters shown to the visitor. Files have owner-only permissions on Linux and are excluded from Git.
- To use another location, set `CONSULTATION_DIR` to a private absolute path outside the web root. Use a persistent volume on a single Node.js deployment. Ephemeral serverless storage will lose requests.
- Incoming consultations require someone with server access to review those files. Email and CRM notifications are not configured. Before collecting real personal information, designate an inbox owner, set retention and access rules, serve the app over HTTPS and provide your approved privacy notice. For multiple server instances, use a shared durable store and a shared rate limiter.
- The floating link opens WhatsApp for `966559166665`. Confirm ownership before launch. Use `WHATSAPP_NUMBER` with country code and digits only to change the recipient or an empty string to hide the link. Rebuild after changing it. Telephone links on the contact page come from `lib/site.ts`.

## Testing

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

For an existing Chromium installation set `CHROMIUM_PATH` to its executable. Playwright starts a separate production server on port 3043. Synthetic inquiries go under `test-results/`, isolated from the normal consultation directory. The suite checks both languages, service links, playback, navigation, map and timeline controls, actual storage and rejection paths.

## Editing and assets

- Page routing and metadata live under `app/[[...path]]`. Shared section components are in `components/`. Service slugs, titles, descriptions and scope are in `lib/services.ts`.
- The skyline is an original AI-generated visualization. The hero uses separate sky and skyline layers, SVG masks for the tower and CSS foreground masks. Motion uses GSAP, ScrollTrigger and Lenis. Reduced motion uses a static scene and native scrolling.
- The logo is a custom vector interpretation for this website. The supporting visuals and two silent 17.5-second title films are original creative assets. They illustrate the business and do not document particular employees or premises.
- The interactive map uses a generalized Saudi mainland boundary from Natural Earth via world-atlas 2 at 1:50m. The source geometry is public domain. City markers and connecting arcs illustrate locations, not offices or transport routes. Three.js is loaded when the map approaches the viewport. The SVG fallback retains the same controls.
- Fonts are self-hosted through Fontsource. License files are included in `public/licenses/`.
