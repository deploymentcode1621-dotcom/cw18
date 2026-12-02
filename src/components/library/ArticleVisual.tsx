import { visuals, type Visual } from "@/content/articles";
import { t, type Locale } from "@/i18n/config";
import { CompareTable } from "../ui/CompareTable";

const tones = ["bg-mint", "bg-lilac", "bg-blush"];

export function ArticleVisual({ locale, kind }: { locale: Locale; kind: Visual }) {
  if (kind === "compare") {
    const v = visuals.compare;
    return (
      <figure>
        <figcaption className="mb-3 text-lg font-bold">{t(v.title, locale)}</figcaption>
        <CompareTable locale={locale} caption={t(v.title, locale)} columns={v.columns} rows={v.rows} />
      </figure>
    );
  }
  const v = visuals[kind];
  return (
    <figure className="card p-5 sm:p-7">
      <figcaption className="text-lg font-bold">{t(v.title, locale)}</figcaption>
      <ul className={`mt-5 grid gap-2 ${kind === "inheritance" ? "sm:grid-cols-[1fr_2fr_1fr]" : "sm:grid-cols-3"}`}>
        {v.parts.map((part, i) => (
          <li key={part.id} className={`rounded-2xl p-5 ${tones[i]}`}>
            <span className="block font-display text-3xl font-bold">{t(part.value, locale)}</span>
            <span className="mt-1 block text-sm">{t(part.label, locale)}</span>
          </li>
        ))}
      </ul>
      {kind === "nt" && <p className="mt-4 text-sm text-ink/60">{t(visuals.nt.note, locale)}</p>}
    </figure>
  );
}
