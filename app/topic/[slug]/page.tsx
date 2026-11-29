import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MathContent } from "@/components/math-content";
import { RecordOpen } from "@/components/record-open";
import { getViewer } from "@/lib/auth";
import { getTopic, listTopicSiblings } from "@/lib/data";
import { bnDigits } from "@/lib/format";
import { isDiagramSlug, sanitizeSvg } from "@/lib/sanitize-svg";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { topic } = await getTopic(slug);
  return { title: topic?.title_bn ?? "টপিক" };
}

function readingCopy(markdown: string) {
  return markdown.replace(/!\[[^\]]*]\([^)]*\)\n?/g, "").trim();
}

async function diagramSvg(slug: string) {
  if (!isDiagramSlug(slug)) return null;
  const folder = slug.startsWith("bio2-") ? "bio2" : "bio1";
  try {
    const raw = await readFile(
      path.join(process.cwd(), "public", "diagrams", folder, `${slug}.svg`),
      "utf8",
    );
    return sanitizeSvg(raw);
  } catch {
    return null;
  }
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [{ topic }, viewer] = await Promise.all([getTopic(slug), getViewer()]);

  if (!topic || (!topic.published && !viewer.isAdmin)) notFound();

  const [siblings, svg] = await Promise.all([
    listTopicSiblings(topic.chapter.id, topic.slug),
    diagramSvg(topic.slug),
  ]);

  return (
    <main>
      {topic.published ? (
        <RecordOpen
          href={`/topic/${topic.slug}`}
          title={topic.title_bn}
          chapter={topic.chapter.title_bn}
        />
      ) : null}
      <p className="text-center font-sans text-[0.9375rem] text-muted">
        <Link href={`/paper/${topic.chapter.paper.slug}`} className="text-muted no-underline hover:text-accent">
          {topic.chapter.paper.title_bn}
        </Link>
        {" · "}
        <Link
          href={`/paper/${topic.chapter.paper.slug}/${topic.chapter.slug}`}
          className="text-muted no-underline hover:text-accent"
        >
          {topic.chapter.title_bn}
        </Link>
        {` · ${bnDigits(topic.sort_order)}`}
      </p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center font-serif text-[1.85rem] leading-[1.3] font-bold tracking-[-0.04em] text-ink sm:text-[2.25rem]">
        {topic.title_bn}
      </h1>
      {!topic.published ? (
        <p className="mt-4 text-center text-accent">এটি খসড়া। শিক্ষার্থীরা এখনো দেখতে পাচ্ছে না।</p>
      ) : null}

      <article className="mx-auto mt-14 max-w-[751px]">
        {svg ? <div className="topic-figure" dangerouslySetInnerHTML={{ __html: svg }} /> : null}
        <MathContent markdown={readingCopy(topic.body_md)} />

        <div className="mt-16 flex flex-col gap-6 border-t border-rule pt-8 sm:flex-row sm:justify-between">
          {siblings.previous ? (
            <Link href={`/topic/${siblings.previous.slug}`} className="max-w-xs text-accent no-underline hover:underline">
              <span className="block font-sans text-xs text-muted">Previous</span>
              {siblings.previous.title_bn}
            </Link>
          ) : (
            <span />
          )}
          {siblings.next ? (
            <Link href={`/topic/${siblings.next.slug}`} className="max-w-xs text-right text-accent no-underline hover:underline sm:ml-auto">
              <span className="block font-sans text-xs text-muted">Next</span>
              {siblings.next.title_bn}
            </Link>
          ) : null}
        </div>
      </article>
    </main>
  );
}
