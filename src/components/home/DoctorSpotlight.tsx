import Link from "next/link";
import { doctors } from "@/content/doctors";
import { spotlight } from "@/content/sections";
import { ui } from "@/content/ui";
import { localePath, num, t, type Locale } from "@/i18n/config";
import { DoctorPhoto } from "../ui/DoctorPhoto";
import { Icon } from "../ui/Icon";

/** Large alternating profiles with a photo slot. Without a photo file the monogram shows. */
export function DoctorSpotlight({ locale, linkToProfiles = true }: { locale: Locale; linkToProfiles?: boolean }) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white">
      <div aria-hidden="true" className="absolute -left-32 top-0 size-[28rem] rounded-full bg-rose/30 blur-[120px]" />
      <div aria-hidden="true" className="absolute -right-32 bottom-0 size-[28rem] rounded-full bg-orchid/30 blur-[120px]" />
      <div className="shell relative">
        <h2 className="h2">{t(spotlight.title, locale)}</h2>
        <p className="mt-3 max-w-2xl text-lg text-white/75">{t(spotlight.body, locale)}</p>
        <div className="mt-12 space-y-10">
          {doctors.map((d, i) => (
            <article key={d.id} id={d.id} className={`reveal grid overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] backdrop-blur lg:grid-cols-[0.8fr_1.2fr] ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
              <div className="relative min-h-80 lg:[direction:ltr]">
                <DoctorPhoto src={d.photo} alt={t(d.name, locale)} initials={d.initials} mono="text-8xl" className="absolute inset-0" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-bold text-white backdrop-blur">
                  {t(i === 0 ? spotlight.before : spotlight.after, locale)}
                </span>
              </div>
              <div className="p-6 sm:p-10 lg:[direction:ltr]">
                <h3 className="text-3xl font-semibold sm:text-4xl">{t(d.name, locale)}</h3>
                <p className="mt-2 text-lg font-bold text-[#ff8fb8]">{t(d.role, locale)}</p>
                <p className="mt-1 text-white/70">{d.qualifications}</p>
                <p className="mt-5 max-w-xl text-white/85">{t(d.bio, locale)}</p>
                <div className="mt-6 flex flex-wrap gap-2 text-sm">
                  {d.fmfId && <span className="rounded-full bg-white/10 px-4 py-2">{t(ui.labels.fmfId, locale)}: <b>{num(d.fmfId, locale)}</b></span>}
                  {d.registrationNo && <span className="rounded-full bg-white/10 px-4 py-2">{t(ui.labels.regNo, locale)}: <b>{d.registrationNo}</b></span>}
                </div>
                <p className="mt-6 text-sm font-bold text-white/60">{t(spotlight.areas, locale)}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {d.focus.map((f) => <li key={f.en} className="rounded-full border border-white/20 px-4 py-2 text-sm">{t(f, locale)}</li>)}
                </ul>
                <p className="mt-6 text-sm font-bold text-white/60">{t(spotlight.training, locale)}</p>
                <ul className="mt-3 space-y-2 text-sm text-white/80">
                  {[...d.education, ...d.certificates].map((e) => <li key={e.en} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff8fb8]" />{t(e, locale)}</li>)}
                </ul>
                {d.publications.length > 0 && (
                  <>
                    <p className="mt-6 text-sm font-bold text-white/60">{t(spotlight.publications, locale)}</p>
                    <ul className="mt-3 space-y-2 text-sm italic text-white/80">
                      {d.publications.map((x) => <li key={x.en} className="flex gap-3"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-[#ff8fb8]" />{t(x, locale)}</li>)}
                    </ul>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
        {linkToProfiles && (
          <Link className="btn mt-10 border border-white/30 text-white hover:bg-white/10" href={localePath(locale, "/doctors")}>
            {t(spotlight.full, locale)}<Icon name="arrow" />
          </Link>
        )}
      </div>
    </section>
  );
}
