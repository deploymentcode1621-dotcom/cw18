import { doctors } from "@/content/doctors";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { locales, t, type Locale } from "@/i18n/config";
import { absolute } from "./seo";

const clinicId = `${site.url}/#clinic`;

export const clinicSchema = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": clinicId,
  name: t(site.name, locale),
  alternateName: locales.filter((l) => l !== locale).map((l) => t(site.name, l)),
  slogan: t(site.tagline, locale),
  url: absolute(locale),
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/og.png`,
  email: site.email,
  foundingDate: String(site.established),
  hasMap: site.mapLink,
  sameAs: site.social.map((s) => s.url),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    ...site.openingHours,
  },
  telephone: site.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    streetAddress: t(site.address, locale),
    addressLocality: "Latur",
    addressRegion: "Maharashtra",
    postalCode: site.postalCode,
    addressCountry: "IN",
  },
  availableService: services.map((s) => ({
    "@type": s.category === "procedures" ? "MedicalProcedure" : s.category === "scans" ? "MedicalTest" : "MedicalTherapy",
    name: t(s.title, locale),
    url: absolute(locale, `/services/${s.slug}`),
  })),
});

export const doctorSchema = (locale: Locale) =>
  doctors.map((d) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: t(d.name, locale),
    jobTitle: t(d.role, locale),
    honorificSuffix: d.qualifications,
    worksFor: { "@id": clinicId },
    url: absolute(locale, `/doctors#${d.id}`),
  }));

export const breadcrumbSchema = (locale: Locale, items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absolute(locale, item.path),
  })),
});
