/** Slim, discreet notice that this site is a proposal demonstration, not an official JCO website. */
export default function ConceptRibbon() {
  return (
    <div
      role="note"
      aria-label="JCO Website Concept — Proposal Demonstration"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex h-[22px] items-center justify-center gap-2 border-t border-white/10 bg-navy-950/85 px-4 backdrop-blur-md"
    >
      <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-hazard-amber" aria-hidden />
      <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.05em] text-white/85 min-[400px]:text-[10px] min-[400px]:tracking-[0.08em] sm:text-[10.5px] sm:tracking-[0.14em]">
        JCO Website Concept — Proposal Demonstration
      </span>
    </div>
  );
}
