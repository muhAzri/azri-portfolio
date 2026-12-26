import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { ProjectArt } from "@/components/ProjectArt";
import { StoreLinks, Tags } from "@/components/ProjectLinks";
import { ScrollEffects } from "@/components/ScrollEffects";
import { profile, projects } from "@/lib/content";
import { projectSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  const path = `/work/${project.slug}`;
  const title = `${project.name} by ${profile.name}`;
  return {
    title: project.name,
    description: project.blurb,
    alternates: { canonical: path, types: { "text/markdown": `${path}/index.md` } },
    openGraph: { type: "website", url: path, title, description: project.blurb, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description: project.blurb, images: ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params);
  const facts = [
    { label: "Role", value: project.role },
    { label: "Platforms", value: project.platforms },
    { label: "Built with", value: project.tags.join(", ") },
  ];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <Navbar />
      <ScrollEffects />
      <main>
        <article>
          <header className="gutter section-y" style={{ background: project.colors.bg, color: project.colors.fg }}>
            <div className="shell group grid items-center gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div className="flex flex-col items-start gap-6">
                <nav aria-label="Breadcrumb" className="text-sm font-semibold">
                  <Link href="/" className="underline underline-offset-4">
                    Home
                  </Link>{" "}
                  /{" "}
                  <Link href="/#work" className="underline underline-offset-4">
                    Work
                  </Link>
                </nav>
                <p className="text-[13px] font-bold uppercase tracking-widest">{project.badge}</p>
                <h1 className="display-heavy text-[clamp(3rem,8vw,6.5rem)] leading-[0.92]">{project.name}</h1>
                <p className="max-w-[52ch] text-lg leading-relaxed">{project.blurb}</p>
                <Tags tags={project.tags} />
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <StoreLinks project={project} />
                </div>
              </div>
              <div className="mx-auto w-full max-w-[420px]">
                <ProjectArt kind={project.art} />
              </div>
            </div>
          </header>

          <div className="gutter section-y">
            <div className="shell grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <dl className="space-y-5">
                {facts.map((f) => (
                  <div key={f.label} className="border-t-2 border-accent pt-3">
                    <dt className="text-sm text-paper-muted">{f.label}</dt>
                    <dd className="mt-1 font-bold">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <section aria-labelledby="details">
                <h2 id="details" className="display-heavy mb-6 text-4xl">
                  The details
                </h2>
                <ul className="list-disc space-y-4 pl-5 text-lg leading-relaxed text-paper-muted">
                  {project.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>

        <nav aria-label="Other projects" className="gutter pb-20">
          <div className="shell border-t border-paper-line pt-8">
            <h2 className="mb-4 font-serif text-3xl">More work</h2>
            <ul>
              {projects
                .filter((p) => p.slug !== project.slug)
                .map((p) => (
                  <li key={p.slug} className="border-b border-paper-line">
                    <Link
                      href={`/work/${p.slug}`}
                      className="display-heavy flex items-center justify-between gap-4 py-4 text-[clamp(1.5rem,3vw,2.5rem)] transition-transform duration-500 ease-out-expo hover:translate-x-2"
                    >
                      {p.name}
                      <ArrowUpRight className="size-6 shrink-0" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      </main>
      <Contact />
    </>
  );
}
