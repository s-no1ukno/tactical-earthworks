import type { Metadata } from 'next';
import { InteriorHero } from '@/components/pages/InteriorHero';
import { FoundingStory } from '@/components/home/FoundingStory';
import { Founders } from '@/components/home/Founders';
import { Standards } from '@/components/home/Standards';
import { Experience } from '@/components/home/Experience';
import { ActionLink } from '@/components/ui/ActionLink';
import styles from './AboutPage.module.css';

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'Why the founders started Tactical Earthworks and what integrity means to the way they work.',
};

export default function AboutPage() {
  return (
    <>
      <InteriorHero
        eyebrow="Our story"
        title="We still believe in doing things the right way."
        description="Tactical Earthworks exists because we believe honest work, accountability, and pride in the finished product should be the standard—not the exception."
      />
      <FoundingStory />
      <Founders />
      <Standards />
      <Experience />
      <div className={styles.cta}>
        <ActionLink href="/contact">Talk with us about your project</ActionLink>
      </div>
    </>
  );
}
