import Link from "next/link";
import { notFoundPage } from "@/content/pages";
import { ui } from "@/content/ui";
import { locales, localePath } from "@/i18n/config";

/** not-found receives no params, so it shows both languages. */
export default function NotFound() {
  return (
    <div className="shell grid min-h-[60vh] place-content-center gap-8 py-20 text-center">
      <p className="font-display text-8xl font-bold text-rose">404</p>
      {locales.map((l) => (
        <div key={l} lang={l}>
          <h1 className="mb-4 text-3xl font-semibold">{notFoundPage.title[l]}</h1>
          <Link className="btn btn-ghost" href={localePath(l)}>{ui.actions.home[l]}</Link>
        </div>
      ))}
    </div>
  );
}
