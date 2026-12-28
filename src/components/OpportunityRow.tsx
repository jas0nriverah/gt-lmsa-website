import type { ReactNode } from "react";

export function OpportunityRow({
  id,
  title,
  organization,
  category,
  deadline,
  deadlineLabel = "Deadline",
  status,
  children,
}: {
  id?: string;
  title: string;
  organization: string;
  category: string;
  deadline?: string;
  deadlineLabel?: string;
  status?: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className="group scroll-mt-28 target:bg-gt-cream">
      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 px-3 py-4 hover:bg-gt-cream focus-visible:outline-offset-[-3px] sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_auto] sm:items-center sm:px-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block font-display text-base leading-snug font-bold text-gt-navy sm:text-lg">
            {title}
          </span>
          <span className="mt-1 block text-sm leading-5 text-slate-600">
            {organization} <span aria-hidden="true">·</span> {category}
          </span>
        </span>
        {status || deadline ? (
          <span className="col-start-1 row-start-2 block text-sm leading-5 sm:col-start-2 sm:row-start-1">
            {status ? <span className="block font-semibold text-gt-dark-gold">{status}</span> : null}
            {deadline ? (
              <span className="block text-slate-700">
                <span className="sr-only">{deadlineLabel}: </span>
                {deadline}
              </span>
            ) : null}
          </span>
        ) : null}
        <span
          aria-hidden="true"
          className="col-start-2 row-start-1 flex size-8 shrink-0 items-center justify-center text-gt-navy sm:col-start-3"
        >
          <span className="mb-1 size-2 rotate-45 border-r-2 border-b-2 border-current group-open:mt-1 group-open:mb-0 group-open:rotate-[225deg]" />
        </span>
      </summary>
      <div className="space-y-4 px-3 pt-1 pb-5 text-sm leading-6 text-slate-700 sm:px-4 sm:pb-6">
        {children}
      </div>
    </details>
  );
}

export function OpportunitySourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link inline-flex w-fit items-baseline gap-1.5 rounded-sm font-bold"
    >
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
