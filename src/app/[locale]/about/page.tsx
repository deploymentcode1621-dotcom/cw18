import Image from "next/image";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { aboutPage as page } from "@/content/pages";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/about", page.seo.title, page.seo.description);
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: t(ui.nav.about, locale), path: "/about" }]} />
      <section className="shell grid items-center gap-10 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-xl leading-relaxed">
          {page.story.map((p) => <p key={p.en}>{t(p, locale)}</p>)}
        </div>
        <figure className="card mx-auto w-full max-w-sm p-8 text-center">
          <Image src="/images/logo.png" alt={t(site.name, locale)} width={256} height={256} className="mx-auto" />
          <figcaption className="mt-4 font-display text-2xl font-semibold text-rose">{t(site.tagline, locale)}</figcaption>
        </figure>
      </section>
      <section className="bg-lilac py-16">
        <div className="shell">
          <h2 className="h2">{t(page.valuesTitle, locale)}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.values.map((v, i) => (
              <li key={v.title.en} className={`reveal rounded-3xl p-7 ${i === 3 ? "bg-rose text-white" : "bg-white"}`}>
                <h3 className="text-2xl font-semibold">{t(v.title, locale)}</h3>
                <p className="mt-3 opacity-80">{t(v.body, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
