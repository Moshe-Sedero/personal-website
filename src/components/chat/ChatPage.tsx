"use client"

import { useEffect, useState } from "react"
import { ChatPanel, type ChatAsk } from "./ChatPanel"
import { Navbar } from "@/components/Navbar"

export function ChatPage() {
  const [ask, setAsk] = useState<ChatAsk | null>(null)

  // /assistant?q=... (from a starter question without the drawer) asks that question once.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q")?.trim().slice(0, 500)
    if (!q) return
    window.history.replaceState(null, "", window.location.pathname)
    setAsk({ question: q, id: Date.now() })
  }, [])

  return (
    <div className="flex flex-col h-[100dvh]">
      <Navbar />
      <main id="main" className="flex flex-col flex-1 max-w-3xl w-full mx-auto pt-16 overflow-hidden">
        <ChatPanel variant="page" ask={ask} />
      </main>
    </div>
  )
}
