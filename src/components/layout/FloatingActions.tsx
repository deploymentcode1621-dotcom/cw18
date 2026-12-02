"use client";

import { usePathname } from "next/navigation";
import { floating } from "@/content/sections";
import { site } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { whatsappUrl } from "@/lib/contact";
import { Icon } from "../ui/Icon";
import { WhatsAppIcon } from "../ui/Brand";

/** Round WhatsApp, call and map buttons fixed to the right edge. */
export function FloatingActions({ locale }: { locale: Locale }) {
  // Educational pages carry no contact prompts (NMC guidelines, clause 5.1).
  if (usePathname()?.includes("/health-library")) return null;
  const base = "group relative grid size-12 place-items-center rounded-full text-white sm:size-14 shadow-[0_10px_28px_-6px_rgb(0_0_0/0.45)] transition hover:scale-110 focus-visible:scale-110";
  const tip = "pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 max-md:hidden";
  return (
    <div role="group" aria-label={t(floating.group, locale)} className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:right-6">
      <a href={site.mapLink} target="_blank" rel="noopener noreferrer" aria-label={t(floating.map, locale)} className={`${base} bg-teal`}>
        <Icon name="pin" className="size-7" />
        <span className={tip}>{t(floating.map, locale)}</span>
      </a>
      <a href={`tel:${site.phones[0].tel}`} aria-label={t(floating.call, locale)} className={`${base} bg-rose`}>
        <span aria-hidden="true" className="fab-ping absolute inset-0 rounded-full bg-rose" />
        <Icon name="phone" className="relative size-7" />
        <span className={tip}>{t(floating.call, locale)}</span>
      </a>
      <a href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer" aria-label={t(floating.whatsapp, locale)} className={`${base} bg-[#25D366]`}>
        <span aria-hidden="true" className="fab-ping absolute inset-0 rounded-full bg-[#25D366]" />
        <WhatsAppIcon className="relative size-8" />
        <span className={tip}>{t(floating.whatsapp, locale)}</span>
      </a>
    </div>
  );
}
