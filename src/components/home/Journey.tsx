import { home } from "@/content/pages";
import { ui } from "@/content/ui";
import { num, t, type Locale } from "@/i18n/config";

export function Journey({ locale }: { locale: Locale }) {
  return (
    <section className="bg-mint py-20">
      <div className="shell">
        <h2 className="h2">{t(home.journey.title, locale)}</h2>
        <ol className="mt-12 grid gap-0 lg:grid-cols-5">
          {home.journey.steps.map((step, i) => (
            <li key={step.title.en} className="reveal relative border-l-2 border-teal/30 pb-9 pl-8 last:border-transparent lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-9 lg:last:border-teal/30">
              <span className="absolute -left-[1.2rem] -top-1 grid size-10 place-items-center rounded-full bg-teal font-display text-lg font-bold text-white lg:-top-5 lg:left-0">{num(i + 1, locale)}</span>
              <h3 className="text-xl font-semibold">{t(step.title, locale)}</h3>
              <p className="mt-2 text-sm text-ink/75">{t(step.body, locale)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 rounded-2xl border-l-4 border-rose bg-white p-5 text-sm font-semibold">{t(ui.emergency, locale)}</p>
      </div>
    </section>
  );
}
