import { abeshMcqs } from "./abesh-mcq";
import { abeshNotes } from "./abesh-notes";
import { abeshProblems } from "./abesh-problems";
import { abeshQa } from "./abesh-qa";
import type { ChapterWork } from "./types";

export const abesh: ChapterWork = {
  notes_md: abeshNotes,
  qa: abeshQa,
  problems: abeshProblems,
  mcqs: abeshMcqs,
};
