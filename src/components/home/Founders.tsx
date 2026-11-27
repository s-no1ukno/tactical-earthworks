import Image from 'next/image';
import { founders } from '@/content/founders';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import styles from './Founders.module.css';

export function Founders() {
  return (
    <section id="people" className={styles.section} aria-labelledby="people-title">
      <div className="container">
        <div className={styles.intro}>
          <div>
            <SectionEyebrow>The people behind the name</SectionEyebrow>
            <h2 id="people-title">We&apos;re putting our names behind our work.</h2>
          </div>
          <p>We&apos;ve spent our careers learning this trade and working together in the field. This company is personal to us. We want the quality of the work to reflect that.</p>
        </div>
        <div className={styles.founderGrid}>
          {founders.map((founder) => (
            <article key={founder.key} className={styles.founder}>
              <div className={styles.portrait}>
                {founder.portraitPath ? (
                  <Image src={founder.portraitPath} alt={`Portrait of ${founder.name}`} fill sizes="(max-width: 800px) 43vw, 25vw" className={styles.portraitImage} />
                ) : (
                  <>
                    <span className={styles.portraitIndex}>{founder.number} / FOUNDER</span>
                    <span className={styles.portraitTag}>Portrait to be added</span>
                  </>
                )}
              </div>
              <div className={styles.founderCopy}>
                <h3>{founder.name}</h3>
                <p className={styles.role}>{founder.role}</p>
                <p className={styles.description}>{founder.description}</p>
                {!founder.portraitPath && <p className={styles.note}>{founder.note}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
