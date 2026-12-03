# Latur Fetal Medicine Centre — website

Next.js (App Router) · TypeScript · Tailwind CSS 4 · English + Marathi + Kannada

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
    [locale]/                  /en, /mr and /kn
      page.tsx                 Home
      services/                Directory + one page per service ([slug])
      pregnancy-timeline/      40-week chart and week selector
      genetics/                Genetic conditions and counselling
      health-library/          Articles ([slug])
      doctors/ about/ contact/ faq/ privacy/ terms/
      layout.tsx  not-found.tsx
    sitemap.ts  robots.ts  manifest.ts  globals.css  icon.png
  components/   layout/ home/ services/ timeline/ contact/ seo/ ui/
  content/      ALL website text and data (edit here)
  i18n/         language settings and helpers
  lib/          SEO metadata and structured data
scripts/check-translations.mjs
scripts/check-nmc.mjs          wording check and missing legal details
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
| Genetics page | `src/content/genetics.ts` |
| Health library articles | `src/content/articles.ts` |
| "What usually happens" steps | `src/content/process.ts` |

Phone numbers also appear in the Contact page's SEO description in `pages.ts`.

## Translation rule

Every text is a set of three (English, Marathi, Kannada):

```ts
title: { en: "Services", mr: "सेवा", kn: "ಸೇವೆಗಳು" },
```

The text is **not** machine-translated at run time. You write all three, and `npm run i18n:check`
(run automatically before `dev` and `build`) stops with the file and line when:

- a language is missing or empty
- Marathi text has no Devanagari characters, or Kannada text has no Kannada characters
- `{placeholders}` differ
- English changed but Marathi or Kannada did not

If an English edit needs no change in the other languages (a typo fix), run `npm run i18n:accept`.

### Adding Kannada: what was changed

- `src/i18n/config.ts`: `kn` added to `locales`, the `L` type and `num()` (Kannada digits ೦–೯); `localeInfo` holds the label, `<html lang>`, Open Graph locale and digits of each language.
- Every `{ en, mr }` text in `src/content/` and the hero/live-status components now has a `kn` line.
- Header language switcher shows EN · मराठी · ಕನ್ನಡ.
- `Noto Sans Kannada` font and Kannada line-height rules (`layout.tsx`, `globals.css`).
- SEO: `kn-IN` hreflang, canonical and sitemap entries, `kn_IN` Open Graph locale, structured data names.
- `scripts/check-translations.mjs` checks all three languages; `scripts/check-nmc.mjs` also scans Kannada for restricted claims.
- **Please have a native Kannada reader proofread** before going live (also add this to the checklist below).

To add a fourth language later, repeat the same steps: add it to `locales`, `L`, `localeInfo`, the font and the check script, then write the text.
After editing text while `dev` is already running, run `npm run i18n:check` again.
Commit `translations.lock.json` with your changes.

## SEO included

Per-page title and description in both languages, canonical and hreflang links,
sitemap, robots.txt, Open Graph image, web manifest, and structured data
(MedicalClinic, Person, MedicalWebPage, FAQPage, BreadcrumbList).

After going live: add the domain to Google Search Console, submit `/sitemap.xml`,
and make the Google Business Profile name, address and phone match the site.

## NMC notice (06 Oct 2026, ref R-13014/01/2024-Ethics)

| Rule (clause) | How this site handles it |
|---|---|
| Names, qualifications, registration number (3.2, 9.1) | Fields provided; **numbers still to be filled** |
| No personal achievements, success rates, patient numbers (8.1 iii) | None included |
| No outcome stories or before/after (8.1 v) | Removed |
| No testimonials or reviews (3.2, 8.1 ii) | No videos or review widget |
| No superiority or "first" claims (8.1 iii, ix; 8.3) | Removed; `npm run nmc:check` looks for common phrases |
| No patient images (6, 7.4) | No patient photos or gallery |
| No promotional doctor photos (9.2) | Initials shown instead |
| Education must not solicit (5.1) | Library pages have no appointment banner or mobile booking bar; the site header and footer remain |
| AI disclosure (7.2) | Footer states text and translation were AI-assisted |

The wording check is a basic safeguard, not a legal review. Also review the centre's
Facebook, Instagram and YouTube content, which the footer links to, against the same rules.

## Replacing the old website

`next.config.ts` redirects the previous addresses (`/about`, `/services/...`, `/blogs/...`,
`/booking`, `/privacypolicy`, `/terms&conditions`) to the new pages.
The old site loads Google Tag Manager; this one has no analytics or tracking.

## Confirm with the centre before launch

- [ ] Both doctors' medical council registration numbers (`doctors.ts`)
- [ ] PC-PNDT registration number (`site.ts`)
- [ ] Medical review of all text, then fill `review` in `site.ts`
- [ ] Qualifications are recognised ones; check how the diploma and FMF / ICOG / UKSH certificates may be shown
- [ ] Hospital name spelling "Jehangir Hospital, Pune" (old site: "Jangire")
- [ ] Dr. Pramod's graduation degree title (old site gives only the college)
- [ ] Week windows: genetic sonogram set to 18–22 (old site); CVS shown as 11–14 (old blog says 10–13)
- [ ] Online counselling is still offered; timings are current
- [ ] The privacy and terms text matches how the centre actually handles data
- [ ] Marathi and Kannada proofread by native readers
- [ ] Original logo file (current layers are cut from a photo)

## Added in the latest update

- **Doctor photos**: save the photos as `public/images/doctors/dr-padmavati.jpg` and `public/images/doctors/dr-pramod.jpg` (see the README.txt in that folder). Until then the initials are shown.
- **WhatsApp button**: uses `site.whatsapp` in `src/content/site.ts`; if that is empty, the first phone number (74986 11324) is used. Confirm this is the centre's WhatsApp number.
- **Floating buttons** (WhatsApp, call, map) are hidden on Health Library pages, which carry no contact prompts under the NMC guidelines.
- **Footer credit**: Designed and developed by CodeWinX IT Solution, linked to https://codewinxitsolution.com (edit `DEV_URL` in `src/components/layout/Footer.tsx`).
- New home sections: care pathway, tests explained (flip cards), visit planner, doctor profiles, find-us with live timings. New texts live in `src/content/sections.ts`.

- **Home hero**: full-width video background (`public/videos/hero-video.mp4`, poster `hero-poster.jpg`), mirrored so the mother sits on the right; paths are set at the top of `Hero.tsx`. The video has a pause button and shows only the still poster when the visitor prefers reduced motion.
- **Kannada** added as the third language (see "Adding Kannada" above).
