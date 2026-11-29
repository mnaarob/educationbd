"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { parseRecentOpens, RECENT_OPENS_KEY, type RecentOpen } from "@/lib/recent";
import { hrefMatchesShelf, shelfSuggestions, type Shelf } from "@/lib/shelf";

const empty: RecentOpen[] = [];
let snapshotRaw = "";
let snapshotItems: RecentOpen[] = empty;

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getSnapshot() {
  try {
    const raw = localStorage.getItem(RECENT_OPENS_KEY) ?? "";
    if (raw === snapshotRaw) return snapshotItems;
    snapshotRaw = raw;
    snapshotItems = parseRecentOpens(raw);
    return snapshotItems;
  } catch {
    return snapshotItems;
  }
}

function getServerSnapshot() {
  return empty;
}

export function RecentOpens({ items }: { items: RecentOpen[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mb-12" aria-labelledby="recent-opens-heading">
      <h2 id="recent-opens-heading" className="text-center font-serif text-[1.45rem] font-bold text-ink">
        Recent
      </h2>
      <ul className="mx-auto mt-5 max-w-2xl divide-y divide-rule border-y border-rule">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block py-3.5 text-center no-underline">
              <span className="font-serif text-xl leading-snug text-ink hover:text-accent">{item.title}</span>
              {item.chapter ? (
                <span className="mt-1 block font-sans text-sm text-muted">{item.chapter}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GuestRecentOpens() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return items.length > 0 ? <RecentOpens items={items} /> : null;
}

export function ShelfOpens({ shelf, saved }: { shelf: Shelf; saved: RecentOpen[] }) {
  const guest = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const remembered = (saved.length > 0 ? saved : guest).filter((item) => hrefMatchesShelf(item.href, shelf));
  const ideas = shelfSuggestions[shelf].filter((item) => !remembered.some((row) => row.href === item.href));
  const items = [...remembered, ...ideas].slice(0, 6);

  return (
    <section className="mb-12" aria-labelledby="recent-opens-heading">
      <h2 id="recent-opens-heading" className="text-center font-serif text-[1.45rem] font-bold text-ink">
        {remembered.length > 0 ? "Recent" : "Start"}
      </h2>
      <ul className="mx-auto mt-5 max-w-2xl divide-y divide-rule border-y border-rule">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block py-3.5 text-center no-underline">
              <span className="font-serif text-xl leading-snug text-ink hover:text-accent">{item.title}</span>
              {item.chapter ? (
                <span className="mt-1 block font-sans text-sm text-muted">{item.chapter}</span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
