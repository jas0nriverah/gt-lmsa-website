import type { Metadata } from "next";
import Link from "next/link";
import { ChapterRecaps } from "@/components/ChapterRecaps";
import { ImpactPreview } from "@/components/ImpactPreview";
import { MonthlyImpactPlan } from "@/components/MonthlyImpactPlan";
import { Section } from "@/components/Section";
import { SitePage } from "@/components/SitePage";
import styles from "@/components/Impact.module.css";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Explore LMSA+ at Georgia Tech’s community service, member growth, Fall 2026 event recaps, and exploratory monthly health themes for Spring 2027.",
};

export default function ImpactPage() {
  return (
    <SitePage>
      <section className={styles.hero} aria-labelledby="impact-title">
        <div className={styles.heroInner}>
          <div>
            <p className={styles.kicker}>Comunidad · Servicio · Futuro</p>
            <h1 id="impact-title">Our impact<span className="text-[#ad4032]">.</span></h1>
            <p className={styles.heroDescription}>We grow together, and we give back together. A look at the people, connections, and community behind LMSA+ at Georgia Tech.</p>
          </div>
          <div className={styles.mosaic} aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} />)}</div>
        </div>
      </section>
      <div className={styles.ribbon} aria-hidden="true" />
      <ImpactPreview showLink={false} />
      <Section id="fall-2026" eyebrow="Our chapter in action" title="Fall 2026, together" description="Four gatherings to meet, connect, serve, and support each other. Counts below distinguish recorded attendance, chapter reports, estimates, and RSVPs.">
        <ChapterRecaps />
      </Section>
      <Section id="monthly-themes" eyebrow="Looking ahead · Spring 2027" title="The themes we’re exploring" description="A different focus each month, connecting our interest in health with our commitment to community. These themes are preliminary; event details will be shared when decided." className="bg-[#fffdf8]">
        <MonthlyImpactPlan />
        <Link href="/events" className="text-link mt-6 inline-block font-semibold">See announced events <span aria-hidden="true">→</span></Link>
      </Section>
      <Section id="community-voices" eyebrow="Listening is part of service" title="The people behind the numbers" description="After community events, we’ll share what participants and partners found useful, what they would change, and what we can do better." className={styles.voices}>
        <div className={`${styles.voiceCards} grid gap-7 sm:grid-cols-3`}>
          <div><h3 className="font-bold text-gt-navy">Participation</h3><p className="mt-2 leading-7 text-slate-600">Volunteer involvement, service hours, and people reached, with the source of each count.</p></div>
          <div><h3 className="font-bold text-gt-navy">Community feedback</h3><p className="mt-2 leading-7 text-slate-600">Participant and partner reflections, shared with permission. Feedback from upcoming events will appear in their recaps.</p></div>
          <div><h3 className="font-bold text-gt-navy">Photos & growth</h3><p className="mt-2 leading-7 text-slate-600">Event photos shared with permission, plus the learning and preparation that members bring into service.</p></div>
        </div>
        <p className="mt-7 border-t border-gt-gold/50 pt-5 text-sm leading-6 text-slate-500">Only aggregate results and approved photos or reflections are shared here. Individual attendance records and personal health information stay private.</p>
      </Section>
    </SitePage>
  );
}
