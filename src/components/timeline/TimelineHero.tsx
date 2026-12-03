"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type RefObject } from "react";
import { home, timelinePage as page } from "@/content/pages";
import { services } from "@/content/services";
import { ui } from "@/content/ui";
import { fill, localePath, num, t, type Locale } from "@/i18n/config";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "../seo/JsonLd";
import { Helix } from "../ui/Helix";
import { Icon } from "../ui/Icon";

/* ------------------------------------------------------------------ */
/*  The scanner picture: drawn on a small canvas. Illustration only.    */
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

/* ------------------------------------------------------------------ */
/*  The hero                                                            */
/* ------------------------------------------------------------------ */

const tone = ["#ab1450", "#4a2f7f", "#2f6f72"]; // same colours as the chart's trimester bar
const css = `
.tl-in { animation: tl-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d, 0s); }
@keyframes tl-in { from { opacity: 0; transform: translateY(18px); } }
.tl-ecg { animation: tl-slide 4.5s linear infinite; }
@keyframes tl-slide { to { transform: translateX(-50%); } }
.tl-ring { animation: tl-ring 4s ease-out infinite; }
@keyframes tl-ring { from { transform: scale(0.96); opacity: 0.35; } to { transform: scale(1.08); opacity: 0; } }
.tl-drift { animation: tl-drift 20s ease-in-out infinite alternate; }
@keyframes tl-drift { to { transform: translate3d(6%, -8%, 0) scale(1.15); } }
.tl-paused, .tl-paused * { animation-play-state: paused !important; }
.tl-range { -webkit-appearance: none; appearance: none; height: 28px; background: transparent; }
.tl-range::-webkit-slider-runnable-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ab1450 0 33%, #4a2f7f 33% 69%, #2f6f72 69%); opacity: 0.7; }
.tl-range::-moz-range-track { height: 6px; border-radius: 9999px; background: linear-gradient(90deg, #ab1450 0 33%, #4a2f7f 33% 69%, #2f6f72 69%); opacity: 0.7; }
.tl-range::-webkit-slider-thumb { -webkit-appearance: none; margin-top: -9px; width: 24px; height: 24px; border-radius: 9999px; background: #fff; border: 4px solid #4a2f7f; box-shadow: 0 0 0 6px rgb(74 47 127 / 0.15); }
.tl-range::-moz-range-thumb { width: 18px; height: 18px; border-radius: 9999px; background: #fff; border: 4px solid #4a2f7f; box-shadow: 0 0 0 6px rgb(74 47 127 / 0.15); }
`;

