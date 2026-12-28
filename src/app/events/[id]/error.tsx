"use client";

import Link from "next/link";

export default function EventError({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-3xl font-bold text-gt-navy">We couldn’t load this event.</h1>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" className="button button-primary" onClick={reset}>Try again</button>
        <Link className="text-link font-bold" href="/events">Back to events</Link>
      </div>
    </main>
  );
}
