import type { Metadata } from 'next';
import { InteriorHero } from '@/components/pages/InteriorHero';
import { ServiceDetail, type ServiceDetailGroup } from '@/components/pages/ServiceDetail';

export const metadata: Metadata = {
  title: 'Driveways, Grading & Private Access Roads',
  description: 'Gravel driveways, private access roads, drainage correction, finish grading and small sitework around Northern and Central Colorado.',
};

const groups: ServiceDetailGroup[] = [
  {
    title: 'Driveways & access roads',
    description: 'A driveway is something you use every day. Proper drainage, grading and material placement make a difference long after the job is finished.',
    items: ['New gravel driveways', 'Driveway resurfacing and repair', 'Private access roads', 'Aggregate placement'],
  },
  {
    title: 'Drainage & grading',
    description: "We'll take a look at where the water is going and explain the scope of correction we can realistically offer.",
    items: ['Finish grading', 'Surface drainage correction', 'Property and driveway grading', 'Small restoration scopes'],
  },
  {
    title: 'Small excavation & pads',
    description: 'Practical excavation and site preparation where the conditions, access and available equipment make sense for a focused job.',
    items: ['Small pads', 'Minor excavation', 'Backfill and cleanup', 'Material coordination'],
  },
];

export default function ResidentialPage() {
  return (
    <>
      <InteriorHero
        eyebrow="For property owners"
        title="A driveway is only as good as the work underneath it."
        description="Gravel driveways, private roads, grading and drainage issues. We take the time to explain the work, set realistic expectations and do it properly."
        actionLabel="Discuss your property project"
        actionUrl="/contact?type=residential"
      />
      <ServiceDetail
        eyebrow="Where we can help"
        title="Useful work, done with care."
        introduction="Not every problem needs a giant crew. We'll review the conditions and recommend the work that makes sense rather than promise a quick fix that doesn't last."
        groups={groups}
        contactUrl="/contact?type=residential"
      />
    </>
  );
}
