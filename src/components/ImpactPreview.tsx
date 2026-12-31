import Link from "next/link";
import { fall2026Recaps } from "@/lib/chapter-impact";
import styles from "./Impact.module.css";

export function ImpactPreview({ showLink = true }: { showLink?: boolean }) {
  const visit = fall2026Recaps.find(recap => recap.id === "nextgen-campus-visit-2026-11-10")!;
  return (
    <section aria-labelledby="chapter-impact-heading" className={`${styles.preview} px-5 py-10 sm:px-8 lg:py-14`}>
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div>
          <p className={styles.kicker}>Our first semester · Fall 2026</p>
          <h2 id="chapter-impact-heading" className="mt-3 text-2xl font-bold text-gt-navy sm:text-3xl">Learning together. Giving back.</h2>
          <p className="mt-3 max-w-lg leading-7 text-slate-600">From our first meeting to medical-student connections, a NextGen campus visit, and a collaborative study session—see what we’re building together.</p>
          {showLink ? <Link href="/impact" className="text-link mt-5 inline-block font-bold">Explore our impact <span aria-hidden="true">→</span></Link> : null}
        </div>
        <dl className={`${styles.previewStats} grid grid-cols-3 gap-4 border-t border-gt-gold/50 pt-6 md:border-t-0 md:pt-0`}>
          <div className="flex flex-col-reverse justify-end gap-2">
            <dt className="text-sm leading-6 text-slate-600">Fall events held</dt>
            <dd className="text-4xl font-black tabular-nums text-gt-navy">{fall2026Recaps.length}</dd>
          </div>
          {visit.metrics.map((metric, index) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-sm leading-6 text-slate-600">{index === 0 ? "NextGen visit volunteers" : metric.label}<span className="block text-xs text-slate-500">Chapter reported</span></dt>
              <dd className="text-4xl font-black tabular-nums text-gt-navy">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
