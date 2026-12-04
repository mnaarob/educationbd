import { jyotirbigyanMcqs } from "./jyotirbigyan-mcq";
import { jyotirbigyanNotes } from "./jyotirbigyan-notes";
import { jyotirbigyanProblems } from "./jyotirbigyan-problems";
import { jyotirbigyanQa } from "./jyotirbigyan-qa";
import type { ChapterWork } from "./types";

export const jyotirbigyan: ChapterWork = {
  notes_md: jyotirbigyanNotes,
  qa: jyotirbigyanQa,
  problems: jyotirbigyanProblems,
  mcqs: jyotirbigyanMcqs,
};
