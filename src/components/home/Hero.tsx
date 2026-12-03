"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { home } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type L, type Locale } from "@/i18n/config";
import { Icon } from "../ui/Icon";

/* ------------------------------------------------------------------ */
/*  Video files. Put both in /public/videos (or change the paths here)  */
/* ------------------------------------------------------------------ */

const VIDEO_SRC = "/videos/hero-video.mp4";
const VIDEO_POSTER = "/videos/hero-poster.jpg";

/* ------------------------------------------------------------------ */
/*  Text that belongs only to this hero (English, Marathi and Kannada)       */
/* ------------------------------------------------------------------ */

const copy = {
  hours: { en: "Mon–Sat · 10:00 AM – 6:00 PM", mr: "सोम–शनि · सकाळी १०:०० ते सायं. ६:००", kn: "ಸೋಮ–ಶನಿ · ಬೆಳಿಗ್ಗೆ ೧೦:೦೦ ರಿಂದ ಸಂಜೆ ೬:೦೦" },
  open: { en: "Open now · until {time}", mr: "आता सुरू · {time} पर्यंत", kn: "ಈಗ ತೆರೆದಿದೆ · {time} ವರೆಗೆ" },
  closed: { en: "Closed now · opens {day} at {time}", mr: "आता बंद · {day} {time} ला सुरू", kn: "ಈಗ ಮುಚ್ಚಿದೆ · {day} {time}ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ" },
  today: { en: "today", mr: "आज", kn: "ಇಂದು" },
  days: [
    { en: "Sunday", mr: "रविवारी", kn: "ಭಾನುವಾರ" },
    { en: "Monday", mr: "सोमवारी", kn: "ಸೋಮವಾರ" },
    { en: "Tuesday", mr: "मंगळवारी", kn: "ಮಂಗಳವಾರ" },
    { en: "Wednesday", mr: "बुधवारी", kn: "ಬುಧವಾರ" },
    { en: "Thursday", mr: "गुरुवारी", kn: "ಗುರುವಾರ" },
    { en: "Friday", mr: "शुक्रवारी", kn: "ಶುಕ್ರವಾರ" },
    { en: "Saturday", mr: "शनिवारी", kn: "ಶನಿವಾರ" },
  ] as L[],
  am: { en: "AM", mr: "सकाळी", kn: "ಬೆಳಿಗ್ಗೆ" },
  noon: { en: "PM", mr: "दुपारी", kn: "ಮಧ್ಯಾಹ್ನ" },
  pm: { en: "PM", mr: "सायं.", kn: "ಸಂಜೆ" },
  illustration: { en: "Animated illustration, not a real scan", mr: "अ‍ॅनिमेटेड चित्रण, प्रत्यक्ष स्कॅन नाही", kn: "ಅನಿಮೇಟೆಡ್ ಚಿತ್ರಣ, ನಿಜವಾದ ಸ್ಕ್ಯಾನ್ ಅಲ್ಲ" },
  pause: { en: "Pause video", mr: "व्हिडिओ थांबवा", kn: "ವೀಡಿಯೊ ನಿಲ್ಲಿಸಿ" },
  play: { en: "Play video", mr: "व्हिडिओ सुरू करा", kn: "ವೀಡಿಯೊ ಪ್ಲೇ ಮಾಡಿ" },
  pledgeTitle: { en: "Every child is precious", mr: "प्रत्येक बालक अनमोल", kn: "ಪ್ರತಿ ಮಗುವೂ ಅಮೂಲ್ಯ" },
  pledgeBody: {
    en: "Sex determination is prohibited by law under the PC-PNDT Act, 1994, and is never done at this centre. Girl or boy, every life deserves a welcome.",
    mr: "गर्भलिंग निदान पीसीपीएनडीटी कायदा, १९९४ अन्वये कायद्याने प्रतिबंधित आहे व या केंद्रात ते कधीही केले जात नाही. मुलगी असो वा मुलगा, प्रत्येक जीव स्वागताला पात्र आहे.",
    kn: "ಗರ್ಭಲಿಂಗ ಪತ್ತೆಯನ್ನು ಪಿಸಿ-ಪಿಎನ್‌ಡಿಟಿ ಕಾಯ್ದೆ, ೧೯೯೪ ರ ಅಡಿಯಲ್ಲಿ ಕಾನೂನು ನಿಷೇಧಿಸಿದೆ ಮತ್ತು ಈ ಕೇಂದ್ರದಲ್ಲಿ ಅದನ್ನು ಎಂದಿಗೂ ಮಾಡುವುದಿಲ್ಲ. ಹೆಣ್ಣಾಗಲಿ ಗಂಡಾಗಲಿ, ಪ್ರತಿ ಜೀವವೂ ಸ್ವಾಗತಕ್ಕೆ ಅರ್ಹ.",
  },
};

