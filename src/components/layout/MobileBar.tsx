import Link from "next/link";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { localePath, t, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

export function MobileBar({ locale }: { locale: Locale }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1.6fr] gap-2 border-t border-ink/10 bg-white p-3 md:hidden">
      <a className="btn btn-ghost px-3" href={`tel:${site.phones[0].tel}`}><Icon name="phone" />{t(ui.actions.callShort, locale)}</a>
      <Link className="btn btn-primary px-3" href={`${localePath(locale, "/contact")}#appointment`}><Icon name="calendar" />{t(ui.actions.appointment, locale)}</Link>
    </div>
  );
}
