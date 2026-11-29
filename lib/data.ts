import { hscSubjects, sscSubjects, type SubjectCard } from "@/lib/catalog";
import { createClient } from "@/lib/supabase/server";
import type { RecentOpen } from "@/lib/recent";
import type {
  AdminProblem,
  ChapterCard,
  ChapterOption,
  Paper,
  ProblemCard,
  ProblemDetail,
  TopicCard,
  TopicDetail,
  ProgressBookmark,
  ProgressChapter,
  QueryFailure,
} from "@/lib/types";

type Relation<T> = T | T[] | null;

function one<T>(value: Relation<T>): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function failure(error: { code?: string; message: string } | null): QueryFailure {
  if (!error) return null;
  return { code: error.code, message: error.message };
}

function chapterCard(row: {
  id: string;
  slug: string;
  number: number;
  title_bn: string;
  summary_bn: string;
  sort_order: number;
  image_path?: string | null;
  papers: Relation<{ slug: string; title_bn: string; sort_order: number }>;
}): ChapterCard | null {
  const paper = one(row.papers);
  if (!paper) return null;
  return {
    id: row.id,
    slug: row.slug,
    number: row.number,
    title_bn: row.title_bn,
    summary_bn: row.summary_bn,
    sort_order: row.sort_order,
    image_path: row.image_path ?? null,
    paper,
  };
}

export async function listChapterCards(): Promise<{
  chapters: ChapterCard[];
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(
      "id, slug, number, title_bn, summary_bn, sort_order, image_path, papers!inner(slug, title_bn, sort_order)",
    )
    .order("sort_order", { ascending: true });

  if (error) return { chapters: [], error: failure(error) };

  const chapters = (data ?? [])
    .map((row) => chapterCard(row))
    .filter((row): row is ChapterCard => row !== null)
    .sort(
      (a, b) =>
        a.paper.sort_order - b.paper.sort_order || a.sort_order - b.sort_order,
    );

  return { chapters, error: null };
}

export async function listSubjects(track = "hsc"): Promise<{
  subjects: SubjectCard[];
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subjects")
    .select("slug, title_bn, summary_bn, sort_order, ready")
    .eq("track", track)
    .order("sort_order", { ascending: true });

  if (error || !data?.length) {
    const fallback = track === "hsc" ? hscSubjects : track === "ssc" ? sscSubjects : [];
    return { subjects: fallback, error: failure(error) };
  }

  return { subjects: data, error: null };
}

export async function getSubject(slug: string): Promise<{
  subject: (SubjectCard & { id: string }) | null;
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subjects")
    .select("id, slug, title_bn, summary_bn, sort_order, ready")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    const fallback = [...hscSubjects, ...sscSubjects].find((subject) => subject.slug === slug) ?? null;
    return {
      subject: fallback ? { ...fallback, id: "" } : null,
      error: failure(error),
    };
  }

  return { subject: data, error: null };
}

export async function listSubjectPapers(subjectId: string): Promise<{
  papers: Paper[];
  error: QueryFailure;
}> {
  if (!subjectId) return { papers: [], error: null };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("papers")
    .select("id, slug, title_bn, subtitle_bn, sort_order")
    .eq("subject_id", subjectId)
    .order("sort_order", { ascending: true });

  return { papers: data ?? [], error: failure(error) };
}

export async function getPaper(slug: string): Promise<{
  paper: Paper | null;
  chapters: ChapterCard[];
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("papers")
    .select(
      "id, slug, title_bn, subtitle_bn, sort_order, chapters(id, slug, number, title_bn, summary_bn, sort_order, image_path)",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) return { paper: null, chapters: [], error: failure(error) };
  if (!data) return { paper: null, chapters: [], error: null };

  const chapters = ((data.chapters ?? []) as ChapterCard[])
    .map((chapter) => ({
      ...chapter,
      paper: {
        slug: data.slug,
        title_bn: data.title_bn,
        sort_order: data.sort_order,
      },
    }))
    .sort((a, b) => a.sort_order - b.sort_order);

  return {
    paper: {
      id: data.id,
      slug: data.slug,
      title_bn: data.title_bn,
      subtitle_bn: data.subtitle_bn,
      sort_order: data.sort_order,
    },
    chapters,
    error: null,
  };
}

export async function getChapter(
  paperSlug: string,
  chapterSlug: string,
): Promise<{ chapter: ChapterCard | null; error: QueryFailure }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("chapters")
    .select(
      "id, slug, number, title_bn, summary_bn, sort_order, papers!inner(slug, title_bn, sort_order)",
    )
    .eq("slug", chapterSlug)
    .eq("papers.slug", paperSlug)
    .maybeSingle();

  if (error) return { chapter: null, error: failure(error) };
  if (!data) return { chapter: null, error: null };
  return { chapter: chapterCard(data), error: null };
}

