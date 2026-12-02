import { doctors } from "@/content/doctors";
import { doctorsPage } from "@/content/pages";
import { ui } from "@/content/ui";
import { num, t, type L, type Locale } from "@/i18n/config";
import { DoctorPhoto } from "../ui/DoctorPhoto";

function Bullets({ locale, items }: { locale: Locale; items: L[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => <li key={item.en} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-rose" />{t(item, locale)}</li>)}
    </ul>
  );
}

export function DoctorCards({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const Name = detailed ? "h2" : "h3";
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {doctors.map((d, i) => (
        <article key={d.id} id={d.id} className="card reveal overflow-hidden">
          <div className={`flex items-center gap-5 p-6 sm:p-8 ${i % 2 ? "bg-mint" : "bg-blush"}`}>
            <DoctorPhoto src={d.photo} alt={t(d.name, locale)} initials={d.initials} className="size-24 shrink-0 rounded-full border-4 border-white sm:size-32" />
            <div>
              <Name className="text-2xl font-semibold sm:text-3xl">{t(d.name, locale)}</Name>
              <p className="mt-1 font-bold text-plum">{t(d.role, locale)}</p>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-semibold">{d.qualifications}</p>
            <dl className="mt-3 flex flex-wrap gap-2 text-sm">
              {d.fmfId && <div className="flex gap-1.5 rounded-full bg-lilac px-4 py-2"><dt>{t(ui.labels.fmfId, locale)}:</dt><dd className="font-bold">{num(d.fmfId, locale)}</dd></div>}
              {d.registrationNo && <div className="flex gap-1.5 rounded-full bg-lilac px-4 py-2"><dt>{t(ui.labels.regNo, locale)}:</dt><dd className="font-bold">{d.registrationNo}</dd></div>}
            </dl>
            {detailed && <p className="mt-6 text-sm font-bold text-ink/60">{t(doctorsPage.focus, locale)}</p>}
            <Bullets locale={locale} items={d.focus} />
            {detailed && (
              <>
                <p className="mt-6 text-sm font-bold text-ink/60">{t(doctorsPage.education, locale)}</p>
                <Bullets locale={locale} items={d.education} />
                {d.certificates.length > 0 && (
                  <>
                    <p className="mt-6 text-sm font-bold text-ink/60">{t(doctorsPage.certificates, locale)}</p>
                    <Bullets locale={locale} items={d.certificates} />
                  </>
                )}
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
