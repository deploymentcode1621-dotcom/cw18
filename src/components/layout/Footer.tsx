import Link from "next/link";
import { categories } from "@/content/services";
import { footer } from "@/content/sections";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";
import { AnimatedLogo } from "../ui/AnimatedLogo";
import { SocialIcon } from "../ui/Brand";
import { Icon } from "../ui/Icon";
import { HoursTable } from "../ui/LiveStatus";
import { Helix } from "../ui/Helix";

const DEV_URL = "https://codewinxitsolution.com";

export function Footer({ locale }: { locale: Locale }) {
  const nav = [
    ["/services", ui.nav.services], ["/genetics", ui.nav.genetics], ["/pregnancy-timeline", ui.nav.timeline],
    ["/health-library", ui.nav.library], ["/doctors", ui.nav.doctors], ["/about", ui.nav.about], ["/gallery", ui.nav.gallery], ["/faq", ui.nav.faq], ["/contact", ui.nav.contact],
  ] as const;
  const legal = [["/privacy", ui.nav.privacy], ["/terms", ui.nav.terms]] as const;
  const year = num(new Date().getFullYear(), locale);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="border-b border-white/10 bg-rose">
        <div className="shell flex gap-4 py-6">
          <Icon name="shield" className="size-9 shrink-0" />
          <div>
            <p className="font-display text-xl font-semibold">{t(ui.notice.title, locale)}</p>
            <p className="mt-1 max-w-4xl text-sm text-white/90">{t(ui.notice.body, locale)}</p>
            {site.pcpndtRegNo && <p className="mt-1 text-sm font-bold">{t(ui.labels.pcpndtReg, locale)}: {site.pcpndtRegNo}</p>}
          </div>
        </div>
      </div>

      <Helix className="pointer-events-none absolute -right-10 top-24 hidden h-[34rem] text-white opacity-[0.06] lg:block" />

      <div className="shell relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-4">
            <AnimatedLogo className="size-20 shrink-0" label={t(site.name, locale)} />
            <div>
              <p className="font-display text-2xl font-semibold leading-tight">{t(site.name, locale)}</p>
              <p className="mt-1 text-[#ff8fb8]">{t(site.tagline, locale)}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-white/70">{t(footer.about, locale)}</p>
          <ul aria-label={t(ui.follow, locale)} className="mt-6 flex gap-3">
            {site.social.map((s) => (
              <li key={s.name}>
                <a className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:-translate-y-1 hover:bg-white hover:text-ink" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <SocialIcon name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t(ui.labels.quickLinks, locale)}>
          <p className="font-bold text-[#ff8fb8]">{t(ui.labels.quickLinks, locale)}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {nav.map(([path, label]) => <li key={path}><Link className="hover:text-white hover:underline" href={localePath(locale, path)}>{t(label, locale)}</Link></li>)}
          </ul>
        </nav>

        <div>
          <p className="font-bold text-[#ff8fb8]">{t(ui.nav.services, locale)}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {categories.map((c) => <li key={c.id}><Link className="hover:text-white hover:underline" href={`${localePath(locale, "/services")}#${c.id}`}>{t(c.title, locale)}</Link></li>)}
          </ul>
          <p className="mt-8 font-bold text-[#ff8fb8]">{t(footer.legal, locale)}</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            {legal.map(([path, label]) => <li key={path}><Link className="hover:text-white hover:underline" href={localePath(locale, path)}>{t(label, locale)}</Link></li>)}
          </ul>
        </div>

        <div>
          <p className="font-bold text-[#ff8fb8]">{t(footer.visit, locale)}</p>
          <address className="mt-4 space-y-3 text-sm not-italic text-white/80">
            <p className="flex gap-3"><Icon name="pin" className="size-5 shrink-0 text-[#ff8fb8]" />{t(site.address, locale)}</p>
            <div className="flex gap-3"><Icon name="phone" className="size-5 shrink-0 text-[#ff8fb8]" />
              <ul>{site.phones.map((p) => <li key={p.tel}><a className="hover:underline" href={`tel:${p.tel}`}>{num(p.display, locale)}</a></li>)}</ul>
            </div>
            <p className="flex gap-3"><Icon name="mail" className="size-5 shrink-0 text-[#ff8fb8]" /><a className="break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="flex gap-3"><Icon name="clock" className="size-5 shrink-0 text-[#ff8fb8]" />{t(site.hours, locale)}</p>
          </address>
          <a className="btn btn-light mt-5" target="_blank" rel="noopener noreferrer" href={site.mapLink}><Icon name="pin" />{t(ui.actions.directions, locale)}</a>
        </div>
      </div>

      <div className="shell relative border-t border-white/10 py-6 text-xs leading-relaxed text-white/60">
        <p>{t(ui.disclaimer, locale)}</p>
        <p className="mt-2">
          {t(ui.aiNotice, locale)}{" "}
          {site.review.by && site.review.date
            ? fill(t(ui.reviewed, locale), { by: site.review.by, date: num(site.review.date, locale) })
            : t(ui.reviewPending, locale)}
        </p>
      </div>

      <div className="relative border-t border-white/10 bg-black/30">
        <div className="shell flex flex-col items-center justify-between gap-5 py-6 text-sm md:flex-row">
          <p className="text-white/70">© {year} {t(site.name, locale)}. {t(ui.rights, locale)}</p>
          <a href={DEV_URL} target="_blank" rel="noopener" aria-label={`${t(footer.designedBy, locale)} CodeWinX IT Solution. ${t(footer.devVisit, locale)}`} className="credit group relative inline-flex items-center gap-4 rounded-full p-[2px]">
            <span className="flex items-center gap-3 rounded-full bg-ink px-5 py-2.5">
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#ff8fb8] to-[#8f78b5] font-display text-sm font-bold text-ink">CX</span>
              <span className="text-left leading-tight">
                <span className="block text-[0.7rem] text-white/60">{t(footer.designedBy, locale)}</span>
                <span className="block font-bold tracking-wide">CodeWinX IT Solution</span>
                <span className="block text-[0.7rem] text-[#ff8fb8]">{t(footer.devTagline, locale)} · codewinxitsolution.com</span>
              </span>
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
            </span>
          </a>
          <a href="#main" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 hover:bg-white hover:text-ink">
            <Icon name="arrow" className="size-4 -rotate-90" />{t(footer.top, locale)}
          </a>
        </div>
      </div>
    </footer>
  );
}
