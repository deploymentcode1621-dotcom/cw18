import { t, type L, type Locale } from "@/i18n/config";

export function CompareTable({ locale, caption, columns, rows }: { locale: Locale; caption: string; columns: L[]; rows: { id: string; cells: L[] }[] }) {
  return (
    <div className="card overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-ink text-white">
          <tr>{columns.map((c) => <th key={c.en} scope="col" className="p-4">{t(c, locale)}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-ink/8 even:bg-lilac/40">
              {r.cells.map((cell, i) => i === 0
                ? <th key={cell.en} scope="row" className="p-4">{t(cell, locale)}</th>
                : <td key={cell.en} className="p-4">{t(cell, locale)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
