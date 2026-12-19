import { Chat } from "@ai-sdk/react"
import { DefaultChatTransport, type UIMessage } from "ai"

// One conversation per visit, shared by the drawer and the /assistant page,
// so "Open full page" keeps what was already asked.
let chat: Chat<UIMessage> | null = null

export function getChat() {
  chat ??= new Chat<UIMessage>({ transport: new DefaultChatTransport({ api: "/api/chat" }) })
  return chat
}
