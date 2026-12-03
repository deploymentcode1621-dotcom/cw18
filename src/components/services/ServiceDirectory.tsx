"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { servicesPage } from "@/content/pages";
import { byCategory, categories, type CategoryId, type Service } from "@/content/services";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";
import { Icon, type IconName } from "../ui/Icon";
import { WeekBar } from "./WeekBar";

const look: Record<CategoryId, { badge: string; icon: IconName }> = {
  scans: { badge: "bg-mint text-teal", icon: "scan" },
  procedures: { badge: "bg-blush text-rose", icon: "needle" },
  clinics: { badge: "bg-lilac text-plum", icon: "people" },
};

const matches = (s: Service, q: string) =>
  [s.title.en, s.title.mr, s.title.kn, s.summary.en, s.summary.mr, s.summary.kn].join(" ").toLowerCase().includes(q);

/** All services, filterable by category and searchable in any of the three languages. */
export function ServiceDirectory({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    // Links such as /services#procedures open with that category selected.
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (categories.some((c) => c.id === id)) setActive(id as CategoryId);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const q = query.trim().toLowerCase();
  const groups = categories
    .filter((c) => active === "all" || c.id === active)
    .map((c) => ({ ...c, list: byCategory(c.id).filter((s) => matches(s, q)) }))
    .filter((g) => g.list.length);
  const total = groups.reduce((n, g) => n + g.list.length, 0);

  const tabs = [{ id: "all" as const, title: servicesPage.all }, ...categories];

  return (
    <div id="directory">
      {categories.map((c) => <span key={c.id} id={c.id} className="block scroll-mt-24" />)}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={active === tab.id} onClick={() => setActive(tab.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${active === tab.id ? "bg-ink text-white" : "border border-ink/15 bg-white hover:border-ink"}`}>
              {t(tab.title, locale)}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">{t(servicesPage.search, locale)}</span>
          <Icon name="search" className="pointer-events-none absolute left-4 top-3.5 size-5 text-ink/50" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(servicesPage.search, locale)}
            className="w-full rounded-full border border-ink/20 bg-white py-3 pl-12 pr-4" />
        </label>
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-ink/60">{fill(t(servicesPage.count, locale), { n: num(total, locale) })}</p>

      {!total && <p className="card mt-6 p-8 text-center">{t(servicesPage.empty, locale)}</p>}

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`h-${g.id}`} className="mt-10">
          <h3 id={`h-${g.id}`} className="text-2xl font-semibold">{t(g.title, locale)}</h3>
          <p className="mt-1 max-w-2xl text-ink/70">{t(g.intro, locale)}</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.list.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(locale, `/services/${s.slug}`)} className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-rose/40 hover:shadow-xl hover:shadow-plum/10">
                  <span className={`grid size-12 place-items-center rounded-2xl ${look[g.id].badge}`}><Icon name={look[g.id].icon} className="size-6" /></span>
                  <span className="mt-5 block font-display text-xl font-semibold leading-snug">{t(s.title, locale)}</span>
                  <span className="mt-2 block grow text-sm text-ink/70">{t(s.summary, locale)}</span>
                  {s.weeks && <span className="mt-5 block"><WeekBar locale={locale} weeks={s.weeks} /></span>}
                  <span className="mt-4 flex items-center gap-2 text-sm font-bold text-rose">{t(ui.actions.details, locale)}<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
