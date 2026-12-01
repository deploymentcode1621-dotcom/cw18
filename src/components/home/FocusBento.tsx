import Link from "next/link";
import { home } from "@/content/pages";
import { localePath, t, type Locale } from "@/i18n/config";
import { Helix } from "../ui/Helix";
import { Icon, type IconName } from "../ui/Icon";

const style: Record<string, { box: string; icon: IconName }> = {
  medicine: { box: "bg-ink text-white sm:col-span-2 lg:col-span-3 lg:row-span-2", icon: "heart" },
  ultrasound: { box: "bg-mint lg:col-span-3", icon: "scan" },
  procedures: { box: "bg-lilac lg:col-span-3", icon: "needle" },
  genetics: { box: "bg-blush lg:col-span-3", icon: "dna" },
  highrisk: { box: "bg-rose text-white lg:col-span-3", icon: "shield" },
};

export function FocusBento({ locale }: { locale: Locale }) {
  return (
    <section className="shell py-20">
      <h2 className="h2">{t(home.focus.title, locale)}</h2>
      <p className="mt-3 max-w-2xl text-lg text-ink/70">{t(home.focus.body, locale)}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-9">
        {home.focus.items.map((item) => {
          const s = style[item.id];
          const [path, hash] = item.href.split("#");
          return (
            <li key={item.id} className={`reveal relative overflow-hidden rounded-3xl ${s.box}`}>
              {item.id === "medicine" && <Helix className="pointer-events-none absolute -right-2 top-0 h-full text-white opacity-60" />}
              <Link href={`${localePath(locale, path)}${hash ? `#${hash}` : ""}`} className="group relative flex h-full min-h-52 flex-col justify-between gap-8 p-7">
                <Icon name={s.icon} className="size-10" />
                <span className={item.id === "medicine" ? "max-w-[75%]" : ""}>
                  <span className={`block font-display font-semibold ${item.id === "medicine" ? "text-3xl lg:text-4xl" : "text-2xl"}`}>{t(item.title, locale)}</span>
                  <span className="mt-2 block opacity-80">{t(item.body, locale)}</span>
                  <Icon name="arrow" className="mt-4 size-6 transition group-hover:translate-x-2" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
