"use client"

import { useState } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { experience, type Role } from "@/data/experience"
import { sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"
import { FlowDiagram } from "@/components/FlowDiagram"
import { TransitionLink } from "@/components/ViewTransitions"
import { caseStudyCopy, getCaseStudy } from "@/data/case-studies"

function Highlights({ items, id }: { items: string[]; id?: string }) {
  return (
    <ul id={id} className="space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-sm text-[var(--muted)] leading-relaxed">
          <span className="flex-shrink-0 mt-0.5 text-[var(--accent-50)]" aria-hidden>
            ▸
          </span>
          <span>{h}</span>
        </li>
      ))}
    </ul>
  )
}

function RoleCard({ role, id, open, onToggle }: { role: Role; id: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-40)] transition-colors">
      <h4>
        <button
          type="button"
          className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left rounded-xl cursor-pointer"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
        >
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-semibold text-[var(--foreground)]">{role.title}</span>
            {role.period && <span className="font-mono text-xs text-[var(--muted)]">{role.period}</span>}
          </span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`flex-shrink-0 text-[var(--accent)] transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h4>
      {open && (
        <div className="px-4 sm:px-5 pb-5 space-y-5">
          <Highlights items={role.highlights} id={id} />
          {role.diagram && <FlowDiagram kind={role.diagram} />}
        </div>
      )}
    </div>
  )
}

export function Experience() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const toggle = (key: string) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <section id="experience" className="section">
      <SectionHeading index={1} {...sectionCopy.experience} />
      <div className="relative">
        {/* Track and the scroll-driven fill (see .timeline-fill in globals.css) */}
        <div aria-hidden className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--border)]">
          <div className="timeline-fill absolute inset-0" />
        </div>

        <ol className="space-y-16 sm:space-y-20">
          {experience.map((entry, i) => {
            // A single untitled role (the current chapter) shows its points directly, no accordion.
            const flat = entry.roles.length === 1 && !entry.roles[0].title
            return (
              <li key={entry.company} className="timeline-chapter relative pl-9 sm:pl-12">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full bg-[var(--accent)] ring-4 ring-[var(--background)]"
                />
                <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">{entry.period}</p>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[var(--foreground)]">{entry.company}</h3>
                {entry.tagline && (
                  <p className="mt-2 text-base sm:text-lg text-[var(--foreground)]/90 leading-snug max-w-2xl">{entry.tagline}</p>
                )}
                {entry.context && <p className="mt-2 text-sm text-[var(--muted)] max-w-2xl">{entry.context}</p>}

                <div className="mt-6 space-y-3">
                  {flat ? (
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
                      <Highlights items={entry.roles[0].highlights} />
                    </div>
                  ) : (
                    entry.roles.map((role, j) => {
                      const key = `${i}-${j}`
                      return (
                        <RoleCard
                          key={key}
                          role={role}
                          id={`role-${key}`}
                          open={!!expanded[key]}
                          onToggle={() => toggle(key)}
                        />
                      )
                    })
                  )}
                  {entry.diagram && <FlowDiagram kind={entry.diagram} />}
                  {entry.caseStudySlug && getCaseStudy(entry.caseStudySlug) && (
                    <TransitionLink
                      href={`/work/${entry.caseStudySlug}`}
                      className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      {caseStudyCopy.readCta} <ArrowRight size={15} aria-hidden />
                    </TransitionLink>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
