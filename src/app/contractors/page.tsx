import type { Metadata } from 'next';
import { InteriorHero } from '@/components/pages/InteriorHero';
import { ServiceDetail, type ServiceDetailGroup } from '@/components/pages/ServiceDetail';
import { Experience } from '@/components/home/Experience';

export const metadata: Metadata = {
  title: 'Earthwork Support for Contractors',
  description: 'Scheduled grading, small excavation, punch-list, aggregate and site restoration support for contractors, builders and utility teams across Northern and Central Colorado.',
};

const groups: ServiceDetailGroup[] = [
  {
    title: 'Civil contractor support',
    description: 'For smaller scopes that can interrupt larger production work or sit on a punch list longer than they should.',
    items: ['Corrective and finish grading', 'Small excavation and backfill', 'Aggregate placement', 'Punch-list and site cleanup'],
  },
  {
    title: 'Builders & developers',
    description: 'Defined sitework for residential construction teams that need clear scope, communication and follow-through.',
    items: ['Drainage and grading corrections', 'Driveways and private access', 'Small pads and backfill', 'Site restoration'],
  },
  {
    title: 'Utility & electrical contractors',
    description: 'Low-complexity civil support around site access and restoration, with the schedule and safety requirements evaluated for each project.',
    items: ['Access-road grading and aggregate', 'Laydown-area preparation', 'Small equipment pads and approaches', 'Restoration and cleanup'],
  },
];

export default function ContractorsPage() {
  return (
    <>
      <InteriorHero
        eyebrow="For contractors, builders & utility teams"
        title="The smaller earthwork scopes still deserve to be done right."
        description="We handle defined, scheduled grading, earthwork and access scopes so your larger crews can stay focused on the work they were mobilized to do."
        actionLabel="Discuss a contractor scope"
        actionUrl="/contact?type=commercial"
      />
      <ServiceDetail
        eyebrow="What we take on"
        title="Focused support. Clear scope."
        introduction="Tell us where you need help and what the job requires. We'll review the site, equipment and schedule before making commitments. Aggregate sourcing and delivery can be coordinated when the project calls for it, subject to job-specific confirmation."
        groups={groups}
        contactUrl="/contact?type=commercial"
      />
      <Experience />
    </>
  );
}
