import { NextResponse } from 'next/server';
import { sendInquiry } from '@/lib/sendInquiry';
import { validateInquiry } from '@/lib/validateInquiry';
import type { InquiryResponse } from '@/types/inquiry';

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY || !process.env.INQUIRY_TO_EMAIL || !process.env.INQUIRY_FROM_EMAIL) {
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: 'Online inquiries are not enabled yet.' },
      { status: 503 },
    );
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: 'Unsupported request format.' }, { status: 415 },
    );
  }
  // Request size bound (browser Content-Length can be absent or forged).
  const raw = await request.text();
  if (raw.length > 12000) {
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: 'Your message is too long.' }, { status: 413 },
    );
  }

  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch {
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: 'Invalid request body.' }, { status: 400 },
    );
  }

  const result = validateInquiry(parsed);
  if (!result.valid) {
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: result.message }, { status: 400 },
    );
  }

  try {
    const sent = await sendInquiry(result.data);
    if (!sent) throw new Error('Email provider rejected inquiry.');
    return NextResponse.json<InquiryResponse>({
      ok: true,
      message: 'Thanks for reaching out. Your project inquiry has been sent.',
    });
  } catch {
    // Avoid logging personal inquiry details or revealing provider configuration.
    return NextResponse.json<InquiryResponse>(
      { ok: false, message: 'We could not send the inquiry. Please try again later.' },
      { status: 502 },
    );
  }
}
