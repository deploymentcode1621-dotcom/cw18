import Link from "next/link";
import { cta } from "@/content/sections";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { whatsappUrl } from "@/lib/contact";
import { Icon } from "./Icon";
import { WhatsAppIcon } from "./Brand";
import { LiveStatus } from "./LiveStatus";

/** Contact section used on every page: live status, four ways to reach the centre, what to keep ready. */
export function CtaBand({ locale }: { locale: Locale }) {
  const tile = "group relative flex h-full flex-col rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15";
  return (
    <section className="shell py-16">
      <div className="cta-glow relative overflow-hidden rounded-[2.5rem] bg-[#1d1233] p-6 text-white sm:p-10 lg:p-14">
        <div aria-hidden="true" className="cta-orb absolute -right-24 -top-28 size-96 rounded-full bg-rose/50 blur-[100px]" />
        <div aria-hidden="true" className="cta-orb absolute -bottom-32 -left-20 size-96 rounded-full bg-teal/50 blur-[100px] [animation-delay:-6s]" />
        <div aria-hidden="true" className="cta-rings absolute -right-16 -top-16 size-72 rounded-full border border-white/20" />
        <div aria-hidden="true" className="cta-rings absolute -right-16 -top-16 size-72 rounded-full border border-white/20 [animation-delay:-2s]" />

        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold">{t(cta.eyebrow, locale)}</p>
            <h2 className="h2 mt-5">{t(cta.title, locale)}</h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{t(cta.body, locale)}</p>
            <div className="mt-6"><LiveStatus locale={locale} /></div>

            <ol className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {cta.steps.map((s, i) => (
                <li key={s.title.en} className="relative rounded-2xl border border-white/10 bg-black/20 p-4">
                  <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[#ff8fb8] text-sm font-bold text-ink">{num(i + 1, locale)}</span>
                  <p className="mt-3 font-bold">{t(s.title, locale)}</p>
                  <p className="mt-1 text-sm text-white/70">{t(s.body, locale)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`${tile} sm:row-span-2`}>
              <span className="relative grid size-12 place-items-center rounded-2xl bg-rose">
                <span aria-hidden="true" className="cta-ping absolute inset-0 rounded-2xl bg-rose" />
                <Icon name="phone" className="relative size-6" />
              </span>
              <p className="mt-4 font-display text-2xl font-semibold">{t(cta.call, locale)}</p>
              <p className="mt-1 text-sm text-white/65">{t(cta.tapToCall, locale)}</p>
              <ul className="mt-4 space-y-2">
                {site.phones.map((p) => (
                  <li key={p.tel}><a className="block rounded-xl bg-white/10 px-4 py-3 font-display text-xl hover:bg-white hover:text-ink" href={`tel:${p.tel}`}>{num(p.display, locale)}</a></li>
                ))}
              </ul>
            </div>

            <a className={tile} href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#25D366] text-white"><WhatsAppIcon className="size-7" /></span>
              <p className="mt-4 font-display text-2xl font-semibold">{t(cta.whatsapp, locale)}</p>
              <p className="mt-1 text-sm text-white/65">{t(cta.waNote, locale)}</p>
            </a>

            <a className={tile} target="_blank" rel="noopener noreferrer" href={site.mapLink}>
              <span className="grid size-12 place-items-center rounded-2xl bg-teal"><Icon name="pin" className="size-6" /></span>
              <p className="mt-4 font-display text-2xl font-semibold">{t(cta.visit, locale)}</p>
              <p className="mt-1 text-sm text-white/65">{t(site.address, locale)}</p>
            </a>

            <Link className={`${tile} sm:col-span-2`} href={`${localePath(locale, "/contact")}#appointment`}>
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-ink"><Icon name="calendar" className="size-6" /></span>
                <div className="grow">
                  <p className="font-display text-2xl font-semibold">{t(ui.actions.appointment, locale)}</p>
                  <p className="text-sm text-white/65">{t(cta.checklistTitle, locale)}: {cta.checklist.map((c) => t(c, locale)).join(" · ")}</p>
                </div>
                <Icon name="arrow" className="size-6 shrink-0 transition group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
