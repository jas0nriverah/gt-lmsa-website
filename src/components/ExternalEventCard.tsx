import type { ExternalEvent } from "@/lib/site-types";

const verificationLabels: Record<ExternalEvent["verificationLevel"], string> = {
  "official-calendar": "Official campus calendar",
  "official-page": "Official page",
  "verified-secondary": "Verified listing",
};

export function ExternalEventCard({ event }: { event: ExternalEvent }) {
  const sourceLabel = event.verificationLevel === "verified-secondary" ? "Event listing" : "Official event page";

  return (
    <article id={event.id} className="card flex h-full flex-col p-6 scroll-mt-28">
      <p className="eyebrow">{event.category}</p>
      <h3 className="mt-4 text-xl font-bold text-gt-navy">{event.title}</h3>
      <p className="mt-2 text-sm font-semibold text-slate-500">{event.organization}</p>
      <dl className="mt-4 grid gap-2 text-sm">
        <div className="flex gap-2">
          <dt className="font-bold text-gt-navy">Date</dt>
          <dd className="text-slate-600">{event.displayDate}</dd>
        </div>
        {event.time ? (
          <div className="flex gap-2">
            <dt className="font-bold text-gt-navy">Time</dt>
            <dd className="text-slate-600">{event.time}</dd>
          </div>
        ) : null}
        {event.location ? (
          <div className="flex gap-2">
            <dt className="font-bold text-gt-navy">Location</dt>
            <dd className="text-slate-600">{event.location}</dd>
          </div>
        ) : null}
      </dl>
      <p className="mt-4 flex-1 leading-7 text-slate-600">{event.description}</p>
      <p className="mt-4 text-xs font-semibold text-slate-500">
        {verificationLabels[event.verificationLevel]} · Last checked{" "}
        {event.lastCheckedAt}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        {event.registrationUrl ? (
          <a
            className="button button-primary"
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
        {event.sourceUrl !== event.registrationUrl ? (
          <a
            className={event.registrationUrl ? "button button-secondary" : "button button-primary"}
            href={event.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {sourceLabel} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
