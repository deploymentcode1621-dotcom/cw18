import { CarePathway } from "@/components/home/CarePathway";
import { VisitPlanner } from "@/components/home/VisitPlanner";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { servicesPage as page } from "@/content/pages";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/services", page.seo.title, page.seo.description);
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/services" }]} image="ultrasound-room" />
      <section className="shell py-12">
        <h2 className="sr-only">{title}</h2>
        <ServiceDirectory locale={locale} />
      </section>
      <CarePathway locale={locale} tinted />
      <VisitPlanner locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
