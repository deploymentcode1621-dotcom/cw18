"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type PointerEvent, type RefObject } from "react";
import { home } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type L, type Locale } from "@/i18n/config";
import { Helix } from "../ui/Helix";
import { Icon } from "../ui/Icon";

/* ------------------------------------------------------------------ */
/*  Text that belongs only to this hero (English + Marathi pairs)       */
/* ------------------------------------------------------------------ */

const copy = {
  hours: { en: "Mon–Sat · 10:00 AM – 6:00 PM", mr: "सोम–शनि · सकाळी १०:०० ते सायं. ६:००" },
  open: { en: "Open now · until {time}", mr: "आता सुरू · {time} पर्यंत" },
  closed: { en: "Closed now · opens {day} at {time}", mr: "आता बंद · {day} {time} ला सुरू" },
  today: { en: "today", mr: "आज" },
  days: [
    { en: "Sunday", mr: "रविवारी" },
    { en: "Monday", mr: "सोमवारी" },
    { en: "Tuesday", mr: "मंगळवारी" },
    { en: "Wednesday", mr: "बुधवारी" },
    { en: "Thursday", mr: "गुरुवारी" },
    { en: "Friday", mr: "शुक्रवारी" },
    { en: "Saturday", mr: "शनिवारी" },
  ] as L[],
  am: { en: "AM", mr: "सकाळी" },
  noon: { en: "PM", mr: "दुपारी" },
  pm: { en: "PM", mr: "सायं." },
  illustration: { en: "Animated illustration, not a real scan", mr: "अ‍ॅनिमेटेड चित्रण, प्रत्यक्ष स्कॅन नाही" },
  pause: { en: "Pause animation", mr: "अ‍ॅनिमेशन थांबवा" },
  play: { en: "Play animation", mr: "अ‍ॅनिमेशन सुरू करा" },
  more: { en: "+{n} more", mr: "+{n} आणखी" },
  size: { en: "Size shown is illustrative only", mr: "दाखवलेला आकार केवळ चित्रणासाठी आहे" },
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
  const period = h < 12 ? copy.am.mr : h < 17 ? copy.noon.mr : copy.pm.mr;
  return `${period} ${num(h12, locale)}:${num(m, locale)}`;
}

/* ------------------------------------------------------------------ */
/*  The scanner picture: drawn on a small canvas, 200 x 150 pixels      */
/* ------------------------------------------------------------------ */

const W = 200;
const H = 150;
const APEX_X = 100;
const APEX_Y = 8;
const RADIUS = 138;
const SPAN = (42 * Math.PI) / 180; // half-angle of the fan
const BODY_Y = APEX_Y + RADIUS * 0.54;

/** Size of the soft rounded shape for a given week. Purely illustrative. */
const sizeForWeek = (week: number) => 7 + ((week - 4) / 36) * 27;

function noise(x: number, y: number, seed: number) {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967295;
}

function paint(ctx: CanvasRenderingContext2D, image: ImageData, now: number, size: number, beam: number, pulse: number) {
  const data = image.data;
  const seed = Math.floor(now / 90);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const dx = x - APEX_X;
      const dy = y - APEX_Y;
      const r = Math.hypot(dx, dy);
      const a = Math.atan2(dx, dy);
      if (r > RADIUS || r < 5 || Math.abs(a) > SPAN) {
        data[i + 3] = 0;
        continue;
      }

      let speckle = noise(x, y, seed);
      speckle = 0.25 + 0.75 * speckle * speckle;
      speckle *= 0.82 + 0.18 * Math.sin(x * 0.19 + now * 0.0004) * Math.cos(y * 0.23);

      // outer rounded shape: dark inside, bright rim
      const ex = dx / (size * 0.92);
      const ey = (y - BODY_Y) / (size * 1.12);
      const e = Math.hypot(ex, ey);
      let b = speckle * 0.55;
      if (e < 1) {
        b = speckle * 0.14;
        // smaller inner shape that gently pulses
        const k = 1 - 0.1 * pulse;
        const ix = (dx + size * 0.28) / (size * 0.3 * k);
        const iy = (y - BODY_Y + size * 0.1) / (size * 0.34 * k);
        const ie = Math.hypot(ix, iy);
        if (ie < 1) b = 0.22 + speckle * 0.4 * (1 - ie * 0.5);
      }
      b += Math.exp(-((e - 1) * (e - 1)) / 0.012) * (0.55 + 0.2 * speckle);

      // the sweeping beam
      const off = a - beam;
      b += Math.exp(-(off * off) / 0.006) * 0.28;

      // deeper = fainter, like real ultrasound
      const depth = r / RADIUS;
      b *= 1 - 0.55 * depth * depth;
      b = Math.min(1, b);

      const feather = Math.max(0, Math.min(1, (SPAN - Math.abs(a)) * r * 0.5, (RADIUS - r) * 0.5));
      data[i] = 34 + b * 205;
      data[i + 1] = 30 + b * 196;
      data[i + 2] = 66 + b * 189;
      data[i + 3] = 255 * feather;
    }
  }
  ctx.putImageData(image, 0, 0);
}

