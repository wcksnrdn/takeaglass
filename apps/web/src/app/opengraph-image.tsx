import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bands = ["#141f45", "#1d2f66", "#2b4590", "#4a68b8", "#c98a72", "#efc9a8"];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "linear-gradient(#070b1d, #18264f)",
        color: "#f2f1ee",
      }}
    >
      {bands.map((color, i) => (
        <div
          key={color}
          style={{
            position: "absolute",
            left: -200,
            right: -200,
            top: 250 + i * 62,
            height: 900,
            borderRadius: "50%",
            background: color,
            transform: `rotate(${i % 2 ? -3 : 2}deg)`,
          }}
        />
      ))}
      <div style={{ display: "flex", flexDirection: "column", padding: 88, position: "relative" }}>
        <div style={{ fontSize: 28, opacity: 0.7 }}>{site.name}</div>
        <div style={{ fontSize: 96, fontWeight: 500, letterSpacing: -4, lineHeight: 1, marginTop: 20 }}>
          Glass that bends light.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 250,
          width: 240,
          height: 240,
          borderRadius: 240,
          border: "1.5px solid rgba(255,255,255,0.55)",
          background: "rgba(255,255,255,0.06)",
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.5), 0 30px 60px rgba(0,0,0,0.35)",
        }}
      />
    </div>,
    size,
  );
}
