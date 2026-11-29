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
import type { ChapterWork } from "@/content/chemistry/types";
import { adorshoGas } from "@/content/physics/adorsho-gas";
import { gathonik } from "@/content/physics/gathonik";
import { gotibidda } from "@/content/physics/gotibidda";
import { kajShokti } from "@/content/physics/kaj-shokti";
import { mohakorsho } from "@/content/physics/mohakorsho";
import { newton } from "@/content/physics/newton";
import { porjaybritto } from "@/content/physics/porjaybritto";
import { torongo } from "@/content/physics/torongo";
import { vector } from "@/content/physics/vector";
import { voutojagat } from "@/content/physics/voutojagat";

export const chapterSections = [
  { id: "notes", label: "Notes" },
  { id: "qa", label: "Q & A" },
  { id: "problems", label: "Math Problems" },
  { id: "mcq", label: "MCQ" },
] as const;

export type ChapterSectionId = (typeof chapterSections)[number]["id"];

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
