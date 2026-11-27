/** Site copy is deliberately limited to confirmed, scheduled small-work capabilities. */
export const servicePaths = {
  commercial: {
    eyebrow: 'For the construction industry',
    label: 'Contractors & builders',
    heading: "Experienced support for the work that doesn't need a whole production crew.",
    description:
      'Finish grading, punch-list work, smaller excavations, and site corrections can eat up time and pull good crews away from bigger work. We take on defined, scheduled earthwork scopes with the attention they deserve.',
    items: [
      'Finish & corrective grading',
      'Punch-list earthwork',
      'Small excavation & backfill',
      'Gravel & aggregate placement',
      'Utility access & laydown areas',
      'Site restoration & cleanup',
    ],
    detailsUrl: '/contractors',
    contactUrl: '/contact?type=commercial',
    contactLabel: 'Discuss a contractor scope',
  },
  residential: {
    eyebrow: 'For private property owners',
    label: 'Driveways & property',
    heading: 'Practical earthwork for the property you live with every day.',
    description:
      "A gravel driveway that doesn't drain, a private access road that needs real attention, or grading that sends water where it shouldn't. We'll look at the problem, explain the work, and tell you what we can realistically do.",
    items: [
      'Gravel driveway construction',
      'Driveway resurfacing & repair',
      'Private access roads',
      'Drainage corrections',
      'Finish & property grading',
      'Small pads & excavation',
    ],
    detailsUrl: '/residential',
    contactUrl: '/contact?type=residential',
    contactLabel: 'Discuss a property project',
  },
} as const;

export type ServicePathKey = keyof typeof servicePaths;
