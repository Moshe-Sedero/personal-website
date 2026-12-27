interface SectionHeadingProps {
  index: number
  eyebrow: string
  title: string
}

// "01 / Mission log" in mono over the section title. Copy comes from sectionCopy in src/data/profile.ts.
// The title rises in and the rule draws as the heading scrolls into view (CSS only).
export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="flex items-center gap-4 font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
        <span>
          {String(index).padStart(2, "0")} / {eyebrow}
        </span>
        <span aria-hidden className="eyebrow-rule h-px w-24 sm:w-40 origin-left bg-gradient-to-r from-[var(--accent-60)] to-transparent" />
      </p>
      <h2 className="heading-reveal mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--foreground)]">{title}</h2>
    </div>
  )
}
