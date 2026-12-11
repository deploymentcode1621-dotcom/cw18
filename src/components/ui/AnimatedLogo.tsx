import Image from "next/image";

/**
 * The centre's logo, built from separate layers so it can move:
 * wings (flap from the shoulders), body, and the baby in the womb (glows with a soft golden light).
 * Layer files: /public/images/logo-*.png (768 x 768, transparent).
 *
 * `intro` plays the opening sequence used by the preloader: wings unfold and flap, then the baby lights up with rays.
 */
export function AnimatedLogo({ className = "", halo = false, priority = false, sparkle = false, intro = false, label }: { className?: string; halo?: boolean; priority?: boolean; sparkle?: boolean; intro?: boolean; label?: string }) {
  const sizes = intro ? "(min-width: 640px) 288px, 224px" : "256px";
  const img = (src: string, cls = "") => (
    <Image src={src} alt="" width={768} height={768} priority={priority} sizes={sizes} className={`absolute inset-0 size-full ${cls}`} />
  );
  return (
    <span className={`logo relative block ${intro ? "logo-intro" : ""} ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {halo && (
        <>
          <span className="logo-disc absolute inset-[4%] rounded-full bg-white" />
          <svg viewBox="0 0 100 100" className="logo-orbit absolute inset-0 size-full">
            <circle cx="50" cy="50" r="48" fill="none" stroke="var(--color-orchid)" strokeWidth=".8" strokeDasharray="2 4" />
            <circle cx="50" cy="2" r="2.200" fill="var(--color-rose)" />
            <circle cx="50" cy="98" r="1.600" fill="var(--color-teal)" />
          </svg>
        </>
      )}
      {sparkle && (
        <>
          <span className="logo-glow absolute inset-[6%] rounded-full" />
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-[8%] size-[116%]" aria-hidden="true">
            <path className="spark s1" d="M14 20l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.600 4-1.600z" fill="#d81b60" />
            <path className="spark s2" d="M86 30l1.300 3.200 3.200 1.300-3.200 1.300-1.300 3.200-1.300-3.200-3.200-1.300 3.200-1.300z" fill="#8f78b5" />
            <path className="spark s3" d="M80 84l1.100 2.800 2.800 1.100-2.800 1.100-1.100 2.800-1.100-2.800-2.800-1.100 2.800-1.100z" fill="#2f6f72" />
          </svg>
        </>
      )}
      <span className={`logo-float absolute ${halo ? "inset-[7%]" : "inset-0"}`}>
        {img("/images/logo-wing-left.png", "wing-left")}
        {img("/images/logo-wing-right.png", "wing-right")}
        {img("/images/logo-body.png", "logo-body")}
        {/* light from the womb: rays, a warm glow, then the baby itself shining */}
        {(halo || intro) && <span aria-hidden="true" className="logo-rays absolute left-[49.8%] top-[50.7%] size-[46%] rounded-full" />}
        <span aria-hidden="true" className={`logo-aura absolute left-[49.8%] top-[50.7%] rounded-full ${halo || intro ? "size-[22%]" : "size-[14%] opacity-70"}`} />
        {img("/images/logo-fetus.png", "logo-fetus")}
        {sparkle && <span aria-hidden="true" className="logo-shine absolute inset-0" />}
      </span>
    </span>
  );
}
