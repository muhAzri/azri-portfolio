import { highlights, profile, stats } from "@/lib/content";

const SERIF_WORDS = new Set(["Flutter", "Kotlin", "Swift", "games"]);

export function About() {
  return (
    <section id="about" className="gutter section-y bg-band text-band-fg">
      <div className="shell flex flex-col gap-9">
        <h2
          data-statement
          className="display-heavy text-center text-[clamp(2.1rem,4.8vw,4.25rem)] leading-none"
        >
          {profile.tagline.split(" ").map((word, i) => (
            <span key={i}>
              <span
                data-word
                className={SERIF_WORDS.has(word.replace(/[,.]/g, "")) ? "display-serif text-accent" : ""}
              >
                {word}
              </span>{" "}
            </span>
          ))}
        </h2>

        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-4 text-[17px] leading-[1.7] text-band-muted">
            <p>{profile.summary}</p>
            <p>{profile.approach}</p>
          </div>
          <ul className="space-y-3.5 text-[15px] leading-normal">
            {highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-1.5 size-3 shrink-0 bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-rise className="flex flex-col-reverse justify-end gap-1 border-t-2 border-accent pt-4">
              <dt className="text-sm text-band-muted">{s.label}</dt>
              <dd className="display-heavy text-[clamp(3.25rem,6vw,5.25rem)] leading-none">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
