import type { ExternalEventRsvp } from "@/lib/external-event-rsvp";

export function ExternalEventRsvpLink({ rsvp }: { rsvp: ExternalEventRsvp }) {
  return (
    <a
      className="button button-primary"
      href={rsvp.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      RSVP on {rsvp.provider} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
