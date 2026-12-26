import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PortraitReveal } from "./PortraitReveal";
import { Topo } from "./Topo";
import { profile, projects, resumeFilename, resumeUrl } from "@/lib/content";

const btn =
  "inline-flex min-h-[50px] items-center gap-2.5 rounded-xl px-6 text-[15px] font-bold transition-transform duration-500 ease-out-expo hover:-translate-y-[3px] active:scale-[0.97]";

export function Hero() {
  const latest = projects.find((p) => p.badge === "Latest release") ?? projects[0];

  return (
    <section id="top" className="relative overflow-clip">
      <Topo />
      <div className="gutter relative">
        <div className="shell grid items-end gap-x-10 pt-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)]">
          <div className="flex flex-col items-start gap-6 self-center py-8 md:pb-12">
            <p className="flex animate-rise items-center gap-2.5 rounded-[10px] border-[1.5px] border-paper-line px-3.5 py-2 text-sm font-semibold">
              <span aria-hidden="true" className="size-2.5 animate-beat rounded-full bg-[#2f8f4e]" />
              {profile.availability}
            </p>
            <h1 className="flex animate-rise flex-col text-[clamp(3rem,8.4vw,7.75rem)] leading-[0.86] [animation-delay:80ms]">
              <span className="display-heavy">Muhammad </span>
              <span className="display-heavy">Azri </span>
              <span className="display-serif text-[0.86em]">Fatihah Susanto</span>
            </h1>
            <p className="max-w-[46ch] animate-rise text-lg leading-relaxed text-paper-muted [animation-delay:180ms] md:text-[1.35rem]">
              <strong className="text-paper-fg">{profile.role}</strong> {profile.heroLine}
            </p>
            <div className="flex animate-rise flex-wrap gap-2.5 [animation-delay:280ms]">
              <a href="#work" className={`${btn} bg-paper-fg text-paper`}>
                View my work
              </a>
              <a href={resumeUrl} download={resumeFilename} className={`${btn} border-[1.5px] border-paper-fg`}>
                Download CV
              </a>
            </div>
            <Link
              href={`/work/${latest.slug}`}
              className="flex animate-rise items-center gap-3.5 rounded-2xl border-[1.5px] border-paper-line bg-paper/70 py-3 pl-3 pr-4 transition-transform duration-500 ease-out-expo [animation-delay:280ms] hover:-translate-y-1"
            >
              <span aria-hidden="true" className="grid size-12 place-items-center rounded-[10px] bg-accent text-ink">
                <ArrowUpRight className="size-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-widest text-paper-muted">
                  Latest release
                </span>
                <span className="font-bold">{latest.name}</span>
              </span>
            </Link>
          </div>
          <div className="mx-auto w-full max-w-[480px] animate-rise [animation-delay:180ms]">
            <PortraitReveal />
          </div>
        </div>
      </div>
    </section>
  );
}
