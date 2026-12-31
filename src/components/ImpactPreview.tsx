import Link from "next/link";
import styles from "./Impact.module.css";

export function ImpactPreview() {
  return (
    <section aria-labelledby="chapter-impact-heading" className={styles.preview}>
      <div className={styles.ribbon} aria-hidden="true" />
      <div className="mx-auto grid max-w-[76rem] items-center gap-6 px-5 py-10 sm:px-8 md:grid-cols-2 md:gap-14 lg:py-14">
        <div>
          <p lang="es" className="font-serif text-2xl italic text-[#a03c2c]">Nuestra comunidad</p>
          <h2 id="chapter-impact-heading" className="mt-2 text-3xl font-bold text-gt-navy sm:text-4xl">Spring 2027</h2>
        </div>
        <div>
          <p className="max-w-lg leading-7 text-slate-700">
            What makes it hard to get care in Atlanta? As we choose our spring
            themes, we’d love to hear what matters to you and your family.
          </p>
          <Link href="/impact" className="text-link mt-4 inline-block font-semibold">See our spring themes and fall photos <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
