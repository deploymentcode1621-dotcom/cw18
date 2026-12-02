"use client";

import { useState, type FormEvent } from "react";
import { contactPage } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/i18n/config";

const f = contactPage.form;

/** Builds a message in the visitor's own email / WhatsApp app. No data reaches a server. */
export function AppointmentForm({ locale }: { locale: Locale }) {
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);
  const [sunday, setSunday] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const via = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const data = new FormData(event.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const phone = get("phone").replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
    const bad = !/^[6-9]\d{9}$/.test(phone);
    setError(bad);
    setSent(false);
    const closed = get("date") !== "" && new Date(`${get("date")}T00:00:00`).getDay() === 0;
    setSunday(closed);
    if (bad || closed) return;

    const body = [
      `${t(f.name, locale)}: ${get("name")}`,
      `${t(f.phone, locale)}: ${phone}`,
      `${t(f.service, locale)}: ${get("service")}`,
      `${t(f.mode, locale)}: ${get("mode")}`,
      get("date") && `${t(f.date, locale)}: ${get("date")}`,
      `${t(f.time, locale)}: ${get("time")}`,
    ].filter(Boolean).join("\n");

    window.location.href =
      via === "whatsapp"
        ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${t(f.subject, locale)}\n${body}`)}`
        : `mailto:${site.email}?subject=${encodeURIComponent(t(f.subject, locale))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold sm:text-3xl">{t(f.title, locale)}</h2>
      <p className="mt-2 text-sm text-ink/70">{t(f.note, locale)}</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="font-bold">{t(f.name, locale)}<input className="field font-normal" name="name" required autoComplete="name" maxLength={60} /></label>
        <label className="font-bold">{t(f.phone, locale)}
          <input className="field font-normal" name="phone" required type="tel" inputMode="tel" autoComplete="tel" maxLength={15} aria-invalid={error} aria-describedby={error ? "phone-error" : undefined} />
          {error && <span id="phone-error" role="alert" className="mt-1 block text-sm text-rose">{t(f.phoneError, locale)}</span>}
        </label>
        <label className="font-bold">{t(f.service, locale)}
          <select className="field font-normal" name="service">
            <option>{t(f.notSure, locale)}</option>
            {services.map((s) => <option key={s.slug}>{t(s.title, locale)}</option>)}
          </select>
        </label>
        <label className="font-bold">{t(f.date, locale)}<input className="field font-normal" name="date" type="date" aria-invalid={sunday} />
          {sunday && <span role="alert" className="mt-1 block text-sm text-rose">{t(f.sunday, locale)}</span>}
        </label>
        <label className="font-bold">{t(f.time, locale)}
          <select className="field font-normal" name="time">
            <option>{t(f.anyTime, locale)}</option>
            {f.slots.map((s) => <option key={s.id}>{t(s.label, locale)}</option>)}
          </select>
        </label>
        <label className="font-bold">{t(f.mode, locale)}
          <select className="field font-normal" name="mode">
            {f.modes.map((m) => <option key={m.id}>{t(m.label, locale)}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="submit" value="email" className="btn btn-primary">{t(f.send, locale)}</button>
        {site.whatsapp && <button type="submit" value="whatsapp" className="btn btn-ghost">{t(f.whatsapp, locale)}</button>}
        <a className="btn btn-ghost" href={`tel:${site.phones[0].tel}`}>{t(ui.actions.call, locale)}</a>
      </div>
      <p role="status" className="mt-4 text-sm font-bold text-teal">{sent ? t(f.opened, locale) : ""}</p>
    </form>
  );
}
