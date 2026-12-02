import { t, type L, type Locale } from "@/i18n/config";

export function QaList({ locale, items }: { locale: Locale; items: { q: L; a: L }[] }) {
  return (
    <div className="space-y-3">
      {items.map((x) => (
        <details key={x.q.en} className="card group p-5 open:border-rose/40 open:shadow-lg">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
            {t(x.q, locale)}
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-lilac text-xl transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-ink/75">{t(x.a, locale)}</p>
        </details>
      ))}
    </div>
  );
}