/* ------------------------------------------------------------------ */
/*  Centre timings. Keep in step with `openingHours` in site.ts         */
/* ------------------------------------------------------------------ */

const OPEN_DAYS = [1, 2, 3, 4, 5, 6]; // Monday to Saturday
const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 18 * 60;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Status = { open: boolean; today: boolean; day: number };

/** Reads the clock in India, so visitors abroad also see the centre's local state. */
function readStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "0";
  const weekday = WEEKDAYS.indexOf(get("weekday"));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const workday = OPEN_DAYS.includes(weekday);

  if (workday && minutes >= OPEN_MIN && minutes < CLOSE_MIN) return { open: true, today: true, day: weekday };
  if (workday && minutes < OPEN_MIN) return { open: false, today: true, day: weekday };
  for (let i = 1; i <= 7; i++) {
    const day = (weekday + i) % 7;
    if (OPEN_DAYS.includes(day)) return { open: false, today: false, day };
  }
  return { open: false, today: false, day: 1 };
}

function useOpenStatus(): Status | null {
  const [status, setStatus] = useState<Status | null>(null); // null on the server: no mismatch
  useEffect(() => {
    const update = () => setStatus(readStatus());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

function clock(minutes: number, locale: Locale) {
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, "0");
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (locale === "en") return `${h12}:${m} ${h < 12 ? "AM" : "PM"}`;
  const period = h < 12 ? copy.am[locale] : h < 17 ? copy.noon[locale] : copy.pm[locale];
  return `${period} ${num(h12, locale)}:${num(m, locale)}`;
}

const css = `
.hx-in { animation: hx-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d, 0s); }
@keyframes hx-in { from { opacity: 0; transform: translateY(26px); filter: blur(6px); } }
.hx-shimmer { background-size: 220% 100%; animation: hx-shimmer 6s linear infinite; }
@keyframes hx-shimmer { to { background-position: -220% 0; } }
.hx-ping { animation: hx-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes hx-ping { 75%, 100% { transform: scale(2.6); opacity: 0; } }
.hx-marquee { animation: hx-slide 80s linear infinite; }
@keyframes hx-slide { to { transform: translateX(-50%); } }
.hx-paused, .hx-paused * { animation-play-state: paused !important; }
.hx-gold { background: linear-gradient(110deg, #f5d28a, #fff3d0 30%, #d9a441 55%, #fff3d0 80%, #f5d28a); background-size: 250% 100%; animation: hx-gold 7s linear infinite; }
@keyframes hx-gold { to { background-position: -250% 0; } }
.hx-gold-text { background-image: linear-gradient(110deg, #f5d28a, #fff3d0 30%, #d9a441 55%, #fff3d0 80%, #f5d28a); background-size: 250% 100%; animation: hx-gold 7s linear infinite; -webkit-background-clip: text; background-clip: text; color: transparent; }
.hx-halo { animation: hx-halo 3.2s ease-in-out infinite; }
@keyframes hx-halo { 50% { transform: scale(1.35); opacity: 0; } }
.hx-beat { transform-origin: center; animation: hx-beat 2.4s ease-in-out infinite; }
@keyframes hx-beat { 0%, 100% { transform: scale(1); } 12% { transform: scale(1.14); } 24% { transform: scale(1); } 36% { transform: scale(1.1); } }
`;

/* ------------------------------------------------------------------ */
/*  The hero                                                            */
/* ------------------------------------------------------------------ */

export function Hero({ locale }: { locale: Locale }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const status = useOpenStatus();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const animate = !paused && !reduced;

  // play / pause the background video (reduced motion shows only the still poster)
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (animate) el.play().catch(() => {});
    else el.pause();
  }, [animate]);

  const liveText = status
    ? status.open
      ? fill(t(copy.open, locale), { time: clock(CLOSE_MIN, locale) })
      : fill(t(copy.closed, locale), { day: status.today ? t(copy.today, locale) : t(copy.days[status.day], locale), time: clock(OPEN_MIN, locale) })
    : t(copy.hours, locale);

  return (
    <section className={`hx relative isolate overflow-hidden bg-[#150f26] text-white ${animate ? "" : "hx-paused"}`}>
      <style>{css}</style>

      {/* ---------- video background ----------
          Mirrored (scale-x-[-1]) so the mother sits on the right, looking toward the headline,
          and the text baked into the video falls under the dark panel on the left.
          Remove "scale-x-[-1]" and flip the two gradients below if you prefer the original direction. */}
      <video
        ref={video}
        className="absolute inset-0 -z-20 size-full scale-x-[-1] object-cover object-[65%_center]"
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        autoPlay={!reduced}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* readability: strong on the left (text), clear on the right (video), soft at the bottom */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#150f26]/70 lg:bg-[linear-gradient(90deg,#150f26_0%,rgb(21_15_38/0.92)_32%,rgb(21_15_38/0.45)_58%,rgb(21_15_38/0.05)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-[#150f26] to-transparent" />

      <div className="shell grid items-center gap-14 py-12 sm:py-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.08fr] lg:py-20">
        {/* ---------- words (unchanged) ---------- */}
        <div>
          <p className="hx-in inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur">
            {t(home.hero.eyebrow, locale)}
          </p>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            <span className="hx-in block" style={{ "--d": "0.1s" } as CSSProperties}>{t(home.hero.titleStart, locale)}</span>
            <span
              className="hx-in hx-shimmer block bg-gradient-to-r from-[#ff8fb8] via-white to-[#ff8fb8] bg-clip-text pb-[0.12em] text-transparent"
              style={{ "--d": "0.28s" } as CSSProperties}
            >
              {t(home.hero.titleAccent, locale)}
            </span>
          </h1>

          <p className="hx-in mt-6 max-w-xl text-lg text-white/80" style={{ "--d": "0.45s" } as CSSProperties}>
            {t(home.hero.body, locale)}
          </p>

          <div className="hx-in mt-8 flex flex-wrap gap-3" style={{ "--d": "0.6s" } as CSSProperties}>
            <Link
              className="btn bg-[#d81b60] text-white shadow-[0_0_44px_-6px_#d81b60] hover:bg-white hover:text-ink"
              href={`${localePath(locale, "/contact")}#appointment`}
            >
              <Icon name="calendar" />
              {t(ui.actions.appointment, locale)}
            </Link>
            <a className="btn border border-white/30 text-white hover:bg-white/10" href={`tel:${site.phones[0].tel}`}>
              <Icon name="phone" />
              {num(site.phones[0].display, locale)}
            </a>
          </div>

          <div className="hx-in mt-9 grid max-w-md gap-4" style={{ "--d": "0.75s" } as CSSProperties}>
            <p role="status" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 py-2 pl-4 pr-5 text-sm font-bold backdrop-blur">
              <span className="relative flex size-3 shrink-0">
                {status?.open && <span aria-hidden="true" className="hx-ping absolute inset-0 rounded-full bg-[#3ddc97]" />}
                <span className={`relative size-3 rounded-full ${status ? (status.open ? "bg-[#3ddc97]" : "bg-[#f5b84a]") : "bg-white/50"}`} />
              </span>
              {liveText}
            </p>
            <p className="flex gap-3 text-sm text-white/70">
              <Icon name="pin" className="size-5 shrink-0 text-[#ff8fb8]" />
              {t(site.address, locale)}
            </p>
          </div>

          {/* message about sex determination: dignified, with a thin animated gold edge */}
          <aside aria-label={t(copy.pledgeTitle, locale)} className="hx-in mt-8 max-w-xl" style={{ "--d": "0.9s" } as CSSProperties}>
            <div className="hx-gold rounded-3xl p-px">
              <div className="flex gap-4 rounded-[calc(1.5rem-1px)] bg-[#150f26]/85 p-4 backdrop-blur-md sm:gap-5 sm:p-5">
                <span className="relative grid size-14 shrink-0 place-items-center">
                  <span aria-hidden="true" className="hx-halo absolute inset-0 rounded-full border border-[#f5d28a]/60" />
                  <span aria-hidden="true" className="absolute inset-1 rounded-full bg-gradient-to-br from-[#f5d28a]/25 to-transparent" />
                  <svg viewBox="0 0 24 24" className="hx-beat relative size-7 text-[#f5d28a]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.600a4.3 4.3 0 0 1 7.500 2.700c0 5.600-7.500 10.200-7.500 10.200Z" />
                  </svg>
                </span>
                <div>
                  <p className="hx-gold-text font-display text-xl font-semibold sm:text-2xl">{t(copy.pledgeTitle, locale)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{t(copy.pledgeBody, locale)}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* right side left empty so the video shows through */}
        <div aria-hidden="true" className="hidden lg:block" />
      </div>

      {/* video caption + pause control */}
      <div className="shell pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-end">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-[#150f26]/60 py-1 pl-4 pr-1 text-xs font-bold text-white/75 backdrop-blur">
          <span>{t(copy.illustration, locale)}</span>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-pressed={paused}
              aria-label={t(paused ? copy.play : copy.pause, locale)}
              title={t(paused ? copy.play : copy.pause, locale)}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 text-white hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* slowly moving list of the centre's services (decorative; the full list is on the Services page) */}
      <div aria-hidden="true" className="relative overflow-hidden border-t border-white/10 bg-[#150f26]/60 py-4 text-sm font-semibold text-white/60 backdrop-blur-sm">
        <div className="hx-marquee flex w-max">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} className="flex shrink-0 items-center">
              {services.map((s) => (
                <li key={s.slug} className="flex items-center">
                  <span className="whitespace-nowrap px-5">{t(s.title, locale)}</span>
                  <span className="size-1.5 rotate-45 bg-[#ff8fb8]/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}