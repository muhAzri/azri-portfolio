const PATHS = [
  "M-40 120C180 40 260 210 450 180S700 20 900 90s300 190 580 60",
  "M-40 210C160 130 270 300 470 270S720 110 900 180s320 190 580 80",
  "M-40 520C120 430 330 470 380 600S560 800 760 700s200-300 420-260 170 210 300 190",
  "M-40 620C100 540 260 560 310 680S540 900 790 790s210-290 400-250 150 220 290 200",
  "M1010 260c90-70 260-60 300 40s-60 190-170 170-220-140-130-210z",
  "M1050 300c50-40 160-35 185 25s-40 110-105 100-135-85-80-125z",
  "M90 330c80-60 210-20 220 60s-90 130-170 100-130-100-50-160z",
];

/** Decorative contour lines behind paper sections. */
export function Topo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full text-paper-fg opacity-[0.09]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      {PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
