// Machine-readable views of the site content (for AI agents and ATS tools), built only from src/data.
import { profile, heroStats, siteUrl, seo } from "@/data/profile"
import { experience } from "@/data/experience"
import { skills } from "@/data/skills"
import { projects, siteProject } from "@/data/projects"
import { education } from "@/data/education"
import { presentations } from "@/data/presentations"
import { publishedCaseStudies } from "@/data/case-studies"

const years = (period: string) => period.match(/\d{4}/g) ?? []

function dates(period: string) {
  const y = years(period)
  return {
    startDate: y[0],
    endDate: /present|now/i.test(period) ? undefined : y[y.length - 1],
  }
}

export function buildCvMarkdown(): string {
  const lines: string[] = [
    `# ${profile.name}`,
    "",
    `**${profile.title}**`,
    "",
    profile.tagline,
    "",
    heroStats.map((s) => `- ${s.value} ${s.label}`).join("\n"),
    "",
    "## Experience",
  ]
  for (const entry of experience) {
    lines.push("", `### ${entry.company} (${entry.period})`)
    if (entry.context) lines.push("", entry.context)
    for (const role of entry.roles) {
      lines.push("", role.title ? `**${role.title}**${role.period ? ` (${role.period})` : ""}` : "")
      lines.push(...role.highlights.map((h) => `- ${h}`))
    }
  }
  lines.push("", "## Skills", "")
  for (const [category, items] of Object.entries(skills)) lines.push(`- **${category}:** ${(items as readonly string[]).join(", ")}`)
  lines.push("", "## Projects", "")
  lines.push(`- **${siteProject.name}** - ${siteProject.description} (${siteProject.githubUrl})`)
  for (const p of projects) lines.push(`- **${p.name}** - ${p.description}${p.githubUrl ? ` (${p.githubUrl})` : ""}`)
  if (publishedCaseStudies.length) {
    lines.push("", "## Case studies", "")
    for (const c of publishedCaseStudies) lines.push(`- **${c.title}** (${c.period}) - ${c.summary} (${siteUrl}/work/${c.slug})`)
  }
  lines.push("", "## Presentations", "")
  for (const p of presentations) lines.push(`- **${p.title}**${p.date ? ` (${p.date})` : ""} - ${p.description}`)
  lines.push("", "## Education", "")
  for (const e of education) lines.push(`- ${e.degree}, ${e.institution}`)
  lines.push("", "## Contact", "", `- Email: ${profile.email}`, `- LinkedIn: ${profile.linkedin}`, `- GitHub: ${profile.github}`, `- Website: ${siteUrl}`, "")
  return lines.join("\n").replace(/\n{3,}/g, "\n\n")
}

export function buildLlmsTxt(): string {
  return `# ${profile.name}

> ${seo.description}

${profile.tagline}

## Profile

- [CV in Markdown](${siteUrl}/cv.md): full experience, skills, projects, talks and education
- [JSON Resume](${siteUrl}/resume.json): the same data in the JSON Resume schema
- [CV (PDF)](${siteUrl}${profile.cvPath}): printable CV

## Case studies

${publishedCaseStudies.map((c) => `- [${c.title}](${siteUrl}/work/${c.slug}): ${c.summary}`).join("\n")}

## Ask

- [AI assistant](${siteUrl}/assistant): answers questions about ${profile.name}'s background, grounded in this site's content

## Contact

- Email: ${profile.email}
- [LinkedIn](${profile.linkedin})
- [GitHub](${profile.github})
`
}

// https://jsonresume.org/schema
export function buildJsonResume() {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.title,
      email: profile.email,
      url: siteUrl,
      summary: profile.tagline,
      profiles: [
        { network: "LinkedIn", url: profile.linkedin },
        { network: "GitHub", url: profile.github },
      ],
    },
    work: experience.flatMap((entry) =>
      entry.roles.map((role) => ({
        name: entry.company,
        position: role.title || entry.context || entry.company,
        ...dates(role.period || entry.period),
        summary: entry.tagline,
        highlights: role.highlights,
      }))
    ),
    education: education.map((e) => ({ institution: e.institution, studyType: e.degree.split(" in ")[0], area: e.degree.split(" in ")[1] })),
    skills: Object.entries(skills).map(([name, items]) => ({ name, keywords: [...(items as readonly string[])] })),
    projects: [
      { name: siteProject.name, description: siteProject.description, url: siteProject.githubUrl, keywords: [...siteProject.techStack] },
      ...projects.map((p) => ({ name: p.name, description: p.description, url: p.githubUrl, highlights: p.highlights, keywords: p.techStack })),
    ],
    publications: presentations.map((p) => ({ name: p.title, releaseDate: p.date, summary: p.description, url: p.pdfPath ? `${siteUrl}${p.pdfPath}` : undefined })),
  }
}
