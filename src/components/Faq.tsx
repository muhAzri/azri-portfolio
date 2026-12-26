import { Plus } from "lucide-react";
import { Heading } from "./Heading";
import { Topo } from "./Topo";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="gutter section-y relative overflow-clip">
      <Topo />
      <div className="shell relative grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <Heading stacked parts={[{ text: "Quick" }, { text: "answers", serif: true }]} className="text-[clamp(2.9rem,5.6vw,5rem)]" />
        <div className="border-t border-paper-line">
          {faqs.map((f, i) => (
            <details key={f.question} open={i === 0} className="group border-b border-paper-line">
              <summary className="flex min-h-11 cursor-pointer select-none items-center justify-between gap-4 py-4">
                <h3 className="text-[19px] font-bold">{f.question}</h3>
                <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-500 ease-out-expo group-open:rotate-45" />
              </summary>
              <p className="max-w-[68ch] pb-5 leading-[1.65] text-paper-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
