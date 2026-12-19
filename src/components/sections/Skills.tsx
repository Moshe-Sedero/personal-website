import { Cloud, SquareCode } from "lucide-react"
import { skills } from "@/data/skills"
import { sectionCopy } from "@/data/profile"
import { skillIcons } from "@/data/skill-icons"
import { SectionHeading } from "@/components/SectionHeading"

// Brands that Simple Icons no longer ships get a neutral lucide glyph instead.
const FALLBACK_ICONS: Record<string, typeof Cloud> = { AWS: Cloud, "VS Code": SquareCode }

function SkillIcon({ name }: { name: string }) {
  const icon = skillIcons[name]
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" fill="currentColor">
        <path d={icon.path} />
      </svg>
    )
  }
  const Fallback = FALLBACK_ICONS[name]
  return Fallback ? <Fallback size={18} aria-hidden="true" /> : null
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading index={3} {...sectionCopy.skills} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="spotlight-card rounded-xl p-5 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {(items as readonly string[]).map((skill) => (
                <li
                  key={skill}
                  className="group inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--accent-60)] transition-colors"
                >
                  <span className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors">
                    <SkillIcon name={skill} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
