export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-sm font-medium tracking-wide text-[#a9c4ff]">{eyebrow}</div>
      <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{body}</p>
    </div>
  );
}
