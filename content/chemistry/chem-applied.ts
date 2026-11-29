import { chemAppliedMcqs } from "./chem-applied-mcq";
import { chemAppliedNotes } from "./chem-applied-notes";
import { chemAppliedProblems } from "./chem-applied-problems";
import { chemAppliedQa } from "./chem-applied-qa";
import type { ChapterWork } from "./types";

export const chemApplied: ChapterWork = {
  notes_md: chemAppliedNotes,
  qa: chemAppliedQa,
  problems: chemAppliedProblems,
  mcqs: chemAppliedMcqs,
};
