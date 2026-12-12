import type { Metadata } from "next";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Testimonials", description: "What business owners say about The Future Stack." };

export default function TestimonialsPage() {
  return (
    <main>
      <Testimonials />
      <CtaBand />
    </main>
  );
}
