import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        color: "#f5f5f7",
        background:
          "radial-gradient(circle at 18% 30%, #5b3bff 0, transparent 42%), radial-gradient(circle at 85% 20%, #ff2e8a 0, transparent 40%), radial-gradient(circle at 60% 100%, #00c2ff 0, transparent 45%), #07070b",
      }}
    >
      <div style={{ fontSize: 30, opacity: 0.7, letterSpacing: -0.5 }}>{site.name}</div>
      <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -4, marginTop: 24 }}>
        Glass that actually bends light.
      </div>
      <div style={{ fontSize: 32, opacity: 0.7, marginTop: 36 }}>Refraction · specular rims · chromatic dispersion</div>
      <div
        style={{
          position: "absolute",
          right: 90,
          bottom: 70,
          width: 220,
          height: 220,
          borderRadius: 220,
          border: "2px solid rgba(255,255,255,0.6)",
          background: "rgba(255,255,255,0.08)",
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.6), 0 30px 60px rgba(0,0,0,0.4)",
        }}
      />
    </div>,
    size,
  );
}
