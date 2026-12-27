import Image from "next/image"
import { ArrowRight, Download, MessageSquare } from "lucide-react"
import { profile, heroStats, heroCopy, heroStory } from "@/data/profile"
import { HeroCanvas } from "@/components/HeroCanvas"
import { ChatLink } from "@/components/chat/ChatLink"
import { CountUp } from "@/components/fx/CountUp"
import { DecodeText } from "@/components/fx/DecodeText"

// The hero text and three story chapters scroll over a sticky WebGL canvas.
// Without JavaScript or WebGL the page reads the same, over a static glow.
export function Hero() {
  return (
    <section data-hero-story aria-label="Introduction" className="relative">
      <div aria-hidden className="absolute inset-0">
        <div className="sticky top-0 h-svh overflow-hidden hero-backdrop">
          <HeroCanvas />
          <div className="absolute inset-0 hero-vignette" />
        </div>
      </div>

      <div className="relative">
        <div className="min-h-svh flex items-center max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-16">
          <div className="max-w-2xl space-y-6">
            <h1 className="space-y-3">
              <span className="flex items-center gap-3 font-mono text-sm sm:text-base tracking-wide text-[var(--accent)]">
                <span className="relative w-10 h-10 flex-shrink-0">
                  <Image
                    src="/Small-sized-Moshe_Sedero_Profile_Picture.png"
                    alt=""
                    fill
                    sizes="40px"
                    className="rounded-full object-cover ring-1 ring-[var(--accent-60)]"
                    priority
                  />
                </span>
                <DecodeText text={profile.name} />
              </span>
              <span className="block text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-[var(--foreground)]">
                {profile.heroHeadline}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-xl">
              {profile.heroSubTagline}
            </p>

            <dl className="grid grid-cols-3 gap-4 sm:gap-8 max-w-xl pt-2">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="text-[11px] sm:text-xs text-[var(--muted)] uppercase tracking-wider mt-1 leading-tight">
                    {stat.label}
                  </dt>
                  <dd className="order-first text-2xl sm:text-4xl font-bold font-mono text-[var(--foreground)]">
                    <CountUp value={stat.value} />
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--accent)] text-[var(--accent)] text-sm font-medium bg-[var(--background)]/40 hover:opacity-80 transition-opacity"
              >
                <Download size={16} aria-hidden />
                {heroCopy.secondaryCta}
              </a>
              <ChatLink
                className="inline-flex items-center gap-2 px-3 py-3 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                <MessageSquare size={16} aria-hidden />
                {heroCopy.chatCta}
              </ChatLink>
            </div>
          </div>
        </div>

        <ol className="max-w-5xl mx-auto px-4 sm:px-6">
          {heroStory.map((chapter, i) => (
            <li key={chapter.label} data-hero-stage className={`min-h-[85svh] flex items-center ${i === 1 ? "lg:justify-end" : ""}`}>
              <div className="max-w-md rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 backdrop-blur-sm p-6">
                <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] mb-3">
                  {String(i + 1).padStart(2, "0")} · {chapter.label} · {chapter.period}
                </p>
                <p className="text-lg sm:text-xl leading-relaxed text-[var(--foreground)]">{chapter.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
