"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { nav, profile } from "@/lib/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  // Wayfinding: highlight the nav item for the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
      <div className="gutter flex h-20 items-center justify-between gap-3">
        <Link href="/" aria-label={`${profile.name}, home`} className="flex flex-col leading-[0.86]">
          <span className="display-serif text-[22px]">Muhammad</span>
          <span className="display-heavy text-[28px]">Azri</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-[10px] px-3.5 text-[15px] font-semibold transition-colors hover:bg-paper-line ${
                active === item.id ? "bg-paper-line" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-accent px-5 text-[15px] font-bold text-ink transition-transform duration-500 ease-out-expo hover:-translate-y-0.5 sm:inline-flex"
          >
            Let&apos;s talk <ArrowUpRight className="size-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-xl border-[1.5px] border-paper-fg lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
        />
      )}

      {open && (
        <nav
          aria-label="Menu"
          className="gutter absolute inset-x-0 top-full flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-b border-paper-line bg-paper pb-5 lg:hidden"
        >
          {[...nav, { id: "contact", label: "Contact" }].map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setOpen(false)}
              className="display-heavy border-t border-paper-line py-3 text-3xl"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
