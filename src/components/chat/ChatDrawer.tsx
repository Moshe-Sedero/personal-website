"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Maximize2, X } from "lucide-react"
import { OPEN_CHAT_EVENT, type OpenChatDetail } from "@/lib/chat-events"
import { chatCopy } from "@/data/chat"
import type { ChatAsk } from "./ChatPanel"

// The chat code (AI SDK) loads on first open, so pages that never open it stay light.
const ChatPanel = dynamic(() => import("./ChatPanel").then((m) => m.ChatPanel), {
  ssr: false,
  loading: () => <p className="flex-1 grid place-items-center text-sm text-[var(--muted)]">{chatCopy.drawerLoading}</p>,
})

export function ChatDrawer() {
  const pathname = usePathname()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [ask, setAsk] = useState<ChatAsk | null>(null)

  // Chat links on every page but the assistant page itself open the drawer.
  useEffect(() => {
    if (pathname === "/assistant") return
    const onOpen = (e: Event) => {
      e.preventDefault()
      const question = (e as CustomEvent<OpenChatDetail>).detail?.question
      setLoaded(true)
      setOpen(true)
      if (question) setAsk({ question, id: Date.now() })
    }
    window.addEventListener(OPEN_CHAT_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen)
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])

  // Esc and the browser's own close requests close the dialog without React.
  useEffect(() => {
    const dialog = dialogRef.current
    const onClose = () => setOpen(false)
    dialog?.addEventListener("close", onClose)
    return () => dialog?.removeEventListener("close", onClose)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.documentElement.classList.toggle("overflow-hidden", open)
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label={chatCopy.drawerLabel}
      className="chat-drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false) // a click on the backdrop
      }}
    >
      <div className="flex flex-col h-full">
        <header className="flex items-center justify-between gap-3 h-14 flex-shrink-0 px-4 border-b border-[var(--border)]">
          <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">{chatCopy.assistantName}</p>
          <div className="flex items-center gap-1">
            <Link
              href="/assistant"
              className="p-2 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              title={chatCopy.drawerFullPage}
            >
              <Maximize2 size={16} aria-hidden />
              <span className="sr-only">{chatCopy.drawerFullPage}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card)] transition-colors"
              aria-label={chatCopy.drawerClose}
            >
              <X size={18} aria-hidden />
            </button>
          </div>
        </header>
        <div className="flex flex-col flex-1 min-h-0">{loaded && <ChatPanel variant="drawer" ask={ask} />}</div>
      </div>
    </dialog>
  )
}
