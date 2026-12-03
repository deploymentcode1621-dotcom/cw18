"use client";

import { useEffect, useState } from "react";
import { findUs } from "@/content/sections";
import { site } from "@/content/site";
import { fill, t, type Locale } from "@/i18n/config";

const OPEN_DAYS = [1, 2, 3, 4, 5, 6];
const OPEN_MIN = 600;
const CLOSE_MIN = 1080;

const text = {
  open: { en: "Open now · until {time}", mr: "आता सुरू · {time} पर्यंत", kn: "ಈಗ ತೆರೆದಿದೆ · {time} ವರೆಗೆ" },
  closed: { en: "Closed now · opens {day}", mr: "आता बंद · {day} रोजी सुरू", kn: "ಈಗ ಮುಚ್ಚಿದೆ · {day} ತೆರೆಯುತ್ತದೆ" },
  times: { en: "10:00 AM", mr: "सकाळी १०:००", kn: "ಬೆಳಿಗ್ಗೆ ೧೦:೦೦" },
  close: { en: "6:00 PM", mr: "सायं. ६:००", kn: "ಸಂಜೆ ೬:೦೦" },
  today: { en: "today at 10:00 AM", mr: "आज सकाळी १०:०० ला", kn: "ಇಂದು ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ಕ್ಕೆ" },
  next: { en: "{day} at 10:00 AM", mr: "{day} सकाळी १०:०० ला", kn: "{day} ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ಕ್ಕೆ" },
};

/** Current day (0 = Monday) and open state in India time. */
export function useOpenStatus() {
  const [state, setState] = useState<{ open: boolean; day: number; todayOpensLater: boolean } | null>(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
      const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      const minutes = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
      const open = OPEN_DAYS.includes(wd) && minutes >= OPEN_MIN && minutes < CLOSE_MIN;
      setState({ open, day: (wd + 6) % 7, todayOpensLater: OPEN_DAYS.includes(wd) && minutes < OPEN_MIN });
    };
    read();
    const id = window.setInterval(read, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

export function LiveStatus({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  const status = useOpenStatus();
  let label = t(site.hours, locale);
  if (status) {
    if (status.open) label = fill(t(text.open, locale), { time: t(text.close, locale) });
    else {
      let nextDay = (status.day + 1) % 7;
      if (nextDay === 6) nextDay = 0; // Sunday closed: next opening is Monday
      const when = status.todayOpensLater ? t(text.today, locale) : fill(t(text.next, locale), { day: t(findUs.days[status.todayOpensLater ? status.day : nextDay], locale) });
      label = fill(t(text.closed, locale), { day: when });
    }
  }
  const colour = !status ? "bg-white/50" : status.open ? "bg-[#3ddc97]" : "bg-[#f5b84a]";
  return (
    <p role="status" className={`inline-flex w-fit items-center gap-3 rounded-full border py-1.5 pl-4 pr-5 text-sm font-bold ${tone === "dark" ? "border-white/15 bg-white/10 text-white" : "border-ink/10 bg-white text-ink"}`}>
      <span className="relative flex size-3 shrink-0">
        {status?.open && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#3ddc97]" />}
        <span className={`relative size-3 rounded-full ${colour}`} />
      </span>
      {label}
    </p>
  );
}

/** Weekly timetable with today's row highlighted once the page is live in the browser. */
export function HoursTable({ locale }: { locale: Locale }) {
  const status = useOpenStatus();
  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">{t(findUs.hoursTitle, locale)}</caption>
      <tbody>
        {findUs.days.map((d, i) => {
          const closed = i === 6;
          const today = status?.day === i;
          return (
            <tr key={d.en} className={`border-b border-ink/8 last:border-0 ${today ? "bg-blush font-bold" : ""}`}>
              <th scope="row" className="px-3 py-2.5 font-semibold">
                {t(d, locale)}
                {today && <span className="ml-2 rounded-full bg-rose px-2 py-0.5 text-[0.65rem] text-white">{t(findUs.today, locale)}</span>}
              </th>
              <td className={`px-3 py-2.5 text-right ${closed ? "text-ink/50" : ""}`}>{closed ? t(findUs.closed, locale) : t(findUs.hoursRange, locale)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
