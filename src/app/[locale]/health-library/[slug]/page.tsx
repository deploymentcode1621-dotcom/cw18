import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleVisual } from "@/components/library/ArticleVisual";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { articles, getArticle, library } from "@/content/articles";
import { getService } from "@/content/services";
import { ui } from "@/content/ui";
import { localePath, t } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { absolute, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const locale = await getLocale(params);
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata(locale, `/health-library/${article.slug}`, article.title, article.summary);
}

export default async function ArticlePage({ params }: Props) {
  const locale = await getLocale(params);
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const path = `/health-library/${article.slug}`;
  const title = t(article.title, locale);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: title,
        description: t(article.summary, locale),
        url: absolute(locale, path),
        inLanguage: `${locale}-IN`,
      }} />
      <PageHeader locale={locale} title={title} intro={t(article.summary, locale)}
        crumbs={[{ name: t(library.title, locale), path: "/health-library" }, { name: title, path }]} />
      <div className="shell grid gap-10 py-12 lg:grid-cols-[18rem_1fr]">
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-28 lg:self-start">
          <nav className="card p-5" aria-labelledby="toc">
            <h2 id="toc" className="text-lg font-semibold">{t(library.inThis, locale)}</h2>
            <ol className="mt-3 space-y-2 text-sm">
              {article.sections.map((s) => <li key={s.id}><a className="hover:text-rose hover:underline" href={`#${s.id}`}>{t(s.heading, locale)}</a></li>)}
            </ol>
          </nav>
          <nav className="card p-5" aria-labelledby="more">
            <h2 id="more" className="text-lg font-semibold">{t(library.related, locale)}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {article.related.map((slug) => {
                const service = getService(slug);
                return service && <li key={slug}><Link className="hover:text-rose hover:underline" href={localePath(locale, `/services/${slug}`)}>{t(service.title, locale)}</Link></li>;
              })}
            </ul>
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl space-y-10">
          {article.visual && <ArticleVisual locale={locale} kind={article.visual} />}
          {article.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="text-3xl font-semibold">{t(s.heading, locale)}</h2>
              {s.body && <p className="mt-4 text-lg leading-relaxed text-ink/80">{t(s.body, locale)}</p>}
              {s.list && (
                <ul className="mt-4 grid gap-3">
                  {s.list.map((item) => <li key={item.en} className="flex gap-3 rounded-2xl bg-white p-4"><span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-rose" />{t(item, locale)}</li>)}
                </ul>
              )}
            </section>
          ))}
          <p className="rounded-2xl border-l-4 border-rose bg-white p-5 text-sm">{t(library.education, locale)} {t(ui.emergency, locale)}</p>
        </article>
      </div>
    </>
  );
}
