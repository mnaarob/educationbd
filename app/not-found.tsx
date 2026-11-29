import Link from "next/link";

export default function NotFound() {
  return (
    <main className="text-center">
      <h1 className="font-serif text-[1.75rem] font-bold text-ink">Page not found</h1>
      <p className="mt-3">The link changed, or this isn’t published yet.</p>
      <Link href="/" className="mt-6 inline-block text-sm text-accent no-underline hover:underline">
        Home
      </Link>
    </main>
  );
}
