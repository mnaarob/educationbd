import { kajShoktiMcqs } from "./kaj-shokti-mcq";
import { kajShoktiNotes } from "./kaj-shokti-notes";
import { kajShoktiProblems } from "./kaj-shokti-problems";
import { kajShoktiQa } from "./kaj-shokti-qa";
import type { ChapterWork } from "./types";

export const kajShokti: ChapterWork = {
  notes_md: kajShoktiNotes,
  qa: kajShoktiQa,
  problems: kajShoktiProblems,
  mcqs: kajShoktiMcqs,
};
