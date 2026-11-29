import { mohakorshoMcqs } from "./mohakorsho-mcq";
import { mohakorshoNotes } from "./mohakorsho-notes";
import { mohakorshoProblems } from "./mohakorsho-problems";
import { mohakorshoQa } from "./mohakorsho-qa";
import type { ChapterWork } from "./types";

export const mohakorsho: ChapterWork = {
  notes_md: mohakorshoNotes,
  qa: mohakorshoQa,
  problems: mohakorshoProblems,
  mcqs: mohakorshoMcqs,
};
