import { newtonMcqs } from "./newton-mcq";
import { newtonNotes } from "./newton-notes";
import { newtonProblems } from "./newton-problems";
import { newtonQa } from "./newton-qa";
import type { ChapterWork } from "./types";

export const newton: ChapterWork = {
  notes_md: newtonNotes,
  qa: newtonQa,
  problems: newtonProblems,
  mcqs: newtonMcqs,
};
