/**
 * Whether the browser can use an SVG filter as a `backdrop-filter`.
 *
 * Only Chromium can today. Safari and Firefox parse `backdrop-filter: url(#id)`
 * but render nothing, and `CSS.supports` reports `true` there, so we detect
 * the engine instead.
 */
export function supportsSvgBackdropFilter(nav: Navigator | undefined = globalThis.navigator): boolean {
  if (!nav) return false;
  const brands = (nav as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  if (brands?.some((b) => b.brand === "Chromium")) return true;
  const ua = nav.userAgent;
  // CriOS/EdgiOS are WebKit under the hood on iOS.
  return /Chrome\/|Chromium\//.test(ua) && !/Firefox\/|FxiOS|CriOS|EdgiOS/.test(ua);
}
