import { chem2QuantitativeMcqs } from "./chem2-quantitative-mcq";
import { chem2QuantitativeNotes } from "./chem2-quantitative-notes";
import { chem2QuantitativeProblems } from "./chem2-quantitative-problems";
import { chem2QuantitativeQa } from "./chem2-quantitative-qa";
import type { ChapterWork } from "./types";

export const chem2Quantitative: ChapterWork = {
  notes_md: chem2QuantitativeNotes,
  qa: chem2QuantitativeQa,
  problems: chem2QuantitativeProblems,
  mcqs: chem2QuantitativeMcqs,
};
