/** schema.org graphs, built from content.ts. */
import {
  SITE_URL,
  certifications,
  faqs,
  profile,
  projects,
  skillGroups,
  socials,
  type Project,
} from "./content";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const person = { "@id": PERSON_ID };

export const projectUrl = (p: Project) => `${SITE_URL}/work/${p.slug}`;

/** Site-wide: who this is and what the site is. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: profile.name,
      alternateName: "Muhammad Azri",
      jobTitle: profile.role,
      description: profile.summary,
      email: profile.email,
      url: SITE_URL,
      image: `${SITE_URL}${profile.photo}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Depok",
        addressRegion: "Greater Jakarta",
        addressCountry: "ID",
      },
      sameAs: [socials.github, socials.linkedin, socials.googlePlay],
      knowsAbout: ["Android development", "iOS development", ...skillGroups.flatMap((g) => g.items)],
      knowsLanguage: ["id", "en"],
      worksFor: ["Koda Tech Academy", "Dicoding Indonesia"].map((name) => ({ "@type": "Organization", name })),
      hasCredential: certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: `Dicoding ${c.platform} Developer Expert`,
        credentialCategory: "certificate",
        url: c.url,
        recognizedBy: { "@type": "Organization", name: "Dicoding Indonesia" },
      })),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: profile.name,
      inLanguage: "en",
      publisher: person,
    },
  ],
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${profile.name} | ${profile.role}`,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: person,
    },
    {
      "@type": "ItemList",
      name: "Apps and games",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: projectUrl(p),
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export function projectSchema(p: Project) {
  const isGame = p.category === "GameApplication";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isGame ? ["VideoGame", "MobileApplication"] : "MobileApplication",
        name: p.name,
        description: p.blurb,
        url: projectUrl(p),
        applicationCategory: p.category,
        operatingSystem: p.platforms,
        sameAs: p.links.map((l) => l.href),
        // Client work: Azri contributed but did not publish it as their own.
        ...(p.role === "Freelance developer" ? { contributor: person } : { author: person, creator: person }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: p.name, item: projectUrl(p) },
        ],
      },
    ],
  };
}
