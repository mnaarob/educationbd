import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MathContent } from "@/components/math-content";
import { McqList } from "@/components/mcq-list";
import { PageHeading } from "@/components/page-heading";
import { QaList } from "@/components/qa-list";
import { WorkProblems } from "@/components/work-problems";
import { getChapter } from "@/lib/data";
import {
  getChapterWork,
  isChapterSection,
  sectionLabel,
  sectionsForWork,
} from "@/lib/chapter-work";

type Params = { slug: string; chapter: string; section: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug, chapter: chapterSlug, section } = await params;
  const { chapter } = await getChapter(slug, chapterSlug);
  const label = isChapterSection(section) ? sectionLabel(section) : section;
  return { title: chapter ? `${label} · ${chapter.title_bn}` : label };
}

export default async function ChapterSectionPage({ params }: { params: Promise<Params> }) {
  const { slug, chapter: chapterSlug, section } = await params;
  if (!isChapterSection(section)) notFound();

  const [{ chapter }, work] = await Promise.all([
    getChapter(slug, chapterSlug),
    Promise.resolve(getChapterWork(chapterSlug)),
  ]);

  if (!chapter || !work) notFound();
  if (section === "problems" && !work.problems?.length) notFound();

  const sections = sectionsForWork(work);

  return (
    <main>
      <nav aria-label="Breadcrumb" className="mb-1 text-center font-sans">
        <Link
          href={`/paper/${slug}`}
          className="text-[0.95rem] text-muted no-underline hover:text-accent"
        >
          {chapter.paper.title_bn}
        </Link>
        <span className="mx-2 text-muted" aria-hidden="true">
          ·
        </span>
        <Link
          href={`/paper/${slug}/${chapter.slug}`}
          className="text-[1.125rem] font-medium leading-snug text-ink no-underline hover:text-accent"
        >
          {chapter.title_bn}
        </Link>
      </nav>
      <PageHeading title={sectionLabel(section)} />
      <nav aria-label="Chapter sections" className="mb-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
        {sections.map((item) => (
          <Link
            key={item.id}
            href={`/paper/${slug}/${chapter.slug}/${item.id}`}
            aria-current={item.id === section ? "page" : undefined}
            className={`no-underline hover:text-ink ${item.id === section ? "text-ink" : "text-muted"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      {section === "notes" ? <MathContent markdown={work.notes_md} /> : null}
      {section === "qa" ? <QaList bank={work.qa} /> : null}
      {section === "problems" && work.problems?.length ? (
        <WorkProblems problems={work.problems} />
      ) : null}
      {section === "mcq" ? <McqList questions={work.mcqs} /> : null}
    </main>
  );
}
