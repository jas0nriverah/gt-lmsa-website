import assert from "node:assert/strict";
import test from "node:test";
import { fall2026Recaps, withRecapCalendarEvents } from "./chapter-impact";
import type { ChapterEvent } from "./site-types";

test("recap calendar merges database and static records without duplicating a past chapter event", () => {
  const recap = fall2026Recaps.find(item => item.platformId)!;
  const databaseEvent: ChapterEvent = {
    id: recap.platformId!, title: "Database title", category: "Chapter", status: "past",
    displayDate: recap.displayDate, description: "Original database record", startDate: recap.date,
    registrationStatus: "not-required",
    detailsUrl: `/events/${recap.platformId}`,
  };
  const staticCopy: ChapterEvent = { ...databaseEvent, id: recap.id };
  const upcoming: ChapterEvent = {
    id: "upcoming-example", title: "Scheduled future gathering", category: "Chapter",
    status: "confirmed", displayDate: "Future date", description: "Keep existing live details",
    startDate: "2027-02-01", detailsUrl: "/events/upcoming-example", registrationStatus: "not-required",
  };
  const input = [databaseEvent, staticCopy, upcoming];
  const result = withRecapCalendarEvents(input);
  assert.equal(result.filter(item => item.id === recap.id).length, 1);
  assert.equal(result.some(item => item.id === recap.platformId), false);
  assert.equal(result.find(item => item.id === upcoming.id), upcoming);
  assert.equal(result.find(item => item.id === recap.id)?.detailsUrl, databaseEvent.detailsUrl);
  assert.equal(input.length, 3);
  assert.equal(databaseEvent.title, "Database title");
});

test("recap calendar remains complete without a database and is safe to merge again", () => {
  const fallback = withRecapCalendarEvents([]);
  const again = withRecapCalendarEvents(fallback);
  assert.equal(fallback.length, fall2026Recaps.length);
  assert.deepEqual(again, fallback);
  assert.ok(fallback.every(item => item.status === "past" && item.registrationStatus === "not-required"));
});
