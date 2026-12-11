"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { locales, localeInfo, localePath, t, type L, type Locale } from "@/i18n/config";
import { AnimatedLogo } from "../ui/AnimatedLogo";
import { Icon } from "../ui/Icon";

const items = [
  { path: "", label: ui.nav.home },
  { path: "/about", label: ui.nav.about },
  { path: "/services", label: ui.nav.services },
  { path: "/doctors", label: ui.nav.doctors },
  { path: "/gallery", label: ui.nav.gallery },
  { path: "/pregnancy-timeline", label: ui.nav.timeline },
  { path: "/health-library", label: ui.nav.library },
  { path: "/contact", label: ui.nav.contact },
];

const brand: { top: L; bottom: L } = {
  top: { en: "Latur", mr: "लातूर", kn: "ಲಾತೂರ್" },
  bottom: { en: "Fetal Medicine Centre", mr: "फिटल मेडिसिन सेन्टर", kn: "ಫೀಟಲ್ ಮೆಡಿಸಿನ್ ಸೆಂಟರ್" },
};

/** Plain links: a full load keeps <html lang> and metadata correct for the new language. */
function LanguageSwitch({ locale, pathname }: { locale: Locale; pathname: string }) {
  const rest = pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "");
  return (
    <div role="group" aria-label={t(ui.switchLabel, locale)} className="flex rounded-full bg-lilac p-1 text-sm font-bold">
      {locales.map((l) => (
        <a key={l} href={localePath(l, rest)} lang={l} hrefLang={l} aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-2.5 py-1.5 sm:px-3 ${l === locale ? "bg-ink text-white" : "text-ink hover:bg-white"}`}>
          {localeInfo[l].label}
        </a>
      ))}
    </div>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string) => {
    const full = localePath(locale, path);
    return path ? pathname.startsWith(full) : pathname === full;
  };

  const links = items.map((item) => (
    <li key={item.path || "home"}>
      <Link href={localePath(locale, item.path)} onClick={() => setOpen(false)} aria-current={isActive(item.path) ? "page" : undefined}
        className={`nav-link relative block whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition ${isActive(item.path) ? "bg-gradient-to-r from-rose to-[#d81b60] text-white shadow-lg shadow-rose/30" : "text-ink hover:text-rose"}`}>
        {t(item.label, locale)}
      </Link>
    </li>
  ));

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${scrolled ? "border-ink/10 bg-white/85 shadow-[0_10px_30px_-18px_rgb(34_25_56/0.5)]" : "border-white/30 bg-white/65"}`}>
      <div className="shell flex min-h-20 items-center justify-between gap-3">
        <Link href={localePath(locale)} className="group flex min-w-0 items-center gap-2.5">
          <AnimatedLogo className="size-14 shrink-0 sm:size-16" priority sparkle />
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-base font-bold sm:text-lg">{t(brand.top, locale)}</span>
            <span className="block text-[0.7rem] font-semibold uppercase tracking-wide text-plum sm:text-xs">
              {t(brand.bottom, locale)}
            </span>
          </span>
        </Link>
        <nav aria-label={t(ui.menu, locale)} className="hidden xl:block">
          <ul className="flex items-center gap-1 rounded-full border border-ink/5 bg-white/50 p-1 shadow-inner">{links}</ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} pathname={pathname} />
          <button type="button" className="grid size-11 place-items-center rounded-full border border-ink/15 xl:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={t(open ? ui.close : ui.menu, locale)} onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t(ui.menu, locale)} className="max-h-[70vh] overflow-y-auto border-t border-ink/8 bg-white/95 backdrop-blur-xl xl:hidden">
          <ul className="shell grid gap-1 py-4 sm:grid-cols-2">{links}</ul>
        </nav>
      )}
    </header>
  );
}
