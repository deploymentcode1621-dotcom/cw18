import { ui } from "@/content/ui";
import { fill, num, t, type Locale } from "@/i18n/config";

/** A service's usual window drawn on a 40-week line. */
export function WeekBar({ locale, weeks: [from, to], large = false }: { locale: Locale; weeks: [number, number]; large?: boolean }) {
  const label = fill(t(ui.labels.weeks, locale), { from: num(from, locale), to: num(to, locale) });
  return (
    <span className="block">
      <span className={`block font-bold ${large ? "font-display text-3xl" : "text-xs"}`}>{label}</span>
      <span aria-hidden="true" className={`relative mt-2 block overflow-hidden rounded-full bg-ink/8 ${large ? "h-4" : "h-2"}`}>
        <span className="absolute inset-y-0 rounded-full bg-rose" style={{ left: `${((from - 1) / 40) * 100}%`, width: `${((to - from + 1) / 40) * 100}%` }} />
      </span>
      {large && (
        <span aria-hidden="true" className="mt-1 flex justify-between text-xs text-ink/60">
          {[1, 14, 28, 40].map((w) => <span key={w}>{num(w, locale)}</span>)}
        </span>
      )}
    </span>
  );
}
