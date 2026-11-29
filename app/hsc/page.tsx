import type { Metadata } from "next";
import { ShelfHome } from "@/components/shelf-home";

export const metadata: Metadata = {
  title: "এইচএসসি",
};

export default function HscHomePage() {
  return <ShelfHome shelf="hsc" />;
}
