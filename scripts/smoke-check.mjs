/** Minimal no-dependency HTTP smoke checks against a RUNNING local Next app. */
const base = process.env.TE_BASE_URL ?? 'http://localhost:3000';
const pages = [
  ['/', "There's a right way"],
  ['/contractors', 'smaller earthwork scopes'],
  ['/residential', 'driveway'],
  ['/about', 'right way'],
  ['/contact', 'straightforward conversation'],
];

let errors = 0;
for (const [path, expected] of pages) {
  try {
    const response = await fetch(new URL(path, base));
    const html = await response.text();
    const ok = response.ok && html.toLowerCase().includes(expected.toLowerCase());
    console.log(`${ok ? 'PASS' : 'FAIL'} ${path} HTTP ${response.status}`);
    if (!ok) errors += 1;
  } catch (error) {
    console.error(`FAIL ${path}: ${error.message}`);
    errors += 1;
  }
}

try {
  const result = await fetch(new URL('/api/inquiry', base), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) });
  // Without email config -> 503. With email config -> validation error 400. Never send real data.
  const ok = result.status === 503 || result.status === 400;
  console.log(`${ok ? 'PASS' : 'FAIL'} /api/inquiry unconfigured/invalid payload: HTTP ${result.status}`);
  if (!ok) errors += 1;
} catch (error) {
  console.error(`FAIL /api/inquiry: ${error.message}`);
  errors += 1;
}

if (errors > 0) process.exitCode = 1;
