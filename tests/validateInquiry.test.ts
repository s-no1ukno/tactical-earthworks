// Node 22+ can run with: node --experimental-strip-types --test tests/validateInquiry.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiry } from '../src/lib/validateInquiry.ts';

const validInquiry = {
  type: 'commercial',
  person: 'Test Contractor',
  email: 'test@example.com',
  company: 'Example Civil',
  location: 'Fort Collins',
  timeline: 'As scheduling allows',
  details: 'We need grading on a short access road.',
  website: '',
};

test('accepts well-formed business inquiry', () => {
  const result = validateInquiry(validInquiry);
  assert.equal(result.valid, true);
});

test('accepts well-formed residential inquiry', () => {
  const result = validateInquiry({ ...validInquiry, type: 'residential', company: '' });
  assert.equal(result.valid, true);
});

test('rejects missing or malformed email', () => {
  const result = validateInquiry({ ...validInquiry, email: 'not-an-email' });
  assert.equal(result.valid, false);
});

test('rejects invalid project type', () => {
  const result = validateInquiry({ ...validInquiry, type: 'unknown' });
  assert.equal(result.valid, false);
});

test('rejects honeypot field', () => {
  const result = validateInquiry({ ...validInquiry, website: 'https://bot.example' });
  assert.equal(result.valid, false);
});

test('rejects oversize details', () => {
  const result = validateInquiry({ ...validInquiry, details: 'a'.repeat(4001) });
  assert.equal(result.valid, false);
});

test('does not trust non-object inputs', () => {
  assert.equal(validateInquiry('hello').valid, false);
  assert.equal(validateInquiry(null).valid, false);
});
