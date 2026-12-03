import { WeekExplorer } from "@/components/home/WeekExplorer";
import { TimelineChart } from "@/components/timeline/TimelineChart";
import { TimelineHero } from "@/components/timeline/TimelineHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { timelinePage as page } from "@/content/pages";
import { ui } from "@/content/ui";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

const path = "/pregnancy-timeline";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), path, page.seo.title, page.seo.description);
}

export default async function TimelinePage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  return (
    <>
      <TimelineHero locale={locale} />
      <div className="shell space-y-12 py-12">
        <section id="chart" className="scroll-mt-28">
          <h2 className="mb-6 text-3xl font-semibold">{t(page.chart, locale)}</h2>
          <TimelineChart locale={locale} />
        </section>
        <div className="mx-auto max-w-3xl"><WeekExplorer locale={locale} /></div>
        <p className="rounded-2xl border-l-4 border-rose bg-white p-5 text-sm font-semibold">{t(ui.emergency, locale)}</p>
      </div>
      <CtaBand locale={locale} />
    </>
  );
}