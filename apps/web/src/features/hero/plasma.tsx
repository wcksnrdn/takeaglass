"use client";

import { useEffect, useRef, type RefObject } from "react";

export interface LensLight {
  x: number;
  y: number;
  size: number;
}

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Domain-warped fbm: slow currents of light in a restrained palette, plus a
// pool of light under the lens so the glass always has something bright to bend.
const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uLens;
uniform float uLensR;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float aspect = uRes.x / uRes.y;
  vec2 uv = frag / uRes.y;
  float t = uTime * 0.035;

  // smoke: domain-warped fbm
  vec2 q = vec2(fbm(uv * 0.9 + vec2(0.0, t)), fbm(uv * 0.9 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(uv * 0.9 + 2.4 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(uv * 0.9 + 2.4 * q + vec2(8.3, 2.8) - t * 1.2));
  float f = fbm(uv * 0.9 + 2.4 * r);
  float smoke = smoothstep(0.2, 0.9, f);

  vec3 col = vec3(0.014, 0.016, 0.03);
  vec3 deep = vec3(0.06, 0.09, 0.24);
  vec3 cobalt = vec3(0.26, 0.42, 1.0);
  vec3 amber = vec3(1.0, 0.6, 0.34);

  // two broad lights drifting slowly, seen through the smoke. Keeping them apart
  // keeps the colours clean instead of mixing into grey-violet.
  vec2 w = uv + (r - 0.5) * 0.35;
  vec2 p1 = vec2(aspect * (0.7 + 0.1 * sin(t * 2.1)), 0.52 + 0.12 * cos(t * 1.7));
  vec2 p2 = vec2(aspect * (0.2 + 0.08 * cos(t * 1.6)), 0.26 + 0.1 * sin(t * 2.3));
  float l1 = exp(-pow(distance(w, p1) / 0.45, 2.0));
  float l2 = exp(-pow(distance(w, p2) / 0.42, 2.0));

  col += deep * smoke * 0.9;
  col += cobalt * l1 * (0.22 + 1.1 * smoke * smoke);
  col += amber * l2 * (0.3 + 1.5 * smoke * smoke);

  // thin luminous filaments where the warp folds over itself
  float filament = pow(1.0 - abs(f * 2.0 - 1.1), 16.0);
  col += (cobalt * l1 + amber * l2 + 0.06) * filament * 1.3;

  // light pooled under the lens, so the glass has something bright to bend
  vec2 lp = vec2(uLens.x, uRes.y - uLens.y);
  float d = distance(frag, lp) / max(uLensR, 1.0);
  col += mix(amber, cobalt, 0.5) * 0.16 * exp(-d * d * 1.3) * (0.6 + smoke);

  // vignette, a little stronger at the top where the nav sits
  vec2 c = frag / uRes - vec2(0.5, 0.45);
  col *= clamp(1.0 - dot(c * vec2(0.85, 1.25), c * vec2(0.85, 1.25)) * 1.1, 0.0, 1.0);

  // soft tone curve so bright folds glow instead of clipping
  col = 1.0 - exp(-col * 1.35);

  // dither against banding in the dark gradients
  col += (hash(frag + fract(uTime)) - 0.5) * (2.0 / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

/** Rendered below device resolution: the light is soft, so nobody can tell, and it's 4–6× cheaper. */
const RENDER_SCALE = 0.55;
const FRAME_MS = 1000 / 30;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed");
  }
  return shader;
}

/**
 * Slow-moving "plasma" light behind the hero. Falls back to a static CSS
 * gradient without WebGL, pauses off screen and in background tabs, and
 * renders a single still frame for reduced motion.
 */
export function Plasma({ lens }: { lens: RefObject<LensLight> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl || gl.isContextLost()) return; // CSS fallback stays visible

    let program: WebGLProgram;
    try {
      program = gl.createProgram()!;
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    } catch (error) {
      // fall back to the CSS gradient, but don't hide a broken shader in development
      if (process.env.NODE_ENV !== "production") console.warn("[plasma]", error);
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uLens = gl.getUniformLocation(program, "uLens");
    const uLensR = gl.getUniformLocation(program, "uLensR");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scale = 1;
    const resize = () => {
      scale = Math.min(2, window.devicePixelRatio || 1) * RENDER_SCALE;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const draw = (time: number) => {
      const l = lens.current;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time / 1000);
      gl.uniform2f(uLens, l.x * scale, l.y * scale);
      gl.uniform1f(uLensR, (l.size / 2) * scale);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let frame = 0;
    let last = 0;
    let visible = true;
    const loop = (t: number) => {
      if (t - last >= FRAME_MS) {
        last = t;
        draw(t);
      }
      frame = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!frame && visible && !document.hidden && !reduced) frame = requestAnimationFrame(loop);
    };

    canvas.style.opacity = "1";
    if (reduced) {
      draw(12_000);
    } else {
      frame = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(12_000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", wake);

    // if the GPU drops the context, fall back to the CSS gradient underneath
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frame);
      frame = 0;
      canvas.style.opacity = "0";
    };
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
      canvas.removeEventListener("webglcontextlost", lost);
      // Free GPU objects but keep the context: effects can re-run (Strict Mode,
      // fast refresh) on the same canvas, and a lost context can't be reused.
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [lens]);

  return (
    <div aria-hidden className="absolute inset-0 -z-20">
      {/* static stand-in until (or instead of) WebGL */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_55%,rgba(48,70,150,0.35),transparent_70%),radial-gradient(40%_35%_at_30%_70%,rgba(200,130,90,0.18),transparent_70%),#05060a]" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-0 transition-opacity duration-1000" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
