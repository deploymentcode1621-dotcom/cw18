"use client";

import Link from "next/link";
import { useState } from "react";
import { home } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const tone = ["var(--color-rose)", "var(--color-plum)", "var(--color-teal)"];
const trimesterOf = (week: number) => (week <= 13 ? 0 : week <= 27 ? 1 : 2);

function arc(week: number) {
  const point = (deg: number, r: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
  };
  const from = (week - 1) * 9 + 1;
  const to = week * 9 - 1;
  return `M${point(from, 94)} A94 94 0 0 1 ${point(to, 94)} L${point(to, 76)} A76 76 0 0 0 ${point(from, 76)} Z`;
}

/** Interactive 40-week dial: pick a week, see which tests are usually considered then. */
export function WeekExplorer({ locale }: { locale: Locale }) {
  const [week, setWeek] = useState(12);
  const due = services.filter((s) => s.weeks && week >= s.weeks[0] && week <= s.weeks[1]);
  const trimester = trimesterOf(week);

  return (
    <div className="card p-5 shadow-2xl shadow-plum/15 sm:p-7">
      <h2 className="text-xl font-semibold sm:text-2xl">{t(home.explorer.title, locale)}</h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-[13rem_1fr] sm:items-start">
        <div className="relative mx-auto w-52">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((w) => (
              <path key={w} d={arc(w)} fill={tone[trimesterOf(w)]} opacity={w === week ? 1 : w < week ? 0.5 : 0.14}
                className="cursor-pointer transition-opacity" onClick={() => setWeek(w)} />
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-ink/60">{t(ui.labels.week, locale)}</span>
            <span className="font-display text-6xl font-bold leading-none tabular-nums">{num(week, locale)}</span>
            <span className="mt-1 text-xs font-bold" style={{ color: tone[trimester] }}>{t(home.explorer.trimester[trimester], locale)}</span>
          </div>
        </div>
        <div aria-live="polite" className="min-h-52">
          <p className="text-sm font-bold text-ink/70">{t(home.explorer.due, locale)}</p>
          {due.length ? (
            <ul className="mt-2 divide-y divide-ink/8">
              {due.map((s) => (
                <li key={s.slug}>
                  <Link href={localePath(locale, `/services/${s.slug}`)} className="group flex items-center justify-between gap-3 py-2.5">
                    <span>
                      <span className="block text-sm font-bold leading-snug group-hover:text-rose">{t(s.title, locale)}</span>
                      <span className="text-xs text-ink/60">
                        {fill(t(ui.labels.weeks, locale), { from: num(s.weeks![0], locale), to: num(s.weeks![1], locale) })}
                        {s.category === "procedures" && ` · ${t(home.explorer.procedureNote, locale)}`}
                      </span>
                    </span>
                    <Icon name="arrow" className="size-4 shrink-0 text-rose" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-2xl bg-lilac p-4 text-sm">{t(home.explorer.none, locale)}</p>
          )}
        </div>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">{t(home.explorer.slider, locale)}</span>
        <input type="range" min={4} max={40} value={week} onChange={(e) => setWeek(Number(e.target.value))}
          aria-valuetext={`${t(ui.labels.week, locale)} ${num(week, locale)}`} className="w-full accent-rose" />
      </label>
      <p className="mt-2 text-xs text-ink/60">{t(home.explorer.note, locale)}</p>
    </div>
  );
}
