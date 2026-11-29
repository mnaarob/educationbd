"use client";

import { useState } from "react";
import { deleteProblem, saveProblem } from "@/lib/actions";
import type { AdminProblem, ChapterOption } from "@/lib/types";
import { MathContent } from "./math-content";

export function ProblemEditor({
  chapters,
  problem,
  error,
  saved,
}: {
  chapters: ChapterOption[];
  problem?: AdminProblem;
  error?: string;
  saved?: boolean;
}) {
  const [title, setTitle] = useState(problem?.title_bn ?? "");
  const [statement, setStatement] = useState(problem?.statement_md ?? "");
  const [hint, setHint] = useState(problem?.hint_md ?? "");
  const [solution, setSolution] = useState(problem?.solution_md ?? "");

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form action={saveProblem} className="space-y-6">
        {problem ? <input type="hidden" name="id" value={problem.id} /> : null}
        <label className="block">
          <span className="font-sans text-sm text-muted">অধ্যায়</span>
          <select
            name="chapter_id"
            defaultValue={problem?.chapter_id ?? chapters[0]?.id}
            className="field bg-paper"
            required
          >
            {chapters.map((chapter) => (
              <option key={chapter.id} value={chapter.id}>
                {chapter.paperTitle} · {chapter.number}. {chapter.title_bn}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-sans text-sm text-muted">শিরোনাম</span>
          <input name="title_bn" value={title} onChange={(event) => setTitle(event.target.value)} required className="field" />
        </label>
        <div className="grid gap-6 sm:grid-cols-2">
          <label className="block">
            <span className="font-sans text-sm text-muted">স্লাগ</span>
            <input
              name="slug"
              defaultValue={problem?.slug ?? ""}
              required
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              className="field"
              placeholder="vector-01"
            />
          </label>
          <label className="block">
            <span className="font-sans text-sm text-muted">ক্রম</span>
            <input
              name="sort_order"
              type="number"
              min={1}
              defaultValue={problem?.sort_order ?? 1}
              required
              className="field"
            />
          </label>
        </div>
        <label className="block">
          <span className="font-sans text-sm text-muted">রেফারেন্স, ঐচ্ছিক</span>
          <input
            name="reference_label"
            defaultValue={problem?.reference_label ?? ""}
            maxLength={80}
            className="field"
            placeholder="অনুশীলনী ২.৪"
          />
        </label>
        <label className="block">
          <span className="font-sans text-sm text-muted">প্রশ্ন</span>
          <textarea name="statement_md" value={statement} onChange={(event) => setStatement(event.target.value)} className="area" />
        </label>
        <label className="block">
          <span className="font-sans text-sm text-muted">সংকেত, ঐচ্ছিক</span>
          <textarea name="hint_md" value={hint} onChange={(event) => setHint(event.target.value)} className="area" />
        </label>
        <label className="block">
          <span className="font-sans text-sm text-muted">সমাধান</span>
          <textarea name="solution_md" value={solution} onChange={(event) => setSolution(event.target.value)} className="area min-h-56" />
        </label>
        <p className="text-sm leading-7 text-muted">
          বাংলা স্বাভাবিকভাবে লিখুন। সমীকরণের জন্য `$F = ma$` অথবা আলাদা লাইনে `$$v = u + at$$`।
        </p>
        <label className="flex items-center gap-3 text-ink">
          <input type="checkbox" name="published" defaultChecked={problem?.published ?? false} className="size-4 accent-[#7fb2ff]" />
          প্রকাশ করুন
        </label>
        {error ? <p className="alert" role="alert">{error}</p> : null}
        {saved ? <p className="text-accent">সেভ হয়েছে।</p> : null}
        <button type="submit" className="btn">
          সেভ
        </button>
      </form>

      <aside className="border border-rule bg-card px-6 py-8 sm:px-8">
        <p className="font-sans text-sm text-muted">প্রিভিউ</p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-ink">{title || "শিরোনাম"}</h2>
        <div className="mt-8">
          <MathContent markdown={statement || "প্রশ্ন এখানে দেখা যাবে।"} />
        </div>
        {hint ? (
          <div className="mt-8 border-t border-rule pt-6">
            <p className="mb-3 font-sans text-sm text-muted">সংকেত</p>
            <MathContent markdown={hint} />
          </div>
        ) : null}
        {solution ? (
          <div className="mt-8 border-t border-rule pt-6">
            <p className="mb-3 font-sans text-sm text-muted">সমাধান</p>
            <MathContent markdown={solution} />
          </div>
        ) : null}
        {problem ? (
          <form action={deleteProblem} className="mt-10">
            <input type="hidden" name="id" value={problem.id} />
            <button type="submit" className="alert font-sans text-sm hover:underline">
              এই সমস্যা মুছে ফেলুন
            </button>
          </form>
        ) : null}
      </aside>
    </div>
  );
}