function ScanCanvas({ week, animate, beamLine }: { week: number; animate: boolean; beamLine: RefObject<SVGLineElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(sizeForWeek(week));
  const current = useRef(sizeForWeek(week));
  const redraw = useRef<(() => void) | null>(null);

  // new week: move toward the new size (or jump, when animation is off)
  useEffect(() => {
    target.current = sizeForWeek(week);
    if (!animate) {
      current.current = target.current;
      redraw.current?.();
    }
  }, [week, animate]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const image = ctx.createImageData(W, H);
    const setBeam = (rad: number) => beamLine.current?.setAttribute("transform", `rotate(${(-rad * 180) / Math.PI} 200 16)`);

    if (!animate) {
      redraw.current = () => {
        paint(ctx, image, 0, current.current, 0, 0);
        setBeam(0);
      };
      redraw.current();
      return () => {
        redraw.current = null;
      };
    }

    let frame = 0;
    let last = 0;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(el);

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible || document.hidden || now - last < 48) return; // about 20 pictures a second
      last = now;
      current.current += (target.current - current.current) * 0.12;
      const beam = Math.sin(now / 1700) * SPAN * 0.92;
      const pulse = Math.exp(-((now % 1200) / 1200) * 5);
      paint(ctx, image, now, current.current, beam, pulse);
      setBeam(beam);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [animate, beamLine]);

  return <canvas ref={canvas} width={W} height={H} aria-hidden="true" className="absolute inset-0 size-full object-cover [filter:contrast(1.12)_saturate(1.1)]" />;
}

/* ------------------------------------------------------------------ */
/*  Small drawings                                                      */
/* ------------------------------------------------------------------ */

const FAN = { x: 200, y: 16, r: 276, a: SPAN };
const fanPoint = (r: number, side: -1 | 1) => `${(FAN.x + side * r * Math.sin(FAN.a)).toFixed(1)} ${(FAN.y + r * Math.cos(FAN.a)).toFixed(1)}`;
const arc = (r: number) => `M${fanPoint(r, -1)} A${r} ${r} 0 0 0 ${fanPoint(r, 1)}`;

/** One heartbeat-style period; repeated twice so the loop is seamless. */
const ECG = "h40 l6 -5 l6 5 h26 l5 7 l7 -36 l7 44 l5 -15 h22 q12 -14 24 0 h52";

const trimesterOf = (week: number) => (week <= 13 ? 0 : week <= 27 ? 1 : 2);
const trimesterColor = ["#ff8fb8", "#c4b0ff", "#7fd6cf"];

const css = `
.hx-in { animation: hx-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d, 0s); }
@keyframes hx-in { from { opacity: 0; transform: translateY(26px); filter: blur(6px); } }
.hx-aurora { animation: hx-drift 18s ease-in-out infinite alternate; }
@keyframes hx-drift { to { transform: translate3d(7%, -9%, 0) scale(1.18); } }
.hx-shimmer { background-size: 220% 100%; animation: hx-shimmer 6s linear infinite; }
@keyframes hx-shimmer { to { background-position: -220% 0; } }
.hx-ping { animation: hx-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes hx-ping { 75%, 100% { transform: scale(2.6); opacity: 0; } }
.hx-ecg { animation: hx-slide 4.5s linear infinite; }
.hx-marquee { animation: hx-slide 80s linear infinite; }
@keyframes hx-slide { to { transform: translateX(-50%); } }
.hx-ring { animation: hx-ring 4s ease-out infinite; }
@keyframes hx-ring { from { transform: scale(0.9); opacity: 0.35; } to { transform: scale(1.12); opacity: 0; } }
.hx-paused, .hx-paused * { animation-play-state: paused !important; }
.hx-range { -webkit-appearance: none; appearance: none; height: 28px; background: transparent; }
.hx-range::-webkit-slider-runnable-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ff8fb8 0 33%, #c4b0ff 33% 69%, #7fd6cf 69%); opacity: 0.55; }
.hx-range::-moz-range-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ff8fb8 0 33%, #c4b0ff 33% 69%, #7fd6cf 69%); opacity: 0.55; }
.hx-range::-webkit-slider-thumb { -webkit-appearance: none; margin-top: -9px; width: 24px; height: 24px; border-radius: 9999px; background: #fff; border: 4px solid #ab1450; box-shadow: 0 0 0 6px rgb(255 143 184 / 0.25); }
.hx-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 9999px; background: #fff; border: 4px solid #ab1450; box-shadow: 0 0 0 6px rgb(255 143 184 / 0.25); }
`;

