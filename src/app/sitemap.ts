import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { services } from "@/content/services";
import { locales } from "@/i18n/config";
import { absolute } from "@/lib/seo";

const pages = ["", "/services", "/pregnancy-timeline", "/doctors", "/about", "/faq", "/contact", "/privacy", "/terms", "/genetics", "/health-library", "/gallery"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...services.map((s) => `/services/${s.slug}`), ...articles.map((a) => `/health-library/${a.slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/services/") ? 0.7 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [`${l}-IN`, absolute(l, path)])) },
    })),
  );
}
