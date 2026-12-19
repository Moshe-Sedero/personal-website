import { FormEvent } from "react"
import { Send } from "lucide-react"
import { chatCopy } from "@/data/chat"

interface ChatInputProps {
  input: string
  onChange: (value: string) => void
  onSubmit: (e: FormEvent) => void
  onPromptClick: (prompt: string) => void
  isLoading: boolean
  showPrompts: boolean
  autoFocus?: boolean
}

// Pinned to the bottom; respects the phone's home-indicator area (safe-area inset).
export function ChatInput({ input, onChange, onSubmit, onPromptClick, isLoading, showPrompts, autoFocus }: ChatInputProps) {
  return (
    <div className="border-t border-[var(--border)] bg-[var(--background)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2">
      {showPrompts && (
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {chatCopy.suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => onPromptClick(prompt)}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-40)] transition-colors disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={onSubmit} className="flex gap-3 items-center">
        <input
          value={input}
          onChange={(e) => onChange(e.target.value)}
          placeholder={chatCopy.inputPlaceholder}
          aria-label={chatCopy.inputPlaceholder}
          maxLength={500}
          enterKeyHint="send"
          autoFocus={autoFocus}
          className="flex-1 min-w-0 bg-[var(--card)] border border-[var(--border)] rounded-lg px-4 py-3 text-base sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="p-3 rounded-lg bg-[var(--accent)] text-[var(--accent-foreground)] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={chatCopy.sendLabel}
        >
          <Send size={16} aria-hidden />
        </button>
      </form>
      <p className="text-[11px] text-[var(--muted)] text-center">{chatCopy.disclaimer}</p>
    </div>
  )
}
