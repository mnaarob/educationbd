import { voutojagatMcqs } from "./voutojagat-mcq";
import { voutojagatNotes } from "./voutojagat-notes";
import { voutojagatProblems } from "./voutojagat-problems";
import { voutojagatQa } from "./voutojagat-qa";
import type { ChapterWork } from "./types";

export const voutojagat: ChapterWork = {
  notes_md: voutojagatNotes,
  qa: voutojagatQa,
  problems: voutojagatProblems,
  mcqs: voutojagatMcqs,
};
