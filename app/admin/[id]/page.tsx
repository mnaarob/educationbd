import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProblemEditor } from "@/components/problem-editor";
import { getViewer } from "@/lib/auth";
import { getAdminProblem, listChapterOptions } from "@/lib/data";

export const metadata: Metadata = {
  title: "সমস্যা সম্পাদনা",
};

export default async function EditProblemPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const viewer = await getViewer();
  if (!viewer.isAdmin) {
    return (
      <main className="text-center">
        <p>সম্পাদক না হলে এই সমস্যা বদলানো যায় না।</p>
        <Link href="/admin" className="mt-6 inline-block text-accent no-underline hover:underline">ফিরে যান</Link>
      </main>
    );
  }

  const { id } = await params;
  const query = await searchParams;
  const [{ problem }, { chapters }] = await Promise.all([
    getAdminProblem(id),
    listChapterOptions(),
  ]);

  if (!problem) notFound();

  return (
    <main>
      <h1 className="mb-12 text-center font-serif text-[2.25rem] font-bold text-ink">সমস্যা সম্পাদনা</h1>
      <ProblemEditor
        chapters={chapters}
        problem={problem}
        error={query.error}
        saved={query.saved === "1"}
      />
    </main>
  );
}
