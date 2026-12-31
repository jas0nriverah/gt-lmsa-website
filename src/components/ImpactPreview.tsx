import Link from "next/link";
import styles from "./Impact.module.css";

export function ImpactPreview({ showLink = true }: { showLink?: boolean }) {
  return (
    <section aria-labelledby="chapter-impact-heading" className={`${styles.preview} px-5 py-10 sm:px-8 lg:py-14`}>
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className={styles.kicker}>Our first semester · Fall 2026</p>
          <h2 id="chapter-impact-heading" className="mt-3 text-2xl font-bold text-gt-navy sm:text-3xl">Learning together. Giving back.</h2>
          <p className="mt-3 max-w-lg leading-7 text-slate-600">From our first meeting to medical-student connections, a NextGen campus visit, and a collaborative study session—see what we’re building together.</p>
          {showLink ? <Link href="/impact" className="text-link mt-5 inline-block font-bold">Explore our impact <span aria-hidden="true">→</span></Link> : null}
        </div>
        <ul className={styles.previewValues} aria-label="Our chapter’s focus">
          <li>Mentorship & connection</li>
          <li>Community service</li>
          <li>A place to belong</li>
        </ul>
      </div>
    </section>
  );
}
