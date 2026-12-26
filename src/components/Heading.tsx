type Part = { text: string; serif?: boolean; accent?: boolean };

/** Two-voice section heading: condensed heavy caps next to serif caps. */
export function Heading({
  parts,
  stacked = false,
  className = "",
}: {
  parts: Part[];
  stacked?: boolean;
  className?: string;
}) {
  return (
    <h2 data-wipe className={`leading-[0.92] ${className}`}>
      {parts.map((p, i) => (
        <span
          key={p.text}
          className={`${p.serif ? "display-serif" : "display-heavy"} ${p.accent ? "text-accent" : ""} ${stacked ? "block" : ""}`}
        >
          {p.text}
          {i < parts.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
