"use client";

import { useEffect } from "react";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Progressive enhancement only: the server HTML is fully visible, and these
 * effects animate it as it scrolls into view.
 * data-rise / data-wipe: entrance. data-statement + data-word: words light up.
 * data-draw: an SVG stroke draws itself (needs pathLength="1").
 */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          io.unobserve(target);
          if (target.hasAttribute("data-wipe")) {
            target.animate(
              [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -5% -10% 0)" }],
              { duration: 900, easing: "cubic-bezier(.65,.05,0,1)" },
            );
          } else {
            target.animate(
              [{ opacity: 0, translate: "0 56px" }, { opacity: 1, translate: "0 0" }],
              { duration: 800, easing: "cubic-bezier(.19,1,.22,1)" },
            );
          }
        }
      },
      { threshold: 0.05 },
    );
    // Anything already on screen stays put, so it never blinks.
    document.querySelectorAll("[data-rise], [data-wipe]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) io.observe(el);
    });

    const statements = document.querySelectorAll<HTMLElement>("[data-statement]");
    const strokes = document.querySelectorAll<SVGPathElement>("[data-draw]");
    let frame = 0;
    const update = () => {
      const vh = window.innerHeight;
      const progress = (el: Element, from: number, span: number) =>
        clamp((vh * from - el.getBoundingClientRect().top) / (vh * span));

      statements.forEach((s) => {
        const words = s.querySelectorAll<HTMLElement>("[data-word]");
        const lit = progress(s, 0.88, 0.55) * words.length;
        words.forEach((w, i) => (w.style.opacity = String(0.16 + 0.84 * clamp(lit - i))));
      });
      strokes.forEach((d) => {
        d.style.strokeDasharray = "1";
        d.style.strokeDashoffset = String(1 - progress(d.ownerSVGElement ?? d, 0.95, 0.6));
      });
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
