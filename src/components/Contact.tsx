import { ArrowUpRight } from "lucide-react";
import { Heading } from "./Heading";
import { GitHubIcon, LinkedInIcon, GooglePlayIcon } from "./icons";
import { profile, resumeUrl, socials } from "@/lib/content";

const links = [
  { label: "GitHub", href: socials.github, icon: GitHubIcon },
  { label: "LinkedIn", href: socials.linkedin, icon: LinkedInIcon },
  { label: "Google Play", href: socials.googlePlay, icon: GooglePlayIcon },
  { label: "Résumé PDF", href: resumeUrl, icon: ArrowUpRight },
];

export function Contact() {
  return (
    <footer id="contact" className="gutter overflow-clip bg-band pb-8 pt-[clamp(3.25rem,5.5vw,5rem)] text-band-fg">
      <div className="shell flex flex-col items-start gap-7">
        <Heading
          stacked
          parts={[{ text: "Have a mobile" }, { text: "project in mind?", serif: true, accent: true }]}
          className="text-[clamp(3rem,9vw,8rem)]"
        />
        <p className="max-w-[48ch] text-[19px] leading-relaxed text-band-muted">
          Open to mobile engineering roles and freelance work. Email is the fastest way to reach me.
        </p>
        <a
          href={socials.email}
          className="inline-flex min-h-16 max-w-full items-center gap-3 rounded-xl bg-accent px-5 text-[clamp(0.95rem,2.2vw,1.6rem)] font-bold text-ink transition-transform duration-500 ease-out-expo hover:-translate-y-[3px]"
        >
          <span className="min-w-0 break-all">{profile.email}</span>
          <ArrowUpRight className="size-5 shrink-0" />
        </a>
        <ul className="flex flex-wrap gap-2.5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border-[1.5px] border-band-line px-5 text-[15px] font-bold transition-colors hover:border-accent"
              >
                <l.icon className="size-[18px]" />
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap justify-between gap-3 self-stretch border-t border-band-line pt-6 text-sm text-band-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            {profile.location} ·{" "}
            <a href="/llms.txt" className="underline underline-offset-4">
              llms.txt
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
