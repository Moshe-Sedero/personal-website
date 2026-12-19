import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Mail, MessageSquare } from "lucide-react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import Image from "next/image"
import { FlowDiagram } from "@/components/FlowDiagram"
import { TransitionLink } from "@/components/ViewTransitions"
import { vtName } from "@/lib/view-transition-names"
import { caseStudyCopy as copy, getCaseStudy, publishedCaseStudies } from "@/data/case-studies"
import { profile } from "@/data/profile"

export const dynamicParams = false

export function generateStaticParams() {
  return publishedCaseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const study = getCaseStudy((await params).slug)
  if (!study) return {}
  return {
    title: `${study.title} - ${profile.name}`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, description: study.summary, type: "article" },
  }
}

function Block({ index, title, children }: { index: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10 py-10 border-t border-[var(--border)]">
      <h2 className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] md:pt-1">
        {String(index).padStart(2, "0")} / {title}
      </h2>
      <div className="space-y-4 text-[var(--muted)] leading-relaxed">{children}</div>
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="flex-shrink-0 mt-0.5 text-[var(--accent-50)]" aria-hidden>▸</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  const s = copy.sections
  let n = 0
  const next = () => ++n

  return (
    <>
      <Navbar />
      <main id="main" className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-10">
        <TransitionLink href="/#projects" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
          <ArrowLeft size={15} aria-hidden /> {copy.back}
        </TransitionLink>

        <header className="mt-8 mb-12 space-y-5">
          <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">{copy.eyebrow}</p>
<h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-[var(--foreground)]">{study.title}</h1>
          <p className="text-lg sm:text-xl text-[var(--muted)] leading-relaxed max-w-3xl">{study.summary}</p>
          <dl className="flex flex-wrap gap-x-10 gap-y-3 pt-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{copy.periodLabel}</dt>
              <dd className="text-[var(--foreground)]">{study.period}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">{copy.roleLabel}</dt>
              <dd className="text-[var(--foreground)]">{study.role}</dd>
            </div>
          </dl>
          <ul className="flex flex-wrap gap-2">
            {study.tags.map((t) => (
              <li key={t} className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]">{t}</li>
            ))}
          </ul>
        </header>

        {study.image && (
          <div
            className="relative aspect-[16/7] w-full mb-10 rounded-2xl overflow-hidden border border-[var(--border)]"
            style={{ viewTransitionName: vtName.image(study.slug) }}
          >
            <Image src={study.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 976px" className="object-cover object-left-top" />
          </div>
        )}

        {study.diagram && (
          <div className="mb-10">
            <FlowDiagram kind={study.diagram} />
          </div>
        )}

        <Block index={next()} title={s.context}>
          {study.context.map((p) => <p key={p}>{p}</p>)}
        </Block>
        <Block index={next()} title={s.role}>
          <Bullets items={study.responsibilities} />
        </Block>
        <Block index={next()} title={s.stakeholders}>
          <Bullets items={study.stakeholders} />
        </Block>
        <Block index={next()} title={s.risks}>
          <ul className="grid gap-3">
            {study.risks.map((r) => (
              <li key={r.risk} className="spotlight-card rounded-xl p-5 space-y-2">
                <p className="text-[var(--foreground)]">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] mr-2">{copy.riskLabel}</span>
                  {r.risk}
                </p>
                <p className="text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-widest mr-2">{copy.mitigationLabel}</span>
                  {r.mitigation}
                </p>
              </li>
            ))}
          </ul>
        </Block>
        <Block index={next()} title={s.decisions}>
          <ul className="space-y-5">
            {study.decisions.map((d) => (
              <li key={d.decision}>
                <p className="text-[var(--foreground)] font-medium">{d.decision}</p>
                {d.why && <p className="mt-1 text-sm">{d.why}</p>}
              </li>
            ))}
          </ul>
        </Block>
        <Block index={next()} title={s.outcomes}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {study.outcomes.map((o) => (
              <li key={o.label} className={`spotlight-card rounded-xl p-5 ${o.value ? "" : "sm:col-span-2"}`}>
                {o.value && <p className="font-mono text-2xl sm:text-3xl font-bold text-[var(--foreground)]">{o.value}</p>}
                <p className={`text-sm ${o.value ? "mt-1" : "text-[var(--foreground)]"}`}>{o.label}</p>
              </li>
            ))}
          </ul>
        </Block>
        {(study.differently.length > 0 || study.links) && (
        <Block index={next()} title={study.differently.length > 0 ? s.differently : s.links}>
          {study.differently.length > 0 && <Bullets items={study.differently} />}
          {study.links && (
            <p className="pt-2 flex flex-wrap gap-4">
              {study.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline underline-offset-4">
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </Block>
        )}

        <aside className="spotlight-card rounded-2xl p-8 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-xl font-bold text-[var(--foreground)]">{copy.contactTitle}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Mail size={16} aria-hidden /> {copy.contactCta}
            </a>
            <Link
              href={`/assistant?q=${encodeURIComponent(`Tell me about "${study.title}"`)}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            >
              <MessageSquare size={16} aria-hidden /> {copy.assistantCta}
            </Link>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  )
}
