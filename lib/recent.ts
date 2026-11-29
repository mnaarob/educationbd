export type RecentOpen = {
  href: string;
  title: string;
  chapter: string;
};

export const RECENT_OPENS_KEY = "edubd-recent-opens-v1";
export const RECENT_OPENS_LIMIT = 6;

export function parseRecentOpens(raw: string): RecentOpen[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const items: RecentOpen[] = [];
    for (const value of parsed) {
      if (items.length >= RECENT_OPENS_LIMIT) break;
      if (!value || typeof value !== "object") continue;
      const row = value as Record<string, unknown>;
      if (typeof row.href !== "string" || !row.href.startsWith("/")) continue;
      if (row.href.length > 240) continue;
      if (typeof row.title !== "string") continue;
      const title = row.title.trim();
      if (!title || title.length > 180) continue;
      const chapter = typeof row.chapter === "string" ? row.chapter.trim().slice(0, 180) : "";
      items.push({ href: row.href, title, chapter });
    }
    return items;
  } catch {
    return [];
  }
}

export function readRecentOpens(): RecentOpen[] {
  if (typeof window === "undefined") return [];
  try {
    return parseRecentOpens(localStorage.getItem(RECENT_OPENS_KEY) ?? "");
  } catch {
    return [];
  }
}

export function rememberOpen(item: RecentOpen) {
  if (typeof window === "undefined") return;
  const title = item.title.trim();
  if (!item.href.startsWith("/") || !title) return;
  const next = [
    { href: item.href, title, chapter: item.chapter.trim() },
    ...readRecentOpens().filter((row) => row.href !== item.href),
  ].slice(0, RECENT_OPENS_LIMIT);
  try {
    localStorage.setItem(RECENT_OPENS_KEY, JSON.stringify(next));
  } catch {
    // The page still opens if storage is blocked or full.
  }
}