function topicExcerpt(markdown: string) {
  const plain = markdown
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/[#>*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > 140 ? `${plain.slice(0, 140)}…` : plain;
}

export async function listTopics(chapterId: string): Promise<{
  topics: TopicCard[];
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("topics")
    .select("id, slug, title_bn, body_md, sort_order")
    .eq("chapter_id", chapterId)
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error) return { topics: [], error: failure(error) };

  return {
    topics: (data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      title_bn: row.title_bn,
      sort_order: row.sort_order,
      excerpt: topicExcerpt(row.body_md),
    })),
    error: null,
  };
}

export async function getTopic(slug: string): Promise<{
  topic: TopicDetail | null;
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("topics")
    .select(
      "id, slug, title_bn, body_md, sort_order, published, chapters!inner(id, slug, number, title_bn, papers!inner(slug, title_bn))",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) return { topic: null, error: failure(error) };
  if (!data) return { topic: null, error: null };

  const chapter = one(data.chapters as Relation<{
    id: string;
    slug: string;
    number: number;
    title_bn: string;
    papers: Relation<{ slug: string; title_bn: string }>;
  }>);
  const paper = chapter ? one(chapter.papers) : null;
  if (!chapter || !paper) return { topic: null, error: null };

  return {
    topic: {
      id: data.id,
      slug: data.slug,
      title_bn: data.title_bn,
      body_md: data.body_md,
      sort_order: data.sort_order,
      published: data.published,
      chapter: {
        id: chapter.id,
        slug: chapter.slug,
        number: chapter.number,
        title_bn: chapter.title_bn,
        paper,
      },
    },
    error: null,
  };
}

export async function listTopicSiblings(chapterId: string, slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("topics")
    .select("slug, title_bn, sort_order")
    .eq("chapter_id", chapterId)
    .eq("published", true)
    .order("sort_order", { ascending: true });

  const rows = data ?? [];
  const index = rows.findIndex((row) => row.slug === slug);
  return {
    previous: index > 0 ? rows[index - 1] : null,
    next: index >= 0 && index < rows.length - 1 ? rows[index + 1] : null,
  };
}

export async function listProblems(
  chapterId: string,
  userId: string | null,
): Promise<{ problems: ProblemCard[]; error: QueryFailure }> {
  const supabase = await createClient();
  const problemsQuery = supabase
    .from("problems")
    .select("id, slug, title_bn, reference_label, statement_md, sort_order")
    .eq("chapter_id", chapterId)
    .eq("published", true)
    .order("sort_order", { ascending: true });

  const progressQuery = userId
    ? supabase
        .from("problem_progress")
        .select("problem_id")
        .eq("user_id", userId)
        .not("solved_at", "is", null)
    : Promise.resolve({ data: [] as { problem_id: string }[], error: null });

  const [problemsRes, progressRes] = await Promise.all([problemsQuery, progressQuery]);
  if (problemsRes.error) return { problems: [], error: failure(problemsRes.error) };

  const solvedIds = new Set((progressRes.data ?? []).map((row) => row.problem_id));
  return {
    problems: (problemsRes.data ?? []).map((row) => ({
      ...row,
      solved: solvedIds.has(row.id),
    })),
    error: null,
  };
}

export async function getProblem(slug: string): Promise<{
  problem: ProblemDetail | null;
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("problems")
    .select(
      "id, slug, title_bn, reference_label, statement_md, hint_md, solution_md, sort_order, published, chapters!inner(id, slug, number, title_bn, papers!inner(slug, title_bn))",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error) return { problem: null, error: failure(error) };
  if (!data) return { problem: null, error: null };

  const chapter = one(data.chapters);
  const paper = chapter ? one(chapter.papers) : null;
  if (!chapter || !paper) return { problem: null, error: null };

  return {
    problem: {
      id: data.id,
      slug: data.slug,
      title_bn: data.title_bn,
      reference_label: data.reference_label,
      statement_md: data.statement_md,
      hint_md: data.hint_md,
      solution_md: data.solution_md,
      sort_order: data.sort_order,
      published: data.published,
      chapter: {
        id: chapter.id,
        slug: chapter.slug,
        number: chapter.number,
        title_bn: chapter.title_bn,
        paper,
      },
    },
    error: null,
  };
}

