"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { locales, localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

const items = [
  { path: "", label: ui.nav.home },
  { path: "/services", label: ui.nav.services },
  { path: "/pregnancy-timeline", label: ui.nav.timeline },
  { path: "/doctors", label: ui.nav.doctors },
  { path: "/about", label: ui.nav.about },
  { path: "/faq", label: ui.nav.faq },
  { path: "/contact", label: ui.nav.contact },
];

/** Plain links: a full load keeps <html lang> and metadata correct for the new language. */
function LanguageSwitch({ locale, pathname }: { locale: Locale; pathname: string }) {
  const rest = pathname.replace(/^\/(en|mr)(?=\/|$)/, "");
  return (
    <div role="group" aria-label={t(ui.switchLabel, locale)} className="flex rounded-full bg-lilac p-1 text-sm font-bold">
      {locales.map((l) => (
        <a key={l} href={localePath(l, rest)} lang={l} hrefLang={l} aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-3 py-1.5 ${l === locale ? "bg-ink text-white" : "text-ink hover:bg-white"}`}>
          {l === "en" ? "EN" : "मराठी"}
        </a>
      ))}
    </div>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);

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
        className={`block whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold transition ${isActive(item.path) ? "bg-blush text-rose" : "hover:bg-lilac"}`}>
        {t(item.label, locale)}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-white/95 backdrop-blur">
      <div className="shell flex min-h-20 items-center justify-between gap-3">
        <Link href={localePath(locale)} className="flex min-w-0 items-center gap-2.5">
          <Image src="/images/logo.png" alt="" width={56} height={56} priority className="size-12 shrink-0 sm:size-14" />
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-base font-bold sm:text-lg">{locale === "en" ? "Latur" : "लातूर"}</span>
            <span className="block text-[0.7rem] font-semibold uppercase tracking-wide text-plum sm:text-xs">
              {locale === "en" ? "Fetal Medicine Centre" : "फिटल मेडिसिन सेन्टर"}
            </span>
          </span>
        </Link>
        <nav aria-label={t(ui.menu, locale)} className="hidden xl:block">
          <ul className="flex items-center">{links}</ul>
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
        <nav id="mobile-menu" aria-label={t(ui.menu, locale)} className="max-h-[70vh] overflow-y-auto border-t border-ink/8 bg-white xl:hidden">
          <ul className="shell grid gap-1 py-4 sm:grid-cols-2">{links}</ul>
        </nav>
      )}
    </header>
  );
}
