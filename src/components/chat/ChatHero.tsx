import Image from "next/image"
import { chatCopy } from "@/data/chat"

interface ChatHeroProps {
  onPromptClick: (prompt: string) => void
  headingLevel?: "h1" | "h2"
  /** Narrow layout for the drawer: one column of prompts. */
  compact?: boolean
}

export function ChatHero({ onPromptClick, headingLevel = "h1", compact = false }: ChatHeroProps) {
  const Heading = headingLevel
  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
    <div className="min-h-full flex flex-col items-center justify-center text-center gap-6 sm:gap-8 px-4 py-6 sm:py-10">
      <div className="space-y-3 sm:space-y-4 flex flex-col items-center">
        <span className="relative w-12 h-12 sm:w-16 sm:h-16">
          <Image
            src="/Small-sized-Moshe_Sedero_Profile_Picture.png"
            alt=""
            fill
            sizes="64px"
            className="rounded-full object-cover ring-2 ring-[var(--accent-60)]"
            priority
          />
        </span>
        <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">{chatCopy.assistantName}</p>
        <Heading className={`${compact ? "text-2xl" : "text-3xl sm:text-4xl"} font-bold tracking-tight`}>{chatCopy.heroTitle}</Heading>
        <p className="text-[var(--muted)] text-sm sm:text-base max-w-md">{chatCopy.heroBody}</p>
      </div>
      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-3 w-full max-w-lg`}>
        {chatCopy.suggestedPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onPromptClick(prompt)}
            className="spotlight-card text-left text-sm px-4 py-2.5 sm:py-3 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
    </div>
  )
}
