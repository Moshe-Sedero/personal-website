import { ArrowUp } from "lucide-react"
import { footerCopy, profile } from "@/data/profile"

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-[var(--border)] overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--muted)]">
        <p>{footerCopy.builtWith}</p>
        <div className="flex items-center gap-6">
          <a href={footerCopy.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--foreground)] transition-colors">
            {footerCopy.source} ↗
          </a>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors">
            <ArrowUp size={14} aria-hidden /> {footerCopy.backToTop}
          </a>
        </div>
      </div>
      <p aria-hidden className="wordmark select-none whitespace-nowrap text-center font-extrabold px-2 pb-8">
        {profile.name}
      </p>
    </footer>
  )
}
