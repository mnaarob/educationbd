export type Paper = {
  id: string;
  slug: string;
  title_bn: string;
  subtitle_bn: string;
  sort_order: number;
};

export type ChapterCard = {
  id: string;
  slug: string;
  number: number;
  title_bn: string;
  summary_bn: string;
  sort_order: number;
  image_path?: string | null;
  paper: {
    slug: string;
    title_bn: string;
    sort_order: number;
  };
};

export type ProblemCard = {
  id: string;
  slug: string;
  title_bn: string;
  reference_label: string | null;
  statement_md: string;
  sort_order: number;
  solved: boolean;
};

export type ProblemDetail = {
  id: string;
  slug: string;
  title_bn: string;
  reference_label: string | null;
  statement_md: string;
  hint_md: string | null;
  solution_md: string;
  sort_order: number;
  published: boolean;
  chapter: {
    id: string;
    slug: string;
    number: number;
    title_bn: string;
    paper: {
      slug: string;
      title_bn: string;
    };
  };
};

export type ChapterOption = {
  id: string;
  slug: string;
  number: number;
  title_bn: string;
  paperTitle: string;
  paperSlug: string;
};

export type AdminProblem = {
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
  chapter_title: string;
  paper_title: string;
};

export type ProgressChapter = {
  id: string;
  slug: string;
  number: number;
  title_bn: string;
  paperSlug: string;
  paperTitle: string;
  paperOrder: number;
  total: number;
  solved: number;
};

export type ProgressBookmark = {
  slug: string;
  title_bn: string;
  chapter_title: string;
};

export type TopicCard = {
  id: string;
  slug: string;
  title_bn: string;
  sort_order: number;
  excerpt: string;
};

export type TopicDetail = {
  id: string;
  slug: string;
  title_bn: string;
  body_md: string;
  sort_order: number;
  published: boolean;
  chapter: {
    id: string;
    slug: string;
    number: number;
    title_bn: string;
    paper: {
      slug: string;
      title_bn: string;
    };
  };
};

export type QueryFailure = {
  code?: string;
  message: string;
} | null;
