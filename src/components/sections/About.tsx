import { Fragment } from "react"
import { aboutCopy, profile, sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

// A large first-person statement whose words light up as you read down,
// then the three highlights as labelled columns.
export function About() {
  const accents = new Set<string>(aboutCopy.statementAccents)
  return (
    <section id="about" className="section">
      <SectionHeading index={4} {...sectionCopy.about} />
      <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.2] max-w-4xl">
        {profile.tagline.split(" ").map((word, i) => (
          <Fragment key={i}>
            <span className="reveal-word" data-accent={accents.has(word) ? "" : undefined}>
              {word}
            </span>{" "}
          </Fragment>
        ))}
      </p>
      <ul className="mt-14 sm:mt-20 grid gap-8 md:grid-cols-3 border-t border-[var(--border)] pt-8">
        {profile.highlights.map((highlight, i) => (
          <li key={highlight}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] mb-3">
              {String(i + 1).padStart(2, "0")} · {aboutCopy.highlightLabels[i]}
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{highlight}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
