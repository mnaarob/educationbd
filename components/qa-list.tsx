"use client";

import { useState } from "react";
import type { QaBank, QaItem, StimulusItem } from "@/content/chemistry/types";
import { bnDigits } from "@/lib/format";
import { MathContent } from "./math-content";

function HiddenAnswer({ answer }: { answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3">
      {open ? (
        <MathContent markdown={answer} className="leading-8" />
      ) : (
        <button type="button" className="btn-quiet" onClick={() => setOpen(true)}>
          Reveal answers
        </button>
      )}
    </div>
  );
}

function ItemList({ items, start = 1 }: { items: QaItem[]; start?: number }) {
  return (
    <ol className="space-y-8" start={start}>
      {items.map((item, index) => (
        <li key={index}>
          <p className="font-sans text-sm text-muted">{bnDigits(start + index)}</p>
          <MathContent
            markdown={item.q}
            className="math-copy-on-ink"
            paragraphClassName="mt-1 font-medium text-ink"
          />
          <HiddenAnswer answer={item.a} />
        </li>
      ))}
    </ol>
  );
}

function StimulusCard({ item, index }: { item: StimulusItem; index: number }) {
  const [open, setOpen] = useState(false);
  const parts: { mark: string; row: QaItem }[] = [
    { mark: "ক", row: item.ka },
    { mark: "খ", row: item.kha },
    { mark: "গ", row: item.ga },
    { mark: "ঘ", row: item.gha },
  ];

  return (
    <article className="border-b border-rule pb-10">
      <p className="font-sans text-sm text-muted">উদ্দীপক {bnDigits(index + 1)}</p>
      <h3 className="mt-1 font-serif text-[1.25rem] font-bold text-ink">
        <MathContent markdown={item.title} inline />
      </h3>
      <MathContent markdown={item.stem} className="mt-3 leading-8" />
      <ol className="mt-6 space-y-5">
        {parts.map((part) => (
          <li key={part.mark}>
            <p className="font-medium leading-8 text-ink">
              <span className="font-sans text-muted">{part.mark}. </span>
              <MathContent markdown={part.row.q} inline />
            </p>
            {open ? <MathContent markdown={part.row.a} className="mt-2 leading-8" /> : null}
          </li>
        ))}
      </ol>
      {open ? null : (
        <button type="button" className="btn-quiet mt-5" onClick={() => setOpen(true)}>
          Reveal answers
        </button>
      )}
    </article>
  );
}

export function QaList({ bank }: { bank: QaBank }) {
  return (
    <div className="space-y-16">
      <section>
        <h2 className="mb-8 font-serif text-[1.45rem] font-bold text-ink">ক · Knowledge (জ্ঞানমূলক)</h2>
        <ItemList items={bank.knowledge} />
      </section>
      <section>
        <h2 className="mb-8 font-serif text-[1.45rem] font-bold text-ink">খ · Comprehension (অনুধাবনমূলক)</h2>
        <ItemList items={bank.comprehension} />
      </section>
      <section>
        <h2 className="mb-8 font-serif text-[1.45rem] font-bold text-ink">উদ্দীপক</h2>
        <div className="space-y-12">
          {bank.stimuli.map((item, index) => (
            <StimulusCard key={index} item={item} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
