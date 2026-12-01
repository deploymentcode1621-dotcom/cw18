import Link from "next/link";
import { ui } from "@/content/ui";
import { localePath, t, type Locale } from "@/i18n/config";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "../seo/JsonLd";
import { Helix } from "./Helix";

type Crumb = { name: string; path: string };

export function PageHeader({ locale, title, intro, crumbs }: { locale: Locale; title: string; intro: string; crumbs: Crumb[] }) {
  const trail = [{ name: t(ui.nav.home, locale), path: "" }, ...crumbs];
  return (
    <header className="relative overflow-hidden bg-lilac">
      <JsonLd data={breadcrumbSchema(locale, trail)} />
      <Helix className="pointer-events-none absolute -top-10 right-6 hidden h-[26rem] rotate-12 text-plum opacity-25 md:block" />
      <div className="shell relative py-12 sm:py-16">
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
    </header>
  );
}
