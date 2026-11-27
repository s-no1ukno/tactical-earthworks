import type { InquiryFormValues } from '@/types/inquiry';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const replacements: Record<string, string> = {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    };
    return replacements[character];
  });
}

/**
 * Optional email integration using Resend's HTTP API (no SDK dependency).
 * Configure the three environment variables in .env.local before enabling real submissions.
 * This does not store inquiry data in a database.
 */
export async function sendInquiry(data: InquiryFormValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    throw new Error('Inquiry email delivery is not configured.');
  }

  const lines = [
    ['Project type', data.type === 'commercial' ? 'Contractor / business' : 'Homeowner / property'],
    ['Name', data.person],
    ['Email', data.email],
    ['Company', data.company || '—'],
    ['Project location', data.location || '—'],
    ['Timeframe', data.timeline || 'Not specified'],
    ['Details', data.details],
  ];
  const html = lines.map(([label, value]) =>
    `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(value).replace(/\n/g, '<br>')}</p>`,
  ).join('');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Tactical Earthworks inquiry — ${data.type === 'commercial' ? 'contractor' : 'property'} — ${data.person}`,
      html,
    }),
    cache: 'no-store',
  });
  return response.ok;
}
