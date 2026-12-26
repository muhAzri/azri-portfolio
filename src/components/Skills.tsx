import { Heading } from "./Heading";
import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="gutter section-y bg-band text-band-fg">
      <div className="shell">
        <Heading
          parts={[{ text: "Tools of", serif: true }, { text: "the trade" }]}
          className="mb-10 text-[clamp(3.25rem,8vw,7rem)]"
        />
        {skillGroups.map((group) => (
          <div key={group.title} data-rise className="flex flex-col gap-x-10 gap-y-4 border-t border-band-line py-5 md:flex-row">
            <h3 className="shrink-0 font-serif text-[2.1rem] leading-none text-accent md:w-64">{group.title}</h3>
            <ul className="flex min-w-0 flex-1 flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="display-heavy rounded-lg px-2.5 py-0.5 text-[clamp(1.4rem,2.4vw,2rem)] leading-tight transition duration-300 hover:-rotate-2 hover:bg-accent hover:text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
