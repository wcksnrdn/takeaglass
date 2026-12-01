export function MapPreview({
  label,
  src,
  aspect,
  dark,
}: {
  label: string;
  src?: string;
  aspect: number;
  dark?: boolean;
}) {
  return (
    <figure>
      <div
        className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-line p-2 ${dark ? "bg-black" : "bg-[#808080]"}`}
      >
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={`${label} map`} className="max-h-full max-w-full" style={{ aspectRatio: aspect }} />
        )}
      </div>
      <figcaption className="mt-1.5 text-center text-[11px] text-subtle">{label}</figcaption>
    </figure>
  );
}
