# muesli.works

This repository builds the public website with React, Vite and a static prerender step. Deployments come from `Muesli-HQ/muesli-landing` on Vercel. Keep application builds, signing and release work in the app repositories.

## Before editing

- Check `git status -sb`, the remote and the branch. Work from current `origin/main` for new tasks. Use a clean worktree if the checkout contains unrelated work. Preserve the user's edits.
- Read the nearest existing page and its data, metadata and generated output. The homepage has established search traffic. Preserve its URLs, intent and layout when working on other platforms.
- Use the shipped app, release notes and source for the platform in question. Check the release tag when main has unreleased changes. Verify model names, compatibility, settings labels, shortcuts, links and prices. Link primary sources for comparisons and original Hugging Face cards for base models. Date claims that change.

## What runs where

- Mac (`Muesli-HQ/muesli`) owns the homepage at `/`. `/mac` is the explicit Mac entry. Keep the announcement and download tied to the same stable release. Check CLI examples against the shipped CLI. Use `muesli-cli` after Homebrew installation.
- Windows (`Muesli-HQ/muesli-windows`) has `/windows`, `/windows/privacy` and `/windows/terms`. Verify x64 dictation, meeting notes and Chat against the Windows build. Keep Mac features such as Time Turner and Vidshots scoped to Mac. Reuse `src/platform.js` and `src/StoreBadge.jsx` for Store links. Keep a static fallback. The macOS README is separate.
- iPhone (`Muesli-HQ/muesli-ios`) uses `/ios` and `/help/ios`. Verify App Store status, microphone capture and keyboard handoff separately. Desktop system audio capture does not follow from iPhone microphone access.
- Preserve explicit platform choice. Check `middleware.js` and `src/windowsRedirect.js` before changing device routing. Test desktop Windows, Mac, mobile, direct links, query strings and Markdown requests.
- Say which processing happens locally, which inputs reach a selected provider and what requires a model download. Verify sync, retention and pricing separately. Avoid blanket privacy, medical accuracy or compliance promises.

## Voice

- Write **muesli** in lowercase, including at the start of sentences. Keep exact casing in code, paths, proper names, quoted text, UI labels and official listings.
- Write as someone who built the product. Have an opinion and give the reader the detail that led you there. Use “we” for team decisions and “you” for instructions. Reserve first-person personal claims for supplied, publishable experiences.
- Let a specific inconvenience carry the argument. If someone corrects Tuesday to Thursday halfway through dictation, which day did the app type? Show the actual output. Explain why the result bothered us or what we changed.
- Keep the spoken rhythm. A longer thought can earn a short follow-up. A genuine reader question, a dry aside or a callback works when it clarifies the point. Vary the opening and ending across posts. Never invent a founder anecdote, borrow private examples or turn voice cues into a recurring template.
- Cut stacked headings, em dashes, forced contrasts, unsupported superlatives, vague praise, generic scene setting and conclusions that repeat the introduction. Keep the numbers, the awkward edge cases and the useful caveats. Read the piece aloud.
- Keep private dictations, transcripts, internal model labels, training notes and customer data out of public copy, commits and search queries. Use only approved material. Preserve benchmark units, hardware, denominators, limitations and citations.

## Design and previews

- Start with `/brand`, `public/brand/assets.json` and the tokens in `src/styles.css`. Use the official waveform, icon and lowercase lockup. Preserve spacing and proportions. Reuse the approved navy and light blue variants.
- Use Nunito Sans for site text and Newsreader for display headings. Keep native fonts and metrics inside UI recreations. Reserve monospace for code and commands.
- Match the existing sunlit, hand-painted solarpunk landscapes. Give the subject and text room. Build UI demos from current app screens in React and CSS with official icons, accurate states and reduced-motion support. Never publish private screens or invent logos.
- Keep homepage summaries short. Link to feature pages for detail. Reuse the shared navigation, garden download panel and footer. Keep the footer compact by linking to guide and comparison directories.
- Use a feature-specific or post-specific banner and social card when available. Use the approved logo and fonts, legible type at thumbnail size and descriptive alt text. Store optimized artwork in `public/images/og/`. Prefer 1200 × 630 for new static cards. Set the actual dimensions, aspect ratio and content type. Check the crop, Open Graph and Twitter previews for the correct platform.

## Publishing content

- Keep install steps and page descriptions independent of the current muesli version. Link to /download/ on Mac or use `brew install --cask muesli`. Preserve OS and hardware requirements, release history and pinned technical citations.
- Register articles in `src/articlePosts.js` using the existing post block format. The blog listing, metadata and related articles share these records. Preserve the original `date`. Set `modifiedDate` for substantive revisions. Keep quoted examples, embeds and source links intact.
- Feature pages use `src/featureData.js`. Check `src/searchGuides.js`, comparison modules, `src/docsContent.js`, `src/siteData.js` and `src/App.jsx` for other page types. Check `prerenderRoutes`, route rendering and `vercel.json` for new paths. Preserve old URLs with redirects when necessary.
- Give each page a single descriptive H1, a useful title and description, an early direct answer and relevant internal links. Match canonical URLs exactly, including existing slash conventions. Keep structured data consistent with visible text. Add FAQs only when they answer real questions.
- Update `public/sitemap.xml` for new canonical URLs and meaningful changes. Check generated HTML, Markdown, `sitemap.md` and discovery files from `src/agentFiles.js`. Edit source files, never generated output. Keep links crawlable without client JavaScript.
- When asked to submit URLs to Search Console, verify the live canonical pages first. Report submission and confirmed indexing separately.

## Validate and ship

1. Install with `npm ci` in a fresh checkout. Use `npm run dev` for iteration. Run `npm run build` for the client, SSR and prerender. Its prebuild refreshes GitHub stats and the release snapshot. Inspect those diffs. For an offline copy check with existing snapshots, use `npm --ignore-scripts run build`.
2. Run `node scripts/check-agent-readiness.mjs`, `python3 scripts/check-search-pages.py` and `git diff --check`. Inspect the changed pages in `dist/` too. The search script covers a subset of URLs.
3. Run `npm run preview -- --port 4186 --strictPort` or choose a free port. Check direct loads, narrow and wide layouts, keyboard navigation, readable hover states, CTA targets, images and local links. Check production routing separately where middleware matters.
4. When asked for a preview, share working local links and wait for approval to publish. When authorized, stage only the intended changes, respect the target repository's branch rules and verify the remote commit. Check the live pages after deployment. Report outstanding checks or preview limitations.
