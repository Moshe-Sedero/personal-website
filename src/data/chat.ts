import { profile } from "./profile"

export const chatCopy = {
  errorTitle: "The assistant is unavailable right now.",
  errorRateLimited: "Too many questions in a short time. Please try again in a few minutes.",
  errorFallback: `You can still reach Moshe directly at ${profile.email}.`,
  retry: "Try again",
  // Starter questions on the assistant page and in the Projects bento tile
  suggestedPrompts: [
    "What's Moshe's experience in AV/ADAS?",
    "What cloud projects has he led?",
    "Tell me about his Gen AI background",
    "How can I contact Moshe?",
  ],
} as const
