import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MathContent } from "@/components/math-content";
import { RecordOpen } from "@/components/record-open";
import { Reveal } from "@/components/reveal";
import { toggleBookmark, toggleSolved } from "@/lib/actions";
import { getViewer } from "@/lib/auth";
import { getProblem, getProblemMarks, listSiblings } from "@/lib/data";
import { bnDigits } from "@/lib/format";

type Params = { slug: string };

const solidButton = "btn";
const quietButton = "btn-quiet";

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { problem } = await getProblem(slug);
  return { title: problem?.title_bn ?? "সমস্যা" };
}

export default async function ProblemPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [{ problem }, viewer] = await Promise.all([getProblem(slug), getViewer()]);

  if (!problem || (!problem.published && !viewer.isAdmin)) notFound();

  const [siblings, marks] = await Promise.all([
    listSiblings(problem.chapter.id, problem.slug),
    viewer.userId ? getProblemMarks(viewer.userId, problem.id) : Promise.resolve(null),
  ]);

  const nextPath = `/problem/${problem.slug}`;

  return (
    <main>
      {problem.published ? (
        <RecordOpen
          slug={problem.slug}
          href={`/problem/${problem.slug}`}
          title={problem.title_bn}
          chapter={problem.chapter.title_bn}
        />
      ) : null}
      <p className="text-center font-sans text-[0.9375rem] text-muted">
        <Link href={`/paper/${problem.chapter.paper.slug}`} className="text-muted no-underline hover:text-accent">
          {problem.chapter.paper.title_bn}
        </Link>
        {" · "}
        <Link
          href={`/paper/${problem.chapter.paper.slug}/${problem.chapter.slug}`}
          className="text-muted no-underline hover:text-accent"
        >
          {problem.chapter.title_bn}
        </Link>
        {problem.reference_label ? ` · ${problem.reference_label}` : ""}
      </p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center font-serif text-[1.85rem] leading-[1.3] font-bold tracking-[-0.04em] text-ink sm:text-[2.25rem]">
        {problem.title_bn}
      </h1>
      {!problem.published ? (
        <p className="mt-4 text-center text-accent">এটি খসড়া। শিক্ষার্থীরা এখনো দেখতে পাচ্ছে না।</p>
      ) : null}

      <div className="number-panel mx-auto mt-12 flex h-44 items-end px-8 sm:h-56">
        <span className="font-serif text-7xl font-bold text-ink">{bnDigits(problem.sort_order)}</span>
      </div>

      <article className="mx-auto mt-14 max-w-[751px]">
        <MathContent markdown={problem.statement_md} />

        <div className="mt-12 flex flex-col items-start gap-8">
          {problem.hint_md ? (
            <Reveal label="সংকেত">
              <MathContent markdown={problem.hint_md} />
            </Reveal>
          ) : null}
          {problem.solution_md ? (
            <Reveal label="সমাধান দেখুন">
              <MathContent markdown={problem.solution_md} />
            </Reveal>
          ) : (
            <p>সমাধান এখনো যোগ হয়নি।</p>
          )}
        </div>

        {problem.published ? (
          <div className="mt-12 flex flex-wrap gap-4">
            {viewer.userId ? (
              <>
                <form action={toggleSolved}>
                  <input type="hidden" name="slug" value={problem.slug} />
                  <button type="submit" className={marks?.solved ? quietButton : solidButton}>
                    {marks?.solved ? "Solved" : "Mark solved"}
                  </button>
                </form>
                <form action={toggleBookmark}>
                  <input type="hidden" name="slug" value={problem.slug} />
                  <button type="submit" className={quietButton}>
                    {marks?.bookmarked ? "Saved" : "Save"}
                  </button>
                </form>
              </>
            ) : (
              <Link href={`/auth?next=${encodeURIComponent(nextPath)}`} className={`${solidButton} no-underline`}>
                Sign in to save progress
              </Link>
            )}
          </div>
        ) : null}

        <div className="mt-16 flex flex-col gap-6 border-t border-rule pt-8 sm:flex-row sm:justify-between">
          {siblings.previous ? (
            <Link href={`/problem/${siblings.previous.slug}`} className="max-w-xs text-accent no-underline hover:underline">
              <span className="block font-sans text-xs text-muted">Previous</span>
              {siblings.previous.title_bn}
            </Link>
          ) : <span />}
          {siblings.next ? (
            <Link href={`/problem/${siblings.next.slug}`} className="max-w-xs text-right text-accent no-underline hover:underline sm:ml-auto">
              <span className="block font-sans text-xs text-muted">Next</span>
              {siblings.next.title_bn}
            </Link>
          ) : null}
        </div>
      </article>
    </main>
  );
}
