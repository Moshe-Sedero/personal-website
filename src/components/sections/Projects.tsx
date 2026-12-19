import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Code2, ExternalLink, MessageSquare } from "lucide-react"
import { projects, proofStats, siteProject } from "@/data/projects"
import { sectionCopy } from "@/data/profile"
import { chatCopy } from "@/data/chat"
import { SectionHeading } from "@/components/SectionHeading"

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]">
          {t}
        </li>
      ))}
    </ul>
  )
}

function BuiltWith({ label }: { label: string }) {
  return (
    <span className="flex-shrink-0 font-mono text-[11px] px-2 py-0.5 rounded-full border border-[var(--accent-40)] text-[var(--accent)]">
      {label}
    </span>
  )
}

const linkClass =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"

// Bento: the main project large, this site beside it, and proof numbers along the bottom.
export function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading index={2} {...sectionCopy.projects} />
      <div className="grid gap-4 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="spotlight-card rounded-2xl overflow-hidden lg:col-span-2 lg:row-span-2 flex flex-col">
            {project.imageUrl && (
              <div className="relative aspect-[16/7] w-full">
                <Image src={project.imageUrl} alt="" fill sizes="(max-width: 1024px) 100vw, 680px" className="object-cover" />
              </div>
            )}
            <div className="p-6 space-y-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold leading-snug">{project.name}</h3>
                {project.builtWith && <BuiltWith label={project.builtWith} />}
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{project.description}</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-[var(--muted)] leading-relaxed">
                    <span className="flex-shrink-0 mt-0.5 text-[var(--accent-50)]" aria-hidden>▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-2 space-y-4">
                <Chips items={project.techStack} />
                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex flex-wrap gap-3">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        <Code2 size={15} aria-hidden /> View on GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        <ExternalLink size={15} aria-hidden /> Live demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}

        <article className="spotlight-card rounded-2xl p-6 lg:row-span-2 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-bold leading-snug">{siteProject.name}</h3>
            <BuiltWith label={siteProject.builtWith} />
          </div>
          <p className="text-sm text-[var(--muted)] leading-relaxed">{siteProject.description}</p>
          <Chips items={siteProject.techStack} />
          <div className="space-y-2 pt-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{siteProject.askLabel}</p>
            <ul className="space-y-2">
              {chatCopy.suggestedPrompts.slice(0, 3).map((q) => (
                <li key={q}>
                  <Link
                    href={`/assistant?q=${encodeURIComponent(q)}`}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-40)] transition-colors"
                  >
                    {q}
                    <ArrowUpRight size={14} aria-hidden className="flex-shrink-0 text-[var(--accent)] opacity-60 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <Link
              href="/assistant"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageSquare size={15} aria-hidden /> {siteProject.assistantCta}
            </Link>
            <a href={siteProject.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <ArrowUpRight size={15} aria-hidden /> {siteProject.githubCta}
            </a>
          </div>
        </article>

        {proofStats.map((stat) => (
          <div key={stat.label} className="spotlight-card rounded-2xl p-6">
            <p className="font-mono text-3xl sm:text-4xl font-bold text-[var(--foreground)]">{stat.value}</p>
            <p className="mt-2 text-sm text-[var(--muted)] leading-snug">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
