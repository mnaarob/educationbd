import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading, SetupNotice } from "@/components/page-heading";
import { getViewer } from "@/lib/auth";
import { listAdminProblems } from "@/lib/data";
import { isMissingSchema } from "@/lib/format";

export const metadata: Metadata = {
  title: "সম্পাদনা",
};

export default async function AdminPage() {
  const viewer = await getViewer();

  if (!viewer.userId || !viewer.isAdmin) {
    return (
      <main className="mx-auto max-w-xl text-center">
        <h1 className="font-serif text-[2.25rem] font-bold text-ink">সম্পাদনা</h1>
        <p className="mt-6 leading-8">
          {viewer.userId
            ? "This page is for editors. Set app_metadata.role to admin in Supabase, then sign in again."
            : "Sign in with an editor account to add problems."}
        </p>
        {!viewer.userId ? (
          <Link href="/auth?next=/admin" className="mt-8 inline-block text-accent no-underline hover:underline">
            Sign in
          </Link>
        ) : null}
      </main>
    );
  }

  const { problems, error } = await listAdminProblems();

  return (
    <main>
      <PageHeading
        title="সম্পাদনা"
        subtitle="খসড়া সেভ করা যায়। প্রকাশ চালু না করা পর্যন্ত শিক্ষার্থীরা সমস্যাটি দেখে না।"
      />
      {isMissingSchema(error) ? <SetupNotice /> : null}
      <p className="mb-10">
        <Link href="/admin/new" className="btn no-underline">
          নতুন সমস্যা
        </Link>
      </p>
      {problems.length === 0 ? (
        <p>এখনো কোনো সমস্যা নেই।</p>
      ) : (
        <ul className="divide-y divide-rule border-y border-rule">
          {problems.map((problem) => (
            <li key={problem.id} className="flex flex-wrap items-baseline justify-between gap-3 py-5">
              <div>
                <Link href={`/admin/${problem.id}`} className="font-serif text-2xl text-ink no-underline hover:text-accent">
                  {problem.title_bn}
                </Link>
                <p className="text-sm text-muted">
                  {problem.paper_title} · {problem.chapter_title}
                </p>
              </div>
              <p className={problem.published ? "text-accent" : "text-muted"}>
                {problem.published ? "প্রকাশিত" : "খসড়া"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
