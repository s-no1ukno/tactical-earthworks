# Tactical Earthworks — Repository Instructions for Codex

## Project purpose
This is the public website for Tactical Earthworks, LLC, a new earthwork contractor based in Wellington, Colorado. The main audiences are civil contractors, residential builders/developers and utility contractors, with a distinct pathway for homeowners looking for driveways, access roads and grading.

## Approved design — preserve it
- The source of truth for visual direction is `references/v4-approved-prototype.html` and its screenshots.
- Keep V4's story-first order, dark charcoal surfaces, **selective** copper accents (`#c46b38`) and warm stone sections (`#ece8df`).
- Do not replace this with a card-heavy, generic construction template.
- Use real photography only when the owners provide it or explicitly approve a licensed source. Until then, keep placeholders visible.

## Business messaging and claim accuracy
- The founding story matters: the two principals worked together for most of the past six years and started the company after repeated pressure to compromise quality for short-term savings.
- The voice is direct and sincere, sometimes unapologetic, never bitter or hostile.
- Operational commitments: honest scheduling, accountability for mistakes and quality even when unseen.
- Nearly 50 years of **combined principals' experience** is supported. This is **not** a 50-year company history.
- Do not invent completed Tactical Earthworks projects, testimonials, certifications, insurance, bonds, equipment ownership, customer/vendor approvals, phone numbers or email addresses.
- Do not mention private financial or supplier-credit arrangements on public pages.
- See `docs/content-and-claims.md` before changing content.

## Engineering conventions
- Next.js App Router + strict TypeScript.
- Server Components by default; use `'use client'` only for client interaction.
- Prefer CSS Modules for component styles. Shared design values belong in `src/styles/tokens.css`.
- Prefer native browser elements and simple React code over libraries.
- Keep components focused and pages easy to read as compositions.
- Place repeatable service data in `src/content/`; avoid hardcoded duplicate lists.
- Use descriptive names, straightforward props and small, explicit functions. Avoid `any`, clever abstractions or unexplained type assertions.
- Comment the reason for a non-obvious choice, not what each line does.
- No unapproved dependency, database, CMS, animation package or global state framework.
- No unrelated rewrites. Changes should be small, reviewable and reversible.

## Before reporting a task complete
1. Explain which files changed and why.
2. State what you tested (`npm run lint`, `npx tsc --noEmit`, `npm run build`, browser checks).
3. State what could not be tested.
4. Confirm there are no invented public claims or unsourced customer reviews.
5. Confirm keyboard and mobile interactions still work.

## Deployment safety
- `.env.local` and credentials must never be committed.
- The inquiry form is preview-only until a verified email sender/recipient is configured.
- Before launching the public form, verify bot protection, provider configuration, security review and an end-to-end delivery test.
