import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GlassButton, GlassCard, GlassSegmented, GlassSwitch, LiquidGlass } from "../src";

// Server rendering is the contract that matters most for Next.js / Remix:
// no DOM access during render, and deterministic fallback markup.

describe("LiquidGlass (server render)", () => {
  it("renders a div with the frosted fallback", () => {
    const html = renderToString(<LiquidGlass>hello</LiquidGlass>);
    expect(html).toMatch(/^<style[^>]*>/);
    expect(html).toContain('class="lg"');
    expect(html).toContain("backdrop-filter:blur(10px) saturate(1.6)");
    expect(html).toContain("border-radius:28px");
    expect(html).toContain(">hello</div>");
  });

  it("does not render the SVG filter until it can refract", () => {
    expect(renderToString(<LiquidGlass />)).not.toContain("<filter");
  });

  it("renders as any element and forwards props", () => {
    const html = renderToString(
      <LiquidGlass as="a" href="/docs" className="nav" radius={999} data-testid="x">
        Docs
      </LiquidGlass>,
    );
    expect(html).toContain('<a class="lg nav"');
    expect(html).toContain('href="/docs"');
    expect(html).toContain('data-testid="x"');
    expect(html).toContain("border-radius:999px");
  });

  it("lets style override computed glass styles", () => {
    const html = renderToString(<LiquidGlass style={{ borderRadius: 4, padding: 12 }} />);
    expect(html).toContain("border-radius:4px");
    expect(html).toContain("padding:12px");
  });

  it("respects shadow={false} and tint", () => {
    const html = renderToString(<LiquidGlass shadow={false} tint="red" />);
    expect(html).not.toContain("0 10px 40px");
    expect(html).toContain("linear-gradient(red, red)");
  });

  it("injects the base stylesheet once per render tree", () => {
    const html = renderToString(
      <>
        <LiquidGlass />
        <LiquidGlass />
      </>,
    );
    expect(html.match(/data-href="take-a-glass"/g)).toHaveLength(1);
  });
});

describe("components (server render)", () => {
  it("GlassButton is a pressable button", () => {
    const html = renderToString(<GlassButton size="sm">Go</GlassButton>);
    expect(html).toMatch(/<button[^>]*class="lg lg-press"/);
    expect(html).toMatch(/<button[^>]*type="button"/);
    expect(html).toContain("height:36px");
  });

  it("GlassCard has padding defaults", () => {
    expect(renderToString(<GlassCard />)).toContain("padding:24px");
  });

  it("GlassSwitch exposes switch semantics", () => {
    expect(renderToString(<GlassSwitch defaultChecked aria-label="Wi-Fi" />)).toMatch(
      /role="switch" aria-checked="true"/,
    );
    expect(renderToString(<GlassSwitch aria-label="Wi-Fi" />)).toContain('aria-checked="false"');
  });

  it("GlassSegmented exposes tab semantics", () => {
    const html = renderToString(
      <GlassSegmented
        aria-label="View"
        defaultValue="b"
        options={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    expect(html).toContain('role="tablist"');
    expect(html.match(/role="tab"/g)).toHaveLength(2);
    expect(html).toMatch(/aria-selected="true"[^>]*>B</);
  });
});
