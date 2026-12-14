# CADET TRANSIT — Website & Client Portal

Multilingual corporate website and client area for **CADET TRANSIT**, a customs
clearance and freight forwarding agency based in Dar El Beida, Algiers.

**Live site:** https://cadet-transit.vercel.app

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

---

## Features

| Area | What it does |
| --- | --- |
| **Trilingual** | Arabic (default, RTL), French and English — every page exists in all three under `/ar`, `/fr`, `/en` |
| **Trade tools** | Import cost calculator (CIF → duty → VAT → landed cost in DZD), shipment tracking, Incoterms 2020 guide, customs document checklist, searchable glossary |
| **Shipment tracking** | Clients enter a file number + 4-digit code; statuses are served from a published Google Sheet (no database) |
| **Client portal** | Password-less sign-in by email link; a client sees only the files matching their address |
| **Content** | Blog with article pages, legal pages, services detail pages, SEO metadata per page, sitemap and robots |
| **SEO / i18n** | `hreflang` alternates, per-locale metadata, canonical URLs, structured sitemap |

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** + **Tailwind CSS 3**
- Custom lightweight i18n layer (`src/i18n`) — no external i18n dependency
- Deployed on **Vercel** with Web Analytics (cookieless)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /ar (or browser language)
```

Production build:

```bash
npm run build
npm start
```

The site runs with **zero configuration**: tracking falls back to a demo file
(`CT-2048` / pin `1234`) and `/portal` shows sample data.

## Configuration

Copy `.env.example` to `.env.local` and fill only what you need:

| Variable | Purpose |
| --- | --- |
| `TRACKING_CSV_URL` | Published-as-CSV Google Sheet holding shipment statuses |
| `PORTAL_SECRET` | Random value ≥ 32 chars, signs portal session cookies |
| `RESEND_API_KEY` | [Resend](https://resend.com) key used to email sign-in links |
| `PORTAL_EMAIL_FROM` | Sender address for those links |
| `PORTAL_BASE_URL` | Public site URL used inside the sign-in link |
| `PORTAL_DOCS_CSV_URL` | Published-as-CSV sheet of documents and invoices |

**Tracking sheet columns** (first row):
`ref, pin, mode, origin, destination, container, stage, eta, updated, note, email`

- `mode`: `sea` | `air` | `road`
- `stage`: `1` documents received → `7` delivered

**Documents sheet columns:** `ref, kind, title, url, date, amount`
(`kind` is `document` or `invoice`; `url` must start with `https://`).

> Both published CSV links are readable by anyone who has the URL — treat them
> as secrets and keep document links unguessable.

## Project structure

```
src/
  app/[locale]/…            one folder per page (home, services, trade-tools, blog, portal, legal)
  app/api/track/            shipment status endpoint
  app/api/portal/…          login, verify, logout, demo
  app/sitemap.ts, robots.ts
  components/               Header, Footer, calculator, tracker, checklist, glossary, forms…
  content/                  all copy in the three languages (services, tools, glossary, blog, legal)
  i18n/dictionaries/        shared strings (navigation, home, footer)
  lib/site.ts               phone, email, WhatsApp, canonical URL
  lib/page.ts               per-page SEO metadata helper
```

## Forms

There is no mail server. Forms validate input and then hand the prepared
request to the visitor's mail client or WhatsApp. To collect submissions
server-side, connect `RequestForm.tsx` to an API route or a service such as
Formspree.

## Branding

Colours live in `tailwind.config.ts` (`brand-700 #0C4A6F`, `brand-500 #19688F`,
`accent-600 #D83538`). Replace `public/logo.svg` and `public/logo-white.svg`
with the official files to re-brand; PNG works too — adjust the paths in
`src/components/Logo.tsx`.

## Deployment

The project is linked to a Vercel project named `cadet-transit`. Import the
repository on Vercel, set the environment variables above, and every push to
`main` redeploys. Enable **Analytics** in the project settings for visitor
counts.

## License

Distributed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE).
