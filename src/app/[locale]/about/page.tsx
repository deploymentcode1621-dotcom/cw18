import Link from "next/link";
import { CentrePhotos } from "@/components/gallery/CentrePhotos";
import { DoctorSpotlight } from "@/components/home/DoctorSpotlight";
import { FindUs } from "@/components/home/FindUs";
import { Journey } from "@/components/home/Journey";
import { CarePathway } from "@/components/home/CarePathway";
import { Icon } from "@/components/ui/Icon";
import { aboutExtra as extra } from "@/content/sections";
import { byCategory, categories } from "@/content/services";
import { fill, localePath, num } from "@/i18n/config";
import { AnimatedLogo } from "@/components/ui/AnimatedLogo";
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
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: t(ui.nav.about, locale), path: "/about" }]} image="building-front" />
      <section className="shell grid items-center gap-10 py-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-xl leading-relaxed">
          {page.story.map((p) => <p key={p.en}>{t(p, locale)}</p>)}
        </div>
        <figure className="card mx-auto w-full max-w-sm p-8 text-center">
          <AnimatedLogo className="mx-auto size-72" label={t(site.name, locale)} halo />
          <figcaption className="mt-4 font-display text-2xl font-semibold text-rose">{t(site.tagline, locale)}</figcaption>
        </figure>
      </section>
      <CentrePhotos locale={locale} />
      <section className="bg-ink py-16 text-white">
        <div className="shell">
          <h2 className="h2">{t(extra.milestonesTitle, locale)}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extra.milestones.map((m) => (
              <li key={m.title.en} className="reveal rounded-3xl border border-white/15 bg-white/[0.06] p-6">
                <p className="font-display text-6xl font-semibold text-[#ff8fb8]">{t(m.k, locale)}</p>
                <h3 className="mt-3 text-xl font-semibold">{t(m.title, locale)}</h3>
                <p className="mt-2 text-sm text-white/75">{t(m.body, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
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
      <section className="shell py-20">
        <h2 className="h2">{t(extra.offerTitle, locale)}</h2>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(extra.offerBody, locale)}</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.id}>
              <Link href={`${localePath(locale, "/services")}#${c.id}`} className={`group flex h-full flex-col rounded-3xl p-7 transition hover:-translate-y-1 ${["bg-mint", "bg-blush", "bg-lilac"][i]}`}>
                <span className="font-display text-5xl font-semibold text-ink/30">{num(i + 1, locale)}</span>
                <h3 className="mt-3 text-2xl font-semibold">{t(c.title, locale)}</h3>
                <p className="mt-2 grow text-ink/75">{t(c.intro, locale)}</p>
                <span className="mt-5 flex items-center gap-2 font-bold text-rose">{fill(t(extra.servicesCount, locale), { n: num(byCategory(c.id).length, locale) })}<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CarePathway locale={locale} tinted />
      <Journey locale={locale} />
      <DoctorSpotlight locale={locale} />
      <section className="bg-lilac py-16">
        <div className="shell">
          <h2 className="h2">{t(extra.lawTitle, locale)}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {extra.law.map((l) => (
              <li key={l.title.en} className="reveal rounded-3xl bg-white p-7">
                <Icon name="shield" className="size-8 text-teal" />
                <h3 className="mt-4 text-xl font-semibold">{t(l.title, locale)}</h3>
                <p className="mt-2 text-sm text-ink/75">{t(l.body, locale)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FindUs locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
