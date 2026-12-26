function Row({ text, className }: { text: string; className: string }) {
  return (
    <div className={`flex w-max animate-marquee whitespace-nowrap text-[clamp(3rem,8vw,7rem)] leading-[1.05] ${className}`}>
      <span className="pr-[0.35em]">{text}</span>
      <span className="pr-[0.35em]">{text}</span>
    </div>
  );
}

/** Decorative band under the hero; the same facts are stated in About and Skills. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="relative overflow-clip bg-band py-11 text-band-fg">
      <Row text="Kotlin · Jetpack Compose · Flutter · Swift · SwiftUI ·" className="display-serif text-accent" />
      <Row text="Fintech · Marketplaces · Games on both stores ·" className="display-heavy [animation-direction:reverse]" />
      <svg
        viewBox="0 0 600 220"
        className="absolute left-1/2 top-1/2 w-[min(560px,70%)] -translate-x-1/2 -translate-y-1/2 -rotate-[4deg] overflow-visible text-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          data-draw
          pathLength={1}
          d="M30 176C80 150 128 34 152 36s4 122 26 128M74 126c40-14 90-22 122-22 34-6 76-26 62-32s-66 70-40 82 66-56 92-70c-12 26-30 66-20 70s40-44 58-54c4 10-6 22 8 22s36-30 46-24-30 64-6 62 44-38 58-52M392 62l3 3M60 204c150-30 330-40 500-26"
        />
      </svg>
    </div>
  );
}
