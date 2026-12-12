import type { Metadata } from "next";
import { Projects } from "@/components/Projects";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Projects", description: "Live tools and client concepts by The Future Stack, Guwahati." };

export default function ProjectsPage() {
  return (
    <main>
      <Projects />
      <CtaBand />
    </main>
  );
}
