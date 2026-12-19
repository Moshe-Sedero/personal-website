interface SectionHeadingProps {
  index: number
  eyebrow: string
  title: string
}

// "01 / Mission log" in mono over the section title. Copy comes from sectionCopy in src/data/profile.ts.
export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
        {String(index).padStart(2, "0")} / {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">{title}</h2>
    </div>
  )
}
