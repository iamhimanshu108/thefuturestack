import { Hero, WorksWith } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <WorksWith />
      <Solutions />
      <Projects />
      <Testimonials />
      <Contact />
    </main>
  );
}
