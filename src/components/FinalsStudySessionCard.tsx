import Image from "next/image";
import Link from "next/link";
import {
  finalsStudySessionCollaborators,
  finalsStudySessionEvent,
} from "@/lib/finals-study-session";

export function FinalsStudySessionCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <article
      id={finalsStudySessionEvent.id}
      className="card scroll-mt-28 overflow-hidden"
    >
      <div className="grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex items-center justify-center bg-gt-navy p-3 sm:p-5">
          <Image
            src={finalsStudySessionEvent.image!.src}
            alt={finalsStudySessionEvent.image!.alt}
            width={1268}
            height={1540}
            priority={compact}
            className={`h-auto w-full rounded-lg object-contain ${compact ? "max-h-[24rem]" : "max-h-[36rem]"}`}
          />
        </div>

        <div className="flex flex-col p-5 sm:p-7">
          <p className="eyebrow">Finals week · LMSA+ and campus collaborators</p>
          <h3 className="mt-3 text-2xl font-bold text-gt-navy sm:text-3xl">
            Study Sesh
          </h3>
          <p className="mt-2 text-base font-semibold text-slate-600">
            Semesterly finals study session
          </p>

          <dl className="mt-5 grid gap-3 text-base">
            <div>
              <dt className="font-bold text-gt-navy">Date</dt>
              <dd className="text-slate-600">{finalsStudySessionEvent.displayDate}</dd>
            </div>
            <div>
              <dt className="font-bold text-gt-navy">Time</dt>
              <dd className="text-slate-600">{finalsStudySessionEvent.time}</dd>
            </div>
            <div>
              <dt className="font-bold text-gt-navy">Location</dt>
              <dd className="text-slate-600">{finalsStudySessionEvent.location}</dd>
            </div>
          </dl>

          <p className="mt-5 leading-7 text-slate-600">
            {finalsStudySessionEvent.description} Bring your study materials and
            join us to study, refuel, and unwind together.
          </p>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="text-sm font-bold text-gt-navy">In collaboration with</p>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 text-sm leading-6">
              {finalsStudySessionCollaborators.map(({ name, handle }) => (
                <li key={handle}>
                  <a
                    href={`https://www.instagram.com/${handle}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gt-dark-gold underline decoration-gt-gold/50 underline-offset-4 hover:text-gt-navy"
                  >
                    {name} <span className="text-slate-500">(@{handle})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {compact ? (
            <Link
              href={finalsStudySessionEvent.detailsUrl!}
              className="button button-primary mt-6 self-start"
            >
              Event details
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
