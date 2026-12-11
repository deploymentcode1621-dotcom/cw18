import { ConditionGrid } from "@/components/genetics/ConditionGrid";
import { CompareTable } from "@/components/ui/CompareTable";
import { TestsExplained } from "@/components/home/TestsExplained";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { genetics as page } from "@/content/genetics";
import { ui } from "@/content/ui";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/genetics", page.seo.title, page.seo.description);
}

export default async function GeneticsPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <PageHeader locale={locale} title={t(page.title, locale)} intro={t(page.intro, locale)} crumbs={[{ name: t(ui.nav.genetics, locale), path: "/genetics" }]} image="counselling-lounge" />
      <div className="shell space-y-16 py-14">
        <section>
          <h2 className="mb-6 text-3xl font-semibold">{t(page.conditionsTitle, locale)}</h2>
          <ConditionGrid locale={locale} />
        </section>
        <section>
          <h2 className="mb-6 text-3xl font-semibold">{t(page.testsTitle, locale)}</h2>
          <CompareTable locale={locale} caption={t(page.testsTitle, locale)} columns={page.columns} rows={page.rows} />
        </section>
        <section>
          <h2 className="mb-6 text-3xl font-semibold">{t(page.modesTitle, locale)}</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {page.modes.map((m, i) => (
              <li key={m.id} className={`rounded-3xl p-8 ${i ? "bg-mint" : "bg-blush"}`}>
                <h3 className="text-2xl font-semibold">{t(m.title, locale)}</h3>
                <p className="mt-3">{t(m.body, locale)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <TestsExplained locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
