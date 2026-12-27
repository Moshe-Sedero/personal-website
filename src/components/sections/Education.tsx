import { education } from "@/data/education"
import { sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

export function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading index={6} {...sectionCopy.education} />
      <ul className="space-y-4">
        {education.map((entry) => (
          <li
            key={entry.degree}
            className="spotlight-card relative overflow-hidden rounded-2xl p-6 sm:p-10 grid gap-6 sm:grid-cols-[auto_1fr] items-center"
          >
            <span className="text-6xl sm:text-8xl font-extrabold tracking-tighter text-[var(--accent)]">
              {entry.short ?? entry.degree}
            </span>
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-semibold text-[var(--foreground)]">{entry.field ?? entry.degree}</h3>
              <p className="text-[var(--muted)] mt-1">{entry.institution}</p>
            </div>
            {/* A satellite on a dashed orbit, decorative */}
            <div aria-hidden className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-80 h-48 hidden sm:block opacity-70">
              <svg viewBox="0 0 320 192" className="absolute inset-0 w-full h-full">
                <ellipse cx="160" cy="96" rx="147" ry="61" fill="none" stroke="var(--accent-40)" strokeDasharray="3 6" />
                <circle cx="160" cy="96" r="22" fill="none" stroke="var(--border)" />
              </svg>
              <span className="orbit-dot absolute w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
