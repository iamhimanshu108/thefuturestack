import { site } from "@/lib/site";
import { Mark } from "./Mark";
import { Reveal } from "./Reveal";

/** Who we are in plain words, with a link to the blog. */
export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">About us</span>
          <h2 className="h2">What is <Mark color="var(--color-leaf)">The Future Stack</Mark>?</h2>
          <p className="lead">
            The Future Stack is a technology company that helps businesses save time with AI and simple software. We set up attendance, HR and
            payroll, CRM, ERP, Tally integration, billing and websites, then train your team and stay on call.
          </p>
          <p className="lead">
            We also write about AI, startups and technology on{" "}
            <a href={site.blog} target="_blank" rel="noopener" className="font-bold text-tea underline underline-offset-4">The Future Stack Blog</a>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
