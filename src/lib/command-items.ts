import { navLinks, paletteCopy, profile } from "@/data/profile"
import { publishedCaseStudies } from "@/data/case-studies"
import { chatCopy } from "@/data/chat"
import { assistantHref } from "@/lib/chat-events"

export type CommandIcon = "home" | "section" | "case" | "chat" | "download" | "doc" | "mail" | "linkedin" | "github"

export interface CommandItem {
  id: string
  group: string
  label: string
  href: string
  icon: CommandIcon
  /** Extra words the search matches, not shown. */
  keywords?: string
  /** Opens the chat drawer with this question instead of following href. */
  question?: string
  external?: boolean
  download?: boolean
}

// Built on the server from src/data, so the menu's client code ships no content files.
export function buildCommandItems(): CommandItem[] {
  const g = paletteCopy.groups
  return [
    { id: "home", group: g.navigate, label: paletteCopy.home, href: "/", icon: "home" },
    ...navLinks.map((link) => ({
      id: `nav-${link.label.toLowerCase()}`,
      group: g.navigate,
      label: link.label,
      href: link.href,
      icon: "section" as const,
    })),
    ...publishedCaseStudies.map((study) => ({
      id: `work-${study.slug}`,
      group: g.work,
      label: study.title,
      href: `/work/${study.slug}`,
      icon: "case" as const,
      keywords: [study.summary, ...study.tags].join(" "),
    })),
    ...chatCopy.suggestedPrompts.map((q, i) => ({
      id: `ask-${i}`,
      group: g.ask,
      label: q,
      href: assistantHref(q),
      icon: "chat" as const,
      question: q,
    })),
    { id: "assistant", group: g.ask, label: paletteCopy.assistant, href: "/assistant", icon: "chat", keywords: "ai bot interview" },
    { id: "email", group: g.contact, label: profile.email, href: `mailto:${profile.email}`, icon: "mail", keywords: "email contact" },
    { id: "linkedin", group: g.contact, label: "LinkedIn", href: profile.linkedin, icon: "linkedin", external: true },
    { id: "github", group: g.contact, label: "GitHub", href: profile.github, icon: "github", external: true, keywords: "code source" },
    { id: "cv-pdf", group: g.contact, label: paletteCopy.cvPdf, href: profile.cvPath, icon: "download", download: true, keywords: "resume" },
    { id: "cv-md", group: g.contact, label: paletteCopy.cvMarkdown, href: "/cv.md", icon: "doc", keywords: "resume markdown" },
  ]
}

/** Items whose text holds every word of the query, in their original order. */
export function filterCommandItems(items: CommandItem[], query: string): CommandItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return items
  return items.filter((item) => {
    const text = `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase()
    return words.every((w) => text.includes(w))
  })
}