/* ------------------------------------------------------------------ */
/*  The hero                                                            */
/* ------------------------------------------------------------------ */

export function Hero({ locale }: { locale: Locale }) {
  const [week, setWeek] = useState(12);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const status = useOpenStatus();
  const tilt = useRef<HTMLDivElement>(null);
  const beamLine = useRef<SVGLineElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const animate = !paused && !reduced;
  const trimester = trimesterOf(week);
  const due = services.filter((s) => s.weeks && week >= s.weeks[0] && week <= s.weeks[1]);

  const liveText = status
    ? status.open
      ? fill(t(copy.open, locale), { time: clock(CLOSE_MIN, locale) })
      : fill(t(copy.closed, locale), { day: status.today ? t(copy.today, locale) : t(copy.days[status.day], locale), time: clock(OPEN_MIN, locale) })
    : t(copy.hours, locale);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = tilt.current;
    if (!el || !animate || e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };
  const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

  return (
    // On large screens the hero is exactly one screen tall (below the 5rem header).
    <section className={`hx relative isolate flex flex-col overflow-hidden bg-[#150f26] text-white lg:h-[calc(100svh-5rem)] lg:min-h-[32rem] ${animate ? "" : "hx-paused"}`}>
      <style>{css}</style>

      {/* atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_85%_10%,#46307a_0%,transparent_60%),radial-gradient(40rem_30rem_at_0%_100%,#2f6f72_0%,transparent_60%)] opacity-80" />
      <div aria-hidden="true" className="hx-aurora absolute -left-24 top-10 -z-10 size-[26rem] rounded-full bg-[#ab1450] opacity-30 blur-[110px]" />
      <div aria-hidden="true" className="hx-aurora absolute -right-20 bottom-0 -z-10 size-[24rem] rounded-full bg-[#8f78b5] opacity-30 blur-[110px] [animation-delay:-9s]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:26px_26px]" />
      <Helix className="pointer-events-none absolute left-[38%] top-0 -z-10 hidden h-full max-h-[44rem] text-white opacity-[0.12] lg:block" />

      <div className="shell grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10 lg:py-4">
        {/* ---------- words ---------- */}
        <div>
          <p className="hx-in inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-bold backdrop-blur">
            {t(home.hero.eyebrow, locale)}
          </p>

          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[clamp(2.4rem,min(4.4vw,8.5vh),4.4rem)]">
            <span className="hx-in block" style={delay(0.1)}>{t(home.hero.titleStart, locale)}</span>
            <span className="hx-in hx-shimmer block bg-gradient-to-r from-[#ff8fb8] via-white to-[#ff8fb8] bg-clip-text pb-[0.12em] text-transparent" style={delay(0.28)}>
              {t(home.hero.titleAccent, locale)}
            </span>
          </h1>

          <p className="hx-in mt-3 max-w-lg text-base text-white/80 lg:text-[clamp(0.95rem,2.2vh,1.125rem)]" style={delay(0.45)}>
            {t(home.hero.body, locale)}
          </p>

          <div className="hx-in mt-5 flex flex-wrap gap-3" style={delay(0.6)}>
            <Link className="btn bg-[#d81b60] text-white shadow-[0_0_44px_-6px_#d81b60] hover:bg-white hover:text-ink" href={`${localePath(locale, "/contact")}#appointment`}>
              <Icon name="calendar" />
              {t(ui.actions.appointment, locale)}
            </Link>
            <a className="btn border border-white/30 text-white hover:bg-white/10" href={`tel:${site.phones[0].tel}`}>
              <Icon name="phone" />
              {num(site.phones[0].display, locale)}
            </a>
          </div>

          <div className="hx-in mt-5 grid max-w-md gap-3" style={delay(0.75)}>
            <p role="status" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-4 pr-5 text-sm font-bold backdrop-blur">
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
        </div>

        {/* ---------- one wide panel: picture on the left, week controls on the right ---------- */}
        <div className="hx-in" style={delay(0.3)}>
          <div ref={tilt} onPointerMove={onMove} onPointerLeave={onLeave} className="relative transition-transform duration-300 ease-out will-change-transform">
            <div aria-hidden="true" className="hx-ring absolute -inset-3 rounded-[2.4rem] border border-[#ff8fb8]/40" />

            <div className="relative grid overflow-hidden rounded-[2rem] border border-white/15 bg-[#0d0a1a] shadow-[0_40px_90px_-20px_rgb(0_0_0/0.7)] md:grid-cols-[1.1fr_1fr]">
              {/* picture */}
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[clamp(18rem,58vh,38rem)]">
                <ScanCanvas week={week} animate={animate} beamLine={beamLine} />
                <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
                  <g fill="none" stroke="#c4b0ff" strokeWidth="1">
                    <path d={`M${FAN.x} ${FAN.y} L${fanPoint(FAN.r, -1)}`} opacity=".5" />
                    <path d={`M${FAN.x} ${FAN.y} L${fanPoint(FAN.r, 1)}`} opacity=".5" />
                    <path d={arc(FAN.r)} opacity=".6" />
                    {[69, 138, 207].map((r) => <path key={r} d={arc(r)} strokeDasharray="2 6" opacity=".4" />)}
                    <line ref={beamLine} x1={FAN.x} y1={FAN.y} x2={FAN.x} y2={FAN.y + FAN.r} stroke="#ff8fb8" strokeWidth="1.2" opacity=".75" />
                  </g>
                </svg>

                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[0.7rem] font-bold text-white/75">
                  <span className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur">
                    <span aria-hidden="true" className="size-2 rounded-full bg-[#ff8fb8]" />
                    {t(copy.illustration, locale)}
                  </span>
                  {!reduced && (
                    <button
                      type="button"
                      onClick={() => setPaused(!paused)}
                      aria-pressed={paused}
                      aria-label={t(paused ? copy.play : copy.pause, locale)}
                      title={t(paused ? copy.play : copy.pause, locale)}
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur hover:bg-white/15"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
                      </svg>
                    </button>
                  )}
                </div>

                <div className="absolute inset-x-3 bottom-2 grid grid-cols-[auto_1fr] items-end gap-3">
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-white/60">{t(ui.labels.week, locale)}</p>
                    <p className="font-display text-5xl font-bold leading-none tabular-nums">{num(week, locale)}</p>
                  </div>
                  <div className="h-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
                    <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true" className="hx-ecg h-full w-[200%]">
                      <path d={`M0 30 ${ECG} ${ECG}`} fill="none" stroke="#ff8fb8" strokeWidth="2" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 4px #ff8fb8)" }} />
                    </svg>
                  </div>
                </div>
              </div>

              {/* week selector: drives the picture */}
              <div className="flex flex-col justify-center gap-1 border-t border-white/10 bg-[#221938]/70 p-5 xl:p-6 md:border-l md:border-t-0">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold leading-snug xl:text-xl">{t(home.explorer.title, locale)}</h2>
                  <span className="shrink-0 rounded-full px-3 py-1 text-xs font-bold text-ink" style={{ background: trimesterColor[trimester] }}>
                    {t(home.explorer.trimester[trimester], locale)}
                  </span>
                </div>

                <label className="block">
                  <span className="sr-only">{t(home.explorer.slider, locale)}</span>
                  <input
                    type="range"
                    min={4}
                    max={40}
                    value={week}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setWeek(Number(e.target.value))}
                    aria-valuetext={`${t(ui.labels.week, locale)} ${num(week, locale)}`}
                    className="hx-range w-full"
                  />
                </label>

                <div aria-live="polite">
                  <p className="text-xs font-bold text-white/60">{t(home.explorer.due, locale)}</p>
                  {due.length ? (
                    <ul className="mt-1 divide-y divide-white/10">
                      {due.slice(0, 3).map((s) => (
                        <li key={s.slug}>
                          <Link href={localePath(locale, `/services/${s.slug}`)} className="group flex items-center justify-between gap-3 py-1.5">
                            <span>
                              <span className="block text-sm font-bold leading-snug group-hover:text-[#ff8fb8]">{t(s.title, locale)}</span>
                              <span className="text-xs text-white/60">
                                {fill(t(ui.labels.weeks, locale), { from: num(s.weeks![0], locale), to: num(s.weeks![1], locale) })}
                                {s.category === "procedures" && ` · ${t(home.explorer.procedureNote, locale)}`}
                              </span>
                            </span>
                            <Icon name="arrow" className="size-4 shrink-0 text-[#ff8fb8]" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 rounded-2xl bg-white/10 p-3 text-sm">{t(home.explorer.none, locale)}</p>
                  )}
                  {due.length > 3 && (
                    <Link href={localePath(locale, "/pregnancy-timeline")} className="mt-1 inline-block text-xs font-bold text-[#ff8fb8] underline-offset-4 hover:underline">
                      {fill(t(copy.more, locale), { n: num(due.length - 3, locale) })}
                    </Link>
                  )}
                </div>
                <p className="mt-2 text-[0.68rem] leading-snug text-white/55">
                  {t(home.explorer.note, locale)} {t(copy.size, locale)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* slowly moving list of the centre's services (decorative; the full list is on the Services page) */}
      <div aria-hidden="true" className="overflow-hidden border-t border-white/10 py-3 text-sm font-semibold text-white/60">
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
