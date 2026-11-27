import type { Metadata } from 'next';
import { ContactSection } from '@/components/home/ContactSection';
import { InteriorHero } from '@/components/pages/InteriorHero';

export const metadata: Metadata = {
  title: 'Discuss a Project',
  description: 'Contact Tactical Earthworks about contractor support, driveway work, grading, access roads and other defined earthwork scopes.',
};

export default function ContactPage() {
  return (
    <>
      <InteriorHero
        eyebrow="Project inquiries"
        title="Start with a straightforward conversation."
        description="Tell us where the work is, what needs doing and roughly when you need it. We'll determine whether we're a good fit before committing to a schedule."
      />
      <ContactSection headingId="contact-form-title" />
    </>
  );
}
