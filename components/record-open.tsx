"use client";

import { useEffect } from "react";
import { touchProblem } from "@/lib/actions";
import { rememberOpen } from "@/lib/recent";

export function RecordOpen({
  slug,
  href,
  title,
  chapter,
}: {
  slug?: string;
  href: string;
  title: string;
  chapter: string;
}) {
  useEffect(() => {
    rememberOpen({ href, title, chapter });
    if (slug) void touchProblem(slug);
  }, [slug, href, title, chapter]);

  return null;
}
