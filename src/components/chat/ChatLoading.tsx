export function ChatLoading() {
  return (
    <div className="flex justify-start gap-3" aria-label="The assistant is typing">
      <span aria-hidden className="grid place-items-center w-7 h-7 flex-shrink-0 rounded-lg border border-[var(--accent-60)] font-mono text-[10px] font-bold text-[var(--accent)]">AI</span>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg px-4 py-3">
        <div className="flex gap-1 items-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] motion-safe:animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
