"use client"

import { useEffect, useRef, useState, FormEvent } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { ChatHero } from "./ChatHero"
import { ChatMessages } from "./ChatMessages"
import { ChatInput } from "./ChatInput"
import { Navbar } from "@/components/Navbar"
import { chatCopy } from "@/data/chat"

const transport = new DefaultChatTransport({ api: "/api/chat" })

export function ChatPage() {
  const { messages, sendMessage, status, error, regenerate } = useChat({ transport })
  const rateLimited = /429|too many/i.test(error?.message ?? "")
  const [input, setInput] = useState("")
  const isLoading = status === "streaming" || status === "submitted"

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input.trim() })
    setInput("")
  }

  const handlePromptClick = (prompt: string) => {
    if (isLoading) return
    sendMessage({ text: prompt })
  }

  // /assistant?q=... (from the starter questions on the home page) asks that question once.
  const askedFromUrl = useRef(false)
  useEffect(() => {
    if (askedFromUrl.current) return
    askedFromUrl.current = true
    const q = new URLSearchParams(window.location.search).get("q")?.trim().slice(0, 500)
    if (!q) return
    window.history.replaceState(null, "", window.location.pathname)
    sendMessage({ text: q })
  }, [sendMessage])

  return (
    <div className="flex flex-col h-[100dvh]">
      <Navbar />
      <main id="main" className="flex flex-col flex-1 max-w-3xl w-full mx-auto pt-16 overflow-hidden">
        {messages.length === 0 ? (
          <ChatHero onPromptClick={handlePromptClick} />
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
          onPromptClick={handlePromptClick}
          isLoading={isLoading}
          showPrompts={messages.length > 0}
        />
      </main>
    </div>
  )
}
