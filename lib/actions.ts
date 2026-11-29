"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { safeNext } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import { isTrack } from "@/lib/tracks";

function authMessage(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login") || lower.includes("invalid credentials")) {
    return "Email or password doesn’t match.";
  }
  if (lower.includes("already")) {
    return "This email already has an account. Sign in.";
  }
  if (lower.includes("password")) {
    return "Use at least 8 characters.";
  }
  if (lower.includes("email")) {
    return "That email doesn’t look right.";
  }
  return "Couldn’t sign in. Try again in a moment.";
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? "/"));
  if (password.length === 0 || password.length > 128) {
    redirect(`/auth?mode=in&next=${encodeURIComponent(next)}&error=${encodeURIComponent("Email or password doesn’t match.")}`);
  }
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/auth?mode=in&next=${encodeURIComponent(next)}&error=${encodeURIComponent(authMessage(error.message))}`);
  }

  redirect(next);
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const displayName = String(formData.get("display_name") ?? "").trim();
  const track = String(formData.get("track") ?? "");
  const next = safeNext(String(formData.get("next") ?? "/"));
  // Supabase Auth dashboard: set minimum password length to 8 and turn on
  // leaked-password protection. Sign-in rate limits are configured there.

  if (password.length < 8 || password.length > 64) {
    redirect(`/auth?mode=up&next=${encodeURIComponent(next)}&error=${encodeURIComponent("Use 8 to 64 characters.")}`);
  }

  if (displayName.length < 2 || displayName.length > 40) {
    redirect(`/auth?mode=up&next=${encodeURIComponent(next)}&error=${encodeURIComponent("Name should be 2 to 40 characters.")}`);
  }

  if (!isTrack(track)) {
    redirect(`/auth?mode=up&next=${encodeURIComponent(next)}&error=${encodeURIComponent("Choose the exam you’re studying for.")}`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { display_name: displayName, track } },
  });

  if (error) {
    redirect(`/auth?mode=up&next=${encodeURIComponent(next)}&error=${encodeURIComponent(authMessage(error.message))}`);
  }

  if (!data.session) {
    redirect(`/auth?mode=in&next=${encodeURIComponent(next)}&notice=confirm`);
  }

  redirect(next);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

async function requireUser() {
  const viewer = await getViewer();
  if (!viewer.userId) return null;
  return viewer;
}

async function publishedProblem(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("problems")
    .select("id, slug, chapters(slug, papers(slug))")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return { supabase, problem: data };
}

function revalidateProblem(slug: string, chapterSlug?: string, paperSlug?: string) {
  revalidatePath(`/problem/${slug}`);
  revalidatePath("/progress");
  revalidatePath("/");
  if (chapterSlug && paperSlug) {
    revalidatePath(`/paper/${paperSlug}/${chapterSlug}`);
  }
}

export async function touchProblem(slug: string) {
  const viewer = await requireUser();
  if (!viewer?.userId) return;

  const { supabase, problem } = await publishedProblem(slug);
  if (!problem) return;

  await supabase.from("problem_progress").upsert(
    {
      user_id: viewer.userId,
      problem_id: problem.id,
      last_opened_at: new Date().toISOString(),
    },
    { onConflict: "user_id,problem_id", defaultToNull: false },
  );

  revalidatePath("/");
  revalidatePath("/progress");
}

export async function toggleSolved(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  const viewer = await requireUser();
  if (!viewer?.userId) redirect(`/auth?next=${encodeURIComponent(problemPath(slug))}`);
  if (!slugPattern.test(slug)) redirect("/");

  const { supabase, problem } = await publishedProblem(slug);
  if (!problem) redirect("/");

  const { data: existing } = await supabase
    .from("problem_progress")
    .select("solved_at")
    .eq("user_id", viewer.userId)
    .eq("problem_id", problem.id)
    .maybeSingle();

  if (existing?.solved_at) {
    await supabase
      .from("problem_progress")
      .update({ solved_at: null, last_opened_at: new Date().toISOString() })
      .eq("user_id", viewer.userId)
      .eq("problem_id", problem.id);
  } else {
    await supabase.from("problem_progress").upsert(
      {
        user_id: viewer.userId,
        problem_id: problem.id,
        solved_at: new Date().toISOString(),
        last_opened_at: new Date().toISOString(),
      },
      { onConflict: "user_id,problem_id", defaultToNull: false },
    );
  }

  const chapter = Array.isArray(problem.chapters) ? problem.chapters[0] : problem.chapters;
  const paper = chapter
    ? Array.isArray(chapter.papers)
      ? chapter.papers[0]
      : chapter.papers
    : null;
  revalidateProblem(slug, chapter?.slug, paper?.slug);
}

export async function toggleBookmark(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  const viewer = await requireUser();
  if (!viewer?.userId) redirect(`/auth?next=${encodeURIComponent(problemPath(slug))}`);
  if (!slugPattern.test(slug)) redirect("/");

  const { supabase, problem } = await publishedProblem(slug);
  if (!problem) redirect("/");

  const { data: existing } = await supabase
    .from("bookmarks")
    .select("problem_id")
    .eq("user_id", viewer.userId)
    .eq("problem_id", problem.id)
    .maybeSingle();

  if (existing) {
    await supabase
      .from("bookmarks")
      .delete()
      .eq("user_id", viewer.userId)
      .eq("problem_id", problem.id);
  } else {
    await supabase.from("bookmarks").insert({
      user_id: viewer.userId,
      problem_id: problem.id,
    });
  }

  const chapter = Array.isArray(problem.chapters) ? problem.chapters[0] : problem.chapters;
  const paper = chapter
    ? Array.isArray(chapter.papers)
      ? chapter.papers[0]
      : chapter.papers
    : null;
  revalidateProblem(slug, chapter?.slug, paper?.slug);
}

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function problemPath(slug: string) {
  return slugPattern.test(slug) ? `/problem/${slug}` : "/";
}

async function requireAdmin() {
  const viewer = await getViewer();
  if (!viewer.userId || !viewer.isAdmin) return null;
  return viewer;
}

export async function saveProblem(formData: FormData) {
  const viewer = await requireAdmin();
  if (!viewer) redirect("/admin");

  const id = String(formData.get("id") ?? "");
  const chapterId = String(formData.get("chapter_id") ?? "");
  const title = String(formData.get("title_bn") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const reference = String(formData.get("reference_label") ?? "").trim();
  const statement = String(formData.get("statement_md") ?? "").trim();
  const hint = String(formData.get("hint_md") ?? "").trim();
  const solution = String(formData.get("solution_md") ?? "").trim();
  const sortOrder = Number(formData.get("sort_order") ?? "1");
  const published = formData.get("published") === "on";

  if (id && !idPattern.test(id)) redirect("/admin");
  if (!idPattern.test(chapterId)) redirect(id ? `/admin/${id}` : "/admin/new");

  const back = id ? `/admin/${id}` : "/admin/new";

  if (!title) {
    redirect(`${back}?error=${encodeURIComponent("শিরোনাম লাগবে।")}`);
  }
  if (!slugPattern.test(slug)) {
    redirect(`${back}?error=${encodeURIComponent("স্লাগ শুধু ইংরেজি ছোট হাতের অক্ষর, সংখ্যা ও হাইফেন।")}`);
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 1) {
    redirect(`${back}?error=${encodeURIComponent("ক্রম একটি ধনাত্মক সংখ্যা হতে হবে।")}`);
  }
  if (published && (!statement || !solution)) {
    redirect(`${back}?error=${encodeURIComponent("প্রকাশ করতে প্রশ্ন ও সমাধান দুটোই লিখুন। খসড়া রাখতে প্রকাশ বন্ধ রাখুন।")}`);
  }
  if (reference.length > 80) {
    redirect(`${back}?error=${encodeURIComponent("রেফারেন্স ৮০ অক্ষরের মধ্যে রাখুন।")}`);
  }

  const supabase = await createClient();
  const { data: chapter } = await supabase
    .from("chapters")
    .select("id, slug, papers(slug)")
    .eq("id", chapterId)
    .maybeSingle();

  if (!chapter) {
    redirect(`${back}?error=${encodeURIComponent("অধ্যায় পাওয়া যায়নি।")}`);
  }

  const payload = {
    chapter_id: chapterId,
    slug,
    title_bn: title,
    reference_label: reference || null,
    statement_md: statement,
    hint_md: hint || null,
    solution_md: solution,
    sort_order: sortOrder,
    published,
  };

  const result = id
    ? await supabase.from("problems").update(payload).eq("id", id).select("id").maybeSingle()
    : await supabase.from("problems").insert(payload).select("id").maybeSingle();

  if (result.error || !result.data) {
    const message = result.error?.code === "23505"
      ? "এই স্লাগ আগে ব্যবহার হয়েছে।"
      : "সেভ হয়নি। আবার চেষ্টা করুন।";
    redirect(`${back}?error=${encodeURIComponent(message)}`);
  }

  const paper = Array.isArray(chapter.papers) ? chapter.papers[0] : chapter.papers;
  revalidateProblem(slug, chapter.slug, paper?.slug);
  revalidatePath("/admin");
  redirect(`/admin/${result.data.id}?saved=1`);
}

export async function deleteProblem(formData: FormData) {
  const viewer = await requireAdmin();
  if (!viewer) redirect("/admin");

  const id = String(formData.get("id") ?? "");
  if (!idPattern.test(id)) redirect("/admin");
  const supabase = await createClient();
  const { data } = await supabase
    .from("problems")
    .select("slug, chapters(slug, papers(slug))")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase.from("problems").delete().eq("id", id);
  if (error) redirect(`/admin/${id}?error=${encodeURIComponent("মুছে ফেলা যায়নি।")}`);

  if (data) {
    const chapter = Array.isArray(data.chapters) ? data.chapters[0] : data.chapters;
    const paper = chapter
      ? Array.isArray(chapter.papers)
        ? chapter.papers[0]
        : chapter.papers
      : null;
    revalidateProblem(data.slug, chapter?.slug, paper?.slug);
  }
  revalidatePath("/admin");
  redirect("/admin");
}
