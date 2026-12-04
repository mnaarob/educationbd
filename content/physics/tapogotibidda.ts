import { tapogotibiddaMcqs } from "./tapogotibidda-mcq";
import { tapogotibiddaNotes } from "./tapogotibidda-notes";
import { tapogotibiddaProblems } from "./tapogotibidda-problems";
import { tapogotibiddaQa } from "./tapogotibidda-qa";
import type { ChapterWork } from "./types";

export const tapogotibidda: ChapterWork = {
  notes_md: tapogotibiddaNotes,
  qa: tapogotibiddaQa,
  problems: tapogotibiddaProblems,
  mcqs: tapogotibiddaMcqs,
};
