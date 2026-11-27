# Code architecture — keep it simple

## Decisions
- **Framework:** Next.js App Router with TypeScript.
- **Rendering:** Server Components unless interactivity requires a Client Component (`SiteHeader`, `ServicePaths`, `ProjectInquiryForm`).
- **Styling:** CSS Modules next to each component; shared brand values in `src/styles/tokens.css`.
- **Data:** Plain typed modules in `src/content` for shared facts and service data. Story paragraphs live near their section components for readability. No CMS/database yet.
- **Forms:** React client fields + server route handler + server-side validation. Email provider is optional/configured separately.
- **Navigation:** Next `Link`; anchor sections on the homepage; dedicated pages for deeper service content.

## Where things live

```text
src/
  app/                 Routes, main layout, error and API handler
  components/
    home/              Homepage sections (and sections reused on /about)
    layout/            Header/footer
    forms/             Shared inquiry UI
    pages/             Reusable interior-page presentation
    ui/                A couple of small design primitives
  content/             Copy, service groups, founder placeholders, public site facts
  lib/                 Validation and email transport
  styles/              Global reset and design tokens
  types/               Shared inquiry types
```

## Component boundaries
- `HomePage` is page composition only.
- `ServicePaths` owns only the two-tab interaction; commercial/residential text lives in `src/content/services.ts`.
- `ServiceDetail` renders the different information for `/contractors` and `/residential` using typed data.
- `ProjectInquiryForm` handles form state and friendly messages, but **must not** be trusted as server validation.
- `/api/inquiry` validates all input again, then calls the isolated email transport.
- `Founders` can switch from a CSS placeholder to `next/image` simply by setting `portraitPath` in the content data.

## Avoid premature complexity
Do not introduce an ORM, CMS, external UI kit, state management library or backend database just to show static marketing content. Add a package when a clear requirement warrants it.
