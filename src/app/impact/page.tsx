import type { Metadata } from "next";
import Link from "next/link";
import { ChapterRecaps } from "@/components/ChapterRecaps";
import { ImpactPreview } from "@/components/ImpactPreview";
import { MonthlyImpactPlan } from "@/components/MonthlyImpactPlan";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SitePage } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Explore LMSA+ at Georgia Tech’s community service, member growth, Fall 2026 event recaps, and planned monthly health themes for Spring 2027.",
};

export default function ImpactPage() {
  return (
    <SitePage>
      <PageHero eyebrow="LMSA+ at Georgia Tech" title="Our impact" description="Community service and member growth, side by side. Explore what we’ve done together and the themes guiding our next semester.">
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
          <a href="#fall-2026" className="text-link">Fall 2026 recaps ↓</a>
          <a href="#monthly-themes" className="text-link">Spring 2027 themes ↓</a>
          <a href="#community-voices" className="text-link">Community voices ↓</a>
        </div>
      </PageHero>
      <ImpactPreview showLink={false} />
      <Section id="fall-2026" eyebrow="Our chapter in action" title="Fall 2026, together" description="Four gatherings to meet, connect, serve, and support each other. Counts below distinguish recorded attendance, chapter reports, estimates, and RSVPs.">
        <ChapterRecaps />
      </Section>
      <Section id="monthly-themes" eyebrow="Looking ahead · Spring 2027" title="One theme. Learning and service." description="Our January–April goal: two general body meetings and one community initiative each month, with workshops, speakers, training, and time to connect. May is an optional extension after finals." className="bg-gt-cream">
        <p className="mb-6 max-w-3xl text-sm leading-6 text-slate-600">These are discussion ideas for the executive team. Events, dates, training providers, and host locations will be announced once confirmed.</p>
        <MonthlyImpactPlan />
        <Link href="/events" className="text-link mt-6 inline-block font-semibold">See announced events <span aria-hidden="true">→</span></Link>
      </Section>
      <Section id="community-voices" eyebrow="Listening is part of service" title="The people behind the numbers" description="After community events, we’ll share what participants and partners found useful, what they would change, and what we can do better.">
        <div className="grid gap-7 sm:grid-cols-3">
          <div><h3 className="font-bold text-gt-navy">Participation</h3><p className="mt-2 leading-7 text-slate-600">Volunteer involvement, service hours, and people reached, with the source of each count.</p></div>
          <div><h3 className="font-bold text-gt-navy">Community feedback</h3><p className="mt-2 leading-7 text-slate-600">Participant and partner reflections, shared with permission. Feedback from upcoming events will appear in their recaps.</p></div>
          <div><h3 className="font-bold text-gt-navy">Photos & growth</h3><p className="mt-2 leading-7 text-slate-600">Event photos shared with permission, plus the learning and preparation that members bring into service.</p></div>
        </div>
        <p className="mt-7 border-t border-gt-gold/50 pt-5 text-sm leading-6 text-slate-500">Only aggregate results and approved photos or reflections are shared here. Individual attendance records and personal health information stay private.</p>
      </Section>
    </SitePage>
  );
}