export async function listSiblings(chapterId: string, slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("problems")
    .select("slug, title_bn, sort_order")
    .eq("chapter_id", chapterId)
    .eq("published", true)
    .order("sort_order", { ascending: true });

  const rows = data ?? [];
  const index = rows.findIndex((row) => row.slug === slug);
  return {
    previous: index > 0 ? rows[index - 1] : null,
    next: index >= 0 && index < rows.length - 1 ? rows[index + 1] : null,
  };
}

export async function getProblemMarks(userId: string, problemId: string) {
  const supabase = await createClient();
  const [progress, bookmark] = await Promise.all([
    supabase
      .from("problem_progress")
      .select("solved_at")
      .eq("user_id", userId)
      .eq("problem_id", problemId)
      .maybeSingle(),
    supabase
      .from("bookmarks")
      .select("problem_id")
      .eq("user_id", userId)
      .eq("problem_id", problemId)
      .maybeSingle(),
  ]);

  return {
    solved: Boolean(progress.data?.solved_at),
    bookmarked: Boolean(bookmark.data),
  };
}

function ilikePattern(query: string) {
  return `%${query.replace(/[%_\\]/g, "\\$&")}%`;
}

export async function searchProblems(query: string): Promise<{
  problems: ProblemCard[];
  error: QueryFailure;
}> {
  const trimmed = query.trim().slice(0, 80);
  if (!trimmed) return { problems: [], error: null };

  const supabase = await createClient();
  const pattern = ilikePattern(trimmed);
  const columns =
    "id, slug, title_bn, reference_label, statement_md, sort_order, chapters!inner(title_bn)";

  const [byTitle, byStatement] = await Promise.all([
    supabase
      .from("problems")
      .select(columns)
      .eq("published", true)
      .ilike("title_bn", pattern)
      .limit(24),
    supabase
      .from("problems")
      .select(columns)
      .eq("published", true)
      .ilike("statement_md", pattern)
      .limit(24),
  ]);

  const error = byTitle.error ?? byStatement.error;
  if (error) return { problems: [], error: failure(error) };

  const seen = new Set<string>();
  const problems: ProblemCard[] = [];
  for (const row of [...(byTitle.data ?? []), ...(byStatement.data ?? [])]) {
    if (seen.has(row.id)) continue;
    seen.add(row.id);
    problems.push({
      id: row.id,
      slug: row.slug,
      title_bn: row.title_bn,
      reference_label: row.reference_label,
      statement_md: row.statement_md,
      sort_order: row.sort_order,
      solved: false,
    });
  }

  return { problems, error: null };
}

export async function getProgress(userId: string): Promise<{
  chapters: ProgressChapter[];
  bookmarks: ProgressBookmark[];
  lastOpened: ProgressBookmark | null;
  displayName: string | null;
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const [chaptersRes, problemsRes, progressRes, bookmarksRes, profileRes] =
    await Promise.all([
      supabase
        .from("chapters")
        .select(
          "id, slug, number, title_bn, sort_order, papers!inner(slug, title_bn, sort_order)",
        )
        .order("sort_order", { ascending: true }),
      supabase.from("problems").select("id, chapter_id").eq("published", true),
      supabase
        .from("problem_progress")
        .select("problem_id, solved_at, last_opened_at, problems(slug, title_bn)")
        .eq("user_id", userId)
        .order("last_opened_at", { ascending: false }),
      supabase
        .from("bookmarks")
        .select("created_at, problems(slug, title_bn, chapters(title_bn))")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
      supabase.from("profiles").select("display_name").eq("id", userId).maybeSingle(),
    ]);

  const error =
    chaptersRes.error ?? problemsRes.error ?? progressRes.error ?? bookmarksRes.error;
  if (error) {
    return {
      chapters: [],
      bookmarks: [],
      lastOpened: null,
      displayName: null,
      error: failure(error),
    };
  }

  const totals = new Map<string, number>();
  for (const problem of problemsRes.data ?? []) {
    totals.set(problem.chapter_id, (totals.get(problem.chapter_id) ?? 0) + 1);
  }

  const solvedByProblem = new Map<string, string>();
  for (const row of progressRes.data ?? []) {
    if (row.solved_at) solvedByProblem.set(row.problem_id, row.problem_id);
  }

  const problemChapter = new Map<string, string>();
  for (const problem of problemsRes.data ?? []) {
    problemChapter.set(problem.id, problem.chapter_id);
  }

  const solvedByChapter = new Map<string, number>();
  for (const problemId of solvedByProblem.keys()) {
    const chapterId = problemChapter.get(problemId);
    if (!chapterId) continue;
    solvedByChapter.set(chapterId, (solvedByChapter.get(chapterId) ?? 0) + 1);
  }

  const chapters = (chaptersRes.data ?? [])
    .map((row) => {
      const paper = one(row.papers);
      if (!paper) return null;
      return {
        id: row.id,
        slug: row.slug,
        number: row.number,
        title_bn: row.title_bn,
        paperSlug: paper.slug,
        paperTitle: paper.title_bn,
        paperOrder: paper.sort_order,
        total: totals.get(row.id) ?? 0,
        solved: solvedByChapter.get(row.id) ?? 0,
      } satisfies ProgressChapter;
    })
    .filter((row): row is ProgressChapter => row !== null)
    .sort((a, b) => a.paperOrder - b.paperOrder || a.number - b.number);

  const bookmarks = (bookmarksRes.data ?? [])
    .map((row) => {
      const problem = one(row.problems);
      const chapter = problem ? one(problem.chapters) : null;
      if (!problem || !chapter) return null;
      return {
        slug: problem.slug,
        title_bn: problem.title_bn,
        chapter_title: chapter.title_bn,
      } satisfies ProgressBookmark;
    })
    .filter((row): row is ProgressBookmark => row !== null);

  const last = progressRes.data?.[0];
  const lastProblem = last ? one(last.problems) : null;

  return {
    chapters,
    bookmarks,
    lastOpened: lastProblem
      ? { slug: lastProblem.slug, title_bn: lastProblem.title_bn, chapter_title: "" }
      : null,
    displayName: profileRes.data?.display_name ?? null,
    error: null,
  };
}

