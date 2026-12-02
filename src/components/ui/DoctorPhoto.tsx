"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shows the doctor's photo from /public when the file exists; otherwise a monogram.
 * To add a photo, save it as the path listed in src/content/doctors.ts.
 */
export function DoctorPhoto({ src, alt, initials, className = "", mono = "text-3xl" }: { src: string; alt: string; initials: string; className?: string; mono?: string }) {
  const [failed, setFailed] = useState(!src);
  const img = useRef<HTMLImageElement>(null);

  // The image may fail before React has attached onError, so check once after mounting.
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-gradient-to-br from-white to-lilac ${className}`}>
      <span aria-hidden="true" className={`absolute inset-0 grid place-items-center font-display font-bold text-plum/70 ${mono}`}>{initials}</span>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={img} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover object-top" />
      )}
    </div>
  );
}
