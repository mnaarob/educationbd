import { chemPeriodicMcqs } from "./chem-periodic-mcq";
import { chemPeriodicNotes } from "./chem-periodic-notes";
import { chemPeriodicProblems } from "./chem-periodic-problems";
import { chemPeriodicQa } from "./chem-periodic-qa";
import type { ChapterWork } from "./types";

export const chemPeriodic: ChapterWork = {
  notes_md: chemPeriodicNotes,
  qa: chemPeriodicQa,
  problems: chemPeriodicProblems,
  mcqs: chemPeriodicMcqs,
};
