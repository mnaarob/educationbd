import { torongoMcqs } from "./torongo-mcq";
import { torongoNotes } from "./torongo-notes";
import { torongoProblems } from "./torongo-problems";
import { torongoQa } from "./torongo-qa";
import type { ChapterWork } from "./types";

export const torongo: ChapterWork = {
  notes_md: torongoNotes,
  qa: torongoQa,
  problems: torongoProblems,
  mcqs: torongoMcqs,
};
