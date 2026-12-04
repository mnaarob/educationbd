import { jyamitikAlokMcqs } from "./jyamitik-alok-mcq";
import { jyamitikAlokNotes } from "./jyamitik-alok-notes";
import { jyamitikAlokProblems } from "./jyamitik-alok-problems";
import { jyamitikAlokQa } from "./jyamitik-alok-qa";
import type { ChapterWork } from "./types";

export const jyamitikAlok: ChapterWork = {
  notes_md: jyamitikAlokNotes,
  qa: jyamitikAlokQa,
  problems: jyamitikAlokProblems,
  mcqs: jyamitikAlokMcqs,
};
