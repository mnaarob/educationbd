import type { RecentOpen } from "@/lib/recent";

export const SHELF_COOKIE = "edubd-shelf";
export const SHELF_EVENT = "edubd-shelf";

export type Shelf = "ssc" | "hsc";

export function parseShelf(value: string | null | undefined): Shelf | null {
  return value === "ssc" || value === "hsc" ? value : null;
}

export function shelfLabel(shelf: Shelf) {
  return shelf === "ssc" ? "এসএসসি" : "এইচএসসি";
}

export function shelfFromPath(pathname: string): Shelf | null {
  if (pathname === "/ssc" || pathname.startsWith("/ssc/")) return "ssc";
  if (pathname === "/hsc" || pathname.startsWith("/hsc/")) return "hsc";
  if (pathname.startsWith("/subject/ssc-") || pathname.startsWith("/paper/ssc-")) return "ssc";
  if (
    /^\/subject\/(bangla|english|math|physics|chemistry|biology)(\/|$)/.test(pathname) ||
    /^\/paper\/(prothom|ditiyo|bangla-|english-|math-|chemistry-|biology-)/.test(pathname) ||
    pathname === "/problem" ||
    pathname.startsWith("/problem/")
  ) {
    return "hsc";
  }
  return null;
}

export function hrefMatchesShelf(href: string, shelf: Shelf) {
  const ssc = href.includes("/ssc-");
  return shelf === "ssc" ? ssc : !ssc;
}

export function readShelfCookie() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${SHELF_COOKIE}=(ssc|hsc)(?:;|$)`));
  return parseShelf(match?.[1]);
}

export function chooseShelf(shelf: Shelf) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SHELF_COOKIE}=${shelf}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(SHELF_EVENT, { detail: shelf }));
}

export const shelfSubjects: Record<Shelf, { href: string; label: string; match: string[] }[]> = {
  hsc: [
    { href: "/subject/bangla", label: "বাংলা", match: ["/paper/bangla-"] },
    { href: "/subject/english", label: "ইংরেজি", match: ["/paper/english-"] },
    { href: "/subject/math", label: "গণিত", match: ["/paper/math-"] },
    { href: "/subject/physics", label: "পদার্থ", match: ["/paper/prothom", "/paper/ditiyo", "/problem"] },
    { href: "/subject/chemistry", label: "রসায়ন", match: ["/paper/chemistry-"] },
    { href: "/subject/biology", label: "জীববিজ্ঞান", match: ["/paper/biology-"] },
  ],
  ssc: [
    { href: "/subject/ssc-bangla", label: "বাংলা", match: ["/paper/ssc-bangla-"] },
    { href: "/subject/ssc-english", label: "ইংরেজি", match: ["/paper/ssc-english-"] },
    { href: "/subject/ssc-math", label: "গণিত", match: ["/paper/ssc-math-", "/paper/ssc-higher-math"] },
    { href: "/subject/ssc-physics", label: "পদার্থ", match: ["/paper/ssc-physics"] },
    { href: "/subject/ssc-chemistry", label: "রসায়ন", match: ["/paper/ssc-chemistry"] },
    { href: "/subject/ssc-biology", label: "জীববিজ্ঞান", match: ["/paper/ssc-biology"] },
  ],
};

export const shelfSuggestions: Record<Shelf, RecentOpen[]> = {
  ssc: [
    { href: "/paper/ssc-bangla-prothom/ssc-bn-protyupokar", title: "প্রত্যুপকার", chapter: "বাংলা" },
    { href: "/paper/ssc-english-prothom/ssc-en-sense-of-self", title: "Sense of Self", chapter: "English" },
    { href: "/paper/ssc-math-general/ssc-m-real", title: "বাস্তব সংখ্যা", chapter: "গণিত" },
    { href: "/paper/ssc-physics/ssc-ph-measure", title: "ভৌত রাশি এবং তাদের পরিমাপ", chapter: "পদার্থবিজ্ঞান" },
    { href: "/paper/ssc-chemistry/ssc-ch-idea", title: "রসায়নের ধারণা", chapter: "রসায়ন" },
    { href: "/paper/ssc-biology/ssc-bio-life", title: "জীবন পাঠ", chapter: "জীববিজ্ঞান" },
  ],
  hsc: [
    { href: "/paper/bangla-prothom/bn-nabya", title: "বাঙ্গালার নব্য লেখকদিগের প্রতি নিবেদন", chapter: "বাংলা" },
    { href: "/paper/english-prothom/en-education-life", title: "Education and Life", chapter: "English" },
    { href: "/paper/math-prothom/math-matrix", title: "ম্যাট্রিক্স ও নির্ণায়ক", chapter: "গণিত" },
    { href: "/paper/prothom/voutojagat", title: "ভৌতজগৎ ও পরিমাপ", chapter: "পদার্থবিজ্ঞান" },
    { href: "/paper/chemistry-prothom/chem-lab-safety", title: "ল্যাবরেটরির নিরাপদ ব্যবহার", chapter: "রসায়ন" },
    { href: "/paper/biology-prothom/bio-cell", title: "কোষ ও এর গঠন", chapter: "জীববিজ্ঞান" },
  ],
};
