import type { Metadata } from "next";
import Link from "next/link";
import { ProblemEditor } from "@/components/problem-editor";
import { getViewer } from "@/lib/auth";
import { listChapterOptions } from "@/lib/data";

export const metadata: Metadata = {
  title: "নতুন সমস্যা",
};

export default async function NewProblemPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const viewer = await getViewer();
  const params = await searchParams;
  if (!viewer.isAdmin) {
    return (
      <main className="text-center">
        <p>সম্পাদক না হলে নতুন সমস্যা যোগ করা যায় না।</p>
        <Link href="/admin" className="mt-6 inline-block text-accent no-underline hover:underline">ফিরে যান</Link>
      </main>
    );
  }

  const { chapters } = await listChapterOptions();

  return (
    <main>
      <h1 className="mb-12 text-center font-serif text-[2.25rem] font-bold text-ink">নতুন সমস্যা</h1>
      <ProblemEditor chapters={chapters} error={params.error} />
    </main>
  );
}
