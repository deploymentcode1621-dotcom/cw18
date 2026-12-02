import { genetics } from "@/content/genetics";
import { t, type Locale } from "@/i18n/config";

export function ConditionGrid({ locale }: { locale: Locale }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {genetics.conditions.map((c) => (
        <li key={c.id} className="card reveal p-6">
          <p className="inline-block rounded-full bg-blush px-3 py-1 text-xs font-bold text-rose">{t(c.tag, locale)}</p>
          <h3 className="mt-4 text-2xl font-semibold">{t(c.title, locale)}</h3>
          <p className="mt-2 text-sm text-ink/75">{t(c.body, locale)}</p>
        </li>
      ))}
    </ul>
  );
}
