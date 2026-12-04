"use client";

import { useState } from "react";
import type { Mcq } from "@/content/chemistry/types";
import { bnDigits } from "@/lib/format";
import { MathContent } from "./math-content";

const letters = ["ক", "খ", "গ", "ঘ"] as const;

export function McqList({ questions }: { questions: Mcq[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});

  return (
    <ol className="space-y-10">
      {questions.map((question, index) => {
        const choice = picked[index];
        const open = choice !== undefined;
        return (
          <li key={index} className="border-b border-rule pb-10">
            <p className="font-sans text-sm text-muted">{bnDigits(index + 1)}</p>
            <MathContent markdown={question.stem} className="math-copy-on-ink mt-2 text-[1.05rem] leading-8" />
            <ul className="mt-5 space-y-2">
              {question.options.map((option, optionIndex) => {
                const selected = choice === optionIndex;
                const correct = open && optionIndex === question.answer;
                const wrong = open && selected && optionIndex !== question.answer;
                return (
                  <li key={optionIndex}>
                    <button
                      type="button"
                      onClick={() => setPicked((current) => ({ ...current, [index]: optionIndex }))}
                      className={`night-focus flex w-full items-start gap-3 px-1 py-2 text-left ${
                        correct ? "text-ink" : wrong ? "text-danger" : "text-body hover:text-ink"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          correct
                            ? "border-accent bg-accent"
                            : selected
                              ? "border-ink"
                              : "border-muted"
                        }`}
                      >
                        {correct ? <span className="h-1.5 w-1.5 rounded-full bg-paper" /> : null}
                        {wrong ? <span className="h-1.5 w-1.5 rounded-full bg-danger" /> : null}
                      </span>
                      <span>
                        <span className="mr-2 text-muted">{letters[optionIndex]}.</span>
                        <MathContent markdown={option} inline />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {open ? (
              <p className="mt-4 text-sm leading-7 text-accent">
                সঠিক: {letters[question.answer]}.{" "}
                <MathContent markdown={question.options[question.answer]} inline /> —{" "}
                <MathContent markdown={question.why} inline />
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
