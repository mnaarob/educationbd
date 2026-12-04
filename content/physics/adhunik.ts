import { adhunikMcqs } from "./adhunik-mcq";
import { adhunikNotes } from "./adhunik-notes";
import { adhunikProblems } from "./adhunik-problems";
import { adhunikQa } from "./adhunik-qa";
import type { ChapterWork } from "./types";

export const adhunik: ChapterWork = {
  notes_md: adhunikNotes,
  qa: adhunikQa,
  problems: adhunikProblems,
  mcqs: adhunikMcqs,
};
