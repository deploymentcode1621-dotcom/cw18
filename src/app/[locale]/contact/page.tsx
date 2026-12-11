import { VisitPlanner } from "@/components/home/VisitPlanner";
import { QaList } from "@/components/ui/QaList";
import { doctorsExtra } from "@/content/sections";
import { contactExtra } from "@/content/sections";
import { AppointmentForm } from "@/components/contact/AppointmentForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { contactPage as page } from "@/content/pages";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { num, t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/contact", page.seo.title, page.seo.description);
}

function Tile({ icon, label, tone, children }: { icon: IconName; label: string; tone: string; children: ReactNode }) {
  return (
    <div className={`rounded-3xl p-6 ${tone}`}>
      <Icon name={icon} className="size-8" />
      <h2 className="mt-4 text-sm font-bold opacity-70">{label}</h2>
      <div className="mt-1 text-lg font-semibold">{children}</div>
    </div>
  );
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(page.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(page.intro, locale)} crumbs={[{ name: title, path: "/contact" }]} image="reception-desk" />
      <div className="shell py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile icon="phone" label={t(ui.labels.phone, locale)} tone="bg-ink text-white">
            <ul>{site.phones.map((p) => <li key={p.tel}><a className="hover:underline" href={`tel:${p.tel}`}>{num(p.display, locale)}</a></li>)}</ul>
          </Tile>
          <Tile icon="pin" label={t(ui.labels.address, locale)} tone="bg-blush">
            <address className="text-base not-italic">{t(site.address, locale)}</address>
          </Tile>
          <Tile icon="mail" label={t(ui.labels.email, locale)} tone="bg-lilac">
            <a className="break-all text-base hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
          </Tile>
          <Tile icon="clock" label={t(ui.labels.hours, locale)} tone="bg-mint">
            <p className="text-base">{t(site.hours, locale) || t(ui.labels.hoursUnknown, locale)}</p>
          </Tile>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div id="appointment"><AppointmentForm locale={locale} /></div>
          <div className="card flex min-h-96 flex-col overflow-hidden">
            <iframe title={t(page.map, locale)} src={site.mapEmbed} className="w-full grow border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn btn-primary m-4" target="_blank" rel="noopener noreferrer" href={site.mapLink}><Icon name="pin" />{t(ui.actions.directions, locale)}</a>
          </div>
        </div>
        <p className="mt-8 rounded-2xl border-l-4 border-rose bg-white p-5 text-sm font-semibold">{t(ui.emergency, locale)}</p>
      </div>
      <VisitPlanner locale={locale} />
      <section className="shell grid gap-8 pb-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h2">{t(contactExtra.faqTitle, locale)}</h2>
        <QaList locale={locale} items={doctorsExtra.questions} />
      </section>
    </>
  );
}
