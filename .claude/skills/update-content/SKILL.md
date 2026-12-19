---
name: update-content
description: Update the site's text or data (experience, projects, skills, talks, hero, contact, chatbot facts) safely - edit src/data, verify, screenshot, and push to a branch for review. Use when asked to change, add or remove any visible content or what the assistant knows.
---

# Update site content

All visible text and everything the assistant knows come from `src/data/`. Never hardcode copy in components.

1. **Find the right file** in `src/data/`: `profile.ts` (name, hero headline, stats, story chapters, section titles, contact, SEO, nav), `experience.ts`, `projects.ts` (projects, bento numbers, this site), `skills.ts` (+ `skill-icons.ts` for a new brand icon), `presentations.ts`, `education.ts`, `chat.ts` (assistant copy and starter questions), `diagrams.ts`.
2. **Edit** following CLAUDE.md: no em-dashes, CSS variables only, numbers must be verifiable from the CV. Keep any job-search wording off the site unless the owner says otherwise.
3. **Verify**: `npm run lint`, `npm run test:run`, `npm run build` must all pass.
4. **Look at it**: start `npx next start -p 3100` after the build and take Playwright screenshots (desktop 1440x900 and iPhone 13) of the sections you changed. Launch Chromium with `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist` so the hero canvas renders. Check text fits on mobile.
5. **Assistant**: if facts changed, read `buildSystemPrompt()` output for the new facts, and after deploy run `BASE_URL=<preview url> npm run eval:chat`; update `scripts/eval-chat.mjs` if a golden answer changed.
6. **Ship**: commit on a feature branch and push; Vercel builds a Preview. Do not merge to main without the owner's approval.
