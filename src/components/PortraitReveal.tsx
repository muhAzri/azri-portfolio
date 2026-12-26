"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { profile } from "@/lib/content";

// One flowing line, so every part of the portrait has code under it.
const SOURCE =
  "class Azri extends MobileDeveloper { final stack = [Kotlin, Flutter, Swift]; final shipped = [Ringside, GoService, Roadvale]; bool get openToWork => true; } ";

/** Hero portrait. On pointer devices the cursor cuts through to the "source". */
export function PortraitReveal() {
  const layer = useRef<HTMLPreElement>(null);
  // Rendered only after the first hover, so it never lands in the page text.
  const [armed, setArmed] = useState(false);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    setArmed(true);
    const r = e.currentTarget.getBoundingClientRect();
    if (layer.current) {
      layer.current.style.clipPath = `circle(96px at ${e.clientX - r.left}px ${e.clientY - r.top}px)`;
    }
  };
  const leave = () => {
    if (layer.current) layer.current.style.clipPath = "circle(0px at 50% 30%)";
  };

  return (
    <div
      onPointerMove={move}
      onPointerLeave={leave}
      className="relative aspect-[796/1031] w-full [@media(pointer:fine)]:cursor-crosshair"
    >
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[3%] right-[13%] top-[14%] rounded-t-full bg-accent"
      />
      <Image
        src={profile.cutout}
        alt={`${profile.name} holding a certificate of appreciation`}
        fill
        preload
        sizes="(min-width: 768px) 480px, 90vw"
        className="object-fill"
      />
      <pre
        ref={layer}
        aria-hidden="true"
        style={{ clipPath: "circle(0px at 50% 30%)" }}
        className="xray absolute inset-0 overflow-hidden whitespace-normal break-all bg-ink px-1.5 py-2 font-mono text-xs font-semibold leading-[1.7] text-accent"
      >
        {armed ? SOURCE.repeat(16) : null}
      </pre>
    </div>
  );
}
