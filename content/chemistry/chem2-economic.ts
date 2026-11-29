import { chem2EconomicMcqs } from "./chem2-economic-mcq";
import { chem2EconomicNotes } from "./chem2-economic-notes";
import { chem2EconomicProblems } from "./chem2-economic-problems";
import { chem2EconomicQa } from "./chem2-economic-qa";
import type { ChapterWork } from "./types";

export const chem2Economic: ChapterWork = {
  notes_md: chem2EconomicNotes,
  qa: chem2EconomicQa,
  problems: chem2EconomicProblems,
  mcqs: chem2EconomicMcqs,
};
