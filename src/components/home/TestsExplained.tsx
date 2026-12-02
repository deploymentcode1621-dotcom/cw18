"use client";

import Link from "next/link";
import { useState } from "react";
import { glossary } from "@/content/sections";
import { ui } from "@/content/ui";
import { localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const faces = ["bg-lilac", "bg-blush", "bg-mint", "bg-[#fdebd2]"];

/** Flip cards: the front names a test, the back explains it. Works with keyboard and touch. */
export function TestsExplained({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-lilac/60 py-20">
      <div className="shell">
        <h2 className="h2 max-w-3xl">{t(glossary.title, locale)}</h2>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(glossary.body, locale)}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: "1200px" }}>
          {glossary.terms.map((g, i) => {
            const on = open === i;
            return (
              <li key={g.term.en} className="h-64">
                <div className={`relative size-full transition-transform duration-700 [transform-style:preserve-3d] ${on ? "[transform:rotateY(180deg)]" : ""}`}>
                  <button type="button" aria-pressed={on} onClick={() => setOpen(on ? null : i)} tabIndex={on ? -1 : 0} aria-hidden={on}
                    className={`absolute inset-0 flex flex-col justify-between rounded-3xl p-6 text-left [backface-visibility:hidden] ${faces[i % 4]}`}>
                    <span className="text-sm font-bold text-ink/60">{t(g.when, locale)}</span>
                    <span className="font-display text-3xl font-semibold leading-tight">{t(g.term, locale)}</span>
                    <span className="flex items-center gap-2 text-sm font-bold text-rose">{t(glossary.flip, locale)}<Icon name="arrow" className="size-4" /></span>
                  </button>
                  <div className="absolute inset-0 flex flex-col rounded-3xl bg-ink p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <p className="font-display text-xl font-semibold text-[#ff8fb8]">{t(g.term, locale)}</p>
                    <p className="mt-2 grow overflow-auto text-sm leading-relaxed text-white/85">{t(g.text, locale)}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 text-sm font-bold">
                      <Link href={localePath(locale, `/services/${g.slug}`)} tabIndex={on ? 0 : -1} className="underline-offset-4 hover:underline">{t(ui.actions.details, locale)}</Link>
                      <button type="button" onClick={() => setOpen(null)} tabIndex={on ? 0 : -1} className="rounded-full border border-white/30 px-3 py-1 text-xs">{t(glossary.back, locale)}</button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
