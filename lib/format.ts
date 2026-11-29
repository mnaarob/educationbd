const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function bnDigits(value: number) {
  return String(value).replace(/\d/g, (digit) => banglaDigits[Number(digit)] ?? digit);
}

export function excerpt(markdown: string, max = 140) {
  const plain = markdown
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/[#>*_`[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= max) return plain;
  return `${plain.slice(0, max).trim()}…`;
}

const localOrigin = "https://edubd.local";

export function safeNext(value: string | null | undefined) {
  if (!value || value.length > 512) return "/";
  if (/[\u0000-\u001F\u007F\\]/.test(value)) return "/";

  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return "/";
  }
  if (/[\u0000-\u001F\u007F\\]/.test(decoded)) return "/";
  if (!decoded.startsWith("/") || decoded.startsWith("//")) return "/";

  try {
    const url = new URL(decoded, localOrigin);
    if (url.origin !== localOrigin || url.username || url.password) return "/";
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return "/";
  }
}

export function isMissingSchema(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = error.message ?? "";
  return (
    error.code === "PGRST205" ||
    error.code === "42P01" ||
    message.includes("schema cache") ||
    message.includes("does not exist")
  );
}
