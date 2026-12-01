/** Decorative DNA strand, echoing the centre's printed folder. */
export function Helix({ className = "" }: { className?: string }) {
  const steps = Array.from({ length: 41 }, (_, i) => i);
  const x = (i: number, flip: number) => Math.round((50 + flip * 34 * Math.sin((i / 20) * Math.PI * 2)) * 10) / 10;
  const strand = (flip: number) => steps.map((i) => `${i ? "L" : "M"}${x(i, flip)} ${i * 12}`).join(" ");
  return (
    <svg viewBox="0 0 100 480" className={className} aria-hidden="true">
      {steps.filter((i) => i % 2 === 0).map((i) => (
        <line key={i} x1={x(i, 1)} x2={x(i, -1)} y1={i * 12} y2={i * 12} stroke="currentColor" strokeWidth="2" opacity=".45" />
      ))}
      <path d={strand(1)} fill="none" stroke="var(--color-rose)" strokeWidth="6" strokeLinecap="round" />
      <path d={strand(-1)} fill="none" stroke="var(--color-plum)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
