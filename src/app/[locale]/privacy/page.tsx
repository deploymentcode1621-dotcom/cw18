import { PageHeader } from "@/components/ui/PageHeader";
import { privacyPage as page } from "@/content/pages";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/privacy", page.seo.title, page.seo.description);
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/privacy" }]} />
      <div className="shell max-w-3xl space-y-8 py-12">
        {page.sections.map((s) => (
          <section key={s.title.en}>
            <h2 className="text-2xl font-semibold">{t(s.title, locale)}</h2>
            <p className="mt-2 text-ink/80">{t(s.body, locale)}</p>
          </section>
        ))}
      </div>
    </>
  );
}
