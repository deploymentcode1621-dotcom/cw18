import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, localeInfo, localePath, t, type L, type Locale } from "@/i18n/config";

export const absolute = (locale: Locale, path = "") => `${site.url}${localePath(locale, path)}`;

/** Title, description, canonical, hreflang and social tags for one page in one language. */
export function pageMetadata(locale: Locale, path: string, title: L, description: L): Metadata {
  const pageTitle = t(title, locale);
  const text = t(description, locale);
  const image = { url: "/images/og.png", width: 1200, height: 630, alt: site.name.en };
  const isHome = path === "";
  return {
    title: isHome ? { absolute: pageTitle } : pageTitle,
    description: text,
    alternates: {
      canonical: absolute(locale, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [`${localeInfo[l].htmlLang}-IN`, absolute(l, path)])),
        "x-default": absolute("en", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: t(site.name, locale),
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      title: pageTitle,
      description: text,
      url: absolute(locale, path),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: pageTitle, description: text, images: [image.url] },
  };
}
