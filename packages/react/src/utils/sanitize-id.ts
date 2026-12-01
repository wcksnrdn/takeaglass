/** `useId` output contains characters that break `url(#id)` in CSS. */
export const toCssId = (prefix: string, id: string) => `${prefix}-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
