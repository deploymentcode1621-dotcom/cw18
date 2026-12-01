import Link from "next/link";
import { home, timelinePage } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";

const timed = services.filter((s) => s.weeks).sort((a, b) => a.weeks![0] - b.weeks![0] || a.weeks![1] - b.weeks![1]);
const pct = (weeks: number) => `${(weeks / 40) * 100}%`;

/** Gantt-style view of every timed test across 40 weeks. */
export function TimelineChart({ locale }: { locale: Locale }) {
  return (
    <div className="card p-4 sm:p-7">
      <p className="mb-3 text-sm text-ink/60 lg:hidden">{t(timelinePage.scrollHint, locale)}</p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={t(timelinePage.chart, locale)}>
        <div className="min-w-[52rem]">
          <div className="grid grid-cols-[17rem_1fr] gap-4">
            <span />
            <div className="flex text-center text-xs font-bold text-white">
              {[["bg-rose", 13], ["bg-plum", 14], ["bg-teal", 13]].map(([bg, span], i) => (
                <span key={i} className={`${bg} py-2 first:rounded-l-full last:rounded-r-full`} style={{ width: pct(Number(span)) }}>{t(home.explorer.trimester[i], locale)}</span>
              ))}
            </div>
          </div>
          <ul className="mt-2">
            {timed.map((s) => {
              const [from, to] = s.weeks!;
              const range = fill(t(ui.labels.weeks, locale), { from: num(from, locale), to: num(to, locale) });
              const procedure = s.category === "procedures";
              return (
                <li key={s.slug} className="grid grid-cols-[17rem_1fr] items-center gap-4 border-b border-ink/8 py-3 last:border-0">
                  <Link className="text-sm font-bold hover:text-rose hover:underline" href={localePath(locale, `/services/${s.slug}`)}>
                    {t(s.title, locale)}
                    {procedure && <span className="block text-xs font-normal text-ink/60">{t(home.explorer.procedureNote, locale)}</span>}
                  </Link>
                  <div className="relative h-8 rounded-full bg-lilac/60">
                    <span className={`absolute inset-y-0 rounded-full ${procedure ? "border-2 border-dashed border-rose bg-blush" : "bg-plum"}`} style={{ left: pct(from - 1), width: pct(to - from + 1) }} />
                    <span className="sr-only">{range}</span>
                    <span aria-hidden="true" className="absolute top-1.5 whitespace-nowrap text-xs font-bold" style={to > 30 ? { right: `calc(${pct(41 - from)} + 0.5rem)` } : { left: `calc(${pct(to)} + 0.5rem)` }}>
                      {num(from, locale)}–{num(to, locale)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className="grid grid-cols-[17rem_1fr] gap-4 pt-2 text-xs text-ink/60">
            <span className="text-right font-bold">{t(ui.labels.week, locale)}</span>
            <div className="relative h-5">
              {[1, 8, 16, 24, 32, 40].map((w) => <span key={w} className="absolute -translate-x-1/2" style={{ left: pct(w - 0.5) }}>{num(w, locale)}</span>)}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink/60">{t(home.explorer.note, locale)}</p>
    </div>
  );
}
