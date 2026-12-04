export type Mcq = {
  stem: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  why: string;
};

export type QaItem = {
  q: string;
  a: string;
};

export type StimulusItem = {
  title: string;
  stem: string;
  ka: QaItem;
  kha: QaItem;
  ga: QaItem;
  gha: QaItem;
};

export type QaBank = {
  knowledge: QaItem[];
  comprehension: QaItem[];
  stimuli: StimulusItem[];
};

export type WorkProblem = {
  title: string;
  statement_md: string;
  solution_md: string;
};

export type ChapterWork = {
  notes_md: string;
  qa: QaBank;
  problems?: WorkProblem[];
  mcqs: Mcq[];
};

export function mcq(
  stem: string,
  options: [string, string, string, string],
  answer: 0 | 1 | 2 | 3,
  why: string,
): Mcq {
  return { stem, options, answer, why };
}

export function qa(q: string, a: string): QaItem {
  return { q, a };
}

export function problem(title: string, statement_md: string, solution_md: string): WorkProblem {
  return { title, statement_md, solution_md };
}
