import Link from "next/link";
import { wa } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="band bg-deep text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="h2 text-[clamp(28px,4vw,40px)]">Ready to upgrade your business?</h2>
          <p className="lead text-[#c9dbd2]">Free business check. We reply within a day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn-primary" href="/contact">Book a free demo</Link>
          <a className="btn-ghost" href={wa("Hi, I would like a free demo of The Future Stack")}>Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
