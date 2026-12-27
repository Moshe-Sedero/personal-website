export const siteUrl = "https://moshesedero.vercel.app"

export const notFoundCopy = {
  title: "This page is out of orbit",
  body: "The page you are looking for does not exist or has moved.",
  cta: "Back to the home page",
} as const

export const profile = {
  name: "Moshe Sedero",
  monogram: "MS",
  title: "Technical Program Manager | Space, Autonomous Vehicles & AI",
  heroHeadline: "Technical Program Manager for systems that can't fail.",
  heroTagline: "From Satellite Orbits to Autonomous Vehicles - Engineering at the Edge of Complex Systems",
  heroSubTagline: "14 years leading high-stakes engineering across space systems, autonomous vehicle R&D, and AI-assisted development",
  tagline:
    "I design and deliver complex technical systems - from on-orbit satellite operations at IAI to ML data pipelines for autonomous vehicle perception at GM's R&D center. Now building at the intersection of cloud infrastructure and applied AI.",
  highlights: [
    "Engineering leader with 14 years of experience - technical project delivery at General Motors (GM) R&D center, and space systems engineering at Israel Aerospace Industries (IAI).",
    "Leads cross-functional teams in Agile, CI/CD software development environments - working closely with software developers, product, ML, DevOps and cloud teams, customers, external vendors, and global stakeholders at all levels including VP and director-level leadership.",
    "Brings a track record across team leadership, technical project ownership, and large-scale execution: led a simulation operations team; established and delivered a synthetic data pipeline from PoC to production - generating 5,000+ ML training datasets across 6 projects enabling perception teams across 3 global locations.",
  ],
  email: "sedero.moshe@gmail.com",
  linkedin: "https://linkedin.com/in/moshe-sedero",
  github: "https://github.com/Moshe-Sedero",
  cvPath: "/cv.pdf",
} as const

// Shown in the hero. Keep to three numbers that are verifiable from the CV.
export const heroStats = [
  { value: "14+", label: "Years in engineering" },
  { value: "5,000+", label: "ML training datasets delivered" },
  { value: "3", label: "Global sites enabled" },
] as const

export const heroCopy = {
  primaryCta: "Get in touch",
  secondaryCta: "Download CV",
  chatCta: "Interview my AI",
} as const

// The three chapters that scroll over the hero animation (orbit -> road -> AI).
export const heroStory = [
  {
    label: "Orbit",
    period: "2011 - 2021",
    body: "Ten years as an engineering authority for communications satellites in orbit at IAI, where a wrong command can't be taken back.",
  },
  {
    label: "Road",
    period: "2021 - 2025",
    body: "Simulation and perception data for autonomous vehicles at GM: a synthetic data pipeline taken from PoC to 5,000+ ML training datasets.",
  },
  {
    label: "AI",
    period: "2025 - now",
    body: "Building with applied AI end to end, including this site and the assistant you can interview.",
  },
] as const

export const contactCopy = {
  body: "Happy to talk program management, space and autonomous systems, or applied AI. The fastest way to reach me is email.",
  emailCta: "Email me",
  linkedinCta: "LinkedIn",
  cvCta: "Download CV",
  githubCta: "GitHub",
  copyCta: "Copy",
  copiedCta: "Copied",
} as const

export const seo = {
  title: `${profile.name} - Technical Program Manager`,
  description:
    "Technical Program Manager with 14 years across space systems at IAI, autonomous vehicle R&D at GM, and applied AI.",
  assistantTitle: `Interview ${profile.name}'s AI assistant`,
  assistantDescription: "Ask anything about Moshe Sedero's background, experience, and skills.",
  ogEyebrow: "Technical Program Manager",
  assistantOgEyebrow: "Interview my AI",
  assistantOgHeadline: "Ask my AI assistant about my experience.",
} as const

// Section eyebrows and titles, numbered in page order by SectionHeading.
export const sectionCopy = {
  experience: { eyebrow: "Mission log", title: "Experience" },
  projects: { eyebrow: "Proof", title: "Projects and results" },
  skills: { eyebrow: "Toolbox", title: "Technical skills" },
  about: { eyebrow: "Profile", title: "About" },
  presentations: { eyebrow: "Talks", title: "Presentations" },
  education: { eyebrow: "Foundation", title: "Education" },
  contact: { eyebrow: "Contact", title: "Let's talk" },
} as const

export const navLinks = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const

// Navbar buttons and the command menu (Cmd/Ctrl+K)
export const navCopy = {
  chat: "Chat",
  search: "Search the site",
  menu: "Toggle menu",
} as const

export const paletteCopy = {
  label: "Command menu",
  placeholder: "Jump to a section, or ask my AI...",
  empty: "Nothing on the site matches. Ask my AI instead:",
  askPrefix: "Ask my AI:",
  hint: "Enter to open, Esc to close",
  groups: {
    navigate: "Go to",
    work: "Case studies",
    ask: "Ask my AI",
    contact: "Contact and files",
  },
  home: "Home",
  assistant: "Chat with my AI (full page)",
  cvPdf: "Download CV (PDF)",
  cvMarkdown: "CV as plain text",
} as const

// About: profile.tagline is the large statement; these words in it are drawn in the accent color.
export const aboutCopy = {
  statementAccents: ["IAI", "GM's", "AI."],
  // Labels over the three profile.highlights, in order
  highlightLabels: ["Background", "How I work", "Track record"],
} as const

export const footerCopy = {
  builtWith: "Built with Next.js, the Vercel AI SDK and Groq",
  source: "View source on GitHub",
  sourceUrl: "https://github.com/Moshe-Sedero/personal-website",
  backToTop: "Back to top",
} as const
