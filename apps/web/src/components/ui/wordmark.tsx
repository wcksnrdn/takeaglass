/**
 * Brand mark: a tumbler with a slowly moving water line — "take a glass",
 * taken literally. Monochrome, so it inherits the surrounding text colour.
 */
export function TumblerMark({ size = 22, className = "" }: { size?: number; className?: string }) {
  // One wave period is 12 units; the path spans four so it can loop seamlessly.
  const wave = "M-12 11.5q3-1.7 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <defs>
        <clipPath id="tumbler-inside">
          <path d="M5.3 3.6h13.4l-1.5 15.7a1.6 1.6 0 0 1-1.6 1.5H8.4a1.6 1.6 0 0 1-1.6-1.5L5.3 3.6z" />
        </clipPath>
      </defs>
      <g clipPath="url(#tumbler-inside)">
        <g className="tumbler-wave">
          <path d={`${wave}V24H-12z`} fill="currentColor" fillOpacity="0.22" />
          <path d={wave} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>
      <path
        d="M4.5 3h15l-1.6 16.4a2.2 2.2 0 0 1-2.2 2H8.3a2.2 2.2 0 0 1-2.2-2L4.5 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M7.6 6.2l.8 8.6" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/** "take a glass" — quiet sans, then the serif italic carries the name. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`group/wordmark inline-flex items-center gap-2 ${className}`}>
      <TumblerMark size={22} className="-mt-0.5 shrink-0" />
      <span className="flex items-baseline gap-[0.28em] leading-none whitespace-nowrap">
        <span className="text-[15px] tracking-[-0.01em] text-muted">take a</span>
        <span className="font-serif text-[22px] tracking-[-0.01em] text-foreground italic">glass</span>
      </span>
    </span>
  );
}
