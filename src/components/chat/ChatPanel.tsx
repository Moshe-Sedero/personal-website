"use client"

import { useEffect, useRef, useState, FormEvent } from "react"
import { useChat } from "@ai-sdk/react"
import { ChatHero } from "./ChatHero"
import { ChatMessages } from "./ChatMessages"
import { ChatInput } from "./ChatInput"
import { getChat } from "./chat-store"
import { chatCopy } from "@/data/chat"

export interface ChatAsk {
  question: string
  /** Changes on every request, so the same question can be asked twice. */
  id: number
}

interface ChatPanelProps {
  variant: "page" | "drawer"
  ask?: ChatAsk | null
}

// The conversation UI used by the /assistant page and the chat drawer.
export function ChatPanel({ variant, ask }: ChatPanelProps) {
  const { messages, sendMessage, status, error, regenerate } = useChat({ chat: getChat() })
  const rateLimited = /429|too many/i.test(error?.message ?? "")
  const [input, setInput] = useState("")
  const isLoading = status === "streaming" || status === "submitted"

  const send = (text: string) => {
    if (!text.trim() || isLoading) return
    sendMessage({ text: text.trim() })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    send(input)
    setInput("")
  }

  // A question handed in from a link (?q= or the drawer) is asked exactly once.
  const lastAsk = useRef<number | null>(null)
  useEffect(() => {
    if (!ask || lastAsk.current === ask.id) return
    if (status === "streaming" || status === "submitted") return // runs again when the reply ends
    lastAsk.current = ask.id
    sendMessage({ text: ask.question })
  }, [ask, sendMessage, status])

  return (
    <>
      {messages.length === 0 ? (
        <ChatHero onPromptClick={send} headingLevel={variant === "page" ? "h1" : "h2"} compact={variant === "drawer"} />
      ) : (
        <ChatMessages messages={messages} isLoading={isLoading} />
      )}
      {error && (
        <div role="alert" className="mx-4 mb-3 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm">
          <p className="font-medium text-[var(--foreground)]">
            {rateLimited ? chatCopy.errorRateLimited : chatCopy.errorTitle}
          </p>
          <p className="mt-1 text-[var(--muted)]">{chatCopy.errorFallback}</p>
          {!rateLimited && (
            <button
              type="button"
              onClick={() => regenerate()}
              className="mt-2 text-[var(--accent)] underline underline-offset-2"
            >
              {chatCopy.retry}
            </button>
          )}
        </div>
      )}
      <ChatInput
        input={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        onPromptClick={send}
        isLoading={isLoading}
        showPrompts={messages.length > 0}
        autoFocus={variant === "drawer" && !ask}
      />
    </>
  )
}
