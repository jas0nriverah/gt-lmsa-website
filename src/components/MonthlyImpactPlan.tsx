import { spring2027Focus } from "@/lib/chapter-impact";
import { ChapterRecaps } from "./ChapterRecaps";
import styles from "./Impact.module.css";

export function MonthlyImpactPlan() {
  return (
    <ol aria-label="Spring 2027 monthly themes" className={styles.months}>
      {spring2027Focus.map((month, index) => (
        <li key={month.id} id={month.id} className={styles.month}>
          <div aria-hidden="true" className={styles.monthNumber}>{String(index + 1).padStart(2, "0")}</div>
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
