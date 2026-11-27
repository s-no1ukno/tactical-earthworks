import { ActionLink } from '@/components/ui/ActionLink';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { ContourLines } from './ContourLines';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.inner}`}>
          <ContourLines className={styles.contours} />
          <div className={styles.copy}>
            <SectionEyebrow>Wellington, Colorado · Earthwork & grading</SectionEyebrow>
            <h1 id="hero-title">
              There&apos;s a right way<br />to do things.
              <span>We still believe in it.</span>
            </h1>
            <p className={styles.description}>
              <strong>We started Tactical Earthworks because doing the job right should never be the exception.</strong>{' '}
              We provide grading, excavation, driveways, access roads, and sitework for construction teams and
              property owners across Northern and Central Colorado.
            </p>
            <div className={styles.actions}>
              <ActionLink href="#contact">Tell us about your project</ActionLink>
              <ActionLink href="#services" appearance="underlined">Find the right service</ActionLink>
            </div>
          </div>
          <aside className={styles.note}>
            <strong>A new company.<br />Not new to the work.</strong>
            <span>Nearly 50 years of combined experience behind the people starting it.</span>
          </aside>
        </div>
      </section>
      <div className={styles.informationBar}>
        <div className="container">
          <span><strong>Based in Wellington, CO</strong></span>
          <span className={styles.separator} aria-hidden="true" />
          <span>Northern & Central Colorado</span>
          <span className={styles.separator} aria-hidden="true" />
          <span>Contractors · Builders · Property Owners</span>
        </div>
      </div>
    </>
  );
}
