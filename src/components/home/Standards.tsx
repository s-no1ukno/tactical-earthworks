import { operatingStandards } from '@/content/standards';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './Standards.module.css';

export function Standards() {
  return (
    <section id="standards" className={styles.section} aria-labelledby="standards-title">
      <div className="container">
        <div className={styles.header}>
          <div>
            <SectionEyebrow>What integrity looks like</SectionEyebrow>
            <h2 id="standards-title">It&apos;s not what we say. It&apos;s what we&apos;re willing to do.</h2>
          </div>
          <p>Every contractor says they care about quality. Here&apos;s what we expect of ourselves when it actually matters.</p>
        </div>
        {operatingStandards.map((standard, index) => (
          <div key={standard.id} className={styles.row}>
            <span className={styles.index}>{String(index + 1).padStart(2, '0')} /</span>
            <h3>{standard.title}</h3>
            <p>{standard.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
