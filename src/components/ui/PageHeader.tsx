import Image from "next/image";
import Link from "next/link";
import { photo, photoSrc } from "@/content/gallery";
import { ui } from "@/content/ui";
import { localePath, t, type Locale } from "@/i18n/config";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "../seo/JsonLd";
import { Helix } from "./Helix";

type Crumb = { name: string; path: string };

/** `image` (optional) shows a photo of the centre beside the title, using an id from src/content/gallery.ts. */
export function PageHeader({ locale, title, intro, crumbs, image }: { locale: Locale; title: string; intro: string; crumbs: Crumb[]; image?: string }) {
  const trail = [{ name: t(ui.nav.home, locale), path: "" }, ...crumbs];
  return (
    <header className="relative overflow-hidden bg-lilac">
      <JsonLd data={breadcrumbSchema(locale, trail)} />
      <Helix className={`pointer-events-none absolute -top-10 right-6 hidden h-[26rem] rotate-12 text-plum opacity-25 ${image ? "" : "md:block"}`} />
      <div className={`shell relative py-12 sm:py-16 ${image ? "grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]" : ""}`}>
        <div>
        <nav aria-label={t(ui.labels.breadcrumb, locale)}>
          <ol className="flex flex-wrap gap-2 text-sm text-ink/70">
            {trail.map((c, i) => (
              <li key={c.path || "home"} className="flex gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === trail.length - 1 ? (
                  <span aria-current="page">{c.name}</span>
                ) : (
                  <Link className="underline-offset-4 hover:underline" href={localePath(locale, c.path)}>{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="rise mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink/75">{intro}</p>
        </div>
        {image && (
          <div className="rise relative mx-2 sm:mx-0" style={{ animationDelay: "0.15s" }}>
            <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-gradient-to-br from-rose/25 via-orchid/25 to-teal/20" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_30px_60px_-30px_rgb(34_25_56/0.6)]">
              <Image src={photoSrc(image)} alt={t(photo(image).caption, locale)} width={photo(image).width} height={photo(image).height} priority sizes="(min-width: 1024px) 520px, 100vw" className="size-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
