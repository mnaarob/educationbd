import type { Metadata } from "next";
import { ShelfHome } from "@/components/shelf-home";

export const metadata: Metadata = {
  title: "এসএসসি",
};

export default function SscHomePage() {
  return <ShelfHome shelf="ssc" />;
}
