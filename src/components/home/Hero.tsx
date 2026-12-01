import Link from "next/link";
import { home } from "@/content/pages";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { Helix } from "../ui/Helix";
import { Icon } from "../ui/Icon";
import { WeekExplorer } from "./WeekExplorer";

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative isolate overflow-hidden bg-lilac">
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[38rem] rounded-full bg-blush" />
      <div aria-hidden="true" className="absolute -bottom-64 -left-40 -z-10 size-[34rem] rounded-full bg-mint" />
      <Helix className="helix pointer-events-none absolute left-[48%] top-4 -z-10 hidden h-[40rem] text-plum opacity-20 lg:block" />
      <div className="shell grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:py-24">
        <div className="rise">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-plum">{t(home.hero.eyebrow, locale)}</p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            {t(home.hero.titleStart, locale)}{" "}
            <span className="block text-rose">{t(home.hero.titleAccent, locale)}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/75">{t(home.hero.body, locale)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href={`${localePath(locale, "/contact")}#appointment`}><Icon name="calendar" />{t(ui.actions.appointment, locale)}</Link>
            <a className="btn btn-ghost" href={`tel:${site.phones[0].tel}`}><Icon name="phone" />{num(site.phones[0].display, locale)}</a>
          </div>
          <p className="mt-8 flex max-w-md gap-3 text-sm text-ink/70"><Icon name="pin" className="size-5 shrink-0 text-rose" />{t(site.address, locale)}</p>
        </div>
        <WeekExplorer locale={locale} />
      </div>
    </section>
  );
}
