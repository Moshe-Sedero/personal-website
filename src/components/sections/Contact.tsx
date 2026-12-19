import { Mail, ExternalLink, Download, Code } from "lucide-react"
import { profile, contactCopy, sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

const secondary =
  "inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="spotlight-card rounded-2xl p-8 sm:p-12 space-y-6">
        <SectionHeading index={7} {...sectionCopy.contact} />
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl">{contactCopy.body}</p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Mail size={16} aria-hidden />
            {contactCopy.emailCta}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={secondary}>
            <ExternalLink size={16} aria-hidden />
            {contactCopy.linkedinCta}
          </a>
          <a href={profile.cvPath} download className={secondary}>
            <Download size={16} aria-hidden />
            {contactCopy.cvCta}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={secondary}>
            <Code size={16} aria-hidden />
            {contactCopy.githubCta}
          </a>
        </div>
        <p className="font-mono text-xs text-[var(--muted)]">{profile.email}</p>
      </div>
    </section>
  )
}
