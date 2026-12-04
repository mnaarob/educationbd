import { semiconductorMcqs } from "./semiconductor-mcq";
import { semiconductorNotes } from "./semiconductor-notes";
import { semiconductorProblems } from "./semiconductor-problems";
import { semiconductorQa } from "./semiconductor-qa";
import type { ChapterWork } from "./types";

export const semiconductor: ChapterWork = {
  notes_md: semiconductorNotes,
  qa: semiconductorQa,
  problems: semiconductorProblems,
  mcqs: semiconductorMcqs,
};
