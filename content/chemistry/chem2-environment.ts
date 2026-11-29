import { chem2EnvironmentMcqs } from "./chem2-environment-mcq";
import { chem2EnvironmentNotes } from "./chem2-environment-notes";
import { chem2EnvironmentProblems } from "./chem2-environment-problems";
import { chem2EnvironmentQa } from "./chem2-environment-qa";
import type { ChapterWork } from "./types";

export const chem2Environment: ChapterWork = {
  notes_md: chem2EnvironmentNotes,
  qa: chem2EnvironmentQa,
  problems: chem2EnvironmentProblems,
  mcqs: chem2EnvironmentMcqs,
};
