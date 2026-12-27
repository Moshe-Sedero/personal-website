# Personal Website - Claude Code Instructions

## Project Overview
Personal portfolio site for Moshe Sedero with an integrated AI chatbot assistant.
- **Live URL:** https://moshesedero.vercel.app
- **GitHub repo:** Moshe-Sedero/personal-website
- **Hosting:** Vercel (auto-deploys on push to main)

## Tech Stack
- Next.js 15 (App Router, TypeScript)
- Tailwind CSS with CSS custom properties
- motion/react (v12) for animations
- Vercel AI SDK + Groq (LLaMA 3.3 70B) for the chatbot
- Skill icons: local SVG paths in `src/data/skill-icons.ts` (from Simple Icons, CC0); no runtime icon requests
- Hero animation: plain WebGL in `src/components/HeroCanvas.tsx` (no 3D library)

## Key File Paths
- **All site content (edit here for copy changes):** `src/data/` - profile.ts (also hero stats and story, hero/contact/section copy, nav, SEO strings), chat.ts (also starter questions), diagrams.ts, skill-icons.ts, case-studies.ts (pages at /work/[slug]; only status "published" is routed), experience.ts, skills.ts, projects.ts, presentations.ts, education.ts
- **Chatbot knowledge base:** `src/lib/system-prompt.ts` (reads from data/ files automatically)
- **Page layout and section order:** `src/app/page.tsx`
- **Global styles + CSS variables:** `src/app/globals.css`
- **Public assets (images, PDFs):** `public/`

## Design Tokens
- **Accent green:** `#14b840` — use `var(--accent)`, never hardcode `#22c55e`
- **Muted variants:** `var(--accent-40/50/60)` defined in globals.css
- **Background:** `var(--background)` = `#0a0a0a`
- **Card background:** `var(--card)` = `#111111`
- **Muted text:** `var(--muted)` = `#9ca3af` (raised from #6b7280 for WCAG AA contrast)
- **Text on accent:** `var(--accent-foreground)` = `#04130a` (white on green fails contrast)
- **Border:** `var(--border)` = `#1f2937`

## Component Patterns
- **SectionHeading** (`src/components/SectionHeading.tsx`) - numbered eyebrow + title; copy in `sectionCopy` (profile.ts), index = position in page order
- **.section** (globals.css) - shared width, gutters and vertical rhythm for every section
- **.spotlight-card** (globals.css + `SpotlightTracker`) - card with a pointer-following accent glow (replaced TiltCard)
- **FlowDiagram** (`src/components/FlowDiagram.tsx`) - step diagrams used in Experience; steps in `src/data/diagrams.ts`
- **HeroCanvas** - scroll-driven particle story; chapters in `heroStory` (profile.ts), stages marked with `data-hero-stage`
- **TransitionLink / ViewTransitions** (`src/components/ViewTransitions.tsx`) - browser View Transitions on client navigation (no experimental React); give matching elements the same `viewTransitionName` from `src/lib/view-transition-names.ts`
- **AnimatedSection** (`src/components/AnimatedSection.tsx`) - scroll-in fade wrapper
- **ChatDrawer / ChatLink** (`src/components/chat/`) - links to /assistant use `ChatLink`, which opens the chat in a side drawer (lazy-loaded) and falls back to the page; drawer and page share one conversation (`chat-store.ts`)
- **CommandPalette** (`src/components/CommandPalette.tsx`) - Cmd/Ctrl+K menu; items built on the server in `src/lib/command-items.ts`, copy in `paletteCopy` (profile.ts)
- **fx/** (`src/components/fx/`) - CountUp (hero stats), DecodeText (hero name), CopyEmail; all respect reduced motion. Scroll effects are CSS only in globals.css: `.reveal-word` (About), `.heading-reveal` / `.eyebrow-rule` (SectionHeading), `.scroll-progress` (Navbar), `.wordmark` (Footer), film grain on `body::after`

## Verification Command
Always run before committing:
```
npm run build
```
A clean build with no TypeScript errors is required before pushing.

## Chatbot Eval
`npm run eval:chat` (with `BASE_URL=<deployment url>`) runs ~15 golden questions against `/api/chat` and checks the answers. Run it by hand after changing `src/lib/system-prompt.ts` or `src/data/`; it uses one Groq request per question.

## Content Update Workflow
All visible website text comes from `src/data/` files.
The chatbot automatically picks up any changes to those files - no separate update needed.
Never hardcode content in components - always put it in the data files.

## Style Conventions
- No em-dashes (-) anywhere - use regular hyphens (-) instead
- No hardcoded color values - always use CSS variables
- No new dependencies without flagging explicitly first
- Server components by default; add "use client" only when interactivity is needed

## Current Section Order (page.tsx)
Hero - Experience - Projects - Skills - About - Presentations - Education - Contact - Footer
(The chat opens in a drawer from the nav, the hero, Projects, case studies and the Cmd/Ctrl+K menu; /assistant is the full page. There is no floating button.)

## Pending / Known Deferrals
- Contact form (not yet implemented - links only for now)
- More project cards (layout to be discussed before adding)
- Chatbot reply formatting improvements (visual quality of AI responses)
