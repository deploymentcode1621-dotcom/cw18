"use client";

import { useState } from "react";
import { planner } from "@/content/sections";
import { fill, num, t, type Locale } from "@/i18n/config";

/** Checklist with a progress ring. State lives only in the page; nothing is saved. */
export function VisitPlanner({ locale }: { locale: Locale }) {
  const [done, setDone] = useState<string[]>([]);
  const total = planner.items.length;
  const pct = done.length / total;
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const r = 44;
  const c = 2 * Math.PI * r;

  return (
    <section className="shell py-20 print:py-4">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <h2 className="h2">{t(planner.title, locale)}</h2>
          <p className="mt-3 text-lg text-ink/70">{t(planner.body, locale)}</p>
          <div className="mt-8 flex items-center gap-6">
            <svg viewBox="0 0 100 100" className="size-32 shrink-0 -rotate-90" role="img" aria-label={fill(t(planner.ready, locale), { done: num(done.length, locale), total: num(total, locale) })}>
              <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="9" className="text-ink/10" />
              <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="text-rose transition-all duration-700" />
            </svg>
            <div aria-live="polite">
              <p className="font-display text-4xl font-semibold">{num(done.length, locale)}<span className="text-ink/40">/{num(total, locale)}</span></p>
              <p className="mt-1 font-bold text-ink/70">{done.length === total ? t(planner.allDone, locale) : fill(t(planner.ready, locale), { done: num(done.length, locale), total: num(total, locale) })}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 print:hidden">
            <button type="button" className="btn btn-ghost" onClick={() => setDone([])}>{t(planner.reset, locale)}</button>
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>{t(planner.print, locale)}</button>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {planner.items.map((item) => {
            const on = done.includes(item.id);
            return (
              <li key={item.id}>
                <label className={`flex h-full cursor-pointer gap-4 rounded-2xl border-2 p-4 transition ${on ? "border-teal bg-mint" : "border-ink/10 bg-white hover:border-ink/30"}`}>
                  <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggle(item.id)} />
                  <span aria-hidden="true" className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose ${on ? "border-teal bg-teal text-white" : "border-ink/30"}`}>
                    {on && <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>}
                  </span>
                  <span>
                    <span className={`block font-bold ${on ? "line-through decoration-teal/60" : ""}`}>{t(item.title, locale)}</span>
                    <span className="mt-0.5 block text-sm text-ink/65">{t(item.hint, locale)}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
