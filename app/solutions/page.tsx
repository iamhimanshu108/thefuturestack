import type { Metadata } from "next";
import { Solutions } from "@/components/Solutions";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Attendance, HR and payroll, CRM, lead management, task management, ERP, Tally integration, billing and GST, automation and AI, and business websites.",
};

export default function SolutionsPage() {
  return (
    <main>
      <Solutions />
      <CtaBand />
    </main>
  );
}
