"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { AnimatedLogo } from "../ui/AnimatedLogo";

const copy = {
  loading: { en: "Loading the website", mr: "संकेतस्थळ उघडत आहे", kn: "ಜಾಲತಾಣ ತೆರೆಯುತ್ತಿದೆ" },
};

const KEY = "lfmc-intro-seen";
const MIN_MS = 4600; // shortest time the intro stays, so the animation can play
const MAX_MS = 7000; // never hold the visitor longer than this
const EXIT_MS = 900;

/* Runs before React loads: a visitor who has already seen the intro in this tab skips it. */
const skipScript = `try{if(sessionStorage.getItem("${KEY}"))document.head.insertAdjacentHTML("beforeend","<style>#lfmc-preloader{display:none!important}</style>")}catch(e){}`;

/**
 * Opening screen with the animated logo. Shown once per browser tab session,
 * then the page is revealed with an iris (closing circle) and fade.
 */
export function Preloader({ locale }: { locale: Locale }) {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(KEY);
    } catch {}
    if (seen) {
      setPhase("gone");
      return;
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";
    let done = false;
    const leave = () => {
      if (done) return;
      done = true;
      setPhase("leave");
    };
    const onLoad = () => window.setTimeout(leave, Math.max(0, MIN_MS - performance.now()));
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    const cap = window.setTimeout(leave, MAX_MS);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(cap);
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "leave") return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    document.documentElement.style.overflow = "";
    const id = window.setTimeout(() => setPhase("gone"), EXIT_MS);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (phase === "gone") return null;

  const name = t(site.name, locale);

  return (
    <div id="lfmc-preloader" role="status" aria-live="polite" aria-label={t(copy.loading, locale)} className={`pl ${phase === "leave" ? "pl-leave" : ""}`}>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <noscript dangerouslySetInnerHTML={{ __html: "<style>#lfmc-preloader{display:none!important}</style>" }} />
      <div aria-hidden="true" className="pl-blob pl-blob-a" />
      <div aria-hidden="true" className="pl-blob pl-blob-b" />

      <div className="pl-stage">
        <div className="relative grid place-items-center">
          <span aria-hidden="true" className="pl-ring" />
          <span aria-hidden="true" className="pl-ring pl-ring-2" />
          <span aria-hidden="true" className="pl-ring pl-ring-3" />
          <AnimatedLogo className="pl-logo size-56 sm:size-72" priority intro />
        </div>

        <p aria-hidden="true" className="pl-name mt-8 font-display text-2xl font-semibold text-ink sm:text-3xl">
          {Array.from(name).map((ch, i) => (
            <span key={i} style={{ animationDelay: `${1.1 + i * 0.025}s` }}>{ch === " " ? " " : ch}</span>
          ))}
        </p>
        <p aria-hidden="true" className="pl-tag mt-2 text-sm font-bold uppercase tracking-[0.2em] text-rose">{t(site.tagline, locale)}</p>

        {/* heartbeat line drawing across, like a monitor trace */}
        <svg aria-hidden="true" viewBox="0 0 240 40" className="pl-ecg mt-6 h-10 w-60" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path className="pl-ecg-base" d="M2 22h70l8-12 10 26 10-34 9 30 7-10h122" />
          <path className="pl-ecg-trace" pathLength={100} d="M2 22h70l8-12 10 26 10-34 9 30 7-10h122" />
        </svg>
        <span className="sr-only">{t(copy.loading, locale)}</span>
      </div>
    </div>
  );
}
