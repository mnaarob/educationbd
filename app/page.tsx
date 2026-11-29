import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShelfHome } from "@/components/shelf-home";
import { parseShelf } from "@/lib/shelf";

export const metadata: Metadata = {
  title: "এইচএসসি ও এসএসসি",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ shelf?: string }>;
}) {
  const shelf = parseShelf((await searchParams).shelf);
  if (shelf) redirect(`/${shelf}`);
  return <ShelfHome shelf={null} />;
}
