import Link from "next/link";
import { BoardGrid } from "@/components/BoardGrid";
import { MedicalHero } from "@/components/MedicalHero";
import { BiomedicalBackground } from "@/components/BiomedicalBackground";
import { SitePage } from "@/components/SitePage";
import { ImpactPreview } from "@/components/ImpactPreview";
import { ENGAGE_URL } from "@/lib/engage";
import { formatEventTime } from "@/lib/platform-dates";
import { getHomeOpenOpportunities } from "@/lib/open-opportunities";
import { getPublicChapterEvents } from "@/server/public-events";
import { chapterInfo } from "@/lib/site-data";

export const dynamic = "force-dynamic";

function Highlights({ id, title, href, children }: {
  id: string;
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[76rem] px-5 py-10 sm:px-8 lg:py-14" aria-labelledby={id}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id={id} className="text-2xl font-bold text-gt-navy sm:text-3xl">{title}</h2>
        <Link href={href} className="text-link font-semibold">
          View all<span className="sr-only"> {title.toLowerCase()}</span> <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ul className="divide-y divide-slate-200 border-y border-gt-gold/50">{children}</ul>
    </section>
  );
}

export default async function HomePage() {
  const { events } = await getPublicChapterEvents("upcoming");
  const now = Date.now();
  const upcoming = events.filter(event =>
    event.publicationStatus === "published" && event.startsAt
    && Date.parse(event.endsAt || event.startsAt) > now
  ).slice(0, 2);
  const opportunities = getHomeOpenOpportunities();

  return (
    <SitePage>
      <section className="relative isolate overflow-hidden border-b border-gt-gold/40 px-5 py-10 sm:px-8 sm:py-14 lg:py-16" aria-labelledby="welcome-heading">
        <BiomedicalBackground />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-7 md:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h1 id="welcome-heading" className="hero-heading text-[clamp(2.5rem,6vw,4.75rem)] font-black leading-[1.05] tracking-tight text-gt-navy">
              Welcome to<br />GT-LMSA<span className="text-gt-dark-gold">+</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              We’re Georgia Tech’s chapter of the Latino Medical Student Association Plus.
              Meet medical students, find a mentor, and volunteer with us in Atlanta.
              All majors and backgrounds are welcome.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a href={ENGAGE_URL} className="button button-primary">
                Join on Engage <span aria-hidden="true">↗</span>
              </a>
              <Link href="/events" className="text-link py-3 font-bold">
                Events <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <MedicalHero />
        </div>
      </section>

      {upcoming.length > 0 && (
        <Highlights id="next-event-heading" title="Upcoming events" href="/events">
          {upcoming.map(event => (
            <li key={event.id}>
              <Link href={`/events/${event.id}`} className="group flex items-center justify-between gap-4 py-5 text-gt-navy">
                <div>
                  <h3 className="text-lg font-bold group-hover:underline">{event.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{formatEventTime(event)}{event.location && ` · ${event.location}`}</p>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </Highlights>
      )}

      <ImpactPreview />

      <section id="our-beginning" aria-labelledby="our-beginning-heading" className="border-y border-[#17786d]/20 bg-[#edf6f1] px-5 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto max-w-6xl border-l-4 border-[#17786d] pl-5 sm:pl-7">
          <p className="eyebrow">Our story · Built together</p>
          <h2 id="our-beginning-heading" className="mt-3 text-2xl font-bold text-gt-navy sm:text-3xl">Our beginning</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
            LMSA+ at Georgia Tech began in {chapterInfo.foundingYear} with an idea from Stacy Lomeli
            and the shared work of our founding executive board. We wanted to create a place
            where Latino and Hispanic pre-health students and allies could feel at home,
            encourage one another, and grow toward a future in healthcare—while giving back
            to the communities that inspire us.
          </p>
        </div>
      </section>

      <BoardGrid />

      {opportunities.length > 0 && (
        <Highlights id="open-opportunities-heading" title="Open opportunities" href="/opportunities">
          {opportunities.map(item => (
            <li key={item.id}>
              <Link href={`/opportunities#${item.id}`} className="group flex items-center gap-4 py-5 text-gt-navy">
                <div className="flex flex-1 flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-6">
                  <h3 className="font-semibold group-hover:underline">{item.title}</h3>
                  <p className="text-sm text-slate-600 md:max-w-xs md:text-right">
                    {item.deadlineAt ? "Due " : ""}{item.deadline.split(" · ")[0]}
                  </p>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </Highlights>
      )}
    </SitePage>
  );
}
