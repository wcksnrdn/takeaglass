export type WallpaperVariant = "aurora" | "stripes" | "paper" | "sunset" | "type";

const TYPE_LINES = [
  "Light bends at the edge of glass.",
  "refraction · dispersion · specular",
  "n₁ sin θ₁ = n₂ sin θ₂",
  "The centre stays clear, the rim does the work.",
  "feDisplacementMap  feImage  feBlend",
  "Liquid glass for the open web.",
];

const TYPE_COLORS = ["#ff6b6b", "#ffd166", "#06d6a0", "#4cc9f0", "#b388ff", "#f5f5f7"];

export function Wallpaper({ variant, className = "" }: { variant: WallpaperVariant; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden wp-${variant} ${className}`}>
      {variant === "aurora" && <AuroraBlobs />}
      {variant === "type" && (
        <div className="flex h-full flex-col justify-center gap-1 px-6 font-semibold leading-none tracking-tight">
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="whitespace-nowrap"
              style={{
                color: TYPE_COLORS[i % TYPE_COLORS.length],
                fontSize: i % 3 === 0 ? 44 : 26,
                transform: `translateX(${((i * 37) % 120) - 60}px)`,
              }}
            >
              {TYPE_LINES[i % TYPE_LINES.length]} {TYPE_LINES[(i + 2) % TYPE_LINES.length]}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AuroraBlobs({ intense = false }: { intense?: boolean }) {
  const o = intense ? 1 : 0.85;
  return (
    <>
      <div
        className="blob"
        style={{ width: "38vw", height: "38vw", left: "4%", top: "8%", background: "#5b3bff", opacity: o }}
      />
      <div
        className="blob"
        style={{
          width: "30vw",
          height: "30vw",
          right: "6%",
          top: "2%",
          background: "#ff2e8a",
          opacity: o,
          animationDelay: "-6s",
        }}
      />
      <div
        className="blob"
        style={{
          width: "34vw",
          height: "26vw",
          left: "34%",
          bottom: "-6%",
          background: "#00c2ff",
          opacity: o * 0.9,
          animationDelay: "-12s",
        }}
      />
      <div
        className="blob"
        style={{
          width: "18vw",
          height: "18vw",
          right: "22%",
          bottom: "18%",
          background: "#ffb020",
          opacity: o * 0.8,
          animationDelay: "-3s",
        }}
      />
    </>
  );
}
