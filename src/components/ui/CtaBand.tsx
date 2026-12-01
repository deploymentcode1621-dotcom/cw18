import Link from "next/link";
import { home } from "@/content/pages";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { Icon } from "./Icon";

export function CtaBand({ locale }: { locale: Locale }) {
  return (
    <section className="shell py-16">
      <div className="reveal relative overflow-hidden rounded-[2rem] bg-plum px-6 py-12 text-white sm:px-12">
        <div aria-hidden="true" className="absolute -right-20 -top-24 size-80 rounded-full border-[3rem] border-white/10" />
        <h2 className="h2 relative">{t(home.cta.title, locale)}</h2>
        <p className="relative mt-3 max-w-xl text-lg text-white/85">{t(home.cta.body, locale)}</p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <a className="btn btn-light" href={`tel:${site.phones[0].tel}`}><Icon name="phone" />{num(site.phones[0].display, locale)}</a>
          <Link className="btn border border-white/40 hover:bg-white/10" href={`${localePath(locale, "/contact")}#appointment`}>{t(ui.actions.appointment, locale)}<Icon name="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