export async function listRecentOpens(userId: string): Promise<RecentOpen[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("problem_progress")
    .select("problems(slug, title_bn, chapters(title_bn))")
    .eq("user_id", userId)
    .order("last_opened_at", { ascending: false })
    .limit(6);

  if (error || !data) return [];

  const items: RecentOpen[] = [];
  for (const row of data) {
    const problem = one(
      row.problems as Relation<{
        slug: string;
        title_bn: string;
        chapters: Relation<{ title_bn: string }>;
      }>,
    );
    const chapter = problem ? one(problem.chapters) : null;
    if (!problem?.slug || !problem.title_bn) continue;
    items.push({
      href: `/problem/${problem.slug}`,
      title: problem.title_bn,
      chapter: chapter?.title_bn ?? "",
    });
  }
  return items;
}

export async function listChapterOptions(): Promise<{
  chapters: ChapterOption[];
  error: QueryFailure;
}> {
  const { chapters, error } = await listChapterCards();
  return {
    chapters: chapters.map((chapter) => ({
      id: chapter.id,
      slug: chapter.slug,
      number: chapter.number,
      title_bn: chapter.title_bn,
      paperTitle: chapter.paper.title_bn,
      paperSlug: chapter.paper.slug,
    })),
    error,
  };
}

function adminProblem(row: {
  id: string;
  slug: string;
  title_bn: string;
  reference_label: string | null;
  statement_md: string;
  hint_md: string | null;
  solution_md: string;
  sort_order: number;
  published: boolean;
  chapter_id: string;
  chapters: Relation<{
    title_bn: string;
    papers: Relation<{ title_bn: string }>;
  }>;
}): AdminProblem {
  const chapter = one(row.chapters);
  const paper = chapter ? one(chapter.papers) : null;
  return {
    id: row.id,
    slug: row.slug,
    title_bn: row.title_bn,
    reference_label: row.reference_label,
    statement_md: row.statement_md,
    hint_md: row.hint_md,
    solution_md: row.solution_md,
    sort_order: row.sort_order,
    published: row.published,
    chapter_id: row.chapter_id,
    chapter_title: chapter?.title_bn ?? "",
    paper_title: paper?.title_bn ?? "",
  };
}

const adminColumns =
  "id, chapter_id, slug, title_bn, reference_label, statement_md, hint_md, solution_md, sort_order, published, chapters(title_bn, papers(title_bn))";

export async function listAdminProblems(): Promise<{
  problems: AdminProblem[];
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("problems")
    .select(adminColumns)
    .order("updated_at", { ascending: false });

  if (error) return { problems: [], error: failure(error) };
  return { problems: (data ?? []).map((row) => adminProblem(row)), error: null };
}

export async function getAdminProblem(id: string): Promise<{
  problem: AdminProblem | null;
  error: QueryFailure;
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("problems")
    .select(adminColumns)
    .eq("id", id)
    .maybeSingle();

  if (error) return { problem: null, error: failure(error) };
  if (!data) return { problem: null, error: null };
  return { problem: adminProblem(data), error: null };
}
