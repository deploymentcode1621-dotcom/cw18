"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, galleryCategories, galleryText as text, photoSrc, type GalleryCategory, type GalleryPhoto } from "@/content/gallery";
import { fill, num, t, type Locale } from "@/i18n/config";

/** Filterable masonry grid with a keyboard- and swipe-friendly lightbox. */
export function PhotoGallery({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);
  const photos = filter === "all" ? gallery : gallery.filter((p) => p.category === filter);
  const count = (id: GalleryCategory | "all") => (id === "all" ? gallery.length : gallery.filter((p) => p.category === id).length);

  return (
    <>
      <div role="group" aria-label={t(text.filter, locale)} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {[{ id: "all" as const, title: text.all }, ...galleryCategories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${filter === c.id ? "bg-gradient-to-r from-rose to-[#d81b60] text-white shadow-lg shadow-rose/30" : "border border-ink/15 bg-white text-ink hover:border-ink"}`}
          >
            {t(c.title, locale)} <span className="opacity-70">· {num(count(c.id), locale)}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-flow-dense auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-3 lg:auto-rows-[14rem] lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.id} className={`gal-item row-span-2 ${p.width > p.height ? "col-span-2" : ""}`} style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={fill(t(text.open, locale), { caption: t(p.caption, locale) })}
              className="group relative block size-full overflow-hidden rounded-3xl bg-lilac focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-rose"
            >
              <Image
                src={photoSrc(p.id)}
                alt={t(p.caption, locale)}
                fill
                sizes={p.width > p.height ? "(min-width: 1024px) 640px, (min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 320px, (min-width: 768px) 33vw, 50vw"}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 [@media(hover:none)]:opacity-100 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 sm:p-5 text-left text-white opacity-0 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span className="block text-xs font-bold uppercase tracking-wide text-[#ff8fb8]">{t(galleryCategories.find((c) => c.id === p.category)!.title, locale)}</span>
                <span className="mt-1 block font-display text-base font-semibold sm:text-lg">{t(p.caption, locale)}</span>
              </span>
              <span aria-hidden="true" className="absolute right-4 top-4 grid size-10 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {index !== null && <Lightbox locale={locale} photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />}
    </>
  );
}

function Lightbox({ locale, photos, index, onChange, onClose }: { locale: Locale; photos: GalleryPhoto[]; index: number; onChange: (i: number) => void; onClose: () => void }) {
  const p = photos[index];
  const closeBtn = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const go = useCallback((step: number) => onChange((index + step + photos.length) % photos.length), [index, onChange, photos.length]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const arrow = "grid size-12 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t(p.caption, locale)}
      className="gal-fade fixed inset-0 z-[60] flex flex-col bg-[#150f26]/95 backdrop-blur-md"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between gap-4 p-4 text-white sm:p-6">
        <p className="text-sm font-bold text-white/70">{num(index + 1, locale)} / {num(photos.length, locale)}</p>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label={t(text.close, locale)} className={arrow}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div className="flex min-h-0 grow items-center justify-center gap-3 px-3 sm:gap-6 sm:px-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" onClick={() => go(-1)} aria-label={t(text.prev, locale)} className={`${arrow} hidden sm:grid`}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <figure key={p.id} className="gal-zoom flex h-full min-h-0 max-w-5xl flex-col items-center justify-center">
          <Image
            src={photoSrc(p.id)}
            alt={t(p.caption, locale)}
            width={p.width}
            height={p.height}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="max-h-[calc(100svh-11rem)] w-auto rounded-2xl object-contain shadow-2xl"
            priority
          />
          <figcaption className="mt-4 text-center font-display text-lg font-semibold text-white sm:text-xl">{t(p.caption, locale)}</figcaption>
        </figure>
        <button type="button" onClick={() => go(1)} aria-label={t(text.next, locale)} className={`${arrow} hidden sm:grid`}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="flex justify-center gap-3 p-4 sm:hidden">
        <button type="button" onClick={() => go(-1)} aria-label={t(text.prev, locale)} className={arrow}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t(text.next, locale)} className={arrow}>
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
