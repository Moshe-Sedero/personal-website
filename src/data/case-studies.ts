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
  // "why" is optional: leave it out until the owner has confirmed the reasoning
  decisions: { decision: string; why?: string }[]
  outcomes: { value?: string; label: string }[]
  // Empty hides the section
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
    links: "Links",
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
  {
    slug: "synthetic-data-pipeline",
    status: "published",
    title: "Synthetic data pipeline: from PoC to production",
    summary:
      "I owned a simulation-based synthetic data pipeline for perception ML teams at GM Technical Center Israel, from PoC to production: 5,000+ training datasets across 6 projects and 3 global locations, with 90% on-time delivery.",
    period: "2024 - 2025",
    role: "Technical Project Manager",
    tags: ["Synthetic data", "ML training data", "Simulation", "Vendor management", "Self-service"],
    context: [
      "GM Technical Center Israel is an R&D hub for autonomous vehicle and ADAS technologies. Its perception (ML algorithm) teams needed sensor-level training data with ground truth, for work such as camera-based parking, object detection and free-space detection.",
      "The simulator could not yet produce everything those teams needed, and the data was first delivered as a service by my team. In 2024 I was assigned as Technical Project Manager for the pipeline: turning perception requirements into specs, closing simulator gaps with internal developers and a commercial simulation vendor, checking every delivery before release, and turning the workflow into a self-service product.",
    ],
    responsibilities: [
      "Translated perception teams' data requirements into engineering specifications and checked feasibility against the simulation platform.",
      "Coordinated internal and vendor developers on new features and fixes, and ran regression and acceptance testing after each platform update.",
      "Ran a validation checklist (ground truth, post-processing, stack health) on every data delivery before release to the data lake.",
      "Ran progress meetings across perception, software, infrastructure and vendor teams, and tracked delivery metrics and bug status.",
    ],
    stakeholders: [
      "Perception (ML algorithm) teams in Israel, the US and China",
      "Product, program and technical project managers, up to Director level",
      "Simulation infrastructure, data platform and DevOps developers",
      "The simulation vendor's technical and product engineers",
    ],
    risks: [
      {
        risk: "Bad or incomplete data reaching model training.",
        mitigation: "Co-defined a two-path review with the data platform team: an automatic pass, or human validation with failures logged as defects.",
      },
      {
        risk: "Vendor platform updates breaking the pipeline.",
        mitigation: "Ran regression and acceptance testing on each version before rollout, with zero critical regressions.",
      },
      {
        risk: "The simulator lacking what perception teams needed.",
        mitigation: "Mapped capabilities against requirements, set a content roadmap with timelines, and closed the gaps with the sensors team and the vendor.",
      },
      {
        risk: "My team becoming the bottleneck.",
        mitigation: "Built training, a knowledge base and office hours so developers could generate data themselves.",
      },
    ],
    decisions: [
      { decision: "Shift from a service my team ran to a self-service product." },
      { decision: "Hand platform testing to the vendor." },
      { decision: "Split validation into automatic and human paths." },
    ],
    outcomes: [
      { value: "5,000+", label: "ML training datasets across 6 projects and 3 locations" },
      { value: "90%", label: "On-time delivery" },
      { value: "8", label: "Developers enabled to generate data on their own" },
      { value: "~50%", label: "Autonomy reached by the China-based team" },
      { value: "0", label: "Critical regressions across vendor platform updates" },
    ],
    differently: [],
    diagram: "pipeline",
  },
]

export const publishedCaseStudies = caseStudies.filter((c) => c.status === "published")
export const getCaseStudy = (slug: string) => publishedCaseStudies.find((c) => c.slug === slug)
