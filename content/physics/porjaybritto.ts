import { porjaybrittoMcqs } from "./porjaybritto-mcq";
import { porjaybrittoNotes } from "./porjaybritto-notes";
import { porjaybrittoProblems } from "./porjaybritto-problems";
import { porjaybrittoQa } from "./porjaybritto-qa";
import type { ChapterWork } from "./types";

export const porjaybritto: ChapterWork = {
  notes_md: porjaybrittoNotes,
  qa: porjaybrittoQa,
  problems: porjaybrittoProblems,
  mcqs: porjaybrittoMcqs,
};
