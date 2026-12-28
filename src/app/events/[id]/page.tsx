import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalEventRsvpLink } from "@/components/EventRsvp";
import { SitePage } from "@/components/SitePage";
import type { PlatformEvent } from "@/lib/platform-contracts";
import { eventHasEnded, formatEventTime } from "@/lib/platform-dates";
import { PlatformError } from "@/server/errors";
import { getPool } from "@/server/db";
import { createPlatform } from "@/server/platform";
import { uuid } from "@/server/validation";
import { publicEventRsvp } from "@/lib/external-event-rsvp";

export const dynamic = "force-dynamic";
export const metadata = { title: "Chapter event" };

export default async function EventDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    uuid(id);
  } catch {
    notFound();
  }

  let event: PlatformEvent;
  try {
    event = await createPlatform(getPool()).getEvent(id);
  } catch (error) {
    if (error instanceof PlatformError && error.status === 404) notFound();
    throw error;
  }

  const now = Date.now();
  const rsvp = publicEventRsvp(event, now);
  const cancelled = event.publicationStatus === "cancelled";
  const ended = eventHasEnded(event, now);

  return (
    <SitePage>
      <section className="section-shell bg-white">
        <div className="mx-auto max-w-6xl">
          <Link href="/events" className="text-link font-bold">← All events</Link>
          <p className="eyebrow mt-8">{event.category} · Chapter event</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold text-gt-navy sm:text-5xl">
            {event.title}
          </h1>
          <p className="mt-6 text-xl font-semibold">{formatEventTime(event)}</p>
          <p className="mt-2 text-slate-600">
            {event.location || "Location to be confirmed"}
          </p>

          {cancelled ? (
            <p className="mt-4 font-bold text-red-800">This event was cancelled.</p>
          ) : ended ? (
            <p className="mt-4 font-bold text-gt-dark-gold">Past event</p>
          ) : null}

          <p className="mt-8 max-w-3xl whitespace-pre-line leading-8 text-slate-700">
            {event.description}
          </p>
          {rsvp ? (
            <div className="mt-6">
              <ExternalEventRsvpLink rsvp={rsvp} />
            </div>
          ) : null}
        </div>
      </section>
    </SitePage>
  );
}
