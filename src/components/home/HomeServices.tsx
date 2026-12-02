"use client";

import Link from "next/link";
import { useState } from "react";
import { home, servicesPage } from "@/content/pages";
import { byCategory, categories, type CategoryId } from "@/content/services";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";
import { Icon, type IconName } from "../ui/Icon";
import { WeekBar } from "../services/WeekBar";

const look: Record<CategoryId, { badge: string; icon: IconName; ring: string }> = {
  scans: { badge: "bg-mint text-teal", icon: "scan", ring: "border-teal" },
  procedures: { badge: "bg-blush text-rose", icon: "needle", ring: "border-rose" },
  clinics: { badge: "bg-lilac text-plum", icon: "people", ring: "border-plum" },
};

/**
 * Short version of the service list for the home page: three group cards act as tabs,
 * and only the chosen group's services show, as small tiles. The full searchable list
 * stays on the Services page.
 */
export function HomeServices({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const current = categories.find((c) => c.id === active) ?? categories[0];
  const list = byCategory(current.id);

  return (
    <div>
      <div role="tablist" aria-label={t(home.directory.title, locale)} className="grid gap-3 sm:grid-cols-3">
        {categories.map((c) => {
          const on = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={on}
              aria-controls="home-services-panel"
              onClick={() => setActive(c.id)}
              className={`flex items-center gap-4 rounded-3xl border-2 p-4 text-left transition ${on ? `${look[c.id].ring} bg-white shadow-xl shadow-plum/10` : "border-transparent bg-paper hover:border-ink/15"}`}
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${look[c.id].badge}`}>
                <Icon name={look[c.id].icon} className="size-6" />
              </span>
              <span>
                <span className="block font-display text-lg font-semibold leading-snug">{t(c.title, locale)}</span>
                <span className="text-sm text-ink/60">{fill(t(servicesPage.count, locale), { n: num(byCategory(c.id).length, locale) })}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="home-services-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="mt-6">
        <p className="max-w-2xl text-ink/70">{t(current.intro, locale)}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.slug}>
              <Link
                href={localePath(locale, `/services/${s.slug}`)}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-4 py-3 transition hover:border-rose/40 hover:shadow-lg hover:shadow-plum/10"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-bold leading-snug group-hover:text-rose">{t(s.title, locale)}</span>
                  {s.weeks ? (
                    <span className="mt-1.5 block"><WeekBar locale={locale} weeks={s.weeks} /></span>
                  ) : (
                    <span className="text-xs text-ink/60">{t(ui.actions.details, locale)}</span>
                  )}
                </span>
                <Icon name="arrow" className="size-4 shrink-0 text-rose transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href={localePath(locale, "/services")}>
          {t(home.directory.viewAll, locale)}
          <Icon name="arrow" />
        </Link>
        <Link className="btn btn-ghost" href={localePath(locale, "/pregnancy-timeline")}>
          {t(ui.actions.timeline, locale)}
          <Icon name="arrow" />
        </Link>
      </div>
    </div>
  );
}
