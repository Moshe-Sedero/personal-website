import { profile, sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

export function About() {
  return (
    <section id="about" className="section">
      <SectionHeading index={4} {...sectionCopy.about} />
      <ul className="grid gap-4 md:grid-cols-3">
        {profile.highlights.map((highlight) => (
          <li key={highlight} className="spotlight-card rounded-xl p-5 text-sm text-[var(--muted)] leading-relaxed">
            {highlight}
          </li>
        ))}
      </ul>
    </section>
  )
}
