import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className={`border-b border-gt-gold/25 px-5 py-10 sm:px-8 sm:py-14 ${typeof eyebrow === "string" ? "bg-[#fffaf1]" : "bg-[image:var(--chapter-sunrise)]"}`}>
      <div className="mx-auto max-w-6xl">
        {typeof eyebrow === "string" ? <p className="eyebrow">{eyebrow}</p> : eyebrow}
        <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gt-navy sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
