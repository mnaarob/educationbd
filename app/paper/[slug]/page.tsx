import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading, SetupNotice } from "@/components/page-heading";
import { StoryCard, StoryGrid } from "@/components/story-card";
import { isEnglishSlug } from "@/lib/catalog";
import { getPaper } from "@/lib/data";
import { bnDigits, isMissingSchema } from "@/lib/format";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { paper } = await getPaper(slug);
  return { title: paper ? paper.title_bn : isEnglishSlug(slug) ? "Paper" : "পত্র" };
}

export default async function PaperPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { paper, chapters, error } = await getPaper(slug);

  if (isMissingSchema(error)) {
    return (
      <main>
        <PageHeading title="পত্র" />
        <SetupNotice />
      </main>
    );
  }

  if (!paper) notFound();

  const english = isEnglishSlug(paper.slug);

  return (
    <main>
      <PageHeading
        title={english ? paper.title_bn : `পত্র: ${paper.title_bn}`}
        subtitle={paper.subtitle_bn}
      />
      <StoryGrid>
        {chapters.map((chapter) => (
          <StoryCard
            key={chapter.id}
            href={`/paper/${paper.slug}/${chapter.slug}`}
            number={chapter.number}
            label={english ? `Chapter ${chapter.number}` : `অধ্যায় ${bnDigits(chapter.number)}`}
            title={chapter.title_bn}
            excerpt={chapter.summary_bn}
            image={chapter.image_path}
            imageAlt={chapter.title_bn}
            action={english ? "Solutions" : "সমাধান"}
          />
        ))}
      </StoryGrid>
    </main>
  );
}
