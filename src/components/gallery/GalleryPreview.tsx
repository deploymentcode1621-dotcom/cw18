import Image from "next/image";
import Link from "next/link";
import { galleryText as text, homeGalleryIds, photo, photoSrc } from "@/content/gallery";
import { localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

/** Home page bento of centre photos, linking to the full gallery. */
export function GalleryPreview({ locale }: { locale: Locale }) {
  return (
    <section className="bg-white py-20">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="h2">{t(text.homeTitle, locale)}</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(text.homeBody, locale)}</p>
          </div>
          <Link className="btn btn-ghost" href={localePath(locale, "/gallery")}>{t(text.viewAll, locale)}<Icon name="arrow" /></Link>
        </div>
        <ul className="mt-10 grid auto-rows-[13rem] grid-cols-2 gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
          {homeGalleryIds.map((id, i) => {
            const p = photo(id);
            return (
              <li key={id} className={`reveal ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                <Link href={localePath(locale, "/gallery")} className="group relative block size-full overflow-hidden rounded-3xl bg-lilac">
                  <Image src={photoSrc(id)} alt={t(p.caption, locale)} fill sizes={i === 0 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 320px, 50vw"} className="object-cover transition duration-700 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
                  <span className="absolute bottom-0 left-0 p-4 font-display text-base font-semibold text-white sm:p-5 sm:text-lg">{t(p.caption, locale)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
