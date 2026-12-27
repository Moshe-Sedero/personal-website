import Image from "next/image"
import { Download, ExternalLink } from "lucide-react"
import { presentations } from "@/data/presentations"
import { sectionCopy } from "@/data/profile"
import { SectionHeading } from "@/components/SectionHeading"

export function Presentations() {
  return (
    <section id="presentations" className="section">
      <SectionHeading index={5} {...sectionCopy.presentations} />
      <div className={`grid gap-6 ${presentations.length === 1 ? "max-w-2xl" : "sm:grid-cols-2"}`}>
        {presentations.map((p) => (
          <article key={p.title} className="group spotlight-card rounded-xl overflow-hidden">
            {p.thumbnailPath && (
              <div className="zoom-media aspect-video w-full relative overflow-hidden">
                <Image
                  src={p.thumbnailPath}
                  alt={`${p.title} thumbnail`}
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
                {p.audience}
              </span>
              {p.date && <span className="font-mono text-xs text-[var(--muted)]">{p.date}</span>}
            </div>
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.topics.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {(p.slidesUrl || p.pdfPath) && (
                <a
                  href={p.slidesUrl ?? p.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm hover:opacity-80 transition-opacity"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                >
                  <ExternalLink size={15} />
                  View
                </a>
              )}
              {p.pdfPath && (
                <a
                  href={p.pdfPath}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
                >
                  <Download size={15} />
                  Download PDF
                </a>
              )}
            </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
