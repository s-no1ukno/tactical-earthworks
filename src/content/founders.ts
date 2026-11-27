export type Founder = {
  key: string;
  number: string;
  name: string;
  role: string;
  description: string;
  portraitPath: string | null;
  note: string;
};

/** Replace the placeholders only with confirmed names, biographies and owned/licensed photos. */
export const founders: Founder[] = [
  {
    key: 'adam',
    number: '01',
    name: 'Adam',
    role: 'Co-founder',
    description:
      'Decades of construction experience and a shared commitment to building work worth standing behind.',
    portraitPath: null,
    note: 'Individual background to be finalized.',
  },
  {
    key: 'second-founder',
    number: '02',
    name: 'Co-founder',
    role: 'Name & portrait pending',
    description:
      'Heavy civil field and project experience, with the same expectation that a promise should mean something.',
    portraitPath: null,
    note: 'Name and individual background to be added.',
  },
];
