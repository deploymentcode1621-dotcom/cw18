import Link from "next/link";
import { ConditionGrid } from "@/components/genetics/ConditionGrid";
import { ArticleGrid } from "@/components/library/ArticleGrid";
import { FaqList } from "@/components/home/FaqList";
import { FocusBento } from "@/components/home/FocusBento";
import { GalleryPreview } from "@/components/gallery/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { HomeServices } from "@/components/home/HomeServices";
import { CarePathway } from "@/components/home/CarePathway";
import { DoctorSpotlight } from "@/components/home/DoctorSpotlight";
import { FindUs } from "@/components/home/FindUs";
import { TestsExplained } from "@/components/home/TestsExplained";
import { VisitPlanner } from "@/components/home/VisitPlanner";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/pages";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "", home.seo.title, home.seo.description);
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <Hero locale={locale} />
      <section aria-label={t(site.name, locale)} className="bg-ink text-white">
        <dl className="shell grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {home.facts.map((f) => (
            <div key={f.id} className="flex flex-col border-l-4 border-rose pl-4">
              <dt className="order-2 text-sm text-white/75">{t(f.label, locale)}</dt>
              <dd className="font-display text-3xl font-semibold sm:text-4xl">{t(f.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </section>
      <FocusBento locale={locale} />
      <section className="bg-white py-20">
        <div className="shell">
          <h2 className="h2">{t(home.directory.title, locale)}</h2>
          <p className="mb-8 mt-3 text-lg text-ink/70">{t(home.directory.body, locale)}</p>
          <HomeServices locale={locale} />
        </div>
      </section>
      <CarePathway locale={locale} />
      <TestsExplained locale={locale} />
      <section className="bg-lilac py-20">
        <div className="shell">
          <h2 className="h2">{t(home.genetics.title, locale)}</h2>
          <div className="mt-10"><ConditionGrid locale={locale} /></div>
          <Link className="btn btn-ghost mt-8" href={localePath(locale, "/genetics")}>{t(home.genetics.more, locale)}<Icon name="arrow" /></Link>
        </div>
      </section>
      <Journey locale={locale} />
      <VisitPlanner locale={locale} />
      <GalleryPreview locale={locale} />
      <DoctorSpotlight locale={locale} />
      <FindUs locale={locale} />
      <section className="shell grid gap-8 py-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="h2">{t(home.faqTitle, locale)}</h2>
          <Link className="btn btn-ghost mt-6" href={localePath(locale, "/faq")}>{t(ui.nav.faq, locale)}<Icon name="arrow" /></Link>
        </div>
        <FaqList locale={locale} limit={4} />
      </section>
      <section className="shell py-16">
        <h2 className="h2">{t(home.library.title, locale)}</h2>
        <div className="mt-10"><ArticleGrid locale={locale} limit={3} /></div>
        <Link className="btn btn-ghost mt-8" href={localePath(locale, "/health-library")}>{t(home.library.more, locale)}<Icon name="arrow" /></Link>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
