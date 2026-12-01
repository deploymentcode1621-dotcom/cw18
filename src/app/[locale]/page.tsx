import Link from "next/link";
import { DoctorCards } from "@/components/home/DoctorCards";
import { FaqList } from "@/components/home/FaqList";
import { FocusBento } from "@/components/home/FocusBento";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/pages";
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
      <FocusBento locale={locale} />
      <section className="bg-white py-20">
        <div className="shell">
          <h2 className="h2">{t(home.directory.title, locale)}</h2>
          <p className="mb-8 mt-3 text-lg text-ink/70">{t(home.directory.body, locale)}</p>
          <ServiceDirectory locale={locale} />
          <Link className="btn btn-ghost mt-10" href={localePath(locale, "/pregnancy-timeline")}>{t(ui.actions.timeline, locale)}<Icon name="arrow" /></Link>
        </div>
      </section>
      <Journey locale={locale} />
      <section className="shell py-20">
        <h2 className="h2">{t(home.doctors.title, locale)}</h2>
        <p className="mb-10 mt-3 text-lg text-ink/70">{t(home.doctors.body, locale)}</p>
        <DoctorCards locale={locale} />
        <Link className="btn btn-ghost mt-8" href={localePath(locale, "/doctors")}>{t(ui.actions.doctors, locale)}<Icon name="arrow" /></Link>
      </section>
      <section className="shell grid gap-8 py-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="h2">{t(home.faqTitle, locale)}</h2>
          <Link className="btn btn-ghost mt-6" href={localePath(locale, "/faq")}>{t(ui.nav.faq, locale)}<Icon name="arrow" /></Link>
        </div>
        <FaqList locale={locale} limit={4} />
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
