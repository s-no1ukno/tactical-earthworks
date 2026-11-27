import { ContactSection } from '@/components/home/ContactSection';
import { Experience } from '@/components/home/Experience';
import { Founders } from '@/components/home/Founders';
import { FoundingStory } from '@/components/home/FoundingStory';
import { Hero } from '@/components/home/Hero';
import { ServicePaths } from '@/components/home/ServicePaths';
import { Standards } from '@/components/home/Standards';

/** Homepage is intentionally just composition. Edit an individual section in components/home. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FoundingStory />
      <Founders />
      <Standards />
      <ServicePaths />
      <Experience />
      <ContactSection />
    </>
  );
}
