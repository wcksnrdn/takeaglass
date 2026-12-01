import { useId } from "react";

export function Logo({ size = 22 }: { size?: number }) {
  // useId output can contain characters that break url(#…) references
  const id = `logo-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ab4ff" />
          <stop offset="0.5" stopColor="#c58cff" />
          <stop offset="1" stopColor="#ff7eb3" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="10" fill={`url(#${id})`} opacity="0.9" />
      <rect
        x="2.75"
        y="2.75"
        width="26.5"
        height="26.5"
        rx="9.25"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <path
        d="M9 12c2-3 6-4 9-3"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        strokeOpacity="0.9"
      />
    </svg>
  );
}
