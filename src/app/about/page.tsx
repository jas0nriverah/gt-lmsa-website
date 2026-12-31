import type { Metadata } from "next";
import Link from "next/link";
import { ChapterGreeting } from "@/components/ChapterGreeting";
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
    <SitePage warm>
      <article className="mx-auto max-w-3xl px-5 py-10 leading-7 text-slate-700 sm:px-8 sm:py-14">
        <ChapterGreeting>Aquí estás en casa</ChapterGreeting>
        <h1 className="text-4xl font-black text-gt-navy sm:text-5xl">About LMSA+ at Georgia Tech</h1>
        <p className="mt-4">
          We’re Georgia Tech students who care about the health of Latino and Hispanic
          families in Atlanta. Some of us want to be doctors. Some of us are still
          figuring out where we fit in health care. That’s why we make time to meet
          medical students, volunteer in our community and get to know each other.
        </p>

        <section className="mt-6 border-t border-gt-gold/50 pt-5">
          <h2 className="text-xl font-bold text-gt-navy">Coming to your first meeting?</h2>
          <p className="mt-2">
            Come say hi to someone on the board. We’ll introduce you around.
            You’re welcome here whatever your major or background, even if
            you’re just curious. Our first meeting started with introductions
            and pizza, and by finals we were studying together.
          </p>
          <Link href="/events" className="text-link mt-2 inline-block font-semibold">
            See chapter events
          </Link>
        </section>

        <section className="mt-6 border-t border-gt-gold/50 pt-5">
          <h2 className="text-xl font-bold text-gt-navy">The LMSA network</h2>
          <p className="mt-2">
            <a href="https://national.lmsa.net/" className="text-link font-semibold">LMSA National</a>
            {" "}brings students together at conferences and offers scholarships and
            ways to advocate for our communities. Through LMSA Southeast, we can
            meet students at nearby medical schools. We’re part of LMSA Plus,
            the branch for students exploring health careers in college.
          </p>
        </section>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gt-gold/50 pt-5">
          <a href={ENGAGE_URL} className="button button-primary">Join on Engage</a>
          <Link href="/#updates" className="text-link font-semibold">Get WhatsApp and email updates</Link>
          <p>
            Want to introduce yourself? Email{" "}
            <a href={`mailto:${contactLinks.email}`} className="text-link break-all font-semibold">
              {contactLinks.email}
            </a>
          </p>
        </div>
      </article>
    </SitePage>
  );
}
