import { profile } from "./profile"

export const chatCopy = {
  assistantName: "Moshe's AI assistant",
  heroTitle: "Interview my AI",
  heroBody:
    "Ask about Moshe's experience, projects and skills, in any language. Answers come only from the content of this site.",
  disclaimer: "AI-generated answers can be wrong. For anything important, email Moshe.",
  inputPlaceholder: "Ask about Moshe's experience...",
  sendLabel: "Send message",
  errorTitle: "The assistant is unavailable right now.",
  errorRateLimited: "Too many questions in a short time. Please try again in a few minutes.",
  errorFallback: `You can still reach Moshe directly at ${profile.email}.`,
  retry: "Try again",
  // The side drawer that opens the chat from any page
  drawerLabel: "Chat with Moshe's AI",
  drawerFullPage: "Open the chat as a full page",
  drawerClose: "Close chat",
  drawerLoading: "Loading the chat...",
  // Starter questions on the assistant page and in the Projects bento tile
  suggestedPrompts: [
    "What did Moshe deliver at GM?",
    "How does he work with stakeholders and vendors?",
    "What's his background in space systems?",
    "How is he using AI in his work?",
  ],
} as const
