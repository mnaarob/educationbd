import { bioCellMcqs } from "./bio-cell-mcq";
import { bioCellNotes } from "./bio-cell-notes";
import { bioCellQa } from "./bio-cell-qa";
import type { ChapterWork } from "./types";

export const bioCell: ChapterWork = {
  notes_md: bioCellNotes,
  qa: bioCellQa,
  mcqs: bioCellMcqs,
};
