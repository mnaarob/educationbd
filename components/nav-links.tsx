"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shelfSubjects, type Shelf } from "@/lib/shelf";

const tail = [
  { href: "/progress", label: "Progress", match: [] as string[] },
  { href: "/about", label: "About", match: [] },
];

export function NavLinks({ shelf }: { shelf: Shelf }) {
  const pathname = usePathname();
  const links = [
    { href: `/${shelf}`, label: "Home", match: [] as string[] },
    ...shelfSubjects[shelf],
    ...tail,
  ];

  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-7">
      {links.map((link) => {
        const active =
          link.href === `/${shelf}`
            ? pathname === `/${shelf}`
            : pathname === link.href ||
              pathname.startsWith(`${link.href}/`) ||
              link.match.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`night-focus font-sans text-[0.8125rem] font-medium no-underline hover:text-ink hover:underline hover:underline-offset-4 sm:text-[0.9375rem] ${
                active ? "text-ink" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
