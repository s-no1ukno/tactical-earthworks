import { ProjectInquiryForm } from '@/components/forms/ProjectInquiryForm';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import type { InquiryType } from '@/types/inquiry';
import styles from './ContactSection.module.css';

type ContactSectionProps = {
  initialType?: InquiryType;
  headingId?: string;
};

export function ContactSection({ initialType = 'commercial', headingId = 'contact-title' }: ContactSectionProps) {
  const deliveryEnabled = Boolean(
    process.env.RESEND_API_KEY && process.env.INQUIRY_FROM_EMAIL && process.env.INQUIRY_TO_EMAIL,
  );

  return (
    <section id="contact" className={styles.section} aria-labelledby={headingId}>
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionEyebrow onLight>Start a conversation</SectionEyebrow>
          <h2 id={headingId}>Tell us what you&apos;re working on.</h2>
          <p className={styles.intro}>A punch-list item you can&apos;t get off the schedule. A driveway that&apos;s getting worse every season. Whatever the scope, we&apos;ll talk through the work and tell you whether we&apos;re the right fit.</p>
          <p className={styles.promise}>No rushed promises. No hard sell. Just a straightforward conversation about what needs to be done.</p>
        </div>
        <ProjectInquiryForm initialType={initialType} deliveryEnabled={deliveryEnabled} />
      </div>
    </section>
  );
}
