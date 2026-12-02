import { floating } from "@/content/sections";
import { site } from "@/content/site";
import { t, type Locale } from "@/i18n/config";

/** WhatsApp number: site.whatsapp if set, otherwise the first mobile number of the centre. */
export const whatsappNumber = () => (site.whatsapp || site.phones[0].tel).replace(/\D/g, "");

export const whatsappUrl = (locale: Locale) =>
  `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(t(floating.message, locale))}`;
