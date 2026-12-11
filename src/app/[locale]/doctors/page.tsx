import { DoctorSpotlight } from "@/components/home/DoctorSpotlight";
import { FindUs } from "@/components/home/FindUs";
import { QaList } from "@/components/ui/QaList";
import { doctorsExtra as extra } from "@/content/sections";
import { num } from "@/i18n/config";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { doctorsPage as page } from "@/content/pages";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { doctorSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/doctors", page.seo.title, page.seo.description);
}

export default async function DoctorsPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <JsonLd data={doctorSchema(locale)} />
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/doctors" }]} image="doctor-cabin" />
      <DoctorSpotlight locale={locale} linkToProfiles={false} />
      <section className="bg-lilac py-16">
        <div className="shell">
          <h2 className="h2 max-w-3xl">{t(extra.togetherTitle, locale)}</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(extra.togetherBody, locale)}</p>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {extra.steps.map((s, i) => (
              <li key={s.title.en} className="reveal relative rounded-3xl bg-white p-7">
                <span aria-hidden="true" className="font-display text-6xl font-bold text-plum/20">{num(i + 1, locale)}</span>
                <h3 className="mt-2 text-2xl font-semibold">{t(s.title, locale)}</h3>
                <p className="mt-3 text-ink/75">{t(s.body, locale)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h2">{t(extra.questionsTitle, locale)}</h2>
        <QaList locale={locale} items={extra.questions} />
      </section>
      <FindUs locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
