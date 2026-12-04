import { cholToritMcqs } from "./chol-torit-mcq";
import { cholToritNotes } from "./chol-torit-notes";
import { cholToritProblems } from "./chol-torit-problems";
import { cholToritQa } from "./chol-torit-qa";
import type { ChapterWork } from "./types";

export const cholTorit: ChapterWork = {
  notes_md: cholToritNotes,
  qa: cholToritQa,
  problems: cholToritProblems,
  mcqs: cholToritMcqs,
};
