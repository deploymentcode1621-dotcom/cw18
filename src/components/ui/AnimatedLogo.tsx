import Image from "next/image";

const layers = [
  { src: "/images/logo-wing-left.png", className: "wing-left" },
  { src: "/images/logo-wing-right.png", className: "wing-right" },
  { src: "/images/logo-body.png", className: "" },
];

/** The centre's logo with moving wings, a heartbeat glow and, optionally, orbiting rings. */
export function AnimatedLogo({ className = "", halo = false, priority = false, sparkle = false, label }: { className?: string; halo?: boolean; priority?: boolean; sparkle?: boolean; label?: string }) {
  return (
    <span className={`logo relative block ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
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
          <span className="logo-ripple absolute inset-[10%] rounded-full" />
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-[8%] size-[116%]" aria-hidden="true">
            <path className="spark s1" d="M14 20l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.600 4-1.600z" fill="#d81b60" />
            <path className="spark s2" d="M86 30l1.300 3.200 3.200 1.300-3.200 1.300-1.300 3.200-1.300-3.200-3.200-1.300 3.200-1.300z" fill="#8f78b5" />
            <path className="spark s3" d="M80 84l1.100 2.800 2.800 1.100-2.800 1.100-1.100 2.800-1.100-2.800-2.800-1.100 2.800-1.100z" fill="#2f6f72" />
          </svg>
        </>
      )}
      <span className={`logo-float absolute ${halo ? "inset-[9%]" : "inset-0"}`}>
        <span className="logo-pulse absolute left-[51%] top-[53%] size-[24%] rounded-full" />
        {layers.map((layer) => (
          <Image key={layer.src} src={layer.src} alt="" width={512} height={512} priority={priority} sizes="256px" className={`absolute inset-0 size-full ${layer.className}`} />
        ))}
        {sparkle && <span aria-hidden="true" className="logo-shine absolute inset-0" />}
      </span>
    </span>
  );
}
