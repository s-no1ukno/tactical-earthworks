'use client';

import { useEffect, useState, type FormEvent } from 'react';
import type { InquiryFormValues, InquiryResponse, InquiryType } from '@/types/inquiry';
import styles from './ProjectInquiryForm.module.css';

const emptyForm: InquiryFormValues = {
  type: 'commercial',
  person: '',
  email: '',
  company: '',
  location: '',
  timeline: '',
  details: '',
  website: '',
};

const timelines = [
  'As scheduling allows',
  'Within the next month',
  '1–3 months',
  'Planning ahead / exploring',
];

type ProjectInquiryFormProps = {
  deliveryEnabled: boolean;
  initialType?: InquiryType;
};

export function ProjectInquiryForm({ deliveryEnabled, initialType = 'commercial' }: ProjectInquiryFormProps) {
  const [values, setValues] = useState<InquiryFormValues>({ ...emptyForm, type: initialType });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Allow /contact?type=residential links to preselect the correct customer path.
  useEffect(() => {
    const requestedType = new URLSearchParams(window.location.search).get('type');
    if (requestedType === 'residential' || requestedType === 'commercial') {
      setValues((previous) => ({ ...previous, type: requestedType }));
    }
  }, []);

  function updateField<K extends keyof InquiryFormValues>(key: K, value: InquiryFormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setFeedback('');
  }

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('');

    if (!deliveryEnabled) {
      setFeedback('Preview only: email delivery is not configured. The form has not been sent or saved.');
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as InquiryResponse;
      setFeedback(result.message);
      if (response.ok && result.ok) {
        setValues({ ...emptyForm, type: values.type });
      }
    } catch {
      setFeedback('Unable to send at the moment. Please try again later.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submitInquiry} className={styles.form}>
      <fieldset className={styles.types}>
        <legend className={styles.srOnly}>Project inquiry type</legend>
        <button type="button" aria-pressed={values.type === 'commercial'} className={values.type === 'commercial' ? styles.selected : ''} onClick={() => updateField('type', 'commercial')}>Contractor / business</button>
        <button type="button" aria-pressed={values.type === 'residential'} className={values.type === 'residential' ? styles.selected : ''} onClick={() => updateField('type', 'residential')}>Homeowner / property</button>
      </fieldset>
      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="inquiry-person">Your name</label>
          <input id="inquiry-person" value={values.person} onChange={(e) => updateField('person', e.target.value)} name="person" placeholder="Name" autoComplete="name" minLength={2} maxLength={120} required />
        </div>
        <div className={styles.field}>
          <label htmlFor="inquiry-email">Email address</label>
          <input id="inquiry-email" value={values.email} onChange={(e) => updateField('email', e.target.value)} name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
        </div>
        {values.type === 'commercial' && (
          <div className={`${styles.field} ${styles.full}`}>
            <label htmlFor="inquiry-company">Company name (optional)</label>
            <input id="inquiry-company" value={values.company} onChange={(e) => updateField('company', e.target.value)} name="company" placeholder="Company / organization" maxLength={160} />
          </div>
        )}
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="inquiry-location">Project location</label>
          <input id="inquiry-location" value={values.location} onChange={(e) => updateField('location', e.target.value)} name="location" placeholder="City or approximate location" maxLength={180} />
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="inquiry-timeline">When do you need the work?</label>
          <select id="inquiry-timeline" value={values.timeline} onChange={(e) => updateField('timeline', e.target.value)} name="timeline">
            <option value="">Select an approximate timeframe</option>
            {timelines.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
          </select>
        </div>
        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="inquiry-details">Tell us about the work</label>
          <textarea id="inquiry-details" value={values.details} onChange={(e) => updateField('details', e.target.value)} name="details" minLength={15} maxLength={4000} placeholder="What needs doing? Anything we should know about site access, quantities, or timing?" required />
        </div>
      </div>
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="inquiry-website">Website (leave blank)</label>
        <input id="inquiry-website" autoComplete="off" tabIndex={-1} value={values.website} onChange={(e) => updateField('website', e.target.value)} />
      </div>
      <div className={styles.bottom}>
        <button type="submit" className={styles.submit} disabled={sending}>
          {sending ? 'Sending...' : deliveryEnabled ? 'Send inquiry ↗' : 'Preview inquiry ↗'}
        </button>
        <span className={styles.micro}>
          {deliveryEnabled
            ? 'Your details will be emailed to the Tactical Earthworks team.'
            : 'Development preview: this form does not send or store information yet.'}
        </span>
      </div>
      <p aria-live="polite" role="status" className={styles.feedback}>{feedback}</p>
    </form>
  );
}
