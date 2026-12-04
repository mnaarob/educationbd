import { poromanuMcqs } from "./poromanu-mcq";
import { poromanuNotes } from "./poromanu-notes";
import { poromanuProblems } from "./poromanu-problems";
import { poromanuQa } from "./poromanu-qa";
import type { ChapterWork } from "./types";

export const poromanu: ChapterWork = {
  notes_md: poromanuNotes,
  qa: poromanuQa,
  problems: poromanuProblems,
  mcqs: poromanuMcqs,
};
