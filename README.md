# Latur Fetal Medicine Centre — website

Next.js (App Router) · TypeScript · Tailwind CSS 4 · English + Marathi

## Run

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local     # set your live domain
npm run dev                    # http://localhost:3000  (opens /en)
npm run build && npm start     # production
```

Vercel: import the project and add the variable `NEXT_PUBLIC_SITE_URL`.

## Folder structure

```
src/
  app/
    [locale]/                  /en and /mr
      page.tsx                 Home
      services/                Directory + one page per service ([slug])
      pregnancy-timeline/      40-week chart and week selector
      doctors/ about/ contact/ faq/ privacy/
      layout.tsx  not-found.tsx
    sitemap.ts  robots.ts  manifest.ts  globals.css  icon.png
  components/   layout/ home/ services/ timeline/ contact/ seo/ ui/
  content/      ALL website text and data (edit here)
  i18n/         language settings and helpers
  lib/          SEO metadata and structured data
scripts/check-translations.mjs
translations.lock.json         keep in git
public/images/                 logo, share image, app icons
```

## Editing content

| To change | File |
|---|---|
| Phone, email, address, timings, WhatsApp, PC-PNDT number | `src/content/site.ts` |
| Doctors, registration numbers, photos | `src/content/doctors.ts` |
| Services and week windows | `src/content/services.ts` (a new entry gets its own page and sitemap entry) |
| Page text and SEO titles | `src/content/pages.ts` |
| Menu, buttons, legal notices | `src/content/ui.ts` |
| FAQs | `src/content/faq.ts` |

Phone numbers also appear in the Contact page's SEO description in `pages.ts`.

## Translation rule

Every text is a pair:

```ts
title: { en: "Services", mr: "सेवा" },
```

The text is **not** machine-translated. You write both, and `npm run i18n:check`
(run automatically before `dev` and `build`) stops with the file and line when:

- a language is missing or empty
- Marathi text has no Devanagari characters
- `{placeholders}` differ
- English changed but Marathi did not

If an English edit needs no Marathi change (a typo fix), run `npm run i18n:accept`.
After editing text while `dev` is already running, run `npm run i18n:check` again.
Commit `translations.lock.json` with your changes.

## SEO included

Per-page title and description in both languages, canonical and hreflang links,
sitemap, robots.txt, Open Graph image, web manifest, and structured data
(MedicalClinic, Person, MedicalWebPage, FAQPage, BreadcrumbList).

After going live: add the domain to Google Search Console, submit `/sitemap.xml`,
and make the Google Business Profile name, address and phone match the site.

## Confirm with the centre before launch

- [ ] Clinic timings
- [ ] Medical council registration numbers of both doctors
- [ ] PC-PNDT registration number
- [ ] WhatsApp number (if any)
- [ ] Doctor names, qualifications and spellings in English and Marathi
- [ ] Medical text, week windows and FAQs reviewed and approved by the doctors
- [ ] Marathi proofread by a native reader
- [ ] Original logo file (the current one is cut from a photo and is soft)
- [ ] Map pin points to the correct building
- [ ] Legal/ethics review: PC-PNDT Act, and the NMC notice dated 06 Oct 2026

Spelling changes from the printed folder: "High Risk Pregnacy" → "High-Risk Pregnancy",
"Chorion Villous Biopsy" → "Chorionic Villus Biopsy",
"Dr. Toshniwal Pramod" → "Dr. Pramod Toshniwal".
