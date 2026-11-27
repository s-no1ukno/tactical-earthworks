# Local QA checklist

## Navigation
- [ ] Open `/`, `/contractors`, `/residential`, `/about`, `/contact`.
- [ ] Header logo goes home; hero anchors reach services and contact.
- [ ] Mobile hamburger opens/closes, links navigate, Escape closes.
- [ ] Footer links work.

## Layout
- [ ] Compare the homepage against `references/v4-desktop-reference.png` and `v4-mobile-reference.png`.
- [ ] Inspect around 1440, 1024, 800, 390 and 320px viewports.
- [ ] No horizontal overflow, clipped text, or overlapping navigation.
- [ ] Light stone story/inquiry sections remain and copper usage stays selective.

## Functionality
- [ ] Service tabs switch on click and Arrow Left/Right, Home and End keys.
- [ ] Contractor and residential detail links go to the correct page.
- [ ] Inquiry links preselect the correct type.
- [ ] With no email configuration: preview button accurately says no submission is stored/sent.
- [ ] With valid email configuration: validation errors and success/failure paths are tested.

## Accessibility
- [ ] Headings follow a logical h1/h2/h3 hierarchy.
- [ ] Skip link and keyboard focus indicators work.
- [ ] Form labels and status messages are announced.
- [ ] Reduced motion preference is respected.
- [ ] Real founder portraits have meaningful alt text when added.

## Deployment checks
- [ ] `npm run lint` (or equivalent) is clean.
- [ ] `npx tsc --noEmit` is clean.
- [ ] `npm run build` succeeds.
- [ ] `node --experimental-strip-types --test tests/validateInquiry.test.ts` passes (Node 22+).
- [ ] Domain, legal and claim-accuracy review completed.
- [ ] Contact delivery, spam protection and basic security tested.
