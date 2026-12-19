import { GraduationCap } from "lucide-react"
import { education } from "@/data/education"
import { sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

export function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading index={6} {...sectionCopy.education} />
      <ul className="grid gap-4 sm:grid-cols-2">
        {education.map((entry) => (
          <li key={entry.degree} className="spotlight-card rounded-xl p-5 flex items-start gap-4">
            <span className="grid place-items-center w-10 h-10 flex-shrink-0 rounded-lg border border-[var(--accent-40)] text-[var(--accent)]">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-[var(--foreground)]">{entry.degree}</h3>
              <p className="text-sm text-[var(--muted)] mt-1">{entry.institution}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
