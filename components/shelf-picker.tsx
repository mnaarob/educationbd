"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { chooseShelf, readShelfCookie, type Shelf } from "@/lib/shelf";

const options: { id: Shelf; label: string; hint: string }[] = [
  { id: "ssc", label: "এসএসসি", hint: "নবম ও দশম" },
  { id: "hsc", label: "এইচএসসি", hint: "একাদশ ও দ্বাদশ" },
];

export function ShelfPicker({ current }: { current: Shelf | null }) {
  const router = useRouter();

  useEffect(() => {
    if (current && readShelfCookie() !== current) chooseShelf(current);
  }, [current]);

  function pick(shelf: Shelf) {
    chooseShelf(shelf);
    router.push(`/${shelf}#shelf`);
    router.refresh();
  }

  return (
    <div className="mx-auto grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const selected = current === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => pick(option.id)}
            className={`night-focus border px-6 py-7 text-center ${
              selected ? "border-ink bg-card" : "border-rule bg-paper hover:border-ink"
            }`}
          >
            <span className="block font-serif text-[1.65rem] leading-none font-bold tracking-[-0.03em] text-ink">
              {option.label}
            </span>
            <span className="mt-2 block text-[0.95rem] text-body">{option.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
