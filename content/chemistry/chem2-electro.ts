import { chem2ElectroMcqs } from "./chem2-electro-mcq";
import { chem2ElectroNotes } from "./chem2-electro-notes";
import { chem2ElectroProblems } from "./chem2-electro-problems";
import { chem2ElectroQa } from "./chem2-electro-qa";
import type { ChapterWork } from "./types";

export const chem2Electro: ChapterWork = {
  notes_md: chem2ElectroNotes,
  qa: chem2ElectroQa,
  problems: chem2ElectroProblems,
  mcqs: chem2ElectroMcqs,
};
