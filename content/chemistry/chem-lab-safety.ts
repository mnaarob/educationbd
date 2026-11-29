import { chemLabSafetyMcqs } from "./chem-lab-safety-mcq";
import { chemLabSafetyNotes } from "./chem-lab-safety-notes";
import { chemLabSafetyProblems } from "./chem-lab-safety-problems";
import { chemLabSafetyQa } from "./chem-lab-safety-qa";
import type { ChapterWork } from "./types";

export const chemLabSafety: ChapterWork = {
  notes_md: chemLabSafetyNotes,
  qa: chemLabSafetyQa,
  problems: chemLabSafetyProblems,
  mcqs: chemLabSafetyMcqs,
};
