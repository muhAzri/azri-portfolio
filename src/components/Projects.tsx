import Link from "next/link";
import { Heading } from "./Heading";
import { ProjectArt } from "./ProjectArt";
import { StoreLinks, Tags, linkClass } from "./ProjectLinks";
import { projects, workIntro, type Project } from "@/lib/content";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="gutter section-y">
      <div className="shell flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
          <Heading parts={[{ text: "Selected" }, { text: "work", serif: true }]} className="text-[clamp(3.25rem,8vw,7rem)]" />
          <p className="max-w-[38ch] text-[17px] leading-relaxed text-paper-muted">{workIntro}</p>
        </div>

        {/* Own wrapper: the sticky stack lets go here, before the small cards. */}
        <div className="isolate flex flex-col gap-6">
          {featured.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="grid gap-5 pt-3 md:grid-cols-3">
          {rest.map((p) => (
            <SmallCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Title({ project, className }: { project: Project; className: string }) {
  return (
    <h3 className={`display-heavy ${className}`}>
      <Link href={`/work/${project.slug}`} className="underline-offset-4 hover:underline">
        {project.name}
      </Link>
    </h3>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      <Link href={`/work/${project.slug}`} className={linkClass}>
        Details<span className="sr-only"> about {project.name}</span>
      </Link>
      <StoreLinks project={project} />
    </div>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      data-rise
      style={
        {
          "--stack-top": `${96 + index * 18}px`,
          background: project.colors.bg,
          color: project.colors.fg,
        } as React.CSSProperties
      }
      className="stack-card group flex min-h-[410px] flex-col gap-8 rounded-[22px] p-6 shadow-[0_-10px_40px_rgba(20,23,15,0.14)] md:flex-row md:items-center md:p-10"
    >
      <div className="flex min-w-0 flex-[1.4] flex-col items-start gap-5">
        <p className="text-[13px] font-bold uppercase tracking-widest">{project.badge}</p>
        <Title project={project} className="text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.95]" />
        <p className="max-w-[52ch] text-[17px] leading-relaxed">{project.blurb}</p>
        <Tags tags={project.tags} />
        <Actions project={project} />
      </div>
      <div className="mx-auto w-full max-w-[390px] flex-1">
        <ProjectArt kind={project.art} />
      </div>
    </article>
  );
}

function SmallCard({ project }: { project: Project }) {
  return (
    <article
      data-rise
      style={{ background: project.colors.bg, color: project.colors.fg }}
      className="group flex flex-col gap-3.5 rounded-[22px] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5"
    >
      <div className="mx-auto w-full max-w-[190px]">
        <ProjectArt kind={project.art} />
      </div>
      <p className="text-xs font-bold uppercase tracking-widest">{project.badge}</p>
      <Title project={project} className="text-[2.1rem] leading-none" />
      <p className="flex-1 text-[15px] leading-relaxed">{project.blurb}</p>
      <Tags tags={project.tags} />
      <Actions project={project} />
    </article>
  );
}
