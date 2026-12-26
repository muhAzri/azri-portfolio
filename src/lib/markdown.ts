/** Plain Markdown versions of the site, for AI assistants and other text readers. */
import {
  SITE_URL,
  certifications,
  education,
  experiences,
  faqs,
  highlights,
  languages,
  profile,
  projects,
  resumeUrl,
  skillGroups,
  socials,
  type Project,
} from "./content";

const list = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");

const contact = list([
  `Email: ${profile.email}`,
  `Website: ${SITE_URL}`,
  `GitHub: ${socials.github}`,
  `LinkedIn: ${socials.linkedin}`,
  `Google Play: ${socials.googlePlay}`,
  `Résumé (PDF): ${SITE_URL}${resumeUrl}`,
]);

export function projectMarkdown(p: Project) {
  return `# ${p.name}

> ${p.blurb}

- Role: ${p.role} (${profile.name})
- Platforms: ${p.platforms}
- Built with: ${p.tags.join(", ")}
- Page: ${SITE_URL}/work/${p.slug}
${p.links.map((l) => `- ${l.label}: ${l.href}`).join("\n")}

## Details

${list(p.details)}
`;
}

export function profileMarkdown() {
  return `# ${profile.name}

> ${profile.roleLong}. ${profile.location}. ${profile.availability}.

${profile.summary}

${profile.approach}

## Highlights

${list(highlights)}

## Experience

${experiences
  .map((e) => `### ${e.role}, ${e.company} (${e.period}, ${e.type})\n\n${list(e.points)}`)
  .join("\n\n")}

## Apps and games

${list(projects.map((p) => `[${p.name}](${SITE_URL}/work/${p.slug}): ${p.blurb}`))}

## Skills

${list(skillGroups.map((g) => `${g.title}: ${g.items.join(", ")}`))}

## Certifications (Dicoding Indonesia, Expert level)

${list(certifications.map((c) => `${c.platform} Developer Expert, issued ${c.issued}, valid to ${c.validUntil}: ${c.url}`))}

## Education

${list(education.map((e) => `${e.school}: ${e.detail} (${e.period})`))}

## Languages

${list(languages.map((l) => `${l.name}: ${l.level}`))}

## Questions and answers

${faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}

## Contact

${contact}
`;
}

/** https://llmstxt.org format: a short summary plus links to the Markdown pages. */
export function llmsIndex() {
  return `# ${profile.name}

> ${profile.roleLong}, based in ${profile.location}. ${profile.availability} and freelance work.

${profile.summary}

## Profile

- [Full profile](${SITE_URL}/index.md): experience, skills, certifications, education and contact
- [Everything in one file](${SITE_URL}/llms-full.txt): profile plus every project
- [Résumé (PDF)](${SITE_URL}${resumeUrl})

## Apps and games

${list(projects.map((p) => `[${p.name}](${SITE_URL}/work/${p.slug}/index.md): ${p.blurb}`))}

## Contact

${contact}
`;
}

export function llmsFull() {
  return [profileMarkdown(), ...projects.map(projectMarkdown)].join("\n---\n\n");
}

/** `canonical` points search engines back to the HTML page. */
export function textResponse(body: string, type: "markdown" | "plain", canonical?: string) {
  return new Response(body, {
    headers: {
      "Content-Type": `text/${type}; charset=utf-8`,
      ...(canonical ? { Link: `<${canonical}>; rel="canonical"` } : {}),
    },
  });
}
