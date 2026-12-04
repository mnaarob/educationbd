import Link from "next/link";
import { hscSubjects, sscSubjects } from "@/lib/catalog";
import { shelfLabel, type Shelf } from "@/lib/shelf";

const linkClass = "text-[0.9375rem] text-body no-underline hover:text-ink hover:underline";

function SubjectLinks({ shelf }: { shelf: Shelf }) {
  const subjects = shelf === "ssc" ? sscSubjects : hscSubjects;
  return (
    <ul className="space-y-2">
      {subjects.map((subject) => (
        <li key={subject.slug}>
          <Link className={linkClass} href={`/subject/${subject.slug}`}>
            {subject.title_bn}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer({ shelf }: { shelf: Shelf | null }) {
  return (
    <footer className="border-t border-rule bg-paper text-ink">
      <div className="mx-auto grid max-w-[1160px] gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1fr_1fr_1.4fr]">
        <div>
          {shelf ? (
            <>
              <h2 className="footer-title">{shelfLabel(shelf)}</h2>
              <SubjectLinks shelf={shelf} />
            </>
          ) : (
            <>
              <h2 className="footer-title">এসএসসি</h2>
              <SubjectLinks shelf="ssc" />
              <h2 className="footer-title mt-8">এইচএসসি</h2>
              <SubjectLinks shelf="hsc" />
            </>
          )}
        </div>
        <div>
          <h2 className="footer-title">Pages</h2>
          <ul className="space-y-2">
            <li><Link className={linkClass} href="/">Home</Link></li>
            <li><Link className={linkClass} href="/progress">Progress</Link></li>
            <li><Link className={linkClass} href="/about">About</Link></li>
            <li><Link className={linkClass} href="/auth">Sign in</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-title">Note</h2>
          <p className="max-w-sm text-[0.9375rem] leading-8 text-body">
            এইচএসসি ও এসএসসির ছয়টি বিষয়ের পত্র ও অধ্যায় এখানে আছে। প্রশ্ন পড়ে নিজে সমাধান করুন, তারপর উত্তর খুলুন, আর যা শেষ হয় সেটা চিহ্নিত করে রাখুন।
          </p>
        </div>
      </div>
      <p className="border-t border-rule px-6 py-8 text-center font-sans text-[0.9375rem] text-body">
        পদার্থ{shelf ? ` · ${shelfLabel(shelf)}` : ""}
      </p>
    </footer>
  );
}
