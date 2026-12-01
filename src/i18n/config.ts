export const locales = ["en", "mr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Every visible string is written as a pair, so English and Marathi stay side by side. */
export type L = { en: string; mr: string };

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const t = (text: L, locale: Locale): string => text[locale];

/** 12 -> "१२" on Marathi pages. */
export const num = (value: number | string, locale: Locale): string =>
  locale === "mr"
    ? String(value).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)])
    : String(value);

/** Fills {placeholders} in a translated sentence. */
export const fill = (text: string, values: Record<string, string>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

export const localePath = (locale: Locale, path = ""): string =>
  `/${locale}${path === "/" ? "" : path}`;
