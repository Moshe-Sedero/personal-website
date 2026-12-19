"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { assistantHref, requestChat } from "@/lib/chat-events"

interface ChatLinkProps {
  question?: string
  className?: string
  children: ReactNode
  onOpen?: () => void
}

// A link to the assistant page that opens the chat drawer instead, when there is one.
// Modified clicks (new tab, etc.) and pages without the drawer keep the plain link.
export function ChatLink({ question, className, children, onOpen }: ChatLinkProps) {
  return (
    <Link
      href={assistantHref(question)}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        if (requestChat(question)) {
          e.preventDefault()
          onOpen?.()
        }
      }}
    >
      {children}
    </Link>
  )
}
