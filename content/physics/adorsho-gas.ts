import { adorshoGasMcqs } from "./adorsho-gas-mcq";
import { adorshoGasNotes } from "./adorsho-gas-notes";
import { adorshoGasProblems } from "./adorsho-gas-problems";
import { adorshoGasQa } from "./adorsho-gas-qa";
import type { ChapterWork } from "./types";

export const adorshoGas: ChapterWork = {
  notes_md: adorshoGasNotes,
  qa: adorshoGasQa,
  problems: adorshoGasProblems,
  mcqs: adorshoGasMcqs,
};
