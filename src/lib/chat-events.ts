// Browser events that let any link or button open the chat drawer or the
// command palette without importing them. A listener that handles the event
// calls preventDefault(), so the caller knows whether to fall back to a page.
export const OPEN_CHAT_EVENT = "site:open-chat"
export const OPEN_PALETTE_EVENT = "site:open-palette"

export interface OpenChatDetail {
  question?: string
}

/** Asks the chat drawer to open (and ask `question`). Returns true if a drawer took it. */
export function requestChat(question?: string): boolean {
  const event = new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, {
    detail: { question: question?.trim().slice(0, 500) || undefined },
    cancelable: true,
  })
  window.dispatchEvent(event)
  return event.defaultPrevented
}

export function requestPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
}

/** The page URL a chat link falls back to without JavaScript or a drawer. */
export function assistantHref(question?: string) {
  return question ? `/assistant?q=${encodeURIComponent(question)}` : "/assistant"
}
