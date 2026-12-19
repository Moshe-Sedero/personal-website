import { ChatPage } from "@/components/chat/ChatPage"
import { seo } from "@/data/profile"

export const metadata = {
  title: seo.assistantTitle,
  description: seo.assistantDescription,
  openGraph: { title: seo.assistantTitle, description: seo.assistantDescription },
}

export default function AssistantPage() {
  return <ChatPage />
}
