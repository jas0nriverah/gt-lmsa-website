import { chapterToday } from "./event-dates";
import { FIRST_CHAPTER_EVENT, firstChapterEventHasEnded } from "./first-chapter-event";
import type { PlatformEvent } from "./platform-contracts";
import { eventHasEnded } from "./platform-dates";

export type ExternalEventRsvp = { url: string; provider: string };

export const firstChapterEventRsvp: ExternalEventRsvp = {
  url: FIRST_CHAPTER_EVENT.engageUrl,
  provider: "Georgia Tech Engage",
};

const externalEventRsvps = new Map<string, ExternalEventRsvp>([
  ["363cf802-17ba-4563-9be6-69674c835473", {
    url: "https://forms.gle/rThB7VNx7ozuWWNQ6",
    provider: "Google Forms",
  }],
]);

export function externalEventRsvpUrl(eventId: string): string | null {
  return externalEventRsvps.get(eventId)?.url ?? null;
}

export function publicEventRsvp(
  event: Pick<PlatformEvent, "id" | "publicationStatus" | "endsAt">,
  now = Date.now(),
): ExternalEventRsvp | null {
  if (event.publicationStatus !== "published" || eventHasEnded(event, now)) return null;

  if (event.id === FIRST_CHAPTER_EVENT.platformId) {
    return firstChapterEventHasEnded(chapterToday(new Date(now))) ? null : firstChapterEventRsvp;
  }
  return externalEventRsvps.get(event.id) ?? null;
}
