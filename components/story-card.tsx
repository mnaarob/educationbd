import Link from "next/link";
import { bnDigits } from "@/lib/format";

export function StoryGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">{children}</div>;
}

export function StoryCard({
  href,
  number,
  label,
  title,
  excerpt,
  action = "সমাধান",
  solved = false,
  image,
  imageAlt,
  imageTone = "doodle",
  numerals = "bn",
}: {
  href: string;
  number: number;
  label: string;
  title: string;
  excerpt: string;
  action?: string;
  solved?: boolean;
  image?: string | null;
  imageAlt?: string;
  imageTone?: "doodle" | "figure";
  numerals?: "bn" | "en";
}) {
  return (
    <article className="bg-card">
      <Link
        href={href}
        className={`number-panel flex aspect-[4/3] p-6 no-underline transition-opacity hover:opacity-80 ${
          image ? "items-center justify-center" : "items-end"
        }`}
      >
        {image ? (
          <img
            src={image}
            alt={imageAlt || title}
            className={imageTone === "figure" ? "topic-thumb" : "chapter-doodle"}
          />
        ) : (
          <span className="font-serif text-6xl leading-none font-bold text-ink">
            {numerals === "en" ? String(number) : bnDigits(number)}
          </span>
        )}
      </Link>
      <div className="px-5 pt-5 pb-6">
        <p className="font-sans text-sm text-muted">{label}</p>
        <h2 className="mt-1.5 font-serif text-[1.25rem] leading-[1.35] font-bold text-ink">
          <Link href={href} className="text-ink no-underline hover:text-accent hover:underline hover:underline-offset-4">
            {title}
          </Link>
        </h2>
        {excerpt ? (
          <p className="mt-3 line-clamp-3 font-sans text-[0.9375rem] leading-[1.8] text-body">{excerpt}</p>
        ) : null}
        <Link
          href={href}
          className="mt-3 inline-block font-sans text-sm text-accent no-underline hover:underline"
        >
          {action}
        </Link>
        {solved ? <p className="mt-3 font-sans text-[0.75rem] text-accent">সমাধান হয়েছে</p> : null}
      </div>
    </article>
  );
}
