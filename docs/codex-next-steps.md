# Suggested Codex workflow

You already have a running Next.js app. Start by installing the overlay, running it locally and making a clean Git commit.

## First Codex task: verify the integration

> Read AGENTS.md, docs/architecture.md and docs/design-brief.md. Review the V4 source files already in this repository. Run the app's TypeScript check, lint command and build. Fix **only** actual errors; do not redesign the site or introduce dependencies. List every file modified and explain why.

## Second task: fidelity and accessibility

> Compare the local homepage at desktop and mobile sizes with references/v4-desktop-reference.png and references/v4-mobile-reference.png. Preserve the V4 composition and palette. Fix substantive spacing/typography bugs, keyboard accessibility or responsive overflow. Do not rewrite brand copy. Summarize the before/after behavior.

## Third task: expand service detail

> Improve /contractors and /residential without changing the homepage's story-first structure. Use the already established service scopes and the claims checklist. Add useful information relevant to each buyer, but do not invent projects, licenses or guarantees. Keep copy in typed content modules and styles in CSS Modules.

## Fourth task: activate contact (when credentials are ready)

> After I provide environment configuration, verify end-to-end inquiry delivery in a controlled environment, add rate limiting and bot protection, confirm no secrets or personal data are logged, and write tests for validation and failure handling. Never send test inquiries to real customers.

## Collaboration habits
- Give Codex one feature or one review at a time.
- Ask for the proposed file list before wide refactors.
- Run and inspect the page after each change.
- Commit meaningful, reversible increments.
- It's fine to edit any file manually in Neovim; your Git repository remains the source of truth.
