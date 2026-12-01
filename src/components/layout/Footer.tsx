import Link from "next/link";
import { categories } from "@/content/services";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

export function Footer({ locale }: { locale: Locale }) {
  const nav = [
    ["/services", ui.nav.services], ["/pregnancy-timeline", ui.nav.timeline], ["/doctors", ui.nav.doctors],
    ["/about", ui.nav.about], ["/faq", ui.nav.faq], ["/contact", ui.nav.contact], ["/privacy", ui.nav.privacy],
  ] as const;
  return (
    <footer className="bg-ink pb-24 text-white md:pb-0">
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
      <div className="shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <p className="font-display text-2xl font-semibold">{t(site.name, locale)}</p>
          <p className="mt-2 text-white/70">{t(site.tagline, locale)}</p>
        </div>
        <nav aria-label={t(ui.labels.quickLinks, locale)}>
          <p className="font-bold text-blush">{t(ui.labels.quickLinks, locale)}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {nav.map(([path, label]) => <li key={path}><Link className="hover:text-white hover:underline" href={localePath(locale, path)}>{t(label, locale)}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-bold text-blush">{t(ui.nav.services, locale)}</p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {categories.map((c) => <li key={c.id}><Link className="hover:text-white hover:underline" href={`${localePath(locale, "/services")}#${c.id}`}>{t(c.title, locale)}</Link></li>)}
          </ul>
        </div>
        <address className="space-y-3 text-sm not-italic text-white/80">
          <p className="flex gap-3"><Icon name="pin" className="size-5 shrink-0" />{t(site.address, locale)}</p>
          <div className="flex gap-3"><Icon name="phone" className="size-5 shrink-0" />
            <ul>{site.phones.map((p) => <li key={p.tel}><a className="hover:underline" href={`tel:${p.tel}`}>{num(p.display, locale)}</a></li>)}</ul>
          </div>
          <p className="flex gap-3"><Icon name="mail" className="size-5 shrink-0" /><a className="break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
        </address>
      </div>
      <div className="shell border-t border-white/10 py-6 text-xs leading-relaxed text-white/60">
        <p>{t(ui.disclaimer, locale)}</p>
        <p className="mt-2">© {num(new Date().getFullYear(), locale)} {t(site.name, locale)}. {t(ui.rights, locale)}</p>
      </div>
    </footer>
  );
}
