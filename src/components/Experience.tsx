import { Plus } from "lucide-react";
import { Heading } from "./Heading";
import { experienceIntro, experiences } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="gutter section-y">
      <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <div>
          <Heading
            stacked
            parts={[{ text: "Where I've", serif: true }, { text: "shipped" }]}
            className="mb-5 text-[clamp(2.9rem,5.6vw,5rem)]"
          />
          <p className="max-w-[36ch] leading-relaxed text-paper-muted">{experienceIntro}</p>
        </div>

        <div className="border-t border-paper-line">
          {experiences.map((exp) => (
            <details key={exp.company} className="group border-b border-paper-line">
              <summary className="flex cursor-pointer select-none items-center gap-4 py-6">
                <span
                  aria-hidden="true"
                  className="display-heavy grid size-14 shrink-0 -rotate-6 place-items-center rounded-xl bg-ink text-[28px] text-accent shadow-[0_6px_0_#3c4230] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:rotate-3"
                >
                  {exp.company[0]}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span role="heading" aria-level={3} className="display-heavy text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">
                    {exp.company}
                  </span>
                  <span className="text-[15px] text-paper-muted">
                    {exp.role} · {exp.type} · {exp.period}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-[10px] border-[1.5px] border-paper-fg transition-transform duration-500 ease-out-expo group-open:rotate-45"
                >
                  <Plus className="size-5" />
                </span>
              </summary>
              <ul className="list-disc space-y-2.5 pb-7 pl-5 text-[15px] leading-[1.65] text-paper-muted sm:pl-[92px]">
                {exp.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
