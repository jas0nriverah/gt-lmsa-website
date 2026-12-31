"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ExternalEventRsvpLink } from "@/components/EventRsvp";
import type { Page, PlatformEvent } from "@/lib/platform-contracts";
import { eventHasEnded, formatEventTime } from "@/lib/platform-dates";
import { FIRST_CHAPTER_EVENT, firstChapterEventHasEnded } from "@/lib/first-chapter-event";
import { NETWORKING_NIGHT } from "@/lib/upcoming-chapter-event";
import { chapterToday } from "@/lib/event-dates";
import { firstChapterEventRsvp, publicEventRsvp } from "@/lib/external-event-rsvp";
import { contactLinks } from "@/lib/site-data";

type EventsResponse = {
  data?: Page<PlatformEvent>;
  error?: { message?: string };
};

export function ChapterEventBrowser({ configured }: { configured: boolean }) {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"upcoming" | "past">("upcoming");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Page<PlatformEvent> | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!configured) return;

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          q: search,
          view,
          page: String(page),
          pageSize: "12",
        });
        const response = await fetch(`/api/platform/events?${params}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const payload = await response.json() as EventsResponse;

        if (!response.ok) {
          throw new Error(payload.error?.message ?? "Unable to load events.");
        }
        if (!payload.data) {
          throw new Error("The event service returned an unexpected response.");
        }
        if (!controller.signal.aborted) setResult(payload.data);
      } catch (cause) {
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause.message : "Unable to load events.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 200);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [configured, search, view, page, revision]);

  function changePage(nextPage: number) {
    setLoading(true);
    setError("");
    setPage(nextPage);
  }

  if (!configured) {
    // Date-only check so the static fallback renders the same on server and client.
    if (firstChapterEventHasEnded()) {
      if (chapterToday() > NETWORKING_NIGHT.endDate) {
        return <p className="card p-7">We’ll post our next get-together here as soon as we have a date.</p>;
      }
      return (
        <div className="card p-8">
          <p className="eyebrow">Upcoming chapter event</p>
          <h3 className="mt-3 text-2xl font-bold text-gt-navy">{NETWORKING_NIGHT.title}</h3>
          <p className="mt-3 font-semibold">{NETWORKING_NIGHT.date}</p>
          <p className="mt-2 text-slate-600">{NETWORKING_NIGHT.location} · Time and room details coming soon</p>
          <p className="mt-3 text-slate-600">
            Check back for confirmed details.
          </p>
          <a href={`mailto:${contactLinks.email}`} className="text-link mt-5 inline-block font-bold">
            Email the chapter about this event
          </a>
        </div>
      );
    }
    return (
      <div className="card p-8">
        <p className="eyebrow">First chapter gathering</p>
        <h3 className="mt-3 text-2xl font-bold text-gt-navy">{FIRST_CHAPTER_EVENT.title}</h3>
        <p className="mt-3 font-semibold">{FIRST_CHAPTER_EVENT.timing}</p>
        <p className="mt-2 text-slate-600">{FIRST_CHAPTER_EVENT.location}</p>
        <div className="mt-5">
          <ExternalEventRsvpLink rsvp={firstChapterEventRsvp} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 grid gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-5">
        <label className="text-sm font-semibold text-gt-navy">
          Search chapter events
          <input
            value={search}
            maxLength={100}
            onChange={(event) => {
              setSearch(event.target.value);
              changePage(1);
            }}
            className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 text-base font-normal text-gt-navy"
            placeholder="Search by title or description"
          />
        </label>
        <label className="text-sm font-semibold text-gt-navy">
          Event dates
          <select
            value={view}
            onChange={(event) => {
              setView(event.target.value as "upcoming" | "past");
              changePage(1);
            }}
            className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 text-base font-normal text-gt-navy"
          >
            <option value="upcoming">Upcoming &amp; planned</option>
            <option value="past">Past events</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p role="status">Loading chapter events…</p>
      ) : error ? (
        <div role="alert" className="card p-6">
          <p>{error}</p>
          <button
            type="button"
            className="button button-secondary mt-3"
            onClick={() => {
              setLoading(true);
              setError("");
              setRevision((current) => current + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {result?.items.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {result.items.map((event) => {
                const now = Date.now();
                const rsvp = publicEventRsvp(event, now);
                const cancelled = event.publicationStatus === "cancelled";
                const ended = eventHasEnded(event, now);
                return (
                  <article id={event.id} key={event.id} className="card flex flex-col p-6">
                    <p className="eyebrow">{event.category}</p>
                    <h3 className="mt-3 text-xl font-bold text-gt-navy">{event.title}</h3>
                    <p className="mt-3 font-semibold">{formatEventTime(event)}</p>
                    <p className="mt-2 text-sm text-slate-600">
                      {event.location || "Location to be confirmed"}
                    </p>
                    <p className="mt-4 flex-1 line-clamp-3 leading-7 text-slate-600">
                      {event.description}
                    </p>
                    {cancelled ? (
                      <p className="mt-4 text-sm font-bold text-red-800">Cancelled</p>
                    ) : ended ? (
                      <p className="mt-4 text-sm font-bold text-gt-dark-gold">Past event</p>
                    ) : null}
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      {rsvp ? <ExternalEventRsvpLink rsvp={rsvp} /> : null}
                      <Link className="text-link font-bold" href={`/events/${event.id}`}>
                        Event details <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="card p-7">
              {search
                ? "No events match your search. Try another title or description."
                : view === "past"
                  ? "No past chapter events are listed."
                  : "We’ll post our next get-together here as soon as we have a date."}
            </p>
          )}

          {result && (page > 1 || result.total > result.pageSize) ? (
            <nav aria-label="Event pages" className="mt-6 flex items-center gap-4">
              <button
                type="button"
                className="button button-secondary"
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
              >
                Previous
              </button>
              <span>
                Page {page}
              </span>
              <button
                type="button"
                className="button button-secondary"
                disabled={page * result.pageSize >= result.total}
                onClick={() => changePage(page + 1)}
              >
                Next
              </button>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
