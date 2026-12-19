import { afterEach, describe, expect, it } from "vitest"
import { OPEN_CHAT_EVENT, assistantHref, requestChat, type OpenChatDetail } from "@/lib/chat-events"

describe("chat events", () => {
  let listener: ((e: Event) => void) | null = null
  afterEach(() => {
    if (listener) window.removeEventListener(OPEN_CHAT_EVENT, listener)
    listener = null
  })

  it("reports false when no drawer is listening, so links fall back to the page", () => {
    expect(requestChat("hi")).toBe(false)
  })

  it("hands the trimmed question to the drawer and reports true", () => {
    let got: OpenChatDetail | undefined
    listener = (e) => {
      e.preventDefault()
      got = (e as CustomEvent<OpenChatDetail>).detail
    }
    window.addEventListener(OPEN_CHAT_EVENT, listener)
    expect(requestChat("  What did he do at GM?  ")).toBe(true)
    expect(got?.question).toBe("What did he do at GM?")
  })

  it("builds the fallback URL", () => {
    expect(assistantHref()).toBe("/assistant")
    expect(assistantHref("a b?")).toBe("/assistant?q=a%20b%3F")
  })
})
