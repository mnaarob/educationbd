import { chemChemicalChangeMcqs } from "./chem-chemical-change-mcq";
import { chemChemicalChangeNotes } from "./chem-chemical-change-notes";
import { chemChemicalChangeProblems } from "./chem-chemical-change-problems";
import { chemChemicalChangeQa } from "./chem-chemical-change-qa";
import type { ChapterWork } from "./types";

export const chemChemicalChange: ChapterWork = {
  notes_md: chemChemicalChangeNotes,
  qa: chemChemicalChangeQa,
  problems: chemChemicalChangeProblems,
  mcqs: chemChemicalChangeMcqs,
};
