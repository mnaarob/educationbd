"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/actions";
import type { Viewer } from "@/lib/auth";
import { SHELF_EVENT, shelfFromPath, shelfLabel, type Shelf } from "@/lib/shelf";
import { wordmarkForPath } from "@/lib/wordmark";
import { NavLinks } from "./nav-links";
import { SearchButton, SearchDialog } from "./search-panel";
import { ThemeToggle } from "./theme-toggle";

const textButton =
  "night-focus inline-flex h-8 shrink-0 items-center px-1.5 font-sans text-[0.8125rem] leading-none whitespace-nowrap text-muted no-underline hover:text-ink";

export function Header({ viewer, shelf }: { viewer: Viewer; shelf: Shelf | null }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  const dialogId = useId();

  const closeSearch = useCallback(() => {
    restoreFocus.current = true;
    setSearchOpen(false);
  }, []);

  const toggleSearch = useCallback(() => {
    setSearchOpen((open) => {
      if (open) restoreFocus.current = true;
      return !open;
    });
  }, []);

  useEffect(() => {
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen || !restoreFocus.current) return;
    restoreFocus.current = false;
    searchButtonRef.current?.focus();
  }, [searchOpen]);

  const [chosen, setChosen] = useState<Shelf | null>(shelf);

  useEffect(() => {
    setChosen(shelf);
  }, [shelf]);

  useEffect(() => {
    function sync(event: Event) {
      const next = (event as CustomEvent<Shelf>).detail;
      if (next === "ssc" || next === "hsc") setChosen(next);
    }
    window.addEventListener(SHELF_EVENT, sync);
    return () => window.removeEventListener(SHELF_EVENT, sync);
  }, []);

  const activeShelf = pathname === "/" ? null : (shelfFromPath(pathname) ?? chosen);
  const track = activeShelf ? shelfLabel(activeShelf) : null;

  return (
    <header className="relative z-40 border-b border-rule bg-paper text-ink">
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 pt-4 sm:px-10 sm:pt-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-baseline gap-3">
            <Link
              href="/"
              className="night-focus font-serif text-[1.2rem] leading-none font-bold tracking-[-0.05em] whitespace-nowrap text-ink no-underline sm:text-[2rem] md:text-[2.35rem]"
            >
              {wordmarkForPath(pathname)}
            </Link>
            {track ? (
              <p className="hidden truncate font-sans text-[0.75rem] text-muted sm:block">
                {track}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-nowrap items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <SearchButton open={searchOpen} controls={dialogId} onClick={toggleSearch} buttonRef={searchButtonRef} />
            {viewer.isAdmin ? (
              <Link href="/admin" className={textButton}>
                Edit
              </Link>
            ) : null}
            {viewer.userId ? (
              <form action={signOut}>
                <button type="submit" className={textButton}>
                  Log out
                </button>
              </form>
            ) : (
              <Link href="/auth" className={textButton}>
                Sign in
              </Link>
            )}
          </div>
        </div>
        {activeShelf ? (
          <nav aria-label="প্রধান" className="mt-3 border-t border-rule py-3 sm:mt-5 sm:py-4">
            <NavLinks shelf={activeShelf} />
          </nav>
        ) : null}
      </div>
      {searchOpen ? <SearchDialog id={dialogId} onClose={closeSearch} /> : null}
    </header>
  );
}
