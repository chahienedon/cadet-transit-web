# CADET TRANSIT — Website (all pages)

Next.js 15 (App Router) + Tailwind CSS 3 + TypeScript. Three languages: Arabic (default, RTL), French and English.

## Run locally

```bash
npm install
npm run dev                  # http://localhost:3000 → redirects to /ar (or the browser's language)
npm run build && npm start   # production
```

## Pages (each in /ar, /fr, /en)

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About the company |
| `/services` + `/services/{customs-clearance, trade-legal-consulting, freight-logistics}` | Services overview and 3 detail pages |
| `/trade-tools` | Tools hub |
| `/trade-tools/cost-calculator` | Import cost calculator: customs value (CIF), duty, additional duties, VAT and landed cost in DZD |
| `/trade-tools/shipment-tracking` | Shipment tracking: CADET file status (`?ref=` prefills the file number) and carrier lookup (container/B/L, air waybill, parcel) across 35+ sea, air and road carriers listed in `src/content/tracking.ts` |
| `/trade-tools/incoterms` | Interactive Incoterms® 2020 guide (`?rule=CIF` opens a rule) |
| `/trade-tools/customs-checklist` | Customs document checklist (import/export, printable) |
| `/trade-tools/glossary` | Searchable customs glossary |
| `/trade-tools/consultation-request` | Consultation form (`?service=` preselects a service) |
| `/blog` + `/blog/{slug}` | Blog with 3 articles |
| `/contact` | Contact channels, form, map, hours |
| `/privacy`, `/terms` | Legal pages |
| anything else | Branded 404 inside the site layout |
| `/sitemap.xml`, `/robots.txt` | SEO |

## Structure

```
src/
  app/[locale]/...          one folder per page (see table above)
  app/[locale]/not-found.tsx + [...rest]/page.tsx   branded 404
  app/sitemap.ts, robots.ts
  components/               Header, Footer, PageHeader, IncotermsGuide, CustomsChecklist,
                            GlossarySearch, RequestForm, PostCard, BlogCover, NotFoundView, ...
  content/                  page text in 3 languages: about, services, tools, incoterms,
                            glossary, forms, blog, legal
  i18n/dictionaries/        shared text (menus, home page, footer)
  lib/site.ts               phone, email, WhatsApp, website URL
  lib/page.ts               per-page SEO metadata helper
```

## Forms

There is no mail server yet. The consultation and contact forms validate the input, then let the visitor
send the prepared request by email (opens their mail app to sarlcadet@yahoo.fr) or by WhatsApp.
To receive submissions directly later, connect `RequestForm.tsx` to a service such as Formspree or an API route.

## Shipment tracking data

Clients enter a file number and a 4-digit tracking code. The site looks them up through `/api/track` (code in `src/lib/shipments.ts`).

- **Without setup**, one demo file is used (`CT-2048`, code `1234`) and the page shows that hint.
- **To use real files**, create a Google Sheet with these columns in the first row:
  `ref, pin, mode, origin, destination, container, stage, eta, updated, note, email`
  - `mode`: `sea`, `air` or `road`
  - `stage`: 1 documents received, 2 departed origin, 3 arrived in Algeria, 4 declaration lodged, 5 inspection, 6 customs release, 7 delivered
  - `eta`, `updated`: dates as `2026-10-20`
  - `note`: optional message shown to the client
  Then File › Share › Publish to web › choose the sheet and **CSV**, copy the link, and set it as `TRACKING_CSV_URL`
  (see `.env.example`). Changes in the sheet appear on the site within a minute, and the demo hint disappears.
- Give each client their `ref` and `pin` when the file is opened. The code is never sent back to the browser.

The container tab needs no data: it recognises the shipping line from the first four letters and opens its tracking page.

## Client area

`/portal` lets a client see their files, documents and invoices after signing in with a link sent by email. There are no passwords and no database.

- **Without setup** it shows a demo with sample data.
- **To activate it**, set the five `PORTAL_*` / `RESEND_API_KEY` values in `.env.example` and `TRACKING_CSV_URL`.
- A client sees every file whose `email` column contains their address. Several addresses are separated by `;`.
- Documents and invoices come from a second published sheet with the columns `ref, kind, title, url, date, amount`. `kind` is `document` or `invoice`, and `url` must start with `https://`.
- A sheet published as CSV can be read by anyone who has its link, so treat both links as secrets. Document links should not be guessable.

## Analytics

Visits are counted by Vercel Web Analytics (no cookies). Enable it in the Vercel project under Analytics.

## Cost calculator

Rates and texts are in `src/content/calculator.ts` (duty bands 0/5/15/30 %, VAT 19/9/0 %, insurance estimate 0.5 %).
The result is an estimate; the page says so and links to a quote request.

## Blog

Articles live in `src/content/blog.ts`. To add one: add a slug to `postSlugs`, its date/category in `meta`,
and its text in the three languages. It appears automatically on /blog and in the sitemap.

## Website address

Set the real domain in `src/lib/site.ts` (`url`); it is used for canonical links, sitemap and sharing.

## Replacing the logo

Put the official files in `public/` with the same names:
- `logo.svg` (colour, for the white header)
- `logo-white.svg` (white version, for the dark footer)

PNG also works: change the two paths in `src/components/Logo.tsx`.

## Brand colours

| Token | Hex | Use |
|---|---|---|
| brand-700 | #0C4A6F | dark blue, headings |
| brand-500 | #19688F | main blue, links, icons |
| brand-300 | #2A86B5 | gradient start |
| brand-950 | #041E2E | top bar, hero and footer background |
| accent-600 | #D83538 | red, primary CTA buttons only |

## Notes

- Working hours default to Sunday–Thursday 08:00–16:30, Friday–Saturday closed. Change them in the dictionaries.
