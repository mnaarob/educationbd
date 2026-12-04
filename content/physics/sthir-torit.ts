import { sthirToritMcqs } from "./sthir-torit-mcq";
import { sthirToritNotes } from "./sthir-torit-notes";
import { sthirToritProblems } from "./sthir-torit-problems";
import { sthirToritQa } from "./sthir-torit-qa";
import type { ChapterWork } from "./types";

export const sthirTorit: ChapterWork = {
  notes_md: sthirToritNotes,
  qa: sthirToritQa,
  problems: sthirToritProblems,
  mcqs: sthirToritMcqs,
};
