import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHeading, SetupNotice } from "@/components/page-heading";
import { getViewer } from "@/lib/auth";
import { getProgress } from "@/lib/data";
import { bnDigits, isMissingSchema } from "@/lib/format";

export const metadata: Metadata = {
  title: "Progress",
};

export default async function ProgressPage() {
  const viewer = await getViewer();
  if (!viewer.userId) redirect("/auth?next=/progress");

  const progress = await getProgress(viewer.userId);
  const name = progress.displayName || viewer.displayName;

  if (isMissingSchema(progress.error)) {
    return (
      <main>
        <PageHeading title="Progress" />
        <SetupNotice />
      </main>
    );
  }

  const papers = [
    { slug: "prothom", title: "প্রথম পত্র" },
    { slug: "ditiyo", title: "দ্বিতীয় পত্র" },
  ];

  return (
    <main>
      <PageHeading
        title="Progress"
        subtitle={
          name
            ? `${name}, যে অধ্যায়ে কাজ বাকি সেখান থেকে আবার শুরু করুন।`
            : "যে অধ্যায়ে কাজ বাকি সেখান থেকে আবার শুরু করুন।"
        }
      />

      {progress.lastOpened ? (
        <p className="mb-14 text-center">
          শেষবার খোলা হয়েছিল{" "}
          <Link href={`/problem/${progress.lastOpened.slug}`} className="text-accent no-underline hover:underline">
            {progress.lastOpened.title_bn}
          </Link>
        </p>
      ) : null}

      <div className="space-y-16">
        {papers.map((paper) => {
          const chapters = progress.chapters.filter((chapter) => chapter.paperSlug === paper.slug);
          return (
            <section key={paper.slug}>
              <h2 className="font-serif text-[1.7rem] font-bold text-ink">{paper.title}</h2>
              <ul className="mt-6 divide-y divide-rule border-y border-rule">
                {chapters.map((chapter) => {
                  const width = chapter.total === 0 ? 0 : Math.round((chapter.solved / chapter.total) * 100);
                  return (
                    <li key={chapter.id} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <Link
                          href={`/paper/${chapter.paperSlug}/${chapter.slug}`}
                          className="font-serif text-xl text-ink no-underline hover:text-accent"
                        >
                          {bnDigits(chapter.number)}. {chapter.title_bn}
                        </Link>
                        <p className="font-sans text-sm text-muted">
                          {chapter.total === 0
                            ? "এখনো সমস্যা যোগ হয়নি"
                            : `${bnDigits(chapter.solved)} / ${bnDigits(chapter.total)}`}
                        </p>
                      </div>
                      <div
                        className="mt-3 h-px w-full bg-rule"
                        role="progressbar"
                        aria-valuemin={0}
                        aria-valuemax={chapter.total}
                        aria-valuenow={chapter.solved}
                        aria-label={`${chapter.title_bn} progress`}
                      >
                        <div className="h-px bg-accent" style={{ width: `${width}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="mt-20">
        <h2 className="font-serif text-[1.7rem] font-bold text-ink">বুকমার্ক</h2>
        {progress.bookmarks.length === 0 ? (
          <p className="mt-4">এখনো কিছু বুকমার্ক করা হয়নি।</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {progress.bookmarks.map((bookmark) => (
              <li key={bookmark.slug}>
                <Link href={`/problem/${bookmark.slug}`} className="text-ink no-underline hover:text-accent">
                  {bookmark.title_bn}
                </Link>
                <p className="text-sm text-muted">{bookmark.chapter_title}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
