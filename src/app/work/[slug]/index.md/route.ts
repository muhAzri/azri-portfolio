import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { projectMarkdown, textResponse } from "@/lib/markdown";
import { projectUrl } from "@/lib/schema";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return textResponse(projectMarkdown(project), "markdown", projectUrl(project));
}
