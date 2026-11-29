import { chemQualitativeMcqs } from "./chem-qualitative-mcq";
import { chemQualitativeNotes } from "./chem-qualitative-notes";
import { chemQualitativeProblems } from "./chem-qualitative-problems";
import { chemQualitativeQa } from "./chem-qualitative-qa";
import type { ChapterWork } from "./types";

export const chemQualitative: ChapterWork = {
  notes_md: chemQualitativeNotes,
  qa: chemQualitativeQa,
  problems: chemQualitativeProblems,
  mcqs: chemQualitativeMcqs,
};
