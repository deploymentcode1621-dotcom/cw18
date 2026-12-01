import Image from "next/image";
import { doctors } from "@/content/doctors";
import { doctorsPage } from "@/content/pages";
import { ui } from "@/content/ui";
import { num, t, type Locale } from "@/i18n/config";

export function DoctorCards({ locale, detailed = false }: { locale: Locale; detailed?: boolean }) {
  const Name = detailed ? "h2" : "h3";
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {doctors.map((d, i) => (
        <article key={d.id} id={d.id} className="card reveal overflow-hidden">
          <div className={`flex items-center gap-5 p-6 sm:p-8 ${i % 2 ? "bg-mint" : "bg-blush"}`}>
            {d.photo ? (
              <Image src={d.photo} alt={t(d.name, locale)} width={112} height={112} className="size-24 shrink-0 rounded-full object-cover sm:size-28" />
            ) : (
              <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-full bg-white font-display text-2xl font-bold text-plum sm:size-28 sm:text-3xl">{d.initials}</span>
            )}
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
            <ul className="mt-4 space-y-2">
              {d.focus.map((f) => <li key={f.en} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-rose" />{t(f, locale)}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
