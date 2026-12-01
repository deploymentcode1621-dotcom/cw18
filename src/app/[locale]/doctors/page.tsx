import { DoctorCards } from "@/components/home/DoctorCards";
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
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/doctors" }]} />
      <div className="shell py-12"><DoctorCards locale={locale} detailed /></div>
      <CtaBand locale={locale} />
    </>
  );
}
