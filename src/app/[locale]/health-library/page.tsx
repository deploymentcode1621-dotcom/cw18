import { ArticleGrid } from "@/components/library/ArticleGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { library as page } from "@/content/articles";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/health-library", page.seo.title, page.seo.description);
}

export default async function LibraryPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/health-library" }]} />
      <section className="shell py-14">
        <h2 className="sr-only">{title}</h2>
        <ArticleGrid locale={locale} />
        <p className="mt-10 rounded-2xl border-l-4 border-rose bg-white p-5 text-sm">{t(page.education, locale)}</p>
      </section>
    </>
  );
}
