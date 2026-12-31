import type { Metadata } from "next";
import Link from "next/link";
import { ChapterRecaps } from "@/components/ChapterRecaps";
import { EventCard } from "@/components/Cards";
import { ExternalEventCard } from "@/components/ExternalEventCard";
import { EventCalendar } from "@/components/EventCalendar";
import { ChapterEventBrowser } from "@/components/ChapterEventBrowser";
import { FinalsStudySessionCard } from "@/components/FinalsStudySessionCard";
import { ChapterGreeting } from "@/components/ChapterGreeting";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SitePage } from "@/components/SitePage";
import { campusCalendarDates } from "@/lib/site-data";
import { events } from "@/lib/stale-status-sep-14";
import { chapterToday, eventsAsOf, hasEnded } from "@/lib/event-dates";
import { getVerifiedExternalEvents } from "@/lib/external-events";
import { getPublicChapterEvents } from "@/server/public-events";
import type { ChapterEvent } from "@/lib/site-types";
import { eventHasEnded, formatEventTime } from "@/lib/platform-dates";
import { finalsStudySessionEvent } from "@/lib/finals-study-session";
import { withRecapCalendarEvents } from "@/lib/chapter-impact";

export const metadata: Metadata = {
  title: "Events",
  description: "Browse the LMSA+ at Georgia Tech event calendar and find upcoming and past chapter events.",
};
export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const now = new Date();
  const today = chapterToday(now);
  const showFinalsStudySession = !hasEnded(finalsStudySessionEvent, today);
  const chapter = await getPublicChapterEvents();
  // Static overlays ONLY own national/campus events, never database-backed chapter events.
  const network = eventsAsOf(
    events.filter(event => event.scope === "national" || event.scope === "campus"),
    today,
  );
  const confirmedNetwork = network.filter(event => event.status === "confirmed");
  const pastNetwork = network.filter(event => event.status === "past");
  const chapterCalendar: ChapterEvent[] = chapter.events
    .filter(event => event.startsAt && event.endsAt && event.publicationStatus === "published")
    .map(event => ({
      id: event.id,
      title: event.title,
      description: event.description,
      category: event.category,
      scope: "chapter",
      status: eventHasEnded(event, now.getTime()) ? "past" : "confirmed",
      displayDate: formatEventTime(event),
      location: event.location,
      startDate: chapterToday(new Date(event.startsAt!)),
      // Midnight is an exclusive event end, not another occupied calendar day.
      endDate: chapterToday(new Date(new Date(event.endsAt!).getTime() - 1)),
      detailsUrl: `/events/${event.id}`,
      registrationStatus: "not-required",
    }));
  const external = getVerifiedExternalEvents(undefined, today);

  return (
    <SitePage>
      <PageHero
        eyebrow={<ChapterGreeting>¡Nos vemos en el campus!</ChapterGreeting>}
        title="Events"
        description="Coming on your own? Say hi to a board member when you arrive. We’ll help you meet people. Times are local to Atlanta unless we say otherwise."
      >
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
          <a href="#event-archive" className="text-link">Fall event recaps ↓</a>
          <Link href="/impact#monthly-themes" className="text-link">See our spring themes</Link>
        </div>
      </PageHero>
      {showFinalsStudySession ? (
        <Section
          eyebrow="Finals week"
          title="Finals study session"
          className="bg-gt-cream"
        >
          <FinalsStudySessionCard />
        </Section>
      ) : null}
      <Section
        id="chapter-events"
        title="Chapter events"
        className="bg-gt-cream"
      >
        <ChapterEventBrowser configured={Boolean(process.env.DATABASE_URL)} />
      </Section>
      <Section
        title="Event calendar"
        className="bg-white"
      >
        {chapter.availability === "unavailable" ? (
          <p role="status" className="mb-6 rounded-xl bg-amber-50 p-4 text-amber-900">
            We couldn’t load chapter dates from the event list. Other dates are still available.
          </p>
        ) : null}
        <EventCalendar
          events={[
            ...withRecapCalendarEvents(chapterCalendar),
            ...(showFinalsStudySession ? [finalsStudySessionEvent] : []),
            ...confirmedNetwork,
            ...pastNetwork,
          ]}
          externalEvents={external.map(({ id, title, startDate, endDate }) => ({ id, title, startDate, endDate }))}
          campusDates={campusCalendarDates}
          today={today}
        />
      </Section>
      {external.length > 0 || confirmedNetwork.length > 0 ? (
        <Section title="Around Georgia Tech & LMSA" className="bg-gt-cream">
          <div className="grid gap-5 md:grid-cols-2">
            {external.map(event => <ExternalEventCard key={event.id} event={event} />)}
            {confirmedNetwork.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        </Section>
      ) : null}
      {pastNetwork.length > 0 && (
        <section className="mx-auto max-w-[76rem] px-5 pb-12 sm:px-8">
          <h2 className="mb-2 text-2xl font-bold text-gt-navy">Past campus & national listings</h2>
          <p className="mb-4 text-sm leading-6 text-slate-500">Other groups hosted these events. We shared them for anyone interested, whether or not our chapter attended.</p>
          <ul className="divide-y divide-slate-200 border-y border-gt-gold/50">
            {pastNetwork.map(event => (
              <li key={event.id} id={event.id} className="flex scroll-mt-28 flex-wrap justify-between gap-2 py-4">
                {event.detailsUrl ? <a href={event.detailsUrl} className="text-link font-semibold">{event.title} ↗</a>
                  : <span className="font-semibold text-gt-navy">{event.title}</span>}
                <span className="text-sm text-slate-600">{event.displayDate}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Section id="event-archive" eyebrow="Fall 2026" title="Our first semester" className="bg-white">
        <ChapterRecaps />
        <Link href="/impact" className="text-link mt-5 inline-block font-bold">See what we’re thinking about for spring</Link>
      </Section>
    </SitePage>
  );
}
