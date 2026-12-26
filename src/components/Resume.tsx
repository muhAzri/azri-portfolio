"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, Expand, X } from "lucide-react";
import { Heading } from "./Heading";
import { profile, resumeFilename, resumeUrl } from "@/lib/content";

const btn =
  "inline-flex min-h-[50px] items-center gap-2 whitespace-nowrap rounded-xl px-5 text-[15px] font-bold transition-transform duration-500 ease-out-expo hover:-translate-y-[3px] active:scale-[0.97]";
const btnSolid = `${btn} bg-paper-fg text-paper`;
const btnGhost = `${btn} border-[1.5px] border-paper-fg`;

export function Resume() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section id="resume" className="gutter section-y">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:self-center">
          <Heading
            stacked
            parts={[{ text: "The full" }, { text: "résumé", serif: true }]}
            className="text-[clamp(2.9rem,5.6vw,5rem)]"
          />
          <p className="mt-5 max-w-[40ch] leading-relaxed text-paper-muted">
            Preview it here, open it full screen to zoom, or download the PDF.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href={resumeUrl} download={resumeFilename} className={btnSolid}>
              <Download className="size-4" />
              Download PDF
            </a>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={btnGhost}>
              <ExternalLink className="size-4" />
              Open
            </a>
            <button type="button" onClick={() => setOpen(true)} className={`${btnGhost} max-md:hidden`}>
              <Expand className="size-4" />
              Full screen
            </button>
          </div>
        </div>

        {/* Desktop preview only. Mobile browsers rarely render PDFs inline. */}
        <div data-rise className="hidden md:block">
          <iframe
            title={`${profile.name} Résumé`}
            src={`${resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
            loading="lazy"
            className="mx-auto aspect-[1/1.414] w-full max-w-xl rounded-2xl border border-paper-line bg-white"
          />
        </div>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Résumé full screen" className="fixed inset-0 z-50 flex flex-col bg-paper">
          <div className="flex items-center justify-between gap-3 border-b border-paper-line px-5 py-3">
            <span className="truncate font-mono text-xs text-paper-muted">{resumeFilename}</span>
            <div className="flex items-center gap-2">
              <a href={resumeUrl} download={resumeFilename} className={btnSolid}>
                <Download className="size-4" />
                Download PDF
              </a>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className={`${btnGhost} px-3.5`}>
                <X className="size-5" />
              </button>
            </div>
          </div>
          <iframe title={`${profile.name} Résumé (full screen)`} src={`${resumeUrl}#view=FitH`} className="min-h-0 flex-1 bg-white" />
        </div>
      )}
    </section>
  );
}
