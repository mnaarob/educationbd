import type { Metadata } from "next";
import { PageHeading, SetupNotice } from "@/components/page-heading";
import { StoryCard, StoryGrid } from "@/components/story-card";
import { searchProblems } from "@/lib/data";
import { excerpt, isMissingSchema } from "@/lib/format";

export const metadata: Metadata = {
  title: "Search",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const { problems, error } = query
    ? await searchProblems(query)
    : { problems: [], error: null };

  return (
    <main>
      <PageHeading
        title={query ? query : "Search"}
        subtitle={query ? "Matches in titles and questions." : "A chapter or problem name."}
      />
      <form action="/search" method="get" className="mx-auto mb-10 max-w-xl">
        <label htmlFor="search-page-q" className="sr-only">Search</label>
        <input
          id="search-page-q"
          name="q"
          defaultValue={query}
          className="field text-center font-sans text-2xl"
          placeholder="অধ্যায় বা সমস্যার নাম"
        />
      </form>
      {isMissingSchema(error) ? (
        <SetupNotice />
      ) : query && problems.length === 0 ? (
        <p className="text-center">No matches.</p>
      ) : (
        <StoryGrid>
          {problems.map((problem) => (
            <StoryCard
              key={problem.id}
              href={`/problem/${problem.slug}`}
              number={problem.sort_order}
              label={problem.reference_label || "গাণিতিক সমস্যা"}
              title={problem.title_bn}
              excerpt={excerpt(problem.statement_md)}
            />
          ))}
        </StoryGrid>
      )}
    </main>
  );
}
