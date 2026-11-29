import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/page-heading";
import { StoryCard, StoryGrid } from "@/components/story-card";
import { isEnglishSlug } from "@/lib/catalog";
import { getSubject, listSubjectPapers } from "@/lib/data";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { subject } = await getSubject(slug);
  return { title: subject ? (isEnglishSlug(subject.slug) ? "English" : subject.title_bn) : "বিষয়" };
}

export default async function SubjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { subject } = await getSubject(slug);
  if (!subject) notFound();

  const english = isEnglishSlug(subject.slug);

  if (!subject.ready || !subject.id) {
    return (
      <main className="mx-auto max-w-[751px] text-center">
        <PageHeading
          title={english ? "English" : subject.title_bn}
          subtitle={english ? "Lessons, grammar, and composition." : subject.summary_bn}
        />
        <p className="leading-8">
          {english
            ? "Solutions for this subject have not been added yet. Physics is a place to start."
            : "এই বিষয়ের সমাধান এখনো যোগ হয়নি। পদার্থবিজ্ঞান থেকে শুরু করা যায়।"}
        </p>
        <p className="mt-8">
          <Link href="/subject/physics" className="text-accent no-underline hover:underline">
            {english ? "Physics" : "পদার্থবিজ্ঞান"}
          </Link>
        </p>
      </main>
    );
  }

  const { papers } = await listSubjectPapers(subject.id);

  return (
    <main>
      <PageHeading
        title={english ? "English" : subject.title_bn}
        subtitle={
          english
            ? "First paper is English For Today. Second paper is grammar and composition."
            : subject.summary_bn
        }
      />
      <StoryGrid>
        {papers.map((paper, index) => (
          <StoryCard
            key={paper.id}
            href={`/paper/${paper.slug}`}
            number={index + 1}
            numerals={english ? "en" : "bn"}
            label={english ? "English" : subject.title_bn}
            title={paper.title_bn}
            excerpt={paper.subtitle_bn}
            action={english ? "Solutions" : "সমাধান"}
          />
        ))}
      </StoryGrid>
    </main>
  );
}
