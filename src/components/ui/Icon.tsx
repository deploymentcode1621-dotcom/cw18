const paths = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  pin: "M12 21s-7-6.2-7-11.500A7 7 0 0 1 19 9.500C19 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-14v5l3.500 2",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4.500 4.500",
  shield: "M12 3 4.500 6v6c0 4.500 3.200 7.800 7.500 9 4.300-1.200 7.500-4.500 7.500-9V6L12 3Zm-3 9 2.200 2.200L15.500 10",
  calendar: "M5 6h14v14H5zM5 10h14M9 3v5m6-5v5",
  scan: "M12 4 3.500 17.500a14 14 0 0 0 17 0L12 4ZM8 14a7 7 0 0 0 8 0M9.800 10.500a4 4 0 0 0 4.400 0",
  needle: "m4 20 7-7m-1-3 4 4m-3-5 5 5 3-3-5-5-3 3Zm6-3 3-3",
  people: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9c0-3.500 2.700-6 6-6s6 2.500 6 6M16 11a3 3 0 1 0-1-5.800M17 14c2.400.5 4 2.800 4 6",
  dna: "M7 3c0 7 10 11 10 18M17 3c0 7-10 11-10 18M8.500 7h7M9 17h6M10.500 12h3",
  heart: "M12 20S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11-8.500 11Z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
