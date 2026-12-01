import { FaqList } from "@/components/home/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqs } from "@/content/faq";
import { faqPage as page } from "@/content/pages";
import { ui } from "@/content/ui";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/faq", page.seo.title, page.seo.description);
}

export default async function FaqPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: `${locale}-IN`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: t(f.q, locale), acceptedAnswer: { "@type": "Answer", text: t(f.a, locale) } })),
      }} />
      <PageHeader locale={locale} title={t(page.title, locale)} intro={t(page.intro, locale)} crumbs={[{ name: t(ui.nav.faq, locale), path: "/faq" }]} />
      <div className="shell max-w-4xl py-12"><FaqList locale={locale} /></div>
      <CtaBand locale={locale} />
    </>
  );
}
