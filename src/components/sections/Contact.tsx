import { Mail, ExternalLink, Download, Code } from "lucide-react"
import { profile, contactCopy, sectionCopy } from "@/data/profile"
import { CopyEmail } from "@/components/fx/CopyEmail"

const secondary =
  "inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"

// The finale: oversized title over an accent glow, then one clear action.
export function Contact() {
  return (
    <section id="contact" className="section relative">
      <div aria-hidden className="finale-glow absolute inset-x-0 bottom-0 h-2/3 pointer-events-none" />
      <div className="relative text-center flex flex-col items-center">
        <p className="flex items-center gap-4 font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
          07 / {sectionCopy.contact.eyebrow}
        </p>
        <h2 className="heading-reveal display-fade mt-4 text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.95] pb-2">
          {sectionCopy.contact.title}
        </h2>
        <p className="mt-6 text-[var(--muted)] text-base sm:text-lg max-w-xl">{contactCopy.body}</p>
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity shadow-[0_0_40px_var(--accent-40)]"
          >
            <Mail size={16} aria-hidden />
            {contactCopy.emailCta}
          </a>
          <CopyEmail
            email={profile.email}
            label={contactCopy.copyCta}
            copiedLabel={contactCopy.copiedCta}
            className="inline-flex items-center gap-3 px-5 py-3.5 rounded-lg border border-[var(--border)] bg-[var(--background)]/60 text-sm text-[var(--foreground)] hover:border-[var(--accent-60)] transition-colors"
          />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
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
      </div>
    </section>
  )
}
