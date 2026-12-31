import { spring2027Focus } from "@/lib/chapter-impact";
import { ChapterRecaps } from "./ChapterRecaps";
import styles from "./Impact.module.css";

export function MonthlyImpactPlan() {
  return (
    <ol aria-label="Spring 2027 monthly themes" className={styles.months}>
      {spring2027Focus.map(month => (
        <li key={month.id} id={month.id} className={styles.month}>
          <div className={styles.monthCopy}>
            <p className={styles.monthLabel}>{month.month} 2027</p>
            <h3 className={styles.monthTheme}>{month.theme}</h3>
            {month.recaps.length > 0 ? <div className="mt-6"><ChapterRecaps recaps={month.recaps} /></div> : null}
          </div>
          <span aria-hidden="true" className={styles.monthTile} />
        </li>
      ))}
    </ol>
  );
}
