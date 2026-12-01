import { faqs } from "@/content/faq";
import { t, type Locale } from "@/i18n/config";

export function FaqList({ locale, limit }: { locale: Locale; limit?: number }) {
  return (
    <div className="space-y-3">
      {faqs.slice(0, limit).map((f) => (
        <details key={f.q.en} className="card group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
            {t(f.q, locale)}
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-lilac text-xl transition group-open:rotate-45 group-open:bg-rose group-open:text-white">+</span>
          </summary>
          <p className="mt-3 max-w-3xl text-ink/75">{t(f.a, locale)}</p>
        </details>
      ))}
    </div>
  );
}
