import { createGroq } from "@ai-sdk/groq"
import { streamText, convertToModelMessages } from "ai"
import type { UIMessage } from "ai"
import { NextRequest } from "next/server"
import { z } from "zod"
import { buildSystemPrompt } from "@/lib/system-prompt"
import { isRateLimited } from "@/lib/rate-limit"

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
  // Optional override, used to point local tests at a fake OpenAI-compatible server.
  baseURL: process.env.GROQ_BASE_URL || undefined,
})

const MODEL = process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile"
const MAX_USER_CHARS = 500
const MAX_PART_CHARS = 4000
const MAX_MESSAGES = 40
const WINDOW = 6

// Only user and assistant turns are accepted, so a client cannot inject a "system" message.
const partSchema = z
  .object({ type: z.string(), text: z.string().max(MAX_PART_CHARS).optional() })
  .passthrough()
const messageSchema = z
  .object({
    id: z.string().max(200).optional(),
    role: z.enum(["user", "assistant"]),
    parts: z.array(partSchema).max(50),
  })
  .passthrough()
const bodySchema = z.object({
  messages: z.array(messageSchema).min(1).max(MAX_MESSAGES),
})

function textOf(message: { parts: { type: string; text?: string }[] }): string {
  return message.parts
    .filter((p) => p.type === "text" && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "anonymous"

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    )
  }

  let raw: unknown
  try {
    raw = await req.json()
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(raw)
  if (!parsed.success) {
    return Response.json({ error: "Invalid messages format." }, { status: 400 })
  }

  const { messages } = parsed.data
  const last = messages[messages.length - 1]
  if (last.role !== "user") {
    return Response.json({ error: "The last message must come from the user." }, { status: 400 })
  }
  const lastText = textOf(last)
  if (!lastText.trim()) {
    return Response.json({ error: "Empty message." }, { status: 400 })
  }
  if (lastText.length > MAX_USER_CHARS) {
    return Response.json(
      { error: `Message too long. Please keep it under ${MAX_USER_CHARS} characters.` },
      { status: 413 }
    )
  }

  try {
    const recent = await convertToModelMessages(messages.slice(-WINDOW) as unknown as UIMessage[])
    const result = streamText({
      model: groq(MODEL),
      system: buildSystemPrompt(),
      messages: recent,
      temperature: 0.7,
      maxOutputTokens: 800,
      onError: ({ error }) => {
        console.error("Chat stream error:", error)
      },
    })

    // The UI message stream carries errors to the client, so useChat can show them.
    return result.toUIMessageStreamResponse({
      onError: () => "The assistant is unavailable right now.",
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 }
    )
  }
}
