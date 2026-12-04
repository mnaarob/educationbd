import { chemApplied } from "@/content/chemistry/chem-applied";
import { chemChemicalChange } from "@/content/chemistry/chem-chemical-change";
import { chem2Economic } from "@/content/chemistry/chem2-economic";
import { chem2Electro } from "@/content/chemistry/chem2-electro";
import { chem2Environment } from "@/content/chemistry/chem2-environment";
import { chem2Organic } from "@/content/chemistry/chem2-organic";
import { chem2Quantitative } from "@/content/chemistry/chem2-quantitative";
import { chemLabSafety } from "@/content/chemistry/chem-lab-safety";
import { chemPeriodic } from "@/content/chemistry/chem-periodic";
import { chemQualitative } from "@/content/chemistry/chem-qualitative";
import { bioCell } from "@/content/biology/bio-cell";
import type { ChapterWork } from "@/content/chemistry/types";
import { abesh } from "@/content/physics/abesh";
import { adhunik } from "@/content/physics/adhunik";
import { adorshoGas } from "@/content/physics/adorsho-gas";
import { cholTorit } from "@/content/physics/chol-torit";
import { chumbok } from "@/content/physics/chumbok";
import { gathonik } from "@/content/physics/gathonik";
import { gotibidda } from "@/content/physics/gotibidda";
import { jyamitikAlok } from "@/content/physics/jyamitik-alok";
import { jyotirbigyan } from "@/content/physics/jyotirbigyan";
import { kajShokti } from "@/content/physics/kaj-shokti";
import { mohakorsho } from "@/content/physics/mohakorsho";
import { newton } from "@/content/physics/newton";
import { porjaybritto } from "@/content/physics/porjaybritto";
import { poromanu } from "@/content/physics/poromanu";
import { semiconductor } from "@/content/physics/semiconductor";
import { sthirTorit } from "@/content/physics/sthir-torit";
import { tapogotibidda } from "@/content/physics/tapogotibidda";
import { torongo } from "@/content/physics/torongo";
import { vector } from "@/content/physics/vector";
import { voutojagat } from "@/content/physics/voutojagat";
import { voutikAlok } from "@/content/physics/voutik-alok";

export const chapterSections = [
  { id: "notes", label: "Notes" },
  { id: "qa", label: "Q & A" },
  { id: "problems", label: "Math Problems" },
  { id: "mcq", label: "MCQ" },
] as const;

export type ChapterSectionId = (typeof chapterSections)[number]["id"];

export function sectionsForWork(work: ChapterWork | null) {
  if (!work?.problems?.length) {
    return chapterSections.filter((section) => section.id !== "problems");
  }
  return [...chapterSections];
}

const workBySlug: Record<string, ChapterWork> = {
  "chem-lab-safety": chemLabSafety,
  "chem-qualitative": chemQualitative,
  "chem-periodic": chemPeriodic,
  "chem-chemical-change": chemChemicalChange,
  "chem-applied": chemApplied,
  "chem2-environment": chem2Environment,
  "chem2-organic": chem2Organic,
  "chem2-quantitative": chem2Quantitative,
  "chem2-electro": chem2Electro,
  "chem2-economic": chem2Economic,
  "bio-cell": bioCell,
  voutojagat,
  vector,
  gotibidda,
  newton,
  "kaj-shokti": kajShokti,
  mohakorsho,
  gathonik,
  porjaybritto,
  torongo,
  "adorsho-gas": adorshoGas,
  tapogotibidda,
  "sthir-torit": sthirTorit,
  "chol-torit": cholTorit,
  chumbok,
  abesh,
  "jyamitik-alok": jyamitikAlok,
  "voutik-alok": voutikAlok,
  adhunik,
  poromanu,
  semiconductor,
  jyotirbigyan,
};

export function getChapterWork(chapterSlug: string) {
  return workBySlug[chapterSlug] ?? null;
}

export function isChapterSection(value: string): value is ChapterSectionId {
  return chapterSections.some((section) => section.id === value);
}

export function sectionLabel(id: ChapterSectionId) {
  return chapterSections.find((section) => section.id === id)?.label ?? id;
}
