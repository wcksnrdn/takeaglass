/** A drop of glass: a ring with a single highlight. Monochrome on purpose. */
export function Logo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="13" fill="currentColor" fillOpacity="0.08" />
      <circle cx="16" cy="16" r="12.25" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.5" />
      <path d="M9.5 13.5a7 7 0 0 1 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
