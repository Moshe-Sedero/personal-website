import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Code2, ExternalLink, MessageSquare } from "lucide-react"
import { projects, proofStats, siteProject } from "@/data/projects"
import { sectionCopy } from "@/data/profile"
import { chatCopy } from "@/data/chat"
import { caseStudyCopy, getCaseStudy } from "@/data/case-studies"
import { SectionHeading } from "@/components/SectionHeading"
import { TransitionLink } from "@/components/ViewTransitions"
import { vtName } from "@/lib/view-transition-names"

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

function Proves({ text }: { text: string }) {
  return (
    <p className="text-sm text-[var(--foreground)] border-l-2 border-[var(--accent)] pl-3">
      <span className="block font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] mb-1">{siteProject.provesLabel}</span>
      {text}
    </p>
  )
}

const linkClass =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"

// Bento: this site large (with its case study and starter questions), other projects beside it,
// and proof numbers along the bottom.
export function Projects() {
  const study = getCaseStudy(siteProject.caseStudySlug)
  return (
    <section id="projects" className="section">
      <SectionHeading index={2} {...sectionCopy.projects} />
      <div className="grid gap-4 lg:grid-cols-3">
        <article className="spotlight-card rounded-2xl overflow-hidden lg:col-span-2 lg:row-span-2 flex flex-col">
          <div
            className="relative aspect-[16/7] w-full border-b border-[var(--border)]"
            style={study ? { viewTransitionName: vtName.image(study.slug) } : undefined}
          >
            <Image src={siteProject.imageUrl} alt="" fill sizes="(max-width: 1024px) 100vw, 680px" className="object-cover object-left-top" />
          </div>
          <div className="p-6 flex-1 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-bold leading-snug">{siteProject.name}</h3>
              <BuiltWith label={siteProject.builtWith} />
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{siteProject.description}</p>
            <Proves text={siteProject.proves} />
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{siteProject.askLabel}</p>
              <ul className="grid sm:grid-cols-3 gap-2">
                {chatCopy.suggestedPrompts.slice(0, 3).map((q) => (
                  <li key={q}>
                    <Link
                      href={`/assistant?q=${encodeURIComponent(q)}`}
                      className="group h-full flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-40)] transition-colors"
                    >
                      {q}
                      <ArrowUpRight size={14} aria-hidden className="flex-shrink-0 text-[var(--accent)] opacity-60 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto space-y-4">
              <Chips items={siteProject.techStack} />
              <div className="flex flex-wrap gap-3">
                {study && (
                  <TransitionLink
                    href={`/work/${study.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    {caseStudyCopy.readCta} <ArrowRight size={15} aria-hidden />
                  </TransitionLink>
                )}
                <Link href="/assistant" className={linkClass}>
                  <MessageSquare size={15} aria-hidden /> {siteProject.assistantCta}
                </Link>
                <a href={siteProject.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Code2 size={15} aria-hidden /> {siteProject.githubCta}
                </a>
              </div>
            </div>
          </div>
        </article>

        {projects.map((project) => (
          <article key={project.name} className="spotlight-card rounded-2xl overflow-hidden lg:row-span-2 flex flex-col">
            {project.imageUrl && (
              <div className="relative aspect-video w-full">
                <Image src={project.imageUrl} alt="" fill sizes="(max-width: 1024px) 100vw, 340px" className="object-cover" />
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold leading-snug">{project.name}</h3>
                {project.builtWith && <BuiltWith label={project.builtWith} />}
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{project.description}</p>
              {project.proves && <Proves text={project.proves} />}
              <div className="mt-auto space-y-4">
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
