"use client";

import { useEffect, useRef, type RefObject } from "react";

const iconButton =
  "night-focus inline-flex h-8 w-8 shrink-0 items-center justify-center text-ink hover:text-accent";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.75" />
      <path d="M15.8 15.8 20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none">
      <path d="M2.2 2.2 11.8 11.8M11.8 2.2 2.2 11.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchButton({
  open,
  controls,
  onClick,
  buttonRef,
}: {
  open: boolean;
  controls: string;
  onClick: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={iconButton}
      aria-label="Search"
      aria-expanded={open}
      aria-controls={open ? controls : undefined}
      onClick={onClick}
    >
      <SearchIcon />
    </button>
  );
}

export function SearchDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button, input")].filter(
        (element) => !element.hasAttribute("disabled"),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 z-0 bg-black/55" onClick={onClose} />
      <div
        ref={dialogRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="absolute inset-x-0 top-full z-20 border-t border-rule bg-card text-ink"
      >
        <form action="/search" method="get" className="mx-auto flex max-w-[1160px] items-center gap-2 py-3 pr-14 pl-4 sm:py-4 sm:pr-20 sm:pl-10">
          <button type="submit" aria-label="Search" className={iconButton}>
            <SearchIcon />
          </button>
          <label htmlFor="site-search" className="sr-only">
            Search
          </label>
          <input
            id="site-search"
            ref={inputRef}
            name="q"
            placeholder="অধ্যায় বা সমস্যার নাম"
            autoComplete="off"
            enterKeyHint="search"
            className="night-focus min-w-0 flex-1 border-0 border-b border-rule bg-transparent py-1.5 font-sans text-base text-ink placeholder:text-muted"
          />
        </form>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={`${iconButton} absolute top-2 right-2 sm:top-3 sm:right-3`}
        >
          <CloseIcon />
        </button>
      </div>
    </>
  );
}
