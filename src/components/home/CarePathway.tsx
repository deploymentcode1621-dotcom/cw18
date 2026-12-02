"use client";

import Link from "next/link";
import { useState } from "react";
import { pathway } from "@/content/sections";
import { getService } from "@/content/services";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const tone = ["bg-lilac text-plum", "bg-blush text-rose", "bg-mint text-teal", "bg-[#fdebd2] text-[#8a5a12]", "bg-ink text-white"];
const cell = ["bg-[#8f78b5]", "bg-[#d81b60]", "bg-[#2f6f72]", "bg-[#d99a2b]", "bg-ink"];

/** A 40-week rail with five stages; selecting a stage lights its weeks and lists its services. */
export function CarePathway({ locale, tinted = false }: { locale: Locale; tinted?: boolean }) {
  const [active, setActive] = useState(1);
  const stage = pathway.stages[active];
  const [from, to] = stage.range;

  return (
    <section className={`${tinted ? "bg-white" : "bg-paper"} py-20`}>
      <div className="shell">
        <h2 className="h2 max-w-3xl">{t(pathway.title, locale)}</h2>
        <p className="mt-3 max-w-3xl text-lg text-ink/70">{t(pathway.body, locale)}</p>

        {/* the rail */}
        <div className="mt-10" aria-hidden="true">
          <div className="flex gap-[3px]">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((w) => {
              const owner = pathway.stages.findIndex((s) => w >= s.range[0] && w <= s.range[1]);
              const on = w >= from && w <= to && active < 4;
              return (
                <span key={w} className={`h-10 flex-1 rounded-sm transition-all duration-500 sm:h-14 ${on ? `${cell[owner]} -translate-y-1.5 scale-y-110` : "bg-ink/10"}`} />
              );
            })}
            <span className={`flex h-10 w-12 items-center justify-center rounded-sm text-[0.6rem] font-bold uppercase transition-all duration-500 sm:h-14 sm:w-16 ${active === 4 ? "-translate-y-1.5 bg-ink text-white" : "bg-ink/10 text-ink/50"}`}>{t(pathway.after, locale)}</span>
          </div>
          <div className="mt-2 flex justify-between text-xs font-bold text-ink/60">
            <span>{t(ui.labels.week, locale)} {num(1, locale)}</span>
            <span>{num(14, locale)}</span>
            <span>{num(28, locale)}</span>
            <span>{t(pathway.birth, locale)} · {num(40, locale)}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div role="tablist" aria-label={t(pathway.railLabel, locale)} className="grid gap-2">
            {pathway.stages.map((s, i) => (
              <button key={s.id} type="button" role="tab" aria-selected={i === active} aria-controls="stage-panel" id={`stage-${s.id}`} onClick={() => setActive(i)}
                className={`flex items-center gap-4 rounded-2xl border-2 p-3 text-left transition ${i === active ? "border-ink bg-white shadow-lg" : "border-transparent bg-white/60 hover:bg-white"}`}>
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl font-display text-lg font-bold ${tone[i]}`}>{num(i + 1, locale)}</span>
                <span>
                  <span className="block font-bold leading-snug">{t(s.name, locale)}</span>
                  <span className="text-sm text-ink/60">{t(s.when, locale)}</span>
                </span>
              </button>
            ))}
          </div>

          <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-${stage.id}`} key={stage.id} className="card rise p-6 sm:p-8">
            <p className={`inline-flex rounded-full px-4 py-1.5 text-sm font-bold ${tone[active]}`}>{t(stage.when, locale)}</p>
            <h3 className="mt-4 text-3xl font-semibold">{t(stage.name, locale)}</h3>
            <p className="mt-3 text-lg text-ink/75">{t(stage.body, locale)}</p>
            <p className="mt-6 text-sm font-bold text-ink/60">{t(pathway.commonly, locale)}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {stage.slugs.map((slug) => {
                const s = getService(slug);
                if (!s) return null;
                return (
                  <li key={slug}>
                    <Link href={localePath(locale, `/services/${slug}`)} className="group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 px-4 py-3 font-bold transition hover:border-rose/40 hover:text-rose">
                      {t(s.title, locale)}
                      <Icon name="arrow" className="size-4 shrink-0 transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
