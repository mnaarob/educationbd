import type { ChapterWork } from "../chemistry/types";
import { voutojagatMcqs } from "./voutojagat-mcq";
import { voutojagatNotes } from "./voutojagat-notes";
import { voutojagatProblems } from "./voutojagat-problems";
import { voutojagatQa } from "./voutojagat-qa";

export const voutojagat: ChapterWork = {
  notes_md: voutojagatNotes,
  qa: voutojagatQa,
  problems: voutojagatProblems,
  mcqs: voutojagatMcqs,
};
