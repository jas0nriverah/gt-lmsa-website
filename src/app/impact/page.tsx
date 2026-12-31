import type { Metadata } from "next";
import Link from "next/link";
import { contactLinks } from "@/lib/site-data";
import { BoardContact } from "@/components/BoardContact";
import { ChapterGreeting } from "@/components/ChapterGreeting";
import { ChapterRecaps } from "@/components/ChapterRecaps";
import { MonthlyImpactPlan } from "@/components/MonthlyImpactPlan";
import { Section } from "@/components/Section";
import { SitePage } from "@/components/SitePage";
import styles from "@/components/Impact.module.css";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "See what we’re considering for Spring 2027 and meet the people who shared our first semester at Georgia Tech.",
};

export default function ImpactPage() {
  return (
    <SitePage>
      <section className={styles.hero} aria-labelledby="impact-title">
        <div className={styles.heroInner}>
          <div>
            <ChapterGreeting>Nuestra comunidad</ChapterGreeting>
            <h1 id="impact-title">Our impact</h1>
            <p className={styles.heroDescription}>At our mixer, we got to ask medical students what it took to get there. A few days later, it was our turn to show visiting students what life at Tech is like.</p>
          </div>
          <div className={styles.mosaic} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} />)}</div>
        </div>
      </section>
      <div className={styles.ribbon} aria-hidden="true" />
      <Section
        id="monthly-themes"
        title="Spring 2027 themes"
        description="These are the topics we’re considering. We’d love your input."
        className="bg-[#fffdf8]"
      >
        <MonthlyImpactPlan />
        <Link href="/events" className="text-link mt-6 inline-block font-semibold">See our event calendar</Link>
      </Section>
      <Section id="community-voices" title="What stayed with you?" className={styles.voices}>
        <p className="max-w-2xl leading-7 text-slate-700">
          Whether you came to an event or volunteered with us, we’d love to hear from you.
          What should we keep doing? What could we do better next time?
        </p>
        <BoardContact email={contactLinks.email} />
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          We only share photos and comments with permission. Please leave personal health details out of your message.
        </p>
      </Section>
      <Section id="fall-2026" title="Our first semester" eyebrow="Fall 2026">
        <ChapterRecaps />
      </Section>
    </SitePage>
  );
}
