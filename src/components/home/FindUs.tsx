import Image from "next/image";
import { galleryText, photoSrc } from "@/content/gallery";
import { findUs } from "@/content/sections";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { num, t, type Locale } from "@/i18n/config";
import { HoursTable, LiveStatus } from "../ui/LiveStatus";
import { Icon } from "../ui/Icon";

export function FindUs({ locale }: { locale: Locale }) {
  return (
    <section className="shell py-20">
      <h2 className="h2">{t(findUs.title, locale)}</h2>
      <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(findUs.body, locale)}</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="card relative flex min-h-[26rem] flex-col overflow-hidden">
          <iframe title={t(findUs.mapTitle, locale)} src={site.mapEmbed} className="w-full grow border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 p-4">
            <address className="max-w-md text-sm not-italic text-ink/75">{t(site.address, locale)}</address>
            <a className="btn btn-primary" target="_blank" rel="noopener noreferrer" href={site.mapLink}><Icon name="pin" />{t(ui.actions.directions, locale)}</a>
          </div>
        </div>
        <div className="grid gap-6">
          <figure className="card relative h-56 overflow-hidden sm:h-64">
            <Image src={photoSrc("building-entrance")} alt={t(galleryText.findUsPhoto, locale)} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[center_60%]" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-10 text-sm font-bold text-white">
              <Icon name="pin" className="size-5 shrink-0 text-[#ff8fb8]" />{t(galleryText.findUsPhoto, locale)}
            </figcaption>
          </figure>
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-semibold">{t(findUs.hoursTitle, locale)}</h3>
              <LiveStatus locale={locale} tone="light" />
            </div>
            <div className="mt-4"><HoursTable locale={locale} /></div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="rounded-3xl bg-mint p-6">
              <h3 className="text-lg font-semibold">{t(findUs.landmarksTitle, locale)}</h3>
              <ol className="mt-4 space-y-3 text-sm font-semibold">
                {findUs.landmarks.map((l, i) => (
                  <li key={l.en} className="flex items-center gap-3">
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-teal text-xs font-bold text-white">{num(i + 1, locale)}</span>
                    {t(l, locale)}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-white">
              <h3 className="text-lg font-semibold">{t(ui.labels.phone, locale)}</h3>
              <ul className="mt-4 space-y-2">
                {site.phones.map((p) => <li key={p.tel}><a className="flex items-center gap-3 font-display text-xl hover:text-[#ff8fb8]" href={`tel:${p.tel}`}><Icon name="phone" className="size-5 text-[#ff8fb8]" />{num(p.display, locale)}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
