import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <section className={styles.section} aria-labelledby="experience-title">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionEyebrow>Experience behind the company</SectionEyebrow>
          <div className={styles.number}>~50<span>.</span></div>
          <p className={styles.label}>Years of combined construction experience between our two principals.</p>
        </div>
        <div>
          <h2 id="experience-title">You should know who&apos;s responsible for the work.</h2>
          <p>Between us, we&apos;ve spent nearly 50 years in construction, including heavy civil field operations and leadership on substantial projects. We know how much a small overlooked detail can cost later.</p>
          <p>Tactical Earthworks is a new company. We&apos;re building our project record one job at a time, and we intend to be proud of every one of them.</p>
          <p className={styles.disclosure}>The experience described above comes from the founders&apos; prior roles and is not represented as a completed Tactical Earthworks project portfolio.</p>
        </div>
      </div>
    </section>
  );
}
