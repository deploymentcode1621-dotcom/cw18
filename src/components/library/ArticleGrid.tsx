import Link from "next/link";
import { articles, library } from "@/content/articles";
import { localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const tones = ["bg-blush", "bg-mint", "bg-lilac"];

export function ArticleGrid({ locale, limit }: { locale: Locale; limit?: number }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.slice(0, limit).map((a, i) => (
        <li key={a.slug}>
          <Link href={localePath(locale, `/health-library/${a.slug}`)} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-plum/10">
            <span className={`p-6 text-sm font-bold text-plum ${tones[i % 3]}`}>{t(a.topic, locale)}</span>
            <span className="flex grow flex-col p-6">
              <span className="font-display text-2xl font-semibold leading-snug">{t(a.title, locale)}</span>
              <span className="mt-3 grow text-sm text-ink/70">{t(a.summary, locale)}</span>
              <span className="mt-5 flex items-center gap-2 text-sm font-bold text-rose">{t(library.read, locale)}<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
