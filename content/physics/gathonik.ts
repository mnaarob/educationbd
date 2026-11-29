import { gathonikMcqs } from "./gathonik-mcq";
import { gathonikNotes } from "./gathonik-notes";
import { gathonikProblems } from "./gathonik-problems";
import { gathonikQa } from "./gathonik-qa";
import type { ChapterWork } from "./types";

export const gathonik: ChapterWork = {
  notes_md: gathonikNotes,
  qa: gathonikQa,
  problems: gathonikProblems,
  mcqs: gathonikMcqs,
};
