export interface Project {
  name: string
  description: string
  techStack: string[]
  githubUrl?: string
  liveUrl?: string
  youtubeId?: string
  imageUrl?: string
  highlights: string[]
  builtWith?: string
  badgeColor?: string
  // One line on what the project demonstrates, shown in the Projects bento
  proves?: string
}

export const projects: Project[] = [
  {
    name: "KCD2 Dice Game",
    description:
      "Recreation of the Kingdom Come: Deliverance 2 dice minigame (Farkle variant). Turn-based push-your-luck game with human vs AI opponent with strategic risk-based decision making.",
    techStack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vitest"],
    githubUrl: "https://github.com/Moshe-Sedero/kcd2-dice-game-Claude-Code",
    imageUrl: "/DICE-Background.png",
    youtubeId: undefined,
    highlights: [
      "Full scoring engine covering all Farkle dice combinations",
      "Strategic AI opponent with dynamic risk assessment based on game state",
      "Medieval tavern aesthetic with animated SVG dice",
      "13 unit tests for the scoring engine (Vitest)",
    ],
    builtWith: "Claude Code",
    proves: "Turning a rule set into a tested engine and a game-playing AI.",
  },
]

// Bento tiles next to the project cards. Numbers must stay verifiable from experience.ts and the CV.
export const proofStats = [
  { value: "5,000+", label: "ML training datasets from a pipeline taken from PoC to production" },
  { value: "100+", label: "Satellite operators trained at IAI" },
  { value: "90%", label: "On-time delivery of synthetic training datasets at GM" },
] as const

// This website, shown as a project in its own right.
export const siteProject = {
  name: "This site and its AI assistant",
  description:
    "A Next.js site on Vercel with an assistant that answers from my real experience data, and a WebGL hero written without a 3D library.",
  techStack: ["Next.js", "Vercel AI SDK", "Groq", "WebGL", "Tailwind CSS"],
  proves: "Running a redesign as a program: reviews, a phased plan, approval gates and a shipped, tested result.",
  imageUrl: "/site-preview.webp",
  caseStudySlug: "building-this-site-with-ai",
  builtWith: "Claude Code",
  assistantCta: "Interview the assistant",
  askLabel: "Try asking",
  provesLabel: "What it shows",
  githubUrl: "https://github.com/Moshe-Sedero/personal-website",
  githubCta: "Source",
} as const
