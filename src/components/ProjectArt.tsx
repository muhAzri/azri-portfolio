import type { ReactNode } from "react";
import type { ProjectArtKind } from "@/lib/content";

const face = { fontFamily: "var(--font-mona), sans-serif" };
const INK = "#14170f";
const CREAM = "#f2f0e6";
const ORANGE = "#ff6a3d";

const TILES = [
  ["2", CREAM], ["4", "#e9dfc0"], ["8", "#ffb36b"],
  ["16", "#ff8a4c"], ["32", ORANGE], ["7", CREAM],
  ["64", "#e8402f"], ["3", CREAM], ["128", "var(--accent)"],
];

/** Flat object per project: stands in for artwork until real screenshots exist. */
const ART: Record<ProjectArtKind, { label: string; body: ReactNode }> = {
  glove: {
    label: "Boxing glove illustration",
    body: (
      <g transform="rotate(-12 200 170)">
        <path d="M118 96c10-52 80-70 134-52 52 18 68 66 56 112-10 40-34 62-60 74l-6 34H134l-8-48c-30-24-20-86-8-120z" fill="#ff5a47" />
        <path d="M128 120c-34-6-56 20-48 54 8 32 36 48 66 40" fill="#e8402f" />
        <path d="M146 80c24-26 70-30 104-14" stroke="#ffb3a8" strokeWidth="12" fill="none" strokeLinecap="round" />
        <rect x="128" y="256" width="120" height="54" rx="10" fill="#f6efe2" />
        <path d="M160 268l56 30M216 268l-56 30" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <text x="212" y="170" textAnchor="middle" style={face} fontSize="30" fontWeight="800" fill="#f6efe2">RINGSIDE</text>
      </g>
    ),
  },
  gauge: {
    label: "Vehicle odometer illustration",
    body: (
      <g transform="rotate(6 200 170)">
        <circle cx="200" cy="170" r="140" fill={CREAM} />
        <circle cx="200" cy="170" r="118" fill={INK} />
        <path d="M118 232A104 104 0 1 1 282 232" fill="none" stroke={CREAM} strokeWidth="14" strokeDasharray="3 18" />
        <path d="M200 66a104 104 0 0 1 90 156" fill="none" stroke="var(--accent)" strokeWidth="14" strokeLinecap="round" />
        <path d="M200 170 258 112" stroke={ORANGE} strokeWidth="9" strokeLinecap="round" />
        <circle cx="200" cy="170" r="16" fill={CREAM} />
        <rect x="148" y="216" width="104" height="34" rx="7" fill={CREAM} />
        <text x="200" y="240" textAnchor="middle" fontFamily="monospace" fontSize="21" fontWeight="700" fill={INK}>024 310</text>
      </g>
    ),
  },
  car: {
    label: "Rental car illustration",
    body: (
      <g transform="rotate(-5 200 170)">
        <rect x="20" y="246" width="360" height="54" rx="14" fill="#2c3026" />
        <path d="M42 273h42M118 273h42M194 273h42M270 273h42" stroke={CREAM} strokeWidth="6" />
        <path d="M50 228v-44c0-14 9-22 24-24l34-5 42-48c9-10 19-14 33-14h66c15 0 27 6 35 18l30 44 30 8c14 4 20 14 20 28v37z" fill={ORANGE} />
        <path d="M128 154l34-39c5-6 11-9 19-9h24v48zM220 106h28c10 0 17 4 22 12l24 36h-74z" fill="#cfe8ea" />
        <circle cx="112" cy="232" r="34" fill={INK} />
        <circle cx="112" cy="232" r="13" fill={CREAM} />
        <circle cx="290" cy="232" r="34" fill={INK} />
        <circle cx="290" cy="232" r="13" fill={CREAM} />
        <g transform="rotate(12 320 66)">
          <rect x="270" y="40" width="104" height="52" rx="10" fill={INK} />
          <text x="322" y="73" textAnchor="middle" style={face} fontSize="20" fontWeight="800" fill={CREAM}>RENT</text>
        </g>
      </g>
    ),
  },
  calculator: {
    label: "Costing calculator illustration",
    body: (
      <g transform="rotate(-8 200 170)">
        <rect x="112" y="26" width="176" height="288" rx="22" fill={INK} />
        <rect x="132" y="48" width="136" height="62" rx="8" fill="#d8f0c4" />
        <text x="256" y="92" textAnchor="end" fontFamily="monospace" fontSize="30" fontWeight="700" fill={INK}>38.5%</text>
        <g fill={CREAM}>
          {[128, 174, 220].flatMap((y) =>
            [132, 182, 232]
              .filter((x) => !(x === 232 && y === 220))
              .map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="36" height="34" rx="8" />),
          )}
          <rect x="132" y="266" width="86" height="30" rx="8" />
        </g>
        <rect x="232" y="220" width="36" height="76" rx="8" fill={ORANGE} />
      </g>
    ),
  },
  cup: {
    label: "Matcha cup illustration",
    body: (
      <g transform="rotate(5 200 170)">
        <path d="M108 130h184l-22 160c-3 18-14 28-32 28h-76c-18 0-29-10-32-28z" fill={CREAM} />
        <ellipse cx="200" cy="130" rx="92" ry="22" fill="#86a83a" />
        <path d="M160 130c14-14 34 12 48 0s30-6 36 0" stroke="#d8e8a8" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M286 166c56-6 56 82-14 82" stroke={CREAM} strokeWidth="22" fill="none" />
        <path d="M172 92c-22-24 20-34 0-62M222 92c-22-24 20-34 0-62" stroke={CREAM} strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.7" />
        <circle cx="200" cy="218" r="30" fill="#86a83a" />
      </g>
    ),
  },
  tiles: {
    label: "Puzzle tiles illustration",
    body: (
      <g transform="rotate(-7 200 170)">
        {TILES.map(([value, fill], i) => (
          <g key={value}>
            <rect x={70 + (i % 3) * 90} y={40 + Math.floor(i / 3) * 90} width="80" height="80" rx="14" fill={fill} />
            <text x={110 + (i % 3) * 90} y={92 + Math.floor(i / 3) * 90} textAnchor="middle" style={face} fontSize="30" fontWeight="800" fill={INK}>
              {value}
            </text>
          </g>
        ))}
      </g>
    ),
  },
};

export function ProjectArt({ kind, className = "" }: { kind: ProjectArtKind; className?: string }) {
  const { label, body } = ART[kind];
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 400 340"
      className={`block h-auto w-full drop-shadow-[0_28px_28px_rgba(0,0,0,0.3)] transition-transform duration-500 ease-out-expo group-hover:rotate-[4deg] group-hover:scale-105 ${className}`}
    >
      {body}
    </svg>
  );
}
