import { chumbokMcqs } from "./chumbok-mcq";
import { chumbokNotes } from "./chumbok-notes";
import { chumbokProblems } from "./chumbok-problems";
import { chumbokQa } from "./chumbok-qa";
import type { ChapterWork } from "./types";

export const chumbok: ChapterWork = {
  notes_md: chumbokNotes,
  qa: chumbokQa,
  problems: chumbokProblems,
  mcqs: chumbokMcqs,
};
