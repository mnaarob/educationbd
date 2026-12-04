import { voutikAlokMcqs } from "./voutik-alok-mcq";
import { voutikAlokNotes } from "./voutik-alok-notes";
import { voutikAlokProblems } from "./voutik-alok-problems";
import { voutikAlokQa } from "./voutik-alok-qa";
import type { ChapterWork } from "./types";

export const voutikAlok: ChapterWork = {
  notes_md: voutikAlokNotes,
  qa: voutikAlokQa,
  problems: voutikAlokProblems,
  mcqs: voutikAlokMcqs,
};
