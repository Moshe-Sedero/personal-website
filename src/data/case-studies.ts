import type { DiagramKind } from "./diagrams"

// Case studies rendered at /work/[slug]. Only "published" entries get a page, a sitemap entry
// and a link from Projects. Keep company details abstract; every number must be verifiable.

export interface CaseStudy {
  slug: string
  status: "published" | "draft"
  title: string
  summary: string
  period: string
  role: string
  tags: string[]
  context: string[]
  responsibilities: string[]
  stakeholders: string[]
  risks: { risk: string; mitigation: string }[]
  decisions: { decision: string; why: string }[]
  outcomes: { value?: string; label: string }[]
  differently: string[]
  diagram?: DiagramKind
  // Header image; shares a view transition with the project tile that links here
  image?: string
  links?: { label: string; href: string }[]
}

export const caseStudyCopy = {
  eyebrow: "Case study",
  back: "Back to projects",
  readCta: "Read the case study",
  sections: {
    context: "Context",
    role: "My role",
    stakeholders: "Stakeholders",
    risks: "Risks and how they were handled",
    decisions: "Key decisions",
    outcomes: "Outcome",
    differently: "What I'd do differently",
  },
  riskLabel: "Risk",
  mitigationLabel: "Mitigation",
  whyLabel: "Why",
  periodLabel: "Period",
  roleLabel: "Role",
  contactTitle: "Want the details behind this?",
  contactCta: "Email me",
  assistantCta: "Ask my AI about it",
} as const

export const caseStudies: CaseStudy[] = [
  {
    slug: "building-this-site-with-ai",
    status: "published",
    title: "Building this site with AI",
    summary:
      "Running a personal website redesign as a small program: independent reviews, a phased plan with approval gates, and Claude Code as the engineering team.",
    period: "December 2026",
    role: "Product owner and program manager",
    tags: ["Next.js", "Vercel", "Claude Code", "WebGL", "Vercel AI SDK", "Groq"],
    context: [
      "The site worked but undersold the work behind it: a 15.7 MB home page, accessibility gaps, a generic look, and a chatbot that failed silently when the model was unavailable.",
      "Constraints: stay on Vercel, spend nothing (free tiers only), and keep the content in one place so the page and the assistant never disagree.",
    ],
    responsibilities: [
      "Set the goal and the success criteria, and approved or rejected each phase.",
      "Turned four reviews (design, engineering, product, branding) into one prioritized plan with six phases.",
      "Directed Claude Code through the build, reviewed every preview, and decided what not to ship.",
    ],
    stakeholders: [
      "Visitors: recruiters and hiring managers who skim on a phone",
      "Four AI reviewer roles: web designer, web developer, product manager, branding",
      "Claude Code as the engineering team, working on a branch with CI",
    ],
    risks: [
      {
        risk: "A heavy 3D hero hurts phones and search ranking.",
        mitigation: "Plain WebGL with no library, fewer particles on small screens, pauses off-screen, still frames under reduced motion. Lighthouse mobile performance 95 on the local build.",
      },
      {
        risk: "The assistant invents facts about my career.",
        mitigation: "It answers only from the site data, with a grounded-only rule and a set of 15 golden questions run after every data change.",
      },
      {
        risk: "Free-tier limits on the model provider.",
        mitigation: "Per-visitor rate limiting, a short context window, and a clear fallback to email when the model is unavailable.",
      },
      {
        risk: "Regressions while redesigning everything at once.",
        mitigation: "A restore point on main, lint, tests and build in CI, and a Vercel preview for every phase. Nothing merges without my sign-off.",
      },
    ],
    decisions: [
      {
        decision: "All copy lives in data files, not in components.",
        why: "The page, the assistant, the share images and the machine-readable CV are all generated from the same source.",
      },
      {
        decision: "Replace AI-generated illustrations with simple diagrams.",
        why: "Diagrams explain the work; stock-style images only decorated it, and cost about 35 MB.",
      },
      {
        decision: "Ship in phases behind previews instead of one big launch.",
        why: "Each phase could be reviewed on a real phone, approved on its own, and rolled back without touching the rest.",
      },
    ],
    outcomes: [
      { value: "15.7 → 1.6 MB", label: "Home page weight" },
      { value: "95 / 100", label: "Lighthouse mobile performance / accessibility (local build)" },
      { value: "24", label: "Automated tests in CI on every push" },
      { label: "An assistant that answers in the visitor's language, plus /llms.txt, /cv.md and /resume.json for AI agents" },
    ],
    differently: [
      "Add visual regression screenshots before the redesign starts, so every change has a before and after.",
      "Write the case studies first: they decide what the rest of the site needs to prove.",
    ],
    diagram: "delivery",
    image: "/site-preview.webp",
    links: [{ label: "Source on GitHub", href: "https://github.com/Moshe-Sedero/personal-website" }],
  },
]

export const publishedCaseStudies = caseStudies.filter((c) => c.status === "published")
export const getCaseStudy = (slug: string) => publishedCaseStudies.find((c) => c.slug === slug)