/** Light, calm version of the home hero: live scan picture and week selector beside the page title. */
export function TimelineHero({ locale }: { locale: Locale }) {
  const [week, setWeek] = useState(12);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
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
  const timed = services.filter((s) => s.weeks);
  const due = timed.filter((s) => week >= s.weeks![0] && week <= s.weeks![1]);
  const trail = [{ name: t(ui.nav.home, locale), path: "" }, { name: t(ui.nav.timeline, locale), path: "/pregnancy-timeline" }];
  const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

  return (
    <header className={`relative isolate overflow-hidden bg-gradient-to-br from-lilac via-[#f6f1fb] to-mint/60 ${animate ? "" : "tl-paused"}`}>
      <style>{css}</style>
      <JsonLd data={breadcrumbSchema(locale, trail)} />
      <div aria-hidden="true" className="tl-drift absolute -left-24 top-0 -z-10 size-[24rem] rounded-full bg-rose/15 blur-[100px]" />
      <div aria-hidden="true" className="tl-drift absolute -right-24 bottom-0 -z-10 size-[24rem] rounded-full bg-teal/20 blur-[100px] [animation-delay:-8s]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(#4a2f7f33_1px,transparent_1px)] [background-size:26px_26px]" />
      <Helix className="pointer-events-none absolute left-[40%] top-0 -z-10 hidden h-full max-h-[34rem] text-plum opacity-[0.12] lg:block" />

      <div className="shell grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <nav aria-label={t(ui.labels.breadcrumb, locale)} className="tl-in">
            <ol className="flex flex-wrap gap-2 text-sm text-ink/70">
              {trail.map((c, i) => (
                <li key={c.path || "home"} className="flex gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i === trail.length - 1 ? <span aria-current="page">{c.name}</span> : <Link className="underline-offset-4 hover:underline" href={localePath(locale, c.path)}>{c.name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="tl-in mt-5 inline-flex rounded-full border border-plum/20 bg-white/70 px-4 py-1.5 text-sm font-bold text-plum" style={delay(0.05)}>{t(page.eyebrow, locale)}</p>
          <h1 className="tl-in mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl" style={delay(0.12)}>{t(page.title, locale)}</h1>
          <p className="tl-in mt-4 max-w-lg text-lg text-ink/70" style={delay(0.25)}>{t(page.intro, locale)}</p>
          <ul className="tl-in mt-6 flex flex-wrap gap-2 text-sm font-bold" style={delay(0.35)}>
            <li className="rounded-full bg-white px-4 py-2 shadow-sm">{fill(t(page.factWeeks, locale), { n: num(40, locale) })}</li>
            <li className="rounded-full bg-white px-4 py-2 shadow-sm">{fill(t(page.factTrimesters, locale), { n: num(3, locale) })}</li>
            <li className="rounded-full bg-white px-4 py-2 shadow-sm">{fill(t(page.factTests, locale), { n: num(timed.length, locale) })}</li>
          </ul>
          <a href="#chart" className="btn btn-primary tl-in mt-7" style={delay(0.45)}>{t(page.jump, locale)}<Icon name="arrow" className="size-4 rotate-90" /></a>
        </div>

        <div className="tl-in relative" style={delay(0.2)}>
          <div aria-hidden="true" className="tl-ring absolute -inset-3 rounded-[2.4rem] border border-plum/30" />
          <div className="relative grid overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_30px_70px_-30px_rgb(74_47_127/0.45)] md:grid-cols-[1.1fr_1fr]">
            <div className="relative aspect-[4/3] bg-[#0d0a1a] md:aspect-auto md:min-h-[22rem]">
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
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[0.7rem] font-bold text-white/80">
                <span className="flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur">
                  <span aria-hidden="true" className="size-2 rounded-full bg-[#ff8fb8]" />{t(page.illustration, locale)}
                </span>
                {!reduced && (
                  <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={t(paused ? page.play : page.pause, locale)} title={t(paused ? page.play : page.pause, locale)}
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur hover:bg-white/20">
                    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">{paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}</svg>
                  </button>
                )}
              </div>
              <div className="absolute inset-x-3 bottom-2 grid grid-cols-[auto_1fr] items-end gap-3 text-white">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-widest text-white/60">{t(ui.labels.week, locale)}</p>
                  <p className="font-display text-5xl font-bold leading-none tabular-nums">{num(week, locale)}</p>
                </div>
                <div className="h-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]">
                  <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true" className="tl-ecg h-full w-[200%]">
                    <path d={`M0 30 ${ECG} ${ECG}`} fill="none" stroke="#ff8fb8" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-1 p-5 xl:p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold leading-snug xl:text-xl">{t(home.explorer.title, locale)}</h2>
                <span className="shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: tone[trimester] }}>{t(home.explorer.trimester[trimester], locale)}</span>
              </div>
              <label className="block">
                <span className="sr-only">{t(home.explorer.slider, locale)}</span>
                <input type="range" min={4} max={40} value={week} onChange={(e: ChangeEvent<HTMLInputElement>) => setWeek(Number(e.target.value))}
                  aria-valuetext={`${t(ui.labels.week, locale)} ${num(week, locale)}`} className="tl-range w-full" />
              </label>
              <div aria-live="polite">
                <p className="text-xs font-bold text-ink/60">{t(home.explorer.due, locale)}</p>
                {due.length ? (
                  <ul className="mt-1 divide-y divide-ink/10">
                    {due.slice(0, 3).map((s) => (
                      <li key={s.slug}>
                        <Link href={localePath(locale, `/services/${s.slug}`)} className="group flex items-center justify-between gap-3 py-1.5">
                          <span>
                            <span className="block text-sm font-bold leading-snug group-hover:text-rose">{t(s.title, locale)}</span>
                            <span className="text-xs text-ink/60">
                              {fill(t(ui.labels.weeks, locale), { from: num(s.weeks![0], locale), to: num(s.weeks![1], locale) })}
                              {s.category === "procedures" && ` · ${t(home.explorer.procedureNote, locale)}`}
                            </span>
                          </span>
                          <Icon name="arrow" className="size-4 shrink-0 text-rose" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 rounded-2xl bg-lilac p-3 text-sm">{t(home.explorer.none, locale)}</p>
                )}
                {due.length > 3 && <a href="#chart" className="mt-1 inline-block text-xs font-bold text-rose underline-offset-4 hover:underline">{fill(t(page.more, locale), { n: num(due.length - 3, locale) })}</a>}
              </div>
              <p className="mt-2 text-[0.7rem] leading-snug text-ink/55">{t(home.explorer.note, locale)} {t(page.size, locale)}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}