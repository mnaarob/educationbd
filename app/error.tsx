"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="text-center">
      <h1 className="font-serif text-[1.75rem] font-bold text-ink">This page didn’t open</h1>
      <p className="mt-3">Try again in a moment.</p>
      <button
        type="button"
        onClick={reset}
        className="btn mt-6"
      >
        Try again
      </button>
    </main>
  );
}
