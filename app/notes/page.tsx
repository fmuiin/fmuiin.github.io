import type { Metadata } from "next";
import { NotesApp } from "@/components/notes/NotesApp";

export const metadata: Metadata = {
  title: "Notes",
  description: "Private notes. Sign-in required.",
  robots: { index: false, follow: false },
};

export default function NotesPage() {
  return <NotesApp />;
}
