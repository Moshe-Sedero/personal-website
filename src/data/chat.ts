import { profile } from "./profile"

export const chatCopy = {
  errorTitle: "The assistant is unavailable right now.",
  errorRateLimited: "Too many questions in a short time. Please try again in a few minutes.",
  errorFallback: `You can still reach Moshe directly at ${profile.email}.`,
  retry: "Try again",
} as const
