import type { Metadata } from "next";
import Link from "next/link";
import { SitePage } from "@/components/SitePage";
import { ENGAGE_URL } from "@/lib/engage";
import { contactLinks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the LMSA+ chapter at Georgia Tech, its mission, and its connection to the national organization.",
};

export default function AboutPage() {
  return (
    <SitePage>
      <article className="mx-auto max-w-3xl bg-white px-5 py-10 leading-7 text-slate-700 sm:px-8 sm:py-14">
        <h1 className="text-4xl font-black text-gt-navy sm:text-5xl">About LMSA+ at Georgia Tech</h1>
        <p className="mt-4">
          We are the student-led Latino Medical Student Association Plus chapter at Georgia Tech.
          Our mission is to support students exploring medicine and other health professions
          through mentorship, education, and service, with a focus on improving health in Latino
          and Hispanic communities.
        </p>

        <section className="mt-6 border-t border-gt-gold/50 pt-5">
          <h2 className="text-xl font-bold text-gt-navy">On campus</h2>
          <p className="mt-2">
            At our first general body meeting, students met the board and helped launch the
            chapter. We also co-hosted a finals study session with other Georgia Tech
            organizations. Students of all majors and backgrounds are welcome, whether
            you&apos;re exploring healthcare or preparing for professional school.
          </p>
          <Link href="/events" className="text-link mt-2 inline-block font-semibold">
            See chapter events
          </Link>
        </section>

        <section className="mt-6 border-t border-gt-gold/50 pt-5">
          <h2 className="text-xl font-bold text-gt-navy">The LMSA network</h2>
          <p className="mt-2">
            <a href="https://national.lmsa.net/" className="text-link font-semibold">LMSA National</a>
            {" "}connects members through conferences, scholarships, and advocacy. LMSA
            Southeast connects chapters across the region. LMSA Plus supports pre-health
            chapters like ours, and our Georgia Tech chapter organizes campus events and
            connects students with local resources.
          </p>
        </section>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gt-gold/50 pt-5">
          <a href={ENGAGE_URL} className="button button-primary">Join on Engage</a>
          <p>
            Questions or collaboration ideas? Email{" "}
            <a href={`mailto:${contactLinks.email}`} className="text-link break-all font-semibold">
              {contactLinks.email}
            </a>
          </p>
        </div>
      </article>
    </SitePage>
  );
}
