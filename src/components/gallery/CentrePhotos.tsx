import Image from "next/image";
import Link from "next/link";
import { galleryText as text, photo, photoSrc } from "@/content/gallery";
import { localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const ids = ["reception-wide", "ultrasound-room", "counselling-lounge", "waiting-area", "corridor-long"];

/** About page: a short photo story of the centre's rooms. */
export function CentrePhotos({ locale }: { locale: Locale }) {
  return (
    <section className="bg-white py-20">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="h2">{t(text.aboutTitle, locale)}</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(text.aboutBody, locale)}</p>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, "/gallery")}>{t(text.viewAll, locale)}<Icon name="arrow" /></Link>
        </div>
        <ul className="mt-10 grid auto-rows-[12rem] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[14rem]">
          {ids.map((id, i) => {
            const p = photo(id);
            return (
              <li key={id} className={`reveal group relative overflow-hidden rounded-3xl bg-lilac ${i === 0 ? "col-span-2 md:row-span-2" : ""}`}>
                <Image src={photoSrc(id)} alt={t(p.caption, locale)} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition duration-700 group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span className="absolute bottom-0 left-0 p-4 text-sm font-bold text-white sm:text-base">{t(p.caption, locale)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
