import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Download, MessageSquare } from "lucide-react"
import { profile, heroStats, heroCopy } from "@/data/profile"

export function Hero() {
  return (
    <section className="min-h-[90svh] flex flex-col justify-center max-w-5xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-12">
      <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16">
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:hidden flex-shrink-0">
              <Image
                src="/Moshe-Hero-Profile-Picture.png"
                alt={profile.name}
                fill
                sizes="80px"
                className="rounded-full object-cover ring-2 ring-[var(--accent)]"
                priority
              />
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)] motion-safe:animate-pulse" aria-hidden />
              {heroCopy.status}
            </span>
          </div>

          <h1 className="space-y-3">
            <span className="block font-mono text-sm sm:text-base tracking-wide text-[var(--accent)]">
              {profile.name}
            </span>
            <span className="block text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-[var(--foreground)]">
              {profile.heroHeadline}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
            {profile.heroSubTagline}
          </p>

          <dl className="grid grid-cols-3 gap-4 sm:gap-8 max-w-xl pt-2">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="text-[11px] sm:text-xs text-[var(--muted)] uppercase tracking-wider mt-1 leading-tight">
                  {stat.label}
                </dt>
                <dd className="order-first text-2xl sm:text-4xl font-extrabold leading-none text-[var(--accent)]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {heroCopy.primaryCta}
              <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--accent)] text-[var(--accent)] text-sm font-medium hover:opacity-80 transition-opacity"
            >
              <Download size={16} aria-hidden />
              {heroCopy.secondaryCta}
            </a>
            <Link
              href="/assistant"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              <MessageSquare size={16} aria-hidden />
              {heroCopy.chatCta}
            </Link>
          </div>
        </div>

        <div className="hidden lg:block flex-shrink-0">
          <div className="relative w-56 h-56">
            <Image
              src="/Moshe-Hero-Profile-Picture.png"
              alt=""
              fill
              sizes="224px"
              className="rounded-full object-cover"
              style={{
                boxShadow: "0 0 0 2px var(--accent), 0 0 32px color-mix(in srgb, var(--accent) 25%, transparent)",
              }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
