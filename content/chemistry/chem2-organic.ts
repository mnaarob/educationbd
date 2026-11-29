import { chem2OrganicMcqs } from "./chem2-organic-mcq";
import { chem2OrganicNotes } from "./chem2-organic-notes";
import { chem2OrganicProblems } from "./chem2-organic-problems";
import { chem2OrganicQa } from "./chem2-organic-qa";
import type { ChapterWork } from "./types";

export const chem2Organic: ChapterWork = {
  notes_md: chem2OrganicNotes,
  qa: chem2OrganicQa,
  problems: chem2OrganicProblems,
  mcqs: chem2OrganicMcqs,
};
