import { gotibiddaMcqs } from "./gotibidda-mcq";
import { gotibiddaNotes } from "./gotibidda-notes";
import { gotibiddaProblems } from "./gotibidda-problems";
import { gotibiddaQa } from "./gotibidda-qa";
import type { ChapterWork } from "./types";

export const gotibidda: ChapterWork = {
  notes_md: gotibiddaNotes,
  qa: gotibiddaQa,
  problems: gotibiddaProblems,
  mcqs: gotibiddaMcqs,
};
