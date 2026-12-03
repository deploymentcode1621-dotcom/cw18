export const locales = ["en", "mr", "kn"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Every visible string is written as a trio, so English, Marathi and Kannada stay side by side. */
export type L = { en: string; mr: string; kn: string };

/** Per-language settings used by the language switcher, fonts and SEO. */
type LocaleInfo = { label: string; name: string; htmlLang: string; ogLocale: string; digits: string };

/** Built from a list of entries so the translation check does not mistake it for a text pair. */
export const localeInfo = Object.fromEntries([
  ["en", { label: "EN", name: "English", htmlLang: "en", ogLocale: "en_IN", digits: "0123456789" }],
  ["mr", { label: "मराठी", name: "मराठी", htmlLang: "mr", ogLocale: "mr_IN", digits: "०१२३४५६७८९" }],
  ["kn", { label: "ಕನ್ನಡ", name: "ಕನ್ನಡ", htmlLang: "kn", ogLocale: "kn_IN", digits: "೦೧೨೩೪೫೬೭೮೯" }],
]) as Record<Locale, LocaleInfo>;

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const t = (text: L, locale: Locale): string => text[locale];

/** 12 -> "१२" on Marathi pages and "೧೨" on Kannada pages. */
export const num = (value: number | string, locale: Locale): string => {
  const digits = localeInfo[locale].digits;
  return locale === "en" ? String(value) : String(value).replace(/\d/g, (d) => digits[Number(d)]);
};

/** Fills {placeholders} in a translated sentence. */
export const fill = (text: string, values: Record<string, string>): string =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

export const localePath = (locale: Locale, path = ""): string =>
  `/${locale}${path === "/" ? "" : path}`;
