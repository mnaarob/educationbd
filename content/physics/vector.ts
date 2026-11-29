import { vectorMcqs } from "./vector-mcq";
import { vectorNotes } from "./vector-notes";
import { vectorProblems } from "./vector-problems";
import { vectorQa } from "./vector-qa";
import type { ChapterWork } from "./types";

export const vector: ChapterWork = {
  notes_md: vectorNotes,
  qa: vectorQa,
  problems: vectorProblems,
  mcqs: vectorMcqs,
};
