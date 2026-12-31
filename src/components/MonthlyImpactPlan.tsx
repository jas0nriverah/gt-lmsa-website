"use client";

import { useId, useRef, useState } from "react";
import { spring2027Focus } from "@/lib/chapter-impact";
import { ChapterRecaps } from "./ChapterRecaps";

export function MonthlyImpactPlan() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  return (
    <div>
      <div role="tablist" aria-label="Spring 2027 monthly themes" className="mb-6 flex flex-wrap gap-2">
        {spring2027Focus.map((month, index) => (
          <button
            key={month.id}
            ref={element => { tabRefs.current[index] = element; }}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={event => {
              let next = index;
              if (event.key === "ArrowRight") next = (index + 1) % spring2027Focus.length;
              else if (event.key === "ArrowLeft") next = (index - 1 + spring2027Focus.length) % spring2027Focus.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = spring2027Focus.length - 1;
              else return;
              event.preventDefault();
              setSelected(next);
              tabRefs.current[next]?.focus();
            }}
            className={`min-h-11 rounded-full border px-5 py-2 text-sm font-bold transition-colors ${selected === index ? "border-gt-navy bg-gt-navy text-white" : "border-slate-300 bg-white text-gt-navy hover:border-gt-gold"}`}
          >
            {month.month}
          </button>
        ))}
      </div>
      {spring2027Focus.map((month, index) => (
        <div
          key={month.id}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected !== index}
          tabIndex={0}
          className="rounded-xl border border-gt-gold/50 bg-white p-5 sm:p-8"
        >
          <p className="eyebrow">{month.month} 2027 · {month.optional ? "Optional after finals" : "In planning"}</p>
          <h3 className="mt-3 text-2xl font-bold text-gt-navy sm:text-3xl">{month.theme}</h3>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">{month.introduction}</p>
          <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-10">
            <div>
              <h4 className="text-lg font-bold text-gt-navy">Grow as a member</h4>
              <p className="mt-1 text-sm text-slate-500">{month.optional ? "A possible preparation session" : "Two general body meeting ideas"}</p>
              <ol className="mt-4 space-y-3">
                {month.memberMeetings.map((meeting, meetingIndex) => (
                  <li key={meeting} className="flex items-start gap-3 leading-7 text-slate-700">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gt-cream text-sm font-bold text-gt-navy">{meetingIndex + 1}</span>
                    {meeting}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gt-navy">Serve our community</h4>
              <p className="mt-1 text-sm text-slate-500">One proposed community initiative</p>
              <p className="mt-4 leading-7 text-slate-700">{month.service}</p>
              <details className="mt-4 text-sm leading-6 text-slate-600">
                <summary className="cursor-pointer font-semibold text-gt-navy">Community connections in development</summary>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {month.connections.map(connection => <li key={connection}>{connection}</li>)}
                </ul>
              </details>
            </div>
          </div>
          <div className="mt-7 border-t border-slate-200 pt-5">
            {month.recaps.length ? (
              <>
                <h4 className="mb-4 text-lg font-bold text-gt-navy">What happened this month</h4>
                <ChapterRecaps recaps={month.recaps} />
              </>
            ) : (
              <p className="text-sm leading-6 text-slate-500">
                Recaps, volunteer counts, community reach, and feedback will appear here after activities take place.
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
