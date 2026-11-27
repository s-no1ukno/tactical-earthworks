import type { InquiryFormValues } from '@/types/inquiry';

export type ValidationResult =
  | { valid: true; data: InquiryFormValues }
  | { valid: false; message: string };

const timelineOptions = new Set([
  '',
  'As scheduling allows',
  'Within the next month',
  '1–3 months',
  'Planning ahead / exploring',
]);

function textValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/** Validate untrusted browser data again on the server; client checks are only UX. */
export function validateInquiry(payload: unknown): ValidationResult {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { valid: false, message: 'Please check your information and try again.' };
  }

  const source = payload as Record<string, unknown>;
  const type = source.type;
  if (type !== 'commercial' && type !== 'residential') {
    return { valid: false, message: 'Please choose a project type.' };
  }

  const data: InquiryFormValues = {
    type,
    person: textValue(source.person),
    email: textValue(source.email),
    company: textValue(source.company),
    location: textValue(source.location),
    timeline: textValue(source.timeline),
    details: textValue(source.details),
    website: textValue(source.website),
  };

  if (data.website) {
    // Honeypot catches basic bots; do not reveal which validation failed.
    return { valid: false, message: 'Unable to process your request.' };
  }
  if (data.person.length < 2 || data.person.length > 120) {
    return { valid: false, message: 'Enter your name (2–120 characters).' };
  }
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { valid: false, message: 'Enter a valid email address.' };
  }
  if (data.company.length > 160 || data.location.length > 180) {
    return { valid: false, message: 'One of the provided fields is too long.' };
  }
  if (!timelineOptions.has(data.timeline)) {
    return { valid: false, message: 'Choose a valid timeframe.' };
  }
  if (data.details.length < 15 || data.details.length > 4000) {
    return { valid: false, message: 'Describe the work in 15–4000 characters.' };
  }
  return { valid: true, data };
}
