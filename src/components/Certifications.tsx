import { Heading } from "./Heading";
import { certificationIntro, certifications, education, languages } from "@/lib/content";

export function Certifications() {
  return (
    <section id="certs" className="gutter section-y bg-band-2 text-band-fg">
      <div className="shell flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading
            stacked
            parts={[{ text: "Dicoding Expert," }, { text: "all four paths", serif: true, accent: true }]}
            className="text-[clamp(2.6rem,6vw,5.25rem)]"
          />
          <p className="max-w-[40ch] leading-relaxed text-band-muted">{certificationIntro}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c) => (
            <a
              key={c.credentialId}
              data-rise
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col transition-transform duration-500 ease-out-expo hover:-translate-y-1.5"
            >
              <span className="flex min-h-[200px] flex-1 flex-col gap-3 rounded-2xl border-[1.5px] border-band-line p-6 transition-colors group-hover:border-accent">
                <span className="font-serif text-3xl leading-none text-accent">Expert</span>
                <span role="heading" aria-level={3} className="display-heavy text-[2.4rem] leading-[0.98]">
                  {c.platform} Developer
                </span>
                <span className="flex-1 text-sm leading-relaxed text-band-muted">{c.blurb}</span>
                <span className="font-mono text-xs text-band-muted">
                  ID {c.credentialId} · valid to {c.validUntil}
                </span>
              </span>
              <span className="flex gap-2.5 self-end px-1 pt-2.5 text-sm font-bold">
                Issued <span className="text-accent">{c.issued}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="grid gap-8 border-t border-band-line pt-8 text-[15px] leading-relaxed md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <h3 className="mb-3 font-serif text-3xl text-accent">Education</h3>
            {education.map((e) => (
              <p key={e.school} className="mb-3 last:mb-0">
                <strong>{e.school}</strong>
                <br />
                {e.detail} · {e.period}
              </p>
            ))}
          </div>
          <div>
            <h3 className="mb-3 font-serif text-3xl text-accent">Languages</h3>
            {languages.map((l) => (
              <p key={l.name} className="mb-3 last:mb-0">
                <strong>{l.name}</strong>
                <br />
                {l.level}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
