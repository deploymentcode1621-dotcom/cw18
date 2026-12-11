import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { WeekBar } from "@/components/services/WeekBar";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { serviceDetail as copy, servicesPage } from "@/content/pages";
import { serviceExtra } from "@/content/sections";
import { processSteps } from "@/content/process";
import { byCategory, getService, services } from "@/content/services";
import { ui } from "@/content/ui";
import { localePath, num, t, type L } from "@/i18n/config";
import { getLocale } from "@/lib/locale";
import { absolute, pageMetadata } from "@/lib/seo";

/** Photo of the room where each kind of service happens (ids from src/content/gallery.ts). */
const categoryPhoto: Record<string, string> = { scans: "ultrasound-room", procedures: "procedure-room", clinics: "counselling-room" };

type Props = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const locale = await getLocale(params);
  const service = getService((await params).slug);
  if (!service) return {};
  const title: L = {
    en: `${service.title.en} ${copy.titleSuffix.en}`,
    mr: `${service.title.mr} ${copy.titleSuffix.mr}`,
    kn: `${service.title.kn} ${copy.titleSuffix.kn}`,
  };
  return pageMetadata(locale, `/services/${service.slug}`, title, service.summary);
}

export default async function ServicePage({ params }: Props) {
  const locale = await getLocale(params);
  const service = getService((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const title = t(service.title, locale);
  const related = byCategory(service.category).filter((s) => s.slug !== service.slug).slice(0, 4);

  const sameWeeks = service.weeks
    ? services.filter((s) => s.slug !== service.slug && s.weeks && s.weeks[0] <= service.weeks![1] && s.weeks[1] >= service.weeks![0]).slice(0, 4)
    : [];

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        name: title,
        description: t(service.summary, locale),
        url: absolute(locale, path),
        inLanguage: `${locale}-IN`,
      }} />
      <PageHeader locale={locale} title={title} intro={t(service.summary, locale)}
        crumbs={[{ name: t(servicesPage.title, locale), path: "/services" }, { name: title, path }]}
        image={categoryPhoto[service.category]} />
      <div className="shell grid gap-8 py-12 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-8">
          <section>
            <h2 className="text-3xl font-semibold">{t(copy.about, locale)}</h2>
            <p className="mt-4 max-w-3xl text-lg text-ink/80">{t(service.about, locale)}</p>
          </section>
          <section className="rounded-3xl bg-ink p-6 text-white sm:p-8">
            <h2 className="text-2xl font-semibold">{t(copy.when, locale)}</h2>
            <p className="mt-3 text-lg text-white/85">{t(service.when, locale)}</p>
          </section>
          {service.weeks && (
            <section className="card p-6 sm:p-8">
              <h2 className="mb-4 text-sm font-bold text-ink/60">{t(copy.timing, locale)}</h2>
              <WeekBar locale={locale} weeks={service.weeks} large />
              <p className="mt-3 text-sm text-ink/60">{t(copy.timingNote, locale)}</p>
            </section>
          )}
          <section>
            <h2 className="text-3xl font-semibold">{t(copy.know, locale)}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {service.points.map((p, i) => (
                <li key={p.en} className={`rounded-3xl p-6 ${["bg-lilac", "bg-mint", "bg-blush"][i % 3]}`}>
                  <span aria-hidden="true" className="font-display text-4xl font-bold text-plum/50">{num(i + 1, locale)}</span>
                  <p className="mt-3 font-semibold">{t(p, locale)}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-3xl font-semibold">{t(copy.process, locale)}</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {processSteps[service.category].map((step, i) => (
                <li key={step.title.en} className="card p-6">
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-teal font-bold text-white">{num(i + 1, locale)}</span>
                  <h3 className="mt-4 text-xl font-semibold">{t(step.title, locale)}</h3>
                  <p className="mt-2 text-sm text-ink/75">{t(step.body, locale)}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="rounded-3xl bg-lilac p-6 sm:p-8">
            <h2 className="text-3xl font-semibold">{t(serviceExtra.askTitle, locale)}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {serviceExtra.ask[service.category].map((q, i) => (
                <li key={q.en} className="flex gap-4 rounded-2xl bg-white p-4">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-plum font-bold text-white">{num(i + 1, locale)}</span>
                  <span className="font-semibold">{t(q, locale)}</span>
                </li>
              ))}
            </ul>
          </section>
          {sameWeeks.length > 0 && (
            <section>
              <h2 className="text-3xl font-semibold">{t(serviceExtra.sameWeeksTitle, locale)}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {sameWeeks.map((s) => (
                  <li key={s.slug}>
                    <Link href={localePath(locale, `/services/${s.slug}`)} className="card flex h-full flex-col gap-3 p-5 transition hover:border-rose/40 hover:shadow-lg">
                      <span className="font-display text-xl font-semibold">{t(s.title, locale)}</span>
                      <WeekBar locale={locale} weeks={s.weeks!} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <p className="rounded-2xl border-l-4 border-rose bg-white p-5 text-sm">{t(ui.emergency, locale)}</p>
        </div>
        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="card p-6">
            <h2 className="text-xl font-semibold">{t(copy.bring, locale)}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {copy.bringList.map((b) => <li key={b.en} className="flex gap-3"><Icon name="shield" className="size-5 shrink-0 text-teal" />{t(b, locale)}</li>)}
            </ul>
            <Link className="btn btn-primary mt-6 w-full" href={`${localePath(locale, "/contact")}#appointment`}>{t(ui.actions.appointment, locale)}</Link>
          </div>
          <nav className="card p-6" aria-labelledby="related">
            <h2 id="related" className="text-xl font-semibold">{t(copy.related, locale)}</h2>
            <ul className="mt-3 divide-y divide-ink/8">
              {related.map((r) => (
                <li key={r.slug}><Link className="flex justify-between gap-3 py-3 text-sm font-bold hover:text-rose" href={localePath(locale, `/services/${r.slug}`)}>{t(r.title, locale)}<Icon name="arrow" className="size-4 shrink-0" /></Link></li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
      <CtaBand locale={locale} />
    </>
  );
}
