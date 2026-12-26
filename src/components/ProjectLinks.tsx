import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded-lg border border-current px-3 py-1.5 text-[13px] font-semibold">
          {t}
        </li>
      ))}
    </ul>
  );
}

export const linkClass =
  "inline-flex min-h-11 items-center gap-1.5 border-b-2 border-current text-[15px] font-bold transition-transform duration-500 ease-out-expo hover:translate-x-1";

export function StoreLinks({ project }: { project: Project }) {
  return project.links.map((l) => (
    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {l.label}
      <span className="sr-only"> for {project.name}</span>
      <ArrowUpRight className="size-4" />
    </a>
  ));
}
