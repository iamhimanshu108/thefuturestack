import type { Metadata } from "next";
import { About } from "@/components/About";
import { JsonLd } from "@/components/JsonLd";
import { Hero, WorksWith } from "@/components/Hero";
import { Solutions } from "@/components/Solutions";
import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { organization, website } from "@/lib/seo";
import { pageMeta, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: { absolute: `${site.name} | AI, tech and software for your business` },
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <main>
      <JsonLd graph={[website, organization]} />
      <Hero />
      <WorksWith />
      <Solutions />
      <Projects />
      <Testimonials />
      <About />
      <Contact />
    </main>
  );
}
