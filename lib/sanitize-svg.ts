const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dangerousSvg =
  /<\s*(?:script|foreignObject|iframe|embed|object|handler)\b|\son[a-z]+\s*=|javascript\s*:|data\s*:\s*text\/html|<\s*(?:set|animate|animateTransform|animateMotion)\b[^>]*\battributeName\s*=\s*['"]?\s*on/i;

export function isDiagramSlug(slug: string) {
  return slugPattern.test(slug);
}

export function sanitizeSvg(raw: string) {
  const body = raw.trim().replace(/^\uFEFF/, "").replace(/^<\?xml\b[^?]*\?>\s*/i, "");
  if (!/^<svg[\s>]/i.test(body) || !/<\/svg>\s*$/i.test(body)) return null;
  if (dangerousSvg.test(body)) return null;
  return body;
}
