import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, SetupNotice } from "@/components/page-heading";
import { RecordOpen } from "@/components/record-open";
import { StoryCard, StoryGrid } from "@/components/story-card";
import { ChapterHub } from "@/components/chapter-hub";
import { isEnglishSlug } from "@/lib/catalog";
import { getViewer } from "@/lib/auth";
import { getChapterWork } from "@/lib/chapter-work";
import { getChapter, listProblems, listTopics } from "@/lib/data";
import { bnDigits, excerpt, isMissingSchema } from "@/lib/format";

function topicDiagram(slug: string) {
  const folder = slug.startsWith("bio2-") ? "bio2" : "bio1";
  return `/diagrams/${folder}/${slug}.svg`;
}

type Params = { slug: string; chapter: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug, chapter: chapterSlug } = await params;
  const { chapter } = await getChapter(slug, chapterSlug);
  return { title: chapter ? chapter.title_bn : isEnglishSlug(slug) ? "Chapter" : "অধ্যায়" };
}

export default async function ChapterPage({ params }: { params: Promise<Params> }) {
  const { slug, chapter: chapterSlug } = await params;
  const [{ chapter, error }, viewer] = await Promise.all([
    getChapter(slug, chapterSlug),
    getViewer(),
  ]);

  if (isMissingSchema(error)) {
    return (
      <main>
        <PageHeading title="অধ্যায়" />
        <SetupNotice />
      </main>
    );
  }

  if (!chapter) notFound();

  const english = isEnglishSlug(slug);
  const work = getChapterWork(chapter.slug);
  const [{ problems }, { topics }] = await Promise.all([
    listProblems(chapter.id, viewer.userId),
    listTopics(chapter.id),
  ]);
  const solved = problems.filter((problem) => problem.solved).length;

  return (
    <main>
      <RecordOpen
        href={`/paper/${slug}/${chapter.slug}`}
        title={chapter.title_bn}
        chapter={chapter.paper.title_bn}
      />
      <p className="text-center font-sans text-[0.95rem] text-muted">
        <Link href={`/paper/${slug}`} className="text-muted no-underline hover:text-accent">
          {chapter.paper.title_bn}
        </Link>
      </p>
      <PageHeading
        title={english ? `Chapter: ${chapter.title_bn}` : `অধ্যায়: ${chapter.title_bn}`}
        subtitle={
          viewer.userId && problems.length > 0
            ? english
              ? `${chapter.summary_bn} ${solved} solved, ${problems.length} in all.`
              : `${chapter.summary_bn} ${bnDigits(solved)}টি সমাধান হয়েছে, মোট ${bnDigits(problems.length)}টি।`
            : chapter.summary_bn
        }
      />
      {work ? (
        <div className="mb-14">
          <ChapterHub paperSlug={slug} chapterSlug={chapter.slug} />
        </div>
      ) : null}
      {topics.length > 0 ? (
        <StoryGrid>
          {topics.map((topic) => (
            <StoryCard
              key={topic.id}
              href={`/topic/${topic.slug}`}
              number={topic.sort_order}
              label={chapter.title_bn}
              title={topic.title_bn}
              excerpt={topic.excerpt}
              action="পড়ুন"
              image={topicDiagram(topic.slug)}
              imageAlt={topic.title_bn}
              imageTone="figure"
            />
          ))}
        </StoryGrid>
      ) : null}
      {problems.length === 0 && topics.length === 0 && !work ? (
        <p className="text-center leading-8 text-body">
          {english
            ? "No problems have been added to this chapter yet."
            : "এই অধ্যায়ে এখনো কোনো সমস্যা যোগ হয়নি।"}
        </p>
      ) : null}
      {problems.length > 0 ? (
        <div className={topics.length > 0 ? "mt-16" : undefined}>
          <StoryGrid>
            {problems.map((problem) => (
              <StoryCard
                key={problem.id}
                href={`/problem/${problem.slug}`}
                number={problem.sort_order}
                label={problem.reference_label || chapter.title_bn}
                title={problem.title_bn}
                excerpt={excerpt(problem.statement_md)}
                solved={problem.solved}
                action={english ? "Solutions" : "সমাধান"}
                numerals={english ? "en" : "bn"}
              />
            ))}
          </StoryGrid>
        </div>
      ) : null}
    </main>
  );
}
