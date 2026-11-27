export type InquiryType = 'commercial' | 'residential';

export type InquiryFormValues = {
  type: InquiryType;
  person: string;
  email: string;
  company: string;
  location: string;
  timeline: string;
  details: string;
  // Hidden field. Human visitors should leave it empty.
  website: string;
};

export type InquiryResponse = { ok: boolean; message: string };
