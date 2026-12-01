/** Wordmark built for the demo (no official logo supplied — [TO CONFIRM]). */
export default function Logo({ dark = false }: { dark?: boolean }) {
  const ink = dark ? '#0E2A47' : '#FFFFFF';
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden className="shrink-0">
        <rect x="1" y="1" width="42" height="42" rx="3" fill="none" stroke={ink} strokeOpacity=".35" />
        <path d="M8 33h28" stroke="#F2B200" strokeWidth="2.5" />
        <path d="M12 26V12h4v14M20 26V9h4v17M28 26V15h4v11" fill={ink} />
        <circle cx="34" cy="10" r="3" fill="#E8611A" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[26px] font-bold tracking-[0.04em] sm:text-[28px]" style={{ color: ink }}>JCO</span>
        <span className="mt-0.5 hidden font-mono text-[9.5px] uppercase tracking-[0.16em] min-[400px]:block" style={{ color: ink, opacity: 0.8 }}>Oil & Gas Services Ltd</span>
      </span>
    </span>
  );
}
