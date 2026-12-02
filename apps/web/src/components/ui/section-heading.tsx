import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: ReactNode; body: string }) {
  return (
    <div className="max-w-2xl">
      <div className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">{eyebrow}</div>
      <h2 className="mt-4 text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance sm:text-[3.25rem]">
        {title}
      </h2>
      <p className="mt-5 text-[17px] leading-relaxed text-pretty text-muted">{body}</p>
    </div>
  );
}

/** Serif italic accent inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal tracking-[-0.015em] italic">{children}</span>;
}
