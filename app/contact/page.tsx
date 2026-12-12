import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = { title: "Contact", description: "Book a free business check with The Future Stack on WhatsApp or email." };

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100svh-66px)] bg-deep">
      <Contact />
    </main>
  );
}
