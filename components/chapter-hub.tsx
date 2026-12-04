import Link from "next/link";
import { getChapterWork, sectionsForWork } from "@/lib/chapter-work";

const hints: Record<string, string> = {
  notes: "অধ্যায়ের মূল পাঠ",
  qa: "সংক্ষিপ্ত প্রশ্নোত্তর",
  problems: "হিসাব ও সমাধান",
  mcq: "চার অপশনের প্রশ্ন",
};

export function ChapterHub({
  paperSlug,
  chapterSlug,
}: {
  paperSlug: string;
  chapterSlug: string;
}) {
  const sections = sectionsForWork(getChapterWork(chapterSlug));
  return (
    <ul className="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      {sections.map((section) => (
        <li key={section.id}>
          <Link
            href={`/paper/${paperSlug}/${chapterSlug}/${section.id}`}
            className="night-focus block border border-rule px-6 py-7 no-underline hover:border-ink"
          >
            <span className="block font-serif text-[1.45rem] font-bold tracking-[-0.03em] text-ink">
              {section.label}
            </span>
            <span className="mt-2 block text-sm text-body">{hints[section.id]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
