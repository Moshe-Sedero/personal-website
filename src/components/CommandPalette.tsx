"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react"
import { BriefcaseBusiness, Code2, CornerDownLeft, Download, FileText, Hash, House, Link2, Mail, MessageSquare, Search } from "lucide-react"
import { OPEN_PALETTE_EVENT, assistantHref, requestChat } from "@/lib/chat-events"
import { filterCommandItems, type CommandIcon, type CommandItem } from "@/lib/command-items"
import { paletteCopy } from "@/data/profile"

const icons: Record<CommandIcon, typeof Hash> = {
  home: House,
  section: Hash,
  case: BriefcaseBusiness,
  chat: MessageSquare,
  download: Download,
  doc: FileText,
  mail: Mail,
  linkedin: Link2,
  github: Code2,
}

// Cmd/Ctrl+K or the navbar search button. Native <dialog>: Esc, focus and the
// backdrop come from the browser; the list follows the ARIA combobox pattern.
export function CommandPalette({ items }: { items: CommandItem[] }) {
  const router = useRouter()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)

  const results = useMemo(() => {
    const matches = filterCommandItems(items, query)
    const q = query.trim()
    if (!q) return matches
    const ask: CommandItem = {
      id: "ask-query",
      group: paletteCopy.groups.ask,
      label: `${paletteCopy.askPrefix} "${q}"`,
      href: assistantHref(q),
      icon: "chat",
      question: q,
    }
    return [...matches, ask]
  }, [items, query])

  // Opened straight from the key handler, so typing right after Cmd/Ctrl+K lands in the input.
  const show = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    setQuery("")
    setActive(0)
    dialog.showModal()
  }, [])
  const hide = () => dialogRef.current?.close()

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (dialogRef.current?.open) dialogRef.current.close()
        else show()
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, show)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, show)
    }
  }, [show])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" })
  }, [active])

  const choose = (item: CommandItem, e?: MouseEvent) => {
    if (e && (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return
    e?.preventDefault()
    hide()
    if (item.question) {
      if (!requestChat(item.question)) router.push(item.href)
    } else if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer")
    } else if (item.download || item.href.startsWith("mailto:") || item.href.endsWith(".md")) {
      window.location.href = item.href
    } else {
      router.push(item.href)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((i) => (i + 1) % results.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault()
      choose(results[active])
    }
  }

  const optionId = (i: number) => `${listId}-${i}`
  const noMatches = query.trim() !== "" && results.length === 1

  return (
    <dialog
      ref={dialogRef}
      aria-label={paletteCopy.label}
      className="command-palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) hide()
      }}
    >
      <div className="flex items-center gap-3 px-4 border-b border-[var(--border)]">
        <Search size={16} aria-hidden className="text-[var(--muted)] flex-shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={paletteCopy.placeholder}
          aria-label={paletteCopy.placeholder}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? optionId(active) : undefined}
          autoComplete="off"
          maxLength={500}
          className="flex-1 min-w-0 bg-transparent py-4 text-base sm:text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus-visible:outline-none"
        />
      </div>
      {noMatches && <p className="px-4 pt-3 text-xs text-[var(--muted)]">{paletteCopy.empty}</p>}
      <ul ref={listRef} id={listId} role="listbox" aria-label={paletteCopy.label} className="max-h-[min(60vh,24rem)] overflow-y-auto p-2">
        {results.map((item, i) => {
          const Icon = icons[item.icon]
          const showGroup = i === 0 || results[i - 1].group !== item.group
          return (
            <li key={item.id} role="presentation">
              {showGroup && (
                <p role="presentation" className="px-2 pt-3 pb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                  {item.group}
                </p>
              )}
              <Link
                id={optionId(i)}
                data-index={i}
                role="option"
                aria-selected={i === active}
                tabIndex={-1}
                href={item.href}
                prefetch={false}
                onMouseMove={() => setActive(i)}
                onClick={(e) => choose(item, e)}
                className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors ${
                  i === active ? "bg-[var(--background)] text-[var(--foreground)]" : "text-[var(--muted)]"
                }`}
              >
                <Icon size={15} aria-hidden className={i === active ? "text-[var(--accent)]" : ""} />
                <span className="flex-1 min-w-0 truncate">{item.label}</span>
                {i === active && <CornerDownLeft size={13} aria-hidden className="text-[var(--muted)]" />}
              </Link>
            </li>
          )
        })}
      </ul>
      <p className="px-4 py-2 border-t border-[var(--border)] text-[11px] text-[var(--muted)]">{paletteCopy.hint}</p>
    </dialog>
  )
}
